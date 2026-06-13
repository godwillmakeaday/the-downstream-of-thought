import { Link } from "react-router-dom";
import { stages } from "../data";
import { ConceptCard } from "./ConceptCard";
import { SectionDivider } from "./SectionDivider";
import { WatershedVisual } from "./WatershedVisual";

export function ModelTimeline({ preview = false }: { preview?: boolean }) {
  if (!preview) {
    return (
      <div>
        <WatershedVisual />
        <div className="mt-16 grid border-l border-t border-ink/20 md:grid-cols-3">
          {stages.map((stage, index) => (
            <ConceptCard
              key={stage.title}
              number={stage.no}
              title={stage.title}
              text={stage.text}
              label={index < 6 ? "Descent" : "Return"}
              featured={index === 5}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
        <div className="mb-16 flex items-end justify-between">
          <div>
            <SectionDivider number="02">The descent</SectionDivider>
            <h2 className="mt-7 font-display text-6xl leading-none tracking-tight md:text-8xl">A recursive descent.</h2>
          </div>
          <Link to="/model" className="hidden font-sans text-[10px] uppercase tracking-[.2em] underline underline-offset-8 md:block">
            Explore the complete model
          </Link>
        </div>
        <WatershedVisual />
      </section>

      <section className="border-y border-ink/20">
        <div className="mx-auto max-w-[1500px] px-5 md:px-10">
          <div className="grid border-l border-ink/20 md:grid-cols-3">
            {stages.slice(0, 3).map((stage) => (
              <ConceptCard key={stage.title} number={stage.no} title={stage.title} text={stage.text} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
