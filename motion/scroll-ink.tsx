type ScrollInkProps = {
  /** Plain text. A sentence or two reads best. */
  children: string;
  className?: string;
};

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

// Scroll-driven CSS. Browsers without it, and people who ask for less motion,
// get the text in full ink from the start.
const css = `
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .ub-ink { view-timeline: --ub-ink block; }
    .ub-ink-word { animation: ub-ink linear both; animation-timeline: --ub-ink; }
  }
}
@keyframes ub-ink { from { opacity: 0.55; } }
`;

/** A passage that inks itself in, word by word, as it moves up the screen. No JavaScript. */
export function ScrollInk({ children, className = "" }: ScrollInkProps) {
  const words = children.split(/\s+/);
  return (
    <span className={`ub-ink block ${className}`}>
      <style href="ub-ink" precedence="medium">
        {css}
      </style>
      <span className="sr-only">{children}</span>
      <span aria-hidden>
        {words.map((word, i) => {
          // The words share the stretch from 22% to 58% of the trip up the screen.
          const start = 22 + (i / words.length) * 32;
          return (
            <span
              key={i}
              className="ub-ink-word"
              style={{ animationRange: `cover ${start.toFixed(1)}% cover ${(start + 4).toFixed(1)}%` }}
            >
              {word}{" "}
            </span>
          );
        })}
      </span>
    </span>
  );
}
