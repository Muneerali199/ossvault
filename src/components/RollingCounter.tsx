"use client";

import { useEffect, useRef, useState } from "react";
import { formatInr } from "@/lib/utils";

interface RollingCounterProps {
  value: number;
  className?: string;
}

/**
 * Mechanical slot-machine style INR savings counter.
 * Uses requestAnimationFrame easing with tabular monospaced digits so there
 * is zero layout jitter during rapid toggles.
 */
export function RollingCounter({ value, className }: RollingCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevRef = useRef(value);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;

    const duration = 380;
    const startTime = performance.now();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayValue(end);
      prevRef.current = end;
      return;
    }

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Crisp mechanical easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const next = Math.round(start + (end - start) * eased);
      setDisplayValue(next);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [value]);

  return <span className={className}>{formatInr(displayValue)}</span>;
}
