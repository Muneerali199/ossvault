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
import Lenis from "lenis";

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
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
      autoResize: true,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", (e: Lenis) => {
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${e.progress || 0})`;
      }
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId) {
        rafId = requestAnimationFrame(raf);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToId = useCallback((id: string, offset = 0) => {
    if (id === "top") {
      if (lenisRef.current) {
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
