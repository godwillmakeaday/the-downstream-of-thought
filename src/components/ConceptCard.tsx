export function ConceptCard({
  number,
  title,
  text,
  label,
  featured = false,
}: {
  number: string;
  title: string;
  text: string;
  label?: string;
  featured?: boolean;
}) {
  return (
    <article className={`concept-card group ${featured ? "bg-gold text-ink" : ""}`}>
      <div className="flex items-start justify-between gap-4">
        <span className={`font-display text-2xl italic ${featured ? "text-ink" : "text-gold"}`}>{number}</span>
        {label && <span className="font-sans text-[8px] uppercase tracking-[.2em] opacity-60">{label}</span>}
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
