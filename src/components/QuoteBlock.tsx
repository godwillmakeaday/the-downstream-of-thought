export function QuoteBlock({
  quote,
  accent,
  large = false,
}: {
  quote: string;
  accent?: string;
  large?: boolean;
}) {
  return (
    <div className="relative flex h-full items-center overflow-hidden bg-ink px-7 py-20 text-paper md:px-16">
      <div className={`crossing-rings ${large ? "large" : ""}`} />
      <blockquote className={`relative z-10 max-w-5xl font-display italic leading-[1.02] ${large ? "text-[clamp(3.5rem,8vw,8rem)]" : "text-5xl md:text-7xl"}`}>
        &ldquo;{quote} {accent && <span className="text-gold">{accent}</span>}&rdquo;
      </blockquote>
    </div>
  );
}
