import { FutureEssayCard } from "../components/FutureEssayCard";
import { PageIntro, SectionLabel } from "../components/Layout";
import { futureEssays } from "../data";

export function Chamber() {
  return (
    <>
      <PageIntro
        dark
        kicker="A working room / before consequence"
        title={<>The Upstream <i className="font-normal text-gold">Chamber</i></>}
        text="A place for unfinished recognition: where raw reflections become language, language becomes frameworks, and frameworks become possible institutions."
      />
      <section className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
        <div className="grid gap-14 md:grid-cols-[.7fr_1.3fr]">
          <div>
            <SectionLabel no="In progress">Notes toward institutions</SectionLabel>
            <p className="mt-8 max-w-md font-body text-xl leading-relaxed text-ink/65">
              The chamber is neither a publication queue nor a private notebook. It is an intermediate
              form: a place to test whether a thought has enough integrity to travel.
            </p>
          </div>
          <div className="border-t border-ink/30">
            {futureEssays.map((essay) => <FutureEssayCard key={essay.title} {...essay} />)}
          </div>
        </div>
      </section>
      <section className="bg-gold">
        <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-28">
          <SectionLabel no="Method">The work of the chamber</SectionLabel>
          <div className="mt-14 grid gap-px bg-ink/20 md:grid-cols-3">
            {[
              ["Reflection to Language", "Give the private recognition a form another mind can enter."],
              ["Language to Framework", "Build distinctions strong enough to carry interpretation."],
              ["Framework to Possibility", "Imagine the practices and institutions the thought could authorize."],
            ].map(([title, text]) => (
              <article key={title} className="bg-gold p-7 md:p-10">
                <h2 className="font-display text-3xl">{title}</h2>
                <p className="mt-8 font-body text-lg leading-relaxed text-ink/65">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
