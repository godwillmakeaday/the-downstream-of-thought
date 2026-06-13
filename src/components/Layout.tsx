import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { RouteMeta } from "./RouteMeta";
import { SectionDivider } from "./SectionDivider";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen overflow-hidden bg-paper text-ink">
      <RouteMeta />
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  );
}

export function PageIntro({
  kicker,
  title,
  text,
  dark = false,
}: {
  kicker: string;
  title: React.ReactNode;
  text: string;
  dark?: boolean;
}) {
  return (
    <section className={dark ? "bg-navy text-paper" : ""}>
      <div className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-32">
        <p className="kicker">{kicker}</p>
        <h1 className="page-intro-title mt-8 max-w-5xl font-display text-[clamp(4rem,9vw,9rem)] font-medium leading-[.82] tracking-[-.055em]">
          {title}
        </h1>
        <div className="mt-12 grid grid-cols-1 border-t border-current/20 pt-6 md:grid-cols-2">
          <p className="font-sans text-[10px] uppercase tracking-[.22em] opacity-55">
            A field note
            <br />
            from the archive
          </p>
          <p className="page-intro-copy max-w-2xl font-body text-xl leading-relaxed opacity-80 md:text-2xl">{text}</p>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({
  no,
  children,
  light = false,
}: {
  no: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <SectionDivider number={no} light={light}>
      {children}
    </SectionDivider>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 44 44" className="h-8 w-8" aria-hidden="true">
      <path d="M5 22h32M28 13l9 9-9 9" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
