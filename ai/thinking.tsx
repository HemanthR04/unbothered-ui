"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useEffect, useState, type ReactNode } from "react";

type ThinkingProps = {
  /** True once the answer starts. The timer stops and the row settles. */
  done?: boolean;
  /** What it says while it works. */
  label?: string;
  /** Leaves out the small sky, for when an avatar is already beside it. */
  plain?: boolean;
  /** For a saved reply, how long it took. Otherwise it counts by itself. */
  seconds?: number;
  /** The reasoning, if you show it. People open it themselves. */
  children?: ReactNode;
  className?: string;
};

const css = `
.ub-think-sky { background: radial-gradient(ellipse 22% 24% at 30% 62%, #fff 30%, transparent), radial-gradient(ellipse 18% 16% at 70% 34%, rgb(255 255 255 / 0.8) 20%, transparent), linear-gradient(var(--color-sky), #7f97d6); background-size: 200% 100%, 200% 100%, 100% 100%; }
@media (prefers-reduced-motion: no-preference) {
  .ub-think-sky[data-on] { animation: ub-think-drift 2.4s linear infinite; }
  .ub-think-label[data-on] {
    color: transparent;
    background: linear-gradient(100deg, var(--color-slate) 40%, var(--color-sky) 50%, var(--color-slate) 60%) 0 0 / 250% 100%;
    background-clip: text;
    animation: ub-think-sweep 2s linear infinite;
  }
}
@media (forced-colors: active) { .ub-think-label[data-on] { color: CanvasText; } }
@keyframes ub-think-drift { from { background-position: 0 0, 0 0, 0 0; } to { background-position: 200% 0, -200% 0, 0 0; } }
@keyframes ub-think-sweep { from { background-position: 125% 0; } to { background-position: -25% 0; } }
`;

/** Clouds drift while the model works. Then it says how long it thought, and why if you ask. */
export function Thinking({ done = false, label = "Thinking", plain = false, seconds, children, className = "" }: ThinkingProps) {
  const [counted, setCounted] = useState(0);
  const time = seconds ?? counted;

  useEffect(() => {
    if (done || seconds !== undefined) return;
    const start = Date.now();
    const timer = setInterval(() => setCounted(Math.round((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(timer);
  }, [done, seconds]);

  const row = (
    <>
      {plain ? null : <span aria-hidden data-on={done ? undefined : ""} className="ub-think-sky size-5 shrink-0 rounded-full" />}
      <span role="status" data-on={done ? undefined : ""} className="ub-think-label">
        {done ? (time > 0 ? `Thought for ${time} ${time === 1 ? "second" : "seconds"}` : "Thought for a moment") : label}
      </span>
      {/* Left out for screen readers, or they would read every second. */}
      {!done && time > 0 ? (
        <span aria-hidden className="tabular-nums">
          {time}s
        </span>
      ) : null}
    </>
  );
  const rowClass = "flex min-h-8 items-center gap-2.5 text-[15px] text-slate";

  return (
    <div className={`w-full text-left ${className}`}>
      <style href="ub-think" precedence="medium">
        {css}
      </style>
      {children ? (
        <details className="group">
          <summary className={`${rowClass} w-fit cursor-pointer list-none rounded-lg hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky [&::-webkit-details-marker]:hidden`}>
            {row}
            <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-3.5 stroke-current stroke-2 transition-[rotate] duration-300 ease-soft group-open:rotate-90 [stroke-linecap:round] [stroke-linejoin:round] motion-reduce:transition-none">
              <path d="m6 3 5 5-5 5" />
            </svg>
          </summary>
          <div className="mt-1.5 ml-2.5 border-l border-line pb-1 pl-5 text-[15px] leading-relaxed text-slate">{children}</div>
        </details>
      ) : (
        <div className={rowClass}>{row}</div>
      )}
    </div>
  );
}
