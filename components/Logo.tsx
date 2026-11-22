import { cn } from "@/lib/utils";

export function LogoMark({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "grid h-7 w-7 place-items-center rounded-[9px_9px_9px_3px] text-[15px] font-bold transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110",
        inverted ? "bg-white text-primary" : "bg-primary text-white",
        className,
      )}
    >
      F
    </span>
  );
}

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <a
      href="#top"
      aria-label="FXORA home"
      className={cn("group flex items-center gap-[9px] text-[21px] font-bold tracking-[-.02em]", inverted && "text-white", className)}
    >
      <LogoMark inverted={inverted} />
      FXORA
    </a>
  );
}
