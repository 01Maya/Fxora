"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { BASE_RATES, type Rates } from "@/lib/data";

const RatesContext = createContext<Rates>(BASE_RATES);

/** Simulates a live feed: the INR rate drifts a little every few seconds. */
export function RatesProvider({ children }: { children: ReactNode }) {
  const [rates, setRates] = useState<Rates>(BASE_RATES);

  useEffect(() => {
    const id = setInterval(() => {
      setRates((r) => ({ ...r, INR: +(83.5 + (Math.random() - 0.5) * 0.3).toFixed(3) }));
    }, 3500);
    return () => clearInterval(id);
  }, []);

  return <RatesContext.Provider value={rates}>{children}</RatesContext.Provider>;
}

export const useRates = () => useContext(RatesContext);
