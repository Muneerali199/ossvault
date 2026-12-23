"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import type Lenis from "lenis";

interface LenisContextValue {
  scrollToId: (id: string, offset?: number) => void;
  setLocked: (locked: boolean) => void;
}

const LenisContext = createContext<LenisContextValue>({
  scrollToId: (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  },
  setLocked: () => {},
});

export function useLenisScroll() {
  return useContext(LenisContext);
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Smooth wheel scrolling is a desktop-nice-to-have. Touch devices keep
    // their native scroll, and reduced-motion users get no motion at all.
    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia?.("(pointer: fine)").matches;
    const useLenis = !prefersReduced && finePointer;

    let lenis: Lenis | null = null;
    let rafId = 0;
    let idleTimer = 0;
    let loadTimer = 0;
    let disposed = false;
    let initializing = false;

    const updateProgress = () => {
      if (!progressRef.current) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
    };

    const onNativeScroll = () => {
      updateProgress();
      if (!useLenis || !lenis) return;
      startLoop();
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(stopLoop, 400);
    };

    const startLoop = () => {
      if (!lenis || rafId) return;
      const raf = (time: number) => {
        if (!lenis || disposed) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const initLenis = async () => {
      if (!useLenis || lenis || initializing || disposed) return;
      initializing = true;
      try {
        const mod = await import("lenis");
        if (disposed || lenis) return;
        const LenisCtor = mod.default;
        lenis = new LenisCtor({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          wheelMultiplier: 1,
          infinite: false,
          autoResize: true,
        });
        lenisRef.current = lenis;
      } catch {
        // The page still scrolls natively if the chunk fails to load.
      } finally {
        initializing = false;
      }
    };

    const wake = () => {
      if (!useLenis) return;
      if (lenis) {
        startLoop();
      } else {
        void initLenis();
      }
    };

    wakeRef.current = wake;

    window.addEventListener("scroll", onNativeScroll, { passive: true });
    updateProgress();

    if (useLenis) {
      const wakeEvents: Array<keyof WindowEventMap> = [
        "wheel",
        "keydown",
        "touchstart",
      ];
      wakeEvents.forEach((event) =>
        window.addEventListener(event, wake, { passive: true })
      );

      // Load the smooth-scroll chunk after the page is interactive so it
      // never competes with first paint.
      const idleWindow = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      };
      if (idleWindow.requestIdleCallback) {
        idleWindow.requestIdleCallback(() => void initLenis(), {
          timeout: 2500,
        });
      } else {
        loadTimer = window.setTimeout(() => void initLenis(), 1200);
      }

      const onVisibility = () => {
        if (document.hidden) {
          stopLoop();
        }
      };
      document.addEventListener("visibilitychange", onVisibility);

      return () => {
        disposed = true;
        window.removeEventListener("scroll", onNativeScroll);
        wakeEvents.forEach((event) =>
          window.removeEventListener(event, wake)
        );
        document.removeEventListener("visibilitychange", onVisibility);
        window.clearTimeout(idleTimer);
        window.clearTimeout(loadTimer);
        stopLoop();
        lenis?.destroy();
        lenisRef.current = null;
        wakeRef.current = null;
      };
    }

    return () => {
      disposed = true;
      window.removeEventListener("scroll", onNativeScroll);
      wakeRef.current = null;
    };
  }, []);

  const scrollToId = useCallback((id: string, offset = 0) => {
    if (id === "top") {
      if (lenisRef.current) {
        wakeRef.current?.();
        lenisRef.current.scrollTo(0, { duration: 1.15 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const el = document.getElementById(id);
    if (!el) {
      if (window.location.pathname !== "/") {
        window.location.href = `/#${id}`;
      }
      return;
    }
    if (lenisRef.current) {
      wakeRef.current?.();
      lenisRef.current.scrollTo(el, { offset, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    if (!lenisRef.current) return;
    if (locked) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, []);

  const value = useMemo(
    () => ({ scrollToId, setLocked }),
    [scrollToId, setLocked]
  );

  return (
    <LenisContext.Provider value={value}>
      {/* Razor-thin Electric Yellow Lenis Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] h-[2px] w-full bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full origin-left bg-[#FACC15] shadow-[0_0_10px_rgba(250,204,21,0.75)] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
      {children}
    </LenisContext.Provider>
  );
}
