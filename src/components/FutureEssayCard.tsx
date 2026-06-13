import { Link } from "react-router-dom";

export function FutureEssayCard({
  index,
  title,
  note,
}: {
  index: string;
  title: string;
  note?: string;
}) {
  return (
    <Link to="/upstream-chamber" className="group grid grid-cols-[28px_1fr] items-center gap-3 border-b border-ink/20 py-6 sm:grid-cols-[35px_1fr_auto]">
      <span className="font-display text-lg italic text-gold">{index}</span>
      <span>
        <span className="block font-display text-2xl transition-transform group-hover:translate-x-2 md:text-3xl">{title}</span>
        {note && <span className="mt-2 block font-body text-sm text-ink/50">{note}</span>}
      </span>
      <span className="col-start-2 font-sans text-[8px] uppercase tracking-[.2em] text-ink/50 sm:col-start-auto">Forthcoming</span>
    </Link>
  );
}
