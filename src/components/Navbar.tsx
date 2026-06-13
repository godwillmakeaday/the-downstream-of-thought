import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { BrandMark } from "./BrandMark";

const navigation = [
  ["Essay", "/essay"],
  ["Model", "/model"],
  ["Crossing", "/crossing"],
  ["Watershed", "/watershed"],
  ["Chamber", "/upstream-chamber"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <header className="relative z-50 border-b border-ink/20 bg-paper">
      <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 md:px-10">
        <Link to="/" className="group flex items-center gap-3">
          <BrandMark small />
          <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">
            The Downstream <i className="font-normal">of</i> Thought
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navigation.map(([label, to]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              {label}
            </NavLink>
          ))}
          <Link to="/essay" className="button-solid ml-2">Read Vol. I</Link>
        </nav>

        <button
          className="menu-button lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" className="absolute inset-x-0 top-full border-b border-ink/20 bg-paper px-5 py-6 lg:hidden" aria-label="Mobile navigation">
          {navigation.map(([label, to]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `block border-b py-3 font-sans text-xs uppercase tracking-[.2em] ${isActive ? "border-gold text-ink" : "border-ink/10 text-ink/65"}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
