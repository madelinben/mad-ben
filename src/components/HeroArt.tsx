const RINGS = Array.from({ length: 9 }, (_, i) => i);

/** Decorative only: hidden from assistive tech. */
export function HeroArt() {
  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
      className="w-full max-w-sm"
    >
      {RINGS.map((i) => (
        <ellipse
          key={i}
          className="art-ring"
          style={{
            animationDuration: `${60 + i * 12}s`,
            animationDirection: i % 2 ? "reverse" : "normal",
          }}
          rx={90 - i * 6}
          ry={28 + i * 6}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.15 + i * 0.07}
          strokeWidth="0.8"
          transform={`rotate(${i * 20})`}
        />
      ))}
      <circle r="6" className="fill-accent" />
    </svg>
  );
}
