import { SectionDivider } from "./SectionDivider";

type ContentsItem = {
  id: string;
  number: string;
  title: string;
};

export function EssayLayout({
  title,
  subtitle,
  author,
  date,
  readingTime,
  standfirst,
  contents,
  children,
}: {
  title: React.ReactNode;
  subtitle: string;
  author: string;
  date: string;
  readingTime: string;
  standfirst: string;
  contents: ContentsItem[];
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="bg-navy text-paper">
        <div className="mx-auto max-w-[1500px] px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
          <SectionDivider number="Essay 001" light>Opening argument</SectionDivider>
          <h1 className="mt-12 max-w-6xl font-display text-[clamp(4.8rem,11vw,11rem)] font-medium leading-[.78] tracking-[-.065em]">
            {title}
          </h1>
          <p className="mt-12 max-w-3xl font-body text-2xl leading-snug text-paper/70 md:text-3xl">{subtitle}</p>
          <div className="mt-16 grid gap-5 border-t border-paper/20 pt-5 font-sans text-[9px] uppercase tracking-[.2em] text-paper/60 md:grid-cols-3">
            <span>By {author}</span>
            <span>{date}</span>
            <span>Estimated reading time / {readingTime}</span>
          </div>
        </div>
      </header>

      <article className="essay mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
        <div className="essay-grid">
          <aside className="essay-toc" aria-label="Essay table of contents">
            <p className="essay-toc-label">In this argument</p>
            <ol>
              {contents.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    <span>{item.number}</span>
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="essay-prose">
            <p className="standfirst">{standfirst}</p>
            <div className="essay-section-mark" aria-hidden="true"><span>§</span></div>
            {children}
            <div className="ornament"><span>End of opening argument</span></div>
          </div>

          <aside className="essay-folio" aria-hidden="true">
            <span>Vol. I</span>
            <span>Essay 001</span>
          </aside>
        </div>
      </article>
    </>
  );
}
