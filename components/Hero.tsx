"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { SplitText } from "@/components/SplitText";
import { TransferWidget } from "@/components/TransferWidget";
import { Button } from "@/components/ui/button";
import { TRUST_CHIPS } from "@/lib/data";

/** Subtle magnetic pull toward the cursor (desktop only). */
function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = () => window.matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches;
  return (
    <div
      ref={ref}
      className="inline-block transition-transform duration-200"
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el || !enabled()) return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}

export function Hero() {
  const hv = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const widget = useRef<HTMLDivElement>(null);

  // Mouse parallax between the photo and the widget.
  useEffect(() => {
    const host = hv.current;
    const pn = panel.current;
    const wd = widget.current;
    if (!host || !pn || !wd) return;
    if (!window.matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
    pn.style.transition = wd.style.transition = "transform .3s ease-out";
    const move = (e: MouseEvent) => {
      const r = host.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      pn.style.transform = `translate(${x * -14}px,${y * -14}px)`;
      wd.style.transform = `translate(${x * 16}px,${y * 16}px)`;
    };
    const leave = () => {
      pn.style.transform = wd.style.transform = "";
    };
    host.addEventListener("mousemove", move);
    host.addEventListener("mouseleave", leave);
    return () => {
      host.removeEventListener("mousemove", move);
      host.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <section id="personal" className="section pt-[clamp(36px,5vw,70px)]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <SectionTag>MODERN MONEY TRANSFERS</SectionTag>
          <SplitText as="h1" text="We’re making international money transfers simpler for you." />
          <Reveal delay={3}>
            <p className="lead">
              Enjoy fast, transparent international transfers that let you move money wherever you need it.
            </p>
          </Reveal>
          <Reveal delay={4} className="mt-7 flex flex-wrap gap-3">
            <Magnetic>
              <Button asChild className="max-sm:flex-1">
                <a href="#cta">Get Started Now</a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="outline" asChild>
                <a href="#currency">
                  Learn More <ArrowUpRight />
                </a>
              </Button>
            </Magnetic>
          </Reveal>
          <Reveal delay={5} className="mt-11 text-[11px] font-medium tracking-[.08em] text-[#8a97b0]">
            TRUSTED BY CUSTOMERS AROUND THE WORLD
          </Reveal>
          <Reveal delay={6} className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2.5 text-[15px] font-semibold text-[#6a768e]">
            {TRUST_CHIPS.map((chip, i) => (
              <span key={chip} className="flex items-center gap-[7px] opacity-85">
                <b
                  className="size-[9px] animate-dot rounded-full bg-primary"
                  style={{ animationDelay: `${i * 0.4}s` }}
                />
                {chip}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal from="r" className="mx-auto w-full max-w-[560px] lg:mx-0 lg:max-w-none">
          <div ref={hv} className="relative min-h-[410px] sm:min-h-[430px] lg:min-h-[440px]">
            <div
              ref={panel}
              className="absolute right-0 top-0 h-[320px] w-[86%] overflow-hidden rounded-[26px] bg-mint sm:h-[370px] sm:w-[78%]"
            >
              <Image
                src="/images/hero.webp"
                alt="Smiling woman on a sofa sending money from her phone"
                fill
                priority
                sizes="(max-width: 960px) 90vw, 460px"
                className="animate-kb object-cover object-[62%_22%]"
              />
            </div>
            <div ref={widget} className="absolute bottom-0 left-0 z-[2] w-[min(380px,92%)]">
              <TransferWidget />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
