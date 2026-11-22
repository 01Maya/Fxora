import { ArrowUpRight } from "lucide-react";

import { Flag } from "@/components/Flag";
import { Reveal } from "@/components/Reveal";
import { SectionTag } from "@/components/SectionTag";
import { SplitText } from "@/components/SplitText";
import { Button } from "@/components/ui/button";
import { WALLET_CARDS } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CurrencySection() {
  return (
    <section id="currency" className="section">
      <div className="wrap grid items-center gap-[clamp(30px,6vw,90px)] lg:grid-cols-2">
        <Reveal from="l" className="max-lg:order-2">
          <div className="relative flex min-h-[320px] flex-col justify-center gap-4 rounded-[22px] bg-mint px-[18px] pb-7 pt-[60px] sm:min-h-[360px] sm:px-7 sm:pb-9 sm:pt-16">
            <div className="absolute left-6 top-[22px] flex items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 text-[11.5px] font-semibold text-primary">
              <i className="size-[7px] animate-dot rounded-full bg-[#2f8a4f]" />
              Live mid-market rates
            </div>
            {WALLET_CARDS.map((c) => (
              <div
                key={c.code}
                className={cn(
                  "flex w-[min(100%,320px)] animate-float items-center gap-3 rounded-[14px] bg-white px-[18px] py-3.5 font-semibold shadow-[0_14px_30px_-18px_rgba(0,0,0,.28)]",
                  c.className,
                )}
              >
                <Flag code={c.code} />
                <span className="grid min-w-0 flex-1 leading-[1.3]">
                  <b className="text-[13.5px]">{c.name}</b>
                  <small className="text-[11.5px] font-medium text-mut">{c.sub}</small>
                </span>
                <span className="whitespace-nowrap text-sm tabular-nums text-primary">{c.amount}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal from="r">
          <SectionTag>CURRENCY</SectionTag>
          <SplitText text="Hold and send money in 190+ currencies." />
          <p className="lead">
            Create an account and manage your currency in seconds. Get transparent exchange details before every transfer.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#features">
                Learn More <ArrowUpRight />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
