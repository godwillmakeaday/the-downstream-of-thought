import { PageIntro, SectionLabel } from "../components/Layout";
import { QuoteBlock } from "../components/QuoteBlock";

const mutations = [
  ["Slogan", "The idea becomes memorable by becoming smaller. Compression grants reach while concealing qualification."],
  ["Policy", "The idea becomes a decision rule. Ambiguity is exchanged for consistency, jurisdiction, and force."],
  ["Bureaucracy", "The idea becomes procedure. Its purpose is carried by roles that may never encounter its source."],
  ["Instrument", "The idea becomes useful to powers it did not imagine. Success is measured by ends foreign to its premise."],
];

export function Crossing() {
  return (
    <>
      <PageIntro
        dark
        kicker="Field note / the dangerous middle"
        title={<>The <i className="font-normal text-gold">Crossing</i></>}
        text="Between an idea's source and its consequence lies a field of translation. This field is where integrity is tested, power enters, and unintended worlds begin."
      />
      <section className="min-h-[620px] bg-ink">
        <QuoteBlock quote="The danger is not only in the source." accent="It is in the crossing." large />
      </section>
      <section className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
        <SectionLabel no="Four mutations">What the idea becomes</SectionLabel>
        <div className="mt-16">
          {mutations.map(([title, text], index) => (
            <article key={title} className="grid gap-5 border-t border-ink/20 py-9 md:grid-cols-[80px_.7fr_1.3fr] md:items-baseline md:py-12">
              <span className="font-display text-xl italic text-gold">0{index + 1}</span>
              <h2 className="font-display text-5xl md:text-7xl">{title}</h2>
              <p className="max-w-2xl font-body text-lg leading-relaxed text-ink/65 md:text-xl">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-gold">
        <div className="mx-auto grid max-w-[1500px] gap-14 px-5 py-20 md:grid-cols-2 md:px-10 md:py-28">
          <h2 className="font-display text-6xl leading-none tracking-tight md:text-8xl">The ethics of the channel</h2>
          <div className="space-y-7 font-body text-xl leading-relaxed text-ink/75">
            <p>Integrity does not mean that an idea remains unchanged. Any thought that enters the world must submit to translation. Integrity means that its transformations can still answer to the question that made them necessary.</p>
            <p>A good channel does more than carry force downstream. It carries consequence back upstream, allowing institutions to correct frameworks and frameworks to revise thought.</p>
          </div>
        </div>
      </section>
    </>
  );
}
