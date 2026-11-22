"use client";

import type { CSSProperties, ReactNode } from "react";

import { useInView } from "@/lib/hooks";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger step (×110ms). */
  delay?: number;
  from?: "up" | "l" | "r";
}

/** Fade + slide-in wrapper triggered when scrolled into view. */
export function Reveal({ children, className, delay = 0, from = "up" }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ "--d": delay } as CSSProperties}
      className={cn("rv", from === "l" && "rv-l", from === "r" && "rv-r", inView && "in", className)}
    >
      {children}
    </div>
  );
}
