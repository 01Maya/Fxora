"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { Flag } from "@/components/Flag";
import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { SplitText } from "@/components/SplitText";
import { Button } from "@/components/ui/button";
import { PAYMENT_DETAILS } from "@/lib/data";
import { burst } from "@/lib/effects";

export function PaymentsSection() {
  const [status, setStatus] = useState("");
  const [recent, setRecent] = useState("− $50.00");

  return (
    <section className="section pt-0">
      <div className="wrap grid items-center gap-[clamp(30px,6vw,90px)] lg:grid-cols-2">
        <Reveal from="l">
          <SectionTag>PAYMENTS</SectionTag>
          <SplitText text="Sending money, easy by default." />
          <p className="lead">
            Moving money shouldn’t take more than a few taps. Transfers are always easy between friends, family and
            businesses.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#cta">
                Learn More <ArrowUpRight />
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal from="r" className="max-lg:order-2">
          <div className="relative grid gap-3.5 p-5 sm:block sm:min-h-[460px] sm:p-0">
            <div className="absolute inset-0 rounded-[22px] bg-primary sm:left-auto sm:w-[78%]" />

            <div className="relative z-[2] w-full rounded-[18px] bg-white p-5 shadow-[0_20px_40px_-24px_rgba(0,0,0,.4)] sm:absolute sm:left-0 sm:top-7 sm:w-[66%] sm:max-w-[400px]">
              <div className="mb-3.5 flex items-center gap-3">
                <span className="grid size-10 flex-none place-items-center rounded-full bg-mint text-[13px] font-bold text-primary">
                  EW
                </span>
                <span>
                  <small className="block text-xs text-mut">Send to</small>
                  <b className="text-sm">Emma Wilson</b>
                </span>
              </div>
              <h4 className="mb-3.5 text-[30px] font-semibold tracking-[-.03em]">€750.00</h4>
              <dl className="mb-4 border-t border-line">
                {PAYMENT_DETAILS.map((d) => (
                  <div key={d.label} className="flex justify-between gap-3 border-b border-line py-2.5 text-[13px]">
                    <dt className="text-mut">{d.label}</dt>
                    <dd className="font-semibold">{d.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 py-3 text-[13.5px]"
                  onClick={() => {
                    setStatus("✕ Payment rejected — nothing was sent");
                    setRecent("− $0.00");
                  }}
                >
                  Reject
                </Button>
                <Button
                  className="flex-1 py-3 text-[13.5px]"
                  onClick={(e) => {
                    setStatus("✓ €750.00 approved and on its way to Emma");
                    setRecent("− €750.00");
                    const r = e.currentTarget.getBoundingClientRect();
                    burst(r.left + r.width / 2, r.top);
                  }}
                >
                  Approve
                </Button>
              </div>
              <p aria-live="polite" className="mt-2.5 min-h-5 text-[11.5px] font-semibold text-primary">
                {status}
              </p>
            </div>

            <div className="relative z-[3] flex w-[min(100%,270px)] animate-float items-center gap-3 justify-self-end rounded-[14px] bg-white px-[18px] py-3.5 font-semibold shadow-[0_14px_30px_-18px_rgba(0,0,0,.28)] sm:absolute sm:bottom-7 sm:right-0 sm:w-[min(250px,60%)]">
              <Flag code="PY" className="bg-[#e8872b]" />
              <span className="grid min-w-0 flex-1 leading-[1.3]">
                <b className="text-[13.5px]">Card payment</b>
                <small className="text-[11.5px] font-medium text-mut">Today, 9:41 AM</small>
              </span>
              <span className="whitespace-nowrap text-sm tabular-nums text-primary">{recent}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
