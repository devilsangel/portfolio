// Bracket K mark: a solid stem with the arms drawn as an angle bracket.
export default function Logo({ size = 30, stem = "#2C2621", accent = "#BF4A2F", className }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Kevin Joseph logo"
    >
      <line x1="36" y1="22" x2="36" y2="98" stroke={stem} strokeWidth="13" strokeLinecap="round" />
      <polyline
        points="86,22 40,60 86,98"
        fill="none"
        stroke={accent}
        strokeWidth="13"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
