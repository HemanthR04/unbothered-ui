import type { ReactNode } from "react";

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

type MarqueeProps = {
  children: ReactNode;
  /** Seconds for one full pass. Higher is slower. */
  duration?: number;
  reverse?: boolean;
  /** Movement that never ends needs a pause control. Set this from yours. */
  paused?: boolean;
  className?: string;
};

const css = `
.ub-marquee { display: flex; overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.ub-marquee > div { display: flex; flex: none; align-items: center; justify-content: space-around; min-width: 100%; animation: ub-marquee linear infinite; }
.ub-marquee:hover > div, .ub-marquee:focus-within > div, .ub-marquee[data-paused] > div { animation-play-state: paused; }
@keyframes ub-marquee { to { transform: translateX(-100%); } }
@media (prefers-reduced-motion: reduce) {
  .ub-marquee { mask-image: none; }
  .ub-marquee > div { flex: 1; flex-wrap: wrap; justify-content: center; animation: none; }
  .ub-marquee > [inert] { display: none; }
}
`;

/** An endless row with soft edges. It waits while you point at it or focus something in it. */
export function Marquee({ children, duration = 24, reverse = false, paused = false, className = "" }: MarqueeProps) {
  const style = { animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" };
  return (
    <div className={`ub-marquee ${className}`} data-paused={paused || undefined}>
      <style href="ub-marquee" precedence="medium">
        {css}
      </style>
      <div style={style}>{children}</div>
      {/* The second copy follows the first, so the loop has no seam. */}
      <div style={style} aria-hidden inert>
        {children}
      </div>
    </div>
  );
}
