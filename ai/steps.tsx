import type { ReactNode } from "react";

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

type StepsProps = {
  /** Names the plan for screen readers. */
  label?: string;
  items: { title: string; note?: ReactNode; status: "waiting" | "active" | "done" | "failed" }[];
  className?: string;
};

const css = `
@media (prefers-reduced-motion: no-preference) {
  .ub-steps-now { animation: ub-steps-pulse 1.8s ease-out infinite; }
}
@keyframes ub-steps-pulse { from { box-shadow: 0 0 0 0 color-mix(in srgb, var(--color-sky) 45%, transparent); } to { box-shadow: 0 0 0 10px transparent; } }
`;

const words = { waiting: "Waiting", active: "In progress", done: "Done", failed: "Failed" };

/** An agent's plan. The line fills with sky as each step finishes. */
export function Steps({ label = "Progress", items, className = "" }: StepsProps) {
  return (
    <ol aria-label={label} className={`w-full text-left text-[16px] text-ink ${className}`}>
      <style href="ub-steps" precedence="medium">
        {css}
      </style>
      {items.map((item, i) => (
        <li key={item.title} aria-current={item.status === "active" ? "step" : undefined} className="relative flex gap-4 pb-6 last:pb-0">
          {i < items.length - 1 ? (
            <span aria-hidden className="absolute top-6 bottom-0 left-[11px] w-0.5 bg-line">
              <span
                className={`block h-full origin-top bg-sky transition-[scale] duration-700 ease-soft motion-reduce:transition-none ${item.status === "done" ? "" : "scale-y-0"}`}
              />
            </span>
          ) : null}
          <span
            aria-hidden
            className={`relative grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-500 ${
              { waiting: "border-ink/30 bg-white", active: "ub-steps-now border-sky bg-white", done: "border-sky bg-sky", failed: "border-alert bg-alert" }[item.status]
            }`}
          >
            {item.status === "active" ? <span className="size-2 rounded-full bg-sky" /> : null}
            <svg viewBox="0 0 16 16" fill="none" className="absolute size-3.5 stroke-white stroke-[2.4] [stroke-linecap:round] [stroke-linejoin:round]">
              {item.status === "failed" ? <path d="m4.5 4.5 7 7m0-7-7 7" /> : null}
              <path
                d="m3.5 8.4 3 3 6-6.8"
                className={`[stroke-dasharray:14] transition-[stroke-dashoffset] duration-500 ease-soft motion-reduce:transition-none ${item.status === "done" ? "[stroke-dashoffset:0]" : "opacity-0 [stroke-dashoffset:14]"}`}
              />
            </svg>
          </span>
          <div className="min-w-0 leading-6">
            <span className={`transition-colors duration-500 ${item.status === "active" ? "font-semibold" : item.status === "waiting" ? "text-slate" : ""}`}>{item.title}</span>
            <span className="sr-only">, {words[item.status].toLowerCase()}</span>
            {item.note ? <div className={`mt-0.5 text-[14px] ${item.status === "failed" ? "text-alert" : "text-slate"}`}>{item.note}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
