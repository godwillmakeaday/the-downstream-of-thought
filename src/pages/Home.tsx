import { Link } from "react-router-dom";
import { FutureEssayCard } from "../components/FutureEssayCard";
import { HeroSection } from "../components/HeroSection";
import { ManifestoSection } from "../components/ManifestoSection";
import { ModelTimeline } from "../components/ModelTimeline";
import { QuoteBlock } from "../components/QuoteBlock";
import { SectionDivider } from "../components/SectionDivider";
import { WatershedVisual } from "../components/WatershedVisual";
import { futureEssays } from "../data";

export function Home() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <ModelTimeline preview />

      <section className="relative bg-cream">
        <div className="mx-auto grid max-w-[1500px] md:grid-cols-2">
          <div className="flex min-h-[620px] flex-col justify-between border-r border-ink/20 px-5 py-20 md:px-10 md:py-28">
            <SectionDivider number="03">The crossing</SectionDivider>
            <div>
              <h2 className="font-display text-6xl leading-[.95] tracking-tight md:text-8xl">
                The source is never the whole story.
              </h2>
              <p className="mt-8 max-w-lg font-body text-lg leading-relaxed text-ink/60">
                Ideas pass through slogans, policies, procedures, and instruments. Every translation
                can preserve a thought, or quietly replace it.
              </p>
            </div>
            <Link to="/crossing" className="button-outline w-fit">Enter the crossing</Link>
          </div>
          <div className="min-h-[620px]">
            <QuoteBlock quote="The danger is not only in the source." accent="It is in the crossing." />
          </div>
        </div>
      </section>

      <section className="bg-navy text-paper">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
          <div className="grid gap-16 md:grid-cols-[.7fr_1.3fr]">
            <div>
              <SectionDivider number="04" light>The watershed</SectionDivider>
              <h2 className="mt-8 font-display text-6xl leading-none tracking-tight md:text-8xl">
                The world returns as thought.
              </h2>
              <p className="mt-8 max-w-lg font-body text-lg leading-relaxed text-paper/60">
                Institutions teach before they argue. Their repeated forms become the common sense
                from which future philosophy begins.
              </p>
              <Link to="/watershed" className="button-outline mt-10 inline-flex border-paper text-paper hover:bg-paper hover:text-ink">
                Follow the return current
              </Link>
            </div>
            <div className="self-end">
              <WatershedVisual compact />
              <p className="mt-10 font-display text-4xl italic leading-tight text-gold md:text-6xl">
                What falls as institution rises again as common sense.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
        <div className="grid gap-14 md:grid-cols-[.75fr_1.25fr]">
          <div>
            <SectionDivider number="05">Enter the upstream chamber</SectionDivider>
            <h2 className="mt-8 font-display text-6xl leading-none tracking-tight md:text-8xl">
              Work before it becomes a world.
            </h2>
            <p className="mt-7 max-w-md font-body text-lg leading-relaxed text-ink/60">
              A working room for unfinished recognition, where reflections become language and
              language acquires enough integrity to travel.
            </p>
            <Link to="/upstream-chamber" className="button-solid mt-10 inline-flex">Enter the chamber</Link>
          </div>
          <div className="border-t border-ink/30">
            {futureEssays.map((essay) => <FutureEssayCard key={essay.title} {...essay} />)}
          </div>
        </div>
      </section>
    </>
  );
}
