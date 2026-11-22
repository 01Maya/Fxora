"use client";

import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/Reveal";
import { BASE_RATES, STATS, TICKER_PAIRS } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import { useRates } from "@/components/RatesProvider";
import { cn, nf } from "@/lib/utils";

function Counter({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min((t - t0) / 1800, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  return (
    <b className="block text-[clamp(34px,5vw,54px)] font-medium tracking-[-.03em] tabular-nums">
      {n}
      {suffix}
    </b>
  );
}

interface TickerItem {
  pair: string;
  value: string;
  up: boolean;
  change: string;
}

const initialTickerItems: TickerItem[] = TICKER_PAIRS.map(([a, b]) => ({
  pair: `${a}/${b}`,
  value: nf(BASE_RATES[b] / BASE_RATES[a], b === "INR" ? 2 : 4),
  up: true,
  change: "0.04%",
}));

function ExchangeTicker() {
  const rates = useRates();
  const ratesRef = useRef(rates);
  ratesRef.current = rates;
  const previous = useRef<Record<string, number>>({});
  const [items, setItems] = useState<TickerItem[]>(initialTickerItems);

  useEffect(() => {
    const build = () =>
      TICKER_PAIRS.map(([a, b]) => {
        const key = `${a}${b}`;
        const next = (ratesRef.current[b] / ratesRef.current[a]) * (1 + (Math.random() - 0.5) * 0.002);
        const prior = previous.current[key] ?? next;
        previous.current[key] = next;
        return {
          pair: `${a}/${b}`,
          value: nf(next, b === "INR" ? 2 : 4),
          up: next >= prior,
          change: `${((Math.abs(next - prior) / prior) * 100 + 0.04).toFixed(2)}%`,
        };
      });

    setItems(build());
    const interval = setInterval(() => setItems(build()), 3500);
    return () => clearInterval(interval);
  }, []);

  const row = (hidden: boolean) =>
    items.map((item) => (
      <span
        key={`${hidden}-${item.pair}`}
        aria-hidden={hidden}
        className="whitespace-nowrap text-[13px] font-semibold text-mut"
      >
        {item.pair} {item.value}{" "}
        <b className={cn("ml-1 font-semibold", item.up ? "text-[#2f8a4f]" : "text-[#c0504d]")}>
          {item.up ? "▲" : "▼"} {item.change}
        </b>
      </span>
    ));

  return (
    <div
      role="marquee"
      aria-label="Live exchange rates"
      className="group mt-[26px] overflow-hidden [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <div className="flex w-max animate-marquee gap-11 pr-11 group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);

  return (
    <>
      <div className="wrap">
        <Reveal>
          <div
            ref={ref}
            className="relative grid grid-cols-1 gap-7 overflow-hidden rounded-[22px] bg-primary px-5 py-[clamp(40px,6vw,70px)] text-center text-white sm:grid-cols-3 sm:gap-0"
          >
            <i className="pointer-events-none absolute -right-[60px] -top-[160px] size-[420px] animate-[spin_40s_linear_infinite] rounded-full border border-white/15" />
            <i className="pointer-events-none absolute -bottom-[140px] -left-[90px] size-[260px] animate-[spin_30s_linear_infinite_reverse] rounded-full border border-white/15" />
            {STATS.map((s) => (
              <div key={s.label} className="group relative transition-transform duration-[400ms] hover:-translate-y-1">
                <Counter value={s.value} suffix={s.suffix} start={inView} />
                <span className="text-[13px] opacity-70">{s.label}</span>
                <span className="mx-auto mt-3 block h-0.5 w-0 rounded bg-mint2 transition-[width] duration-[400ms] group-hover:w-[52px]" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="wrap">
        <ExchangeTicker />
      </div>
    </>
  );
}
