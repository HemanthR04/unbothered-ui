import type { ReactNode } from "react";

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

type DevelopProps = {
  /** The finished picture, once you have it. */
  children?: ReactNode;
  ready: boolean;
  /** What it says while the picture is being made. */
  label?: string;
  /** Set the shape here, such as aspect-square, so nothing jumps when it arrives. */
  className?: string;
};

const css = `
.ub-develop-sky { background: linear-gradient(#3f5aa3, #8ea3dc 62%, #f0d0c8); transition: opacity 0.9s 0.7s; }
.ub-develop-cloud { position: absolute; inset: -20%; filter: blur(22px); background: radial-gradient(34% 14% at 30% 70%, #fff, transparent), radial-gradient(28% 11% at 72% 52%, rgb(255 255 255 / 0.8), transparent), radial-gradient(22% 9% at 46% 30%, rgb(255 255 255 / 0.55), transparent); }
.ub-develop-picture { opacity: 0; }
.ub-develop[data-ready] .ub-develop-picture { opacity: 1; transition: opacity 0.6s; }
@property --ub-clear { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
@media (prefers-reduced-motion: no-preference) {
  .ub-develop:not([data-ready]) .ub-develop-cloud { animation: ub-develop-drift 5s ease-in-out infinite alternate; }
  .ub-develop-picture { filter: blur(24px) saturate(0.4); scale: 1.06; mask-image: linear-gradient(to top, #000 var(--ub-clear), transparent calc(var(--ub-clear) + 35%)); }
  .ub-develop[data-ready] .ub-develop-picture { filter: none; scale: 1; --ub-clear: 100%; transition: --ub-clear 1.5s ease-out, filter 1.9s ease-out, scale 2.2s var(--ease-soft), opacity 0.4s; }
}
@keyframes ub-develop-drift { from { translate: -7% 2%; } to { translate: 7% -3%; } }
`;

/** Holds the place of a picture being generated, then lets it clear out of the haze. */
export function Develop({ children, ready, label = "Making your picture", className = "" }: DevelopProps) {
  return (
    <div data-ready={ready || undefined} aria-busy={!ready} className={`ub-develop relative isolate w-full overflow-hidden rounded-3xl ${className}`}>
      <style href="ub-develop" precedence="medium">
        {css}
      </style>
      <div aria-hidden className={`ub-develop-sky absolute inset-0 -z-10 overflow-hidden ${ready ? "opacity-0" : ""}`}>
        <div className="ub-develop-cloud" />
      </div>
      {ready ? null : (
        <p className="absolute top-5 left-6 text-[15px] font-semibold text-white">{label}</p>
      )}
      <div className="ub-develop-picture absolute inset-0 [&>img]:size-full [&>img]:object-cover">{children}</div>
      <span role="status" className="sr-only">
        {ready ? "Picture ready" : label}
      </span>
    </div>
  );
}
