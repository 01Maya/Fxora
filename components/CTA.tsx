"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Flag } from "@/components/Flag";
import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { TransferWidget, type Quote } from "@/components/TransferWidget";
import { Button } from "@/components/ui/button";

export function CTA() {
  const [quote, setQuote] = useState<Quote>({ code: "INR", received: "₹0" });

  return (
    <section id="cta" className="section pt-0">
      <div className="wrap">
        <Reveal>
          <div className="relative grid items-center gap-8 overflow-hidden rounded-[22px] bg-mint p-5 xs:p-7 sm:p-[clamp(30px,5vw,64px)] lg:grid-cols-2 lg:gap-10">
            <i className="pointer-events-none absolute -right-[60px] -top-[240px] size-[500px] animate-[spin_50s_linear_infinite] rounded-full border border-primary/20" />

            <div className="relative">
              <SplitText text="Join millions of people who already trust us." />
              <p className="lead">
                Enjoy easy and fast international money transfers that save you money wherever you want to use it.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 max-[480px]:[&>button]:basis-full">
                <Button onClick={() => toast("Account opening is a demo — no backend connected.")}>Open Account</Button>
                <Button variant="white" onClick={() => toast("Demo booked! (Not really — this is a demo.)")}>
                  Book a Demo
                </Button>
              </div>
            </div>

            <div className="relative pb-11">
              <TransferWidget className="mx-auto max-w-[400px] lg:ml-auto lg:mr-0" onQuote={setQuote} />
              <div className="absolute inset-x-0 bottom-0 z-[3] flex items-center gap-2.5 rounded-[14px] bg-white px-3 py-[11px] text-sm font-semibold shadow-[0_18px_34px_-16px_rgba(0,0,0,.3)] sm:-left-1.5 sm:right-auto sm:gap-3 sm:px-4">
                <Flag code={quote.code.slice(0, 2)} className="size-[26px] text-[9px]" />
                <span className="grid leading-[1.3]">
                  <b className="text-[13.5px]">Recipient gets</b>
                  <small className="text-[11.5px] font-medium text-mut">Arrives today</small>
                </span>
                <span className="whitespace-nowrap text-sm tabular-nums text-primary">+ {quote.received}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
