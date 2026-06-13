import { Link } from "react-router-dom";
import { SectionDivider } from "../components/SectionDivider";

export function NotFound() {
  return (
    <section className="bg-navy text-paper">
      <div className="mx-auto flex min-h-[calc(100vh-76px)] max-w-[1500px] flex-col justify-between px-5 py-16 md:px-10 md:py-24">
        <SectionDivider number="404" light>Outside the archive</SectionDivider>
        <div className="my-20">
          <p aria-hidden="true" className="font-display text-[clamp(5rem,18vw,15rem)] leading-[.7] tracking-[-.07em] text-paper/10">Absent</p>
          <h1 className="relative -mt-4 max-w-4xl font-display text-[clamp(4rem,9vw,9rem)] leading-[.85] tracking-[-.05em]">
            This thought has not yet acquired a form.
          </h1>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-8 border-t border-paper/20 pt-6">
          <p className="max-w-lg font-body text-lg leading-relaxed text-paper/60">
            The requested page is not present in this volume of the archive.
          </p>
          <Link to="/" className="button-outline border-paper text-paper hover:bg-paper hover:text-ink">
            Return to the source
          </Link>
        </div>
      </div>
    </section>
  );
}
