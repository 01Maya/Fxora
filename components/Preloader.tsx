"use client";

import { useEffect, useState } from "react";

/** Intro curtain. Signals `fxora:ready` so reveal animations start after it lifts. */
export function Preloader() {
  const [gone, setGone] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setGone(true);
      document.documentElement.dataset.ready = "true";
      window.dispatchEvent(new Event("fxora:ready"));
      setTimeout(() => setMounted(false), 1000);
    };
    const delay = reduced ? 0 : 650;
    const onLoad = () => setTimeout(finish, delay);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    const fallback = setTimeout(finish, 3200);
    return () => {
      clearTimeout(fallback);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden
      className={
        "fixed inset-0 z-[300] grid place-content-center justify-items-center gap-[18px] bg-primary transition-[clip-path] duration-[900ms] ease-[cubic-bezier(.77,0,.18,1)] motion-reduce:hidden " +
        (gone ? "pointer-events-none [clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0)]")
      }
    >
      <div className="grid h-16 w-16 animate-pmi place-items-center rounded-[20px_20px_20px_6px] bg-white text-[32px] font-bold text-primary">
        F
      </div>
      <div className="animate-pwi text-[13px] font-semibold tracking-[.35em] text-white">FXORA</div>
      <div className="h-[3px] w-[120px] overflow-hidden rounded-full bg-white/20">
        <i className="block h-full animate-pbl bg-white" />
      </div>
    </div>
  );
}
