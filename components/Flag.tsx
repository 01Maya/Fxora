import { cn } from "@/lib/utils";

export function Flag({ code, className }: { code: string; className?: string }) {
  return (
    <span
      className={cn(
        "grid h-[30px] w-[30px] flex-none place-items-center rounded-full bg-primary text-[10px] font-bold text-white",
        className,
      )}
    >
      {code}
    </span>
  );
}
