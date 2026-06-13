export function BrandMark({
  small = false,
  light = false,
}: {
  small?: boolean;
  light?: boolean;
}) {
  return (
    <svg viewBox="0 0 54 54" className={small ? "h-7 w-7" : "h-12 w-12"} aria-hidden="true">
      <circle
        cx="27"
        cy="27"
        r="25.5"
        fill="none"
        stroke={light ? "#f0ede5" : "#171a1c"}
        strokeWidth="1"
      />
      <path d="M13 19h28M17 27h20M21 35h12" fill="none" stroke="#aa8a54" strokeWidth="1.5" />
      <path d="M27 11v32" fill="none" stroke={light ? "#f0ede5" : "#171a1c"} strokeWidth=".7" />
    </svg>
  );
}
