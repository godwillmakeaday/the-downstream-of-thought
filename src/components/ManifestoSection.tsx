import { SectionDivider } from "./SectionDivider";

export function ManifestoSection() {
  return (
    <section className="bg-navy text-paper">
      <div className="mx-auto grid max-w-[1500px] gap-16 px-5 py-20 md:grid-cols-[.7fr_1.3fr] md:px-10 md:py-32">
        <SectionDivider number="01" light>The central claim</SectionDivider>
        <div>
          <h2 className="font-display text-[clamp(2.8rem,5.4vw,6rem)] leading-[.98] tracking-[-.035em]">
            Philosophy does not end in thinking.{" "}
            <span className="text-paper/55">
              It descends into language, diagnosis, frameworks, applications, institutions, and civilization.
            </span>
          </h2>
          <p className="mt-10 max-w-2xl border-l border-gold pl-6 font-body text-lg leading-relaxed text-paper/65">
            But the descent is not one-way. Institutions also rise back into thought by shaping culture,
            assumptions, and common sense.
          </p>
        </div>
      </div>
    </section>
  );
}
