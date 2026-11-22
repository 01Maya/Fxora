import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** en-US number formatter with fixed decimals. */
export function nf(n: number, decimals = 2) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Parses "1,000.50" → 1000.5 (returns 0 for invalid input). */
export function parseAmount(value: string) {
  return parseFloat(value.replace(/,/g, "")) || 0;
}
