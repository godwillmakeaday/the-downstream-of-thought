import { Link } from "react-router-dom";
import { ArrowIcon } from "./Layout";
import { SectionDivider } from "./SectionDivider";

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-76px)]">
      <div className="absolute inset-y-0 left-[7%] hidden w-px bg-ink/10 md:block" />
      <div className="absolute inset-y-0 right-[7%] hidden w-px bg-ink/10 md:block" />
      <div className="mx-auto flex min-h-[calc(100vh-76px)] max-w-[1500px] flex-col justify-between px-5 pb-8 pt-12 md:px-10 md:pb-12 md:pt-20">
        <div className="flex justify-between">
          <SectionDivider number="Vol. I">An intellectual atlas</SectionDivider>
          <p className="hidden text-right font-sans text-[9px] uppercase leading-relaxed tracking-[.22em] text-ink/60 md:block">
            Tracing the passage
            <br />
            from premise to world
          </p>
        </div>

        <div className="py-16 md:py-20">
          <p className="mb-5 font-display text-2xl italic text-gold md:text-3xl">Every civilization was once a thought.</p>
          <h1 className="hero-title max-w-[1300px] font-display text-[clamp(5.2rem,14vw,13.5rem)] font-medium leading-[.72] tracking-[-.075em]">
            The
            <span className="hero-title-middle block pl-[11vw]">Downstream</span>
            <span className="block text-right"><i className="font-normal">of</i> Thought</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-ink/25 pt-5 md:grid-cols-[1fr_1.5fr_1fr] md:items-end">
          <p className="font-sans text-[10px] uppercase leading-relaxed tracking-[.2em] text-ink/55">
            Philosophy / institutions
            <br />
            civilization / return
          </p>
          <div>
            <p className="home-subtitle font-body text-xl leading-snug md:text-2xl">
              How philosophy descends into the world, and how the world climbs back into thought.
            </p>
            <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-ink/55">
              An inquiry into what ideas become after they leave the mind: language, systems,
              institutions, habits, and the inherited premises of the next thinker.
            </p>
          </div>
          <Link to="/essay" className="group flex items-center justify-between border-b border-ink pb-2 font-sans text-[10px] uppercase tracking-[.2em]">
            Read the opening essay
            <span className="transition-transform group-hover:translate-x-2"><ArrowIcon /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
