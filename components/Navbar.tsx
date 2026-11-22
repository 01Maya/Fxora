"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { toast } from "sonner";

import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SPY_IDS } from "@/lib/data";
import { cn } from "@/lib/utils";

const loginToast = () => toast("Login is a demo — no backend connected.");

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      let current = "";
      for (const id of SPY_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onResize = () => window.innerWidth > 960 && close();
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("header")) close();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onClick);
    };
  }, [close]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent bg-white/85 pt-[env(safe-area-inset-top)] backdrop-blur-[14px] transition-[border-color,box-shadow] duration-300",
        scrolled && "border-line shadow-[0_8px_24px_-18px_rgba(0,0,0,.3)]",
      )}
    >
      <div className="wrap relative">
        <nav aria-label="Main" className="flex h-[68px] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Logo />

          <div className="hidden gap-[34px] text-[13px] font-medium lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "relative py-1 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100",
                  active === l.href.slice(1) && "text-primary after:scale-x-100",
                )}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" size="sm" className="hidden lg:inline-flex" onClick={loginToast}>
              Login
            </Button>
            <Button size="sm" className="hidden sm:inline-flex" asChild>
              <a href="#cta">Sign Up</a>
            </Button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-[10px] border border-line bg-white lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          aria-hidden={!open}
          className={cn(
            "absolute inset-x-0 top-[calc(100%+4px)] overflow-hidden rounded-2xl border border-line bg-white px-[18px] shadow-[0_26px_50px_-26px_rgba(0,0,0,.35)] transition-all duration-300 lg:hidden",
            open ? "visible max-h-[520px] translate-y-0 pb-[18px] pt-1.5 opacity-100" : "invisible max-h-0 -translate-y-2 opacity-0",
          )}
        >
          <div className="[&>a:last-of-type]:border-b-0">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className={cn(
                  "block border-b border-line px-0.5 py-3.5 text-[15px] font-medium",
                  active === l.href.slice(1) && "font-semibold text-primary",
                )}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex gap-3">
            <Button variant="outline" className="flex-1" onClick={loginToast}>
              Login
            </Button>
            <Button className="flex-1 sm:hidden" asChild>
              <a href="#cta" onClick={close}>
                Sign Up
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
