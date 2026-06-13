import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-16 md:grid-cols-[1.4fr_.6fr] md:px-10 md:py-24">
        <div>
          <BrandMark light />
          <p className="mt-7 max-w-xl font-display text-3xl leading-tight md:text-5xl">
            Map possible futures. Name what changes the odds.
          </p>
        </div>
        <div className="flex flex-col justify-end gap-5 font-sans text-[10px] uppercase tracking-[.22em] text-paper/55">
          <p>Probabilistic scenario mapping</p>
          <p>Decision intelligence / gap diagnosis</p>
          <p className="mt-4 text-gold">Conditional futures, not certainty claims.</p>
        </div>
      </div>
      <div className="border-t border-paper/10 px-5 py-5 text-center font-sans text-[9px] uppercase tracking-[.2em] text-paper/55">
        Copyright The Downstream of Thought / Vol. I
      </div>
    </footer>
  );
}
