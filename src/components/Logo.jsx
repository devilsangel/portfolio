// Combined badge mark: a detached stem, a double chevron and a ring around them.
export default function Logo({ size = 36, ink = "#2C2621", accent = "#BF4A2F", className }) {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Kevin Joseph logo"
    >
      <circle cx="60" cy="60" r="54" fill="none" stroke={ink} strokeWidth="6" />
      <line x1="28" y1="40" x2="28" y2="80" stroke={ink} strokeWidth="8" strokeLinecap="round" />
      <polyline
        points="67,40 43,60 67,80"
        fill="none"
        stroke={accent}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="93,40 69,60 93,80"
        fill="none"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
