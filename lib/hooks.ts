"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fires once when the element enters the viewport. Observation starts only
 * after the preloader has finished (the `fxora:ready` event / data-ready flag).
 */
export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let io: IntersectionObserver | undefined;

    const start = () => {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true);
            io?.disconnect();
          }
        },
        { threshold },
      );
      io.observe(el);
    };

    if (document.documentElement.dataset.ready === "true") start();
    else window.addEventListener("fxora:ready", start, { once: true });

    return () => {
      io?.disconnect();
      window.removeEventListener("fxora:ready", start);
    };
  }, [threshold]);

  return { ref, inView };
}

/** Smoothly tweens an integer toward `target` (ease-out cubic). */
export function useTween(target: number, ms = 600) {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min((t - t0) / ms, 1);
      const v = Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3)));
      current.current = v;
      setValue(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);

  return value;
}
