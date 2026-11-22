"use client";

import { Fragment, type CSSProperties } from "react";

import { useInView } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const SIZES = {
  h1: "text-[clamp(36px,5.2vw,58px)] font-semibold leading-[1.12] tracking-[-.03em]",
  h2: "text-[clamp(28px,3.6vw,40px)] font-semibold leading-[1.12] tracking-[-.03em]",
};

/** Heading whose words slide up one by one when it enters the viewport. */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLHeadingElement>(0.3);
  return (
    <Tag ref={ref} aria-label={text} className={cn("sp [overflow-wrap:break-word]", SIZES[Tag], inView && "in", className)}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="w" aria-hidden>
            <span style={{ "--i": i } as CSSProperties}>{word}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
