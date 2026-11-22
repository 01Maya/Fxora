export function SectionTag({ children }: { children: string }) {
  return (
    <span className="mb-[18px] inline-block rounded-md bg-mint px-[11px] py-[5px] text-[11px] font-semibold tracking-[.08em] text-primary">
      {children}
    </span>
  );
}
