export function SectionDivider({
  number,
  children,
  light = false,
}: {
  number: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`flex items-center gap-4 font-sans text-[10px] uppercase tracking-[.25em] ${light ? "text-paper/55" : "text-ink/55"}`}>
      <span className="text-gold">{number}</span>
      <span className={`h-px w-10 ${light ? "bg-paper/30" : "bg-ink/30"}`} />
      <span>{children}</span>
    </div>
  );
}
