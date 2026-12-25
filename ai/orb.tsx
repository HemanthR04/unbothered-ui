type OrbProps = {
  state?: "idle" | "listening" | "thinking" | "speaking";
  /** How loud it is right now, from 0 to 1. Feed it from your audio. */
  level?: number;
  /** Any CSS length. */
  size?: string;
  /** Holds it still. It never stops by itself, so give people a way to set this. */
  paused?: boolean;
  /** Says what it is. Leave it out where the text beside it already does. */
  label?: string;
  className?: string;
};

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

const css = `
.ub-orb { container-type: inline-size; }
.ub-orb-ball { position: absolute; inset: 0; overflow: hidden; border-radius: 50%; background: linear-gradient(#3c57a4, #7f97d6 60%, #f0d0c8); box-shadow: inset 0 -4cqw 14cqw rgb(255 255 255 / 0.45), inset 0 3cqw 10cqw rgb(30 44 100 / 0.35); transition: scale 0.18s ease-out; }
.ub-orb-cloud { position: absolute; inset: -30%; filter: blur(5cqw); }
.ub-orb-cloud:nth-child(1) { background: radial-gradient(38% 20% at 32% 62%, #fff, transparent), radial-gradient(26% 15% at 70% 34%, rgb(255 255 255 / 0.85), transparent); }
.ub-orb-cloud:nth-child(2) { background: radial-gradient(34% 16% at 62% 70%, rgb(255 238 230 / 0.95), transparent), radial-gradient(20% 12% at 30% 32%, rgb(255 255 255 / 0.7), transparent); }
.ub-orb-halo { position: absolute; inset: 0; border-radius: 50%; border: 1.5cqw solid var(--color-sky); opacity: 0; }
@media (prefers-reduced-motion: no-preference) {
  .ub-orb-cloud:nth-child(1) { animation: ub-orb-turn 13s linear infinite; }
  .ub-orb-cloud:nth-child(2) { animation: ub-orb-turn 19s linear infinite reverse; }
  .ub-orb[data-state="listening"] .ub-orb-halo { animation: ub-orb-halo 2.2s ease-out infinite; }
  .ub-orb[data-state="listening"] .ub-orb-halo + .ub-orb-halo { animation-delay: 1.1s; }
  .ub-orb[data-state="thinking"] { animation: ub-orb-breathe 1.6s ease-in-out infinite; }
}
@media (prefers-reduced-motion: reduce) { .ub-orb-ball { transition: none; scale: 1 !important; } }
.ub-orb[data-paused], .ub-orb[data-paused] * { animation-play-state: paused !important; }
@keyframes ub-orb-turn { to { rotate: 1turn; } }
@keyframes ub-orb-breathe { 50% { scale: 0.9; } }
@keyframes ub-orb-halo { from { scale: 1; opacity: 0.55; } to { scale: 1.45; opacity: 0; } }
`;

/** A small sky that stands in for the assistant: it breathes, listens and speaks. */
export function Orb({ state = "idle", level = 0, size = "160px", paused = false, label, className = "" }: OrbProps) {
  const loud = Math.min(Math.max(level, 0), 1);
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-state={state}
      data-paused={paused || undefined}
      style={{ width: size, height: size }}
      className={`ub-orb relative inline-block shrink-0 align-middle ${className}`}
    >
      <style href="ub-orb" precedence="medium">
        {css}
      </style>
      <span className="ub-orb-halo" />
      <span className="ub-orb-halo" />
      <span className="ub-orb-ball" style={{ scale: state === "speaking" || state === "listening" ? 1 + loud * 0.16 : 1 }}>
        <span className="ub-orb-cloud" />
        <span className="ub-orb-cloud" />
      </span>
    </span>
  );
}
