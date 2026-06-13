import { Link } from "react-router-dom";
import { EssayLayout } from "../components/EssayLayout";

const sections = [
  {
    id: "idea-and-world",
    title: "The distance between an idea and a world",
    body: [
      "Philosophy is often pictured at the moment of origin: a solitary mind, an impossible question, a sentence that changes the available shape of reality. This is the luminous scene. It is also incomplete. The consequential life of an idea begins after it has been thought.",
      "An insight that remains private may refine a life. An insight that enters language acquires another kind of destiny. It can now travel without its author. It can be repeated by people who do not share the experience that produced it. It can be sharpened, simplified, translated, weaponized, or made ordinary. The distance between a thought and a world is filled with these transformations.",
    ],
  },
  {
    id: "the-descent",
    title: "The descent",
    pullQuote: "At every stage, the idea gains force and loses freedom.",
    body: [
      "The passage is neither sudden nor clean. Insight becomes language. Language makes diagnosis possible: it names a wound, a contradiction, a hidden order. Diagnosis invites framework, because what has been named must be arranged. Framework reaches toward application. Application, repeated and defended, acquires institutional form.",
      "At every stage, the idea gains force and loses freedom. Words make insight communicable, but narrower. Frameworks make language actionable, but selective. Institutions make action durable, but resistant to revision. The descent is therefore not a fall from purity. It is the unavoidable price of consequence.",
    ],
  },
  {
    id: "the-crossing",
    title: "The crossing",
    pullQuote: "The crossing is the dangerous middle.",
    body: [
      "We are accustomed to judging ideas by their sources. We ask whether the premise is noble, the author sincere, the theory coherent. These questions matter. But history is crowded with benevolent premises that became coercive systems, and severe premises that produced unexpected forms of mercy.",
      "The crossing is the dangerous middle: the zone where an idea is interpreted by incentives, administered by strangers, encoded in procedure, and bent around the limits of existing power. Every application contains a theory of the original thought. Every bureaucracy is an argument, even when it has forgotten how to speak.",
    ],
  },
  {
    id: "repetition-and-architecture",
    title: "When repetition becomes architecture",
    body: [
      "An institution is an idea made repetitive. It is a memory that no longer depends on any single person remembering. Through rules, roles, schedules, budgets, credentials, and rituals, it preserves a pattern of judgment across time.",
      "This preservation is its achievement and its danger. An institution protects a thought from disappearance by protecting it from reconsideration. What began as an answer slowly becomes the form in which questions are permitted to appear.",
    ],
  },
  {
    id: "return-upstream",
    title: "The return upstream",
    pullQuote: "What falls as institution rises again as common sense.",
    body: [
      "The sequence does not end with civilization. A civilization is not merely the visible sum of its institutions; it is the field of plausibility they create. Schools decide what knowledge feels like. Markets teach a theory of value. Courts teach a theory of responsibility. Platforms teach a theory of attention. Their lessons are strongest when they are no longer experienced as lessons.",
      "What falls as institution rises again as common sense. The built world enters the mind as assumption. Future thinkers do not begin before the system; they begin inside it. Even rebellion borrows its first language from the order it opposes.",
    ],
  },
  {
    id: "ethics-of-consequence",
    title: "Toward an ethics of consequence",
    body: [
      "To think downstream is to accept a larger field of responsibility. It asks the philosopher to imagine not only whether an idea is true, but what happens when it is abbreviated; not only whether a framework is elegant, but who it authorizes; not only whether an institution works, but what sort of person living within it becomes easier to be.",
      "This is not an argument for timidity. Ideas must move. Thought sealed against misuse is also sealed against consequence. The task is to build channels that preserve the capacity for correction, institutions that remember their originating question, and applications that can report back to the thought that made them possible.",
    ],
  },
];

const continuations = [
  ["The Model", "/model", "Follow the complete sequence from insight to new thought."],
  ["The Crossing", "/crossing", "Examine the dangerous middle where ideas acquire force."],
  ["The Watershed", "/watershed", "Study how institutions return as common sense."],
];

export function Essay() {
  const contents = sections.map((section, index) => ({
    id: section.id,
    number: String(index + 1).padStart(2, "0"),
    title: section.title,
  }));

  return (
    <>
      <EssayLayout
        title={<>The Downstream <i className="font-normal text-gold">of</i> Thought</>}
        subtitle="How philosophy descends into the world, and how the world climbs back into thought."
        author="[Author name]"
        date="[Publication date]"
        readingTime="12 minutes"
        standfirst="Every durable institution is the downstream form of an idea. Every ordinary assumption is an institution returning, invisibly, to the realm of thought."
        contents={contents}
      >
        {sections.map((section, index) => (
          <section id={section.id} key={section.id} className="essay-section scroll-mt-10" aria-labelledby={`${section.id}-title`}>
            <div className="essay-number">{String(index + 1).padStart(2, "0")}</div>
            <h2 id={`${section.id}-title`}>{section.title}</h2>
            {section.body.map((paragraph, paragraphIndex) => (
              <div key={paragraph}>
                <p>{paragraph}</p>
                {section.pullQuote && paragraphIndex === 0 && (
                  <blockquote className="essay-pull-quote">{section.pullQuote}</blockquote>
                )}
              </div>
            ))}
            {index < sections.length - 1 && <div className="essay-section-mark" aria-hidden="true"><span>§</span></div>}
          </section>
        ))}
      </EssayLayout>

      <section className="bg-navy text-paper">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-28">
          <p className="kicker">Continue the inquiry</p>
          <h2 className="mt-8 max-w-4xl font-display text-6xl leading-[.9] tracking-tight md:text-8xl">
            The argument opens into a system.
          </h2>
          <div className="mt-16 grid border-l border-t border-paper/20 md:grid-cols-3">
            {continuations.map(([title, to, text], index) => (
              <Link key={to} to={to} className="group flex min-h-[280px] flex-col border-b border-r border-paper/20 p-7 md:p-9">
                <span className="font-display text-xl italic text-gold">0{index + 1}</span>
                <h3 className="mt-auto font-display text-4xl transition-transform group-hover:translate-x-2 md:text-5xl">{title}</h3>
                <p className="mt-5 max-w-xs font-body leading-relaxed text-paper/55">{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
