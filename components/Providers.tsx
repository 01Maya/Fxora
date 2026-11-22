"use client";

import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import { Preloader } from "@/components/Preloader";
import { RatesProvider } from "@/components/RatesProvider";

export function Providers({ children }: { children: ReactNode }) {
  // Global click ripple for any element carrying `data-ripple` (all <Button>s).
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLElement>("[data-ripple]");
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "rp";
      s.style.left = `${e.clientX - r.left}px`;
      s.style.top = `${e.clientY - r.top}px`;
      btn.append(s);
      setTimeout(() => s.remove(), 700);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  return (
    <RatesProvider>
      <Preloader />
      {children}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#17262a",
            color: "#fff",
            border: "none",
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 500,
          },
        }}
      />
    </RatesProvider>
  );
}
