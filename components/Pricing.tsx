"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { SplitText } from "@/components/SplitText";
import { Button } from "@/components/ui/button";
import { BUSINESS_FEATURES, PRICES } from "@/lib/data";
import { useTween } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const price = useTween(yearly ? PRICES.businessYearly : PRICES.businessMonthly);

  return (
    <section id="pricing" className="section pt-0">
      <div className="wrap">
        <Reveal className="text-center">
          <SectionTag>PRICING</SectionTag>
          <SplitText text="Plans for every budget." />
          <p className="lead mx-auto">
            Whether you’re a small business or a large corporation, we have a plan that’s right for you.
          </p>
          <div role="group" aria-label="Billing period" className="mt-[22px] inline-flex max-w-full rounded-full border border-line bg-soft p-1">
            {[
              { label: "Monthly", y: false },
              { label: "Yearly · save 20%", y: true },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={yearly === o.y}
                onClick={() => setYearly(o.y)}
                className={cn(
                  "rounded-full px-3 py-2 text-[12.5px] font-semibold transition-all duration-300 xs:px-[18px]",
                  yearly === o.y ? "bg-primary text-white" : "text-mut hover:opacity-85",
                )}
              >
                {o.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-11 grid items-stretch gap-5 lg:grid-cols-[1fr_1.7fr]">
          <Reveal from="l" className="h-full">
            <div className="flex h-full flex-col rounded-[22px] border border-line bg-white p-[30px] shadow-[0_20px_40px_-24px_rgba(31,79,76,.4),0_8px_0_-2px_#cfe5ca] transition duration-[400ms] hover:-translate-y-1 hover:border-mint2">
              <h3 className="text-xl font-semibold">Personal</h3>
              <p className="mb-[22px] mt-2.5 max-w-[30ch] text-[12.5px] opacity-70">
                Built-in budgeting and get more from your money with our standard account.
              </p>
              <div className="mb-[22px] text-[38px] font-semibold tracking-[-.03em]">
                $0 <small className="text-[13px] font-normal opacity-65">/ month</small>
              </div>
              <Button className="mt-auto" asChild>
                <a href="#cta">Try for Free</a>
              </Button>
            </div>
          </Reveal>

          <Reveal from="r" className="h-full">
            <div className="grid h-full gap-6 rounded-[22px] bg-primary p-[30px] text-white transition duration-[400ms] hover:-translate-y-1 sm:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold">Business</h3>
                <p className="mb-[22px] mt-2.5 max-w-[30ch] text-[12.5px] opacity-70">
                  Give your everyday finances a boost. Get more out of your money for less.
                </p>
                <div className="mb-[22px] text-[38px] font-semibold tracking-[-.03em]">
                  ${price}{" "}
                  <small className="text-[13px] font-normal opacity-65">
                    {yearly ? "/ month, billed yearly" : "/ month"}
                  </small>
                </div>
                <Button variant="white" className="w-full" asChild>
                  <a href="#cta">Get Started</a>
                </Button>
              </div>
              <div className="content-start pt-1.5">
                <span className="mb-1.5 block text-[10px] tracking-[.08em] opacity-60">FEATURES</span>
                <ul className="grid gap-3.5 text-[13px]">
                  {BUSINESS_FEATURES.map((f) => (
                    <li key={f} className="flex gap-2.5 transition-transform duration-300 hover:translate-x-1">
                      <Check className="draw-in mt-0.5 size-4 flex-none" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
