import { PageIntro, SectionLabel } from "../components/Layout";
import { WatershedVisual } from "../components/WatershedVisual";

const institutions = [
  ["School", "manufactures the felt shape of knowledge"],
  ["Market", "manufactures the felt shape of value"],
  ["Court", "manufactures the felt shape of responsibility"],
  ["Platform", "manufactures the felt shape of attention"],
];

export function Watershed() {
  return (
    <>
      <PageIntro
        kicker="Field note / the return current"
        title={<>The <i className="font-normal text-gold">Watershed</i></>}
        text="Institutions do not merely execute the thoughts of the past. They construct the imaginative terrain from which the thoughts of the future will emerge."
      />
      <section className="bg-navy px-5 py-20 text-paper md:px-10 md:py-32">
        <div className="mx-auto max-w-[1500px]">
          <WatershedVisual compact />
          <p className="mx-auto mt-24 max-w-5xl text-center font-display text-[clamp(3.4rem,7vw,7rem)] leading-[.95] tracking-tight">
            &ldquo;What falls as institution rises again as <i className="font-normal text-gold">common sense.</i>&rdquo;
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
        <SectionLabel no="04 sites">Where assumptions are made</SectionLabel>
        <div className="mt-16 grid border-l border-t border-ink/20 md:grid-cols-2">
          {institutions.map(([title, text], index) => (
            <article className="watershed-card" key={title}>
              <span>0{index + 1}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-ink/20 bg-cream">
        <div className="mx-auto grid max-w-[1500px] md:grid-cols-3">
          {["Institutions teach", "Repetition naturalizes", "Assumption thinks"].map((item, index) => (
            <div key={item} className={`px-5 py-14 md:px-10 md:py-24 ${index ? "border-t border-ink/20 md:border-l md:border-t-0" : ""}`}>
              <span className="font-display text-xl italic text-gold">0{index + 1}</span>
              <p className="mt-10 font-display text-4xl leading-tight md:text-5xl">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
