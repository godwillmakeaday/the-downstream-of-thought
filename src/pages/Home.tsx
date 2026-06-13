import { MappingTool } from "../components/MappingTool";
import { ProbabilityReport } from "../components/ProbabilityReport";
import { SectionDivider } from "../components/SectionDivider";
import { generateMappingReport } from "../mappingEngine";

const inputModes = [
  ["01", "Map a Thought", "Clarify an early idea, its hidden potential, and what would move it from reflection into evidence."],
  ["02", "Map a Vision", "Test a desired future against current resources, execution conditions, and plausible alternate forms."],
  ["03", "Map a Family Direction", "Examine how shared values could become routines, commitments, and a durable family culture."],
  ["04", "Map a Partnership", "Surface alignment, role, trust, and execution conditions before a partnership acquires consequence."],
];

const logic = ["Thought", "Conditions", "Possible Futures", "Probability Weight", "Gap", "Next Action"];

const sampleReport = generateMappingReport({
  type: "Institution/Business",
  mainIdea: "Build an independent institute for practical philosophy and civic formation.",
  currentResources: "A clear thesis, a small contributor network, and publishing experience.",
  constraints: "Limited operating capital and no established institutional partner.",
  timeHorizon: "3 years",
  desiredFuture: "A credible recurring program with a durable public archive.",
  uncertainty: "Whether an audience will convert into a committed constituency.",
  consistency: "High",
  networkSupport: "Medium",
  capitalResources: "Low",
  skillReadiness: "High",
});

export function Home() {
  return (
    <>
      <section className="probability-hero">
        <div className="probability-grid-lines" aria-hidden="true" />
        <div className="mx-auto flex min-h-[calc(100vh-76px)] max-w-[1500px] flex-col justify-between px-5 pb-10 pt-14 md:px-10 md:pb-14 md:pt-20">
          <div className="hero-topline flex items-start justify-between gap-6">
            <SectionDivider number="Mapping desk / 001" light>Conditional futures</SectionDivider>
            <p className="hidden text-right font-sans text-[9px] uppercase leading-loose tracking-[.2em] text-paper/55 md:block">
              Scenario mapping<br />Gap diagnosis<br />Decision intelligence
            </p>
          </div>
          <div className="relative z-10 my-16">
            <p className="kicker">The Downstream of Thought</p>
            <h1 className="probability-hero-title mt-7">
              Map the Downstream <i>of</i> a Thought.
            </h1>
            <p className="mt-10 max-w-3xl font-body text-xl leading-relaxed text-paper/70 md:text-2xl">
              A probabilistic mapping tool for thoughts, visions, relationships, family directions,
              and institutional futures.
            </p>
          </div>
          <div className="relative z-10 grid gap-8 border-t border-paper/20 pt-6 md:grid-cols-[1.2fr_.8fr] md:items-end">
            <p className="max-w-3xl font-display text-3xl italic leading-tight text-gold md:text-5xl">
              “The future is not predicted as fate; it is mapped as probability.”
            </p>
            <a href="#mapper" className="button-gold justify-self-start md:justify-self-end">Start mapping</a>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-[1500px] gap-14 px-5 py-20 md:grid-cols-[.65fr_1.35fr] md:px-10 md:py-32">
          <SectionDivider number="01">The premise</SectionDivider>
          <div>
            <h2 className="font-display text-6xl leading-[.9] tracking-tight md:text-8xl">Every thought has possible futures.</h2>
            <p className="mt-10 max-w-3xl font-body text-xl leading-relaxed text-ink/65">
              Some thoughts become businesses. Some become books. Some become families. Some become
              institutions. Some remain unfinished because the missing gap was never named. The
              Downstream of Thought helps you map possible outcomes, estimate likelihoods, and
              identify what would change the odds.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/20 bg-cream">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <SectionDivider number="02">Input modes</SectionDivider>
              <h2 className="mt-8 font-display text-5xl leading-none md:text-7xl">Choose the object of inquiry.</h2>
            </div>
            <p className="max-w-md font-body text-lg leading-relaxed text-ink/60">
              Different futures require different forms of evidence, commitment, and support.
            </p>
          </div>
          <div className="mode-grid mt-14">
            {inputModes.map(([number, title, text]) => (
              <article key={title} className="mode-card">
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mapping-logic-section">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-28">
          <SectionDivider number="03" light>The mapping engine</SectionDivider>
          <div className="logic-flow mt-14">
            {logic.map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-2xl font-body text-lg leading-relaxed text-paper/60">
            The engine does not declare what will happen. It converts present conditions into
            conditional scenario weights, then identifies the variables most capable of changing them.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
          <div className="mb-14 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <SectionDivider number="04">Report preview</SectionDivider>
              <h2 className="mt-8 font-display text-6xl leading-[.9] tracking-tight md:text-8xl">A brief, not a prophecy.</h2>
            </div>
            <p className="max-w-xl font-body text-lg leading-relaxed text-ink/60">
              Each report makes its assumptions visible: possible paths, estimated weights,
              probability changers, execution gaps, risks, and the best immediate move.
            </p>
          </div>
          <ProbabilityReport report={sampleReport} preview />
        </div>
      </section>

      <MappingTool />
    </>
  );
}
