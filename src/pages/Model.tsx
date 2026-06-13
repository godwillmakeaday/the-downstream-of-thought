import { ModelTimeline } from "../components/ModelTimeline";
import { PageIntro, SectionLabel } from "../components/Layout";

export function Model() {
  return (
    <>
      <PageIntro
        kicker="The complete model / nine movements"
        title={<>The anatomy <i className="font-normal text-gold">of</i> consequence.</>}
        text="An idea does not simply influence the world. It changes form as it moves, and each new form changes what the idea is able to do."
      />

      <section className="bg-navy px-5 py-20 text-paper md:px-10 md:py-28">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel no="The watershed" light>Descent and return</SectionLabel>
          <div className="mt-14">
            <ModelTimeline />
          </div>
        </div>
      </section>

      <section className="border-t border-ink/20 bg-cream">
        <div className="mx-auto grid max-w-[1500px] gap-16 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <h2 className="font-display text-6xl leading-none tracking-tight md:text-8xl">
            Not a river.
            <br />
            <i className="font-normal text-gold">A watershed.</i>
          </h2>
          <div className="space-y-7 font-body text-xl leading-relaxed text-ink/70">
            <p>
              A river suggests a singular current with a visible source and destination. A watershed
              is a terrain of direction: it determines where many currents can go before any water
              begins to move.
            </p>
            <p>
              The model therefore asks two questions at once. What becomes of a thought as it moves
              outward? And what terrain has already determined the direction of the thought itself?
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
