"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowLeftRight } from "lucide-react";
import { toast } from "sonner";

import { useRates } from "@/components/RatesProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CURRENCIES, SYMBOLS, type CurrencyCode } from "@/lib/data";
import { burst, flyCoin } from "@/lib/effects";
import { cn, nf, parseAmount } from "@/lib/utils";

export interface Quote {
  code: CurrencyCode;
  received: string;
}

function Lbl({ htmlFor, children }: { htmlFor?: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1 block text-[11px] font-medium tracking-[.03em] text-mut">
      {children}
    </label>
  );
}

function Field({ children, muted, className }: { children: ReactNode; muted?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-[10px] border border-line px-2.5 py-2 transition focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/10",
        muted ? "bg-soft" : "bg-white",
        className,
      )}
    >
      {children}
    </div>
  );
}

const selectClass = "cursor-pointer bg-transparent text-[13px] font-semibold outline-none";

/** Live currency calculator used in the hero and the final CTA. */
export function TransferWidget({ className, onQuote }: { className?: string; onQuote?: (q: Quote) => void }) {
  const rates = useRates();
  const id = useId();
  const [from, setFrom] = useState<CurrencyCode>("USD");
  const [to, setTo] = useState<CurrencyCode>("INR");
  const [amount, setAmount] = useState("1,000.00");
  const [pop, setPop] = useState(false);
  const fromRef = useRef<HTMLSelectElement>(null);
  const gotRef = useRef<HTMLDivElement>(null);

  const value = parseAmount(amount);
  const sameCurrency = from === to;
  const fee = sameCurrency ? 0 : value ? value * 0.006 + 0.4 * rates[from] : 0;
  const net = Math.max(value - fee, 0);
  const rate = sameCurrency ? 1 : rates[to] / rates[from];
  const received = `${SYMBOLS[to]}${nf(net * rate, to === "INR" ? 0 : 2)}`;

  useEffect(() => {
    onQuote?.({ code: to, received });
  }, [to, received, onQuote]);

  const send = () => {
    if (value <= 0) {
      toast("Enter an amount to send");
      return;
    }
    toast(`Transfer queued: ${SYMBOLS[from]}${nf(value)} → ${received} (demo)`);
    if (fromRef.current && gotRef.current) {
      flyCoin(
        fromRef.current.getBoundingClientRect(),
        gotRef.current.getBoundingClientRect(),
        SYMBOLS[from].trim()[0],
        (x, y) => {
          burst(x, y);
          setPop(true);
          setTimeout(() => setPop(false), 700);
        },
      );
    }
  };

  return (
    <div
      className={cn(
        "w-full rounded-[18px] bg-white p-4 shadow-[0_24px_50px_-22px_rgba(31,79,76,.45),0_8px_0_-2px_#cfe5ca]",
        className,
      )}
    >
      <Lbl htmlFor={`${id}-amt`}>YOU SEND</Lbl>
      <Field>
        <select
          ref={fromRef}
          aria-label="Currency you send"
          value={from}
          onChange={(e) => setFrom(e.target.value as CurrencyCode)}
          className={selectClass}
        >
          {CURRENCIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <Input
          id={`${id}-amt`}
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value.replace(/[^\d.,]/g, ""))}
          onBlur={() => setAmount(nf(parseAmount(amount)))}
          className="h-auto min-w-0 flex-1 border-0 bg-transparent p-0 text-right text-sm font-semibold shadow-none focus-visible:ring-0"
        />
      </Field>

      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-[1.3fr_1fr]">
        <div>
          <Lbl>RECIPIENT GETS</Lbl>
          <Field muted className={cn(pop && "animate-popf")}>
            <div ref={gotRef} className="flex min-w-0 flex-1 items-center gap-2">
              <select
                aria-label="Currency recipient gets"
                value={to}
                onChange={(e) => setTo(e.target.value as CurrencyCode)}
                className={selectClass}
              >
                {CURRENCIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                readOnly
                aria-label="Recipient gets"
                value={received}
                className="min-w-0 flex-1 bg-transparent text-right text-sm font-semibold outline-none"
              />
            </div>
          </Field>
        </div>
        <div>
          <Lbl>TRANSFER FEE</Lbl>
          <Field muted>
            <span className="text-[13px] font-semibold">
              {SYMBOLS[from]}
              {nf(fee)}
            </span>
          </Field>
        </div>
      </div>

      <p className="my-2.5 text-[11.5px] text-mut">
        1 {from} = {nf(rate, 4)} {to} · <span className="text-primary underline">Mid-market rate, no markup</span>
      </p>

      <div className="flex gap-2">
        <Button
          type="button"
          size="icon"
          aria-label="Swap currencies"
          title="Swap currencies"
          className="flex-none hover:rotate-180 [&_svg]:size-[18px]"
          onClick={() => {
            setFrom(to);
            setTo(from);
          }}
        >
          <ArrowLeftRight />
        </Button>
        <Button type="button" className="flex-1 rounded-[9px] py-[11px] text-[13px]" onClick={send}>
          Send
        </Button>
      </div>
    </div>
  );
}
