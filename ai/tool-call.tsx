import type { ReactNode } from "react";

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

type ToolCallProps = {
  /** What it is doing in plain words, such as "Checking the forecast". */
  title: string;
  /** The function name, for people who want it. */
  name?: string;
  status: "running" | "done" | "failed";
  /** What was sent. Shown as code when opened. */
  input?: string;
  /** What came back. */
  output?: ReactNode;
  className?: string;
};

const css = `
@media (prefers-reduced-motion: no-preference) {
  .ub-tool-ring { transform-origin: center; animation: ub-tool-spin 0.9s linear infinite; }
  .ub-tool-mark { stroke-dasharray: 16; animation: ub-tool-draw 0.45s var(--ease-soft) both; }
}
@keyframes ub-tool-spin { to { rotate: 1turn; } }
@keyframes ub-tool-draw { from { stroke-dashoffset: 16; } }
`;

const words = { running: "running", done: "done", failed: "failed" };

/** One step the model took outside the chat. Open it to see what went in and what came out. */
export function ToolCall({ title, name, status, input, output, className = "" }: ToolCallProps) {
  const tint = status === "failed" ? "text-alert" : "text-sky";
  return (
    <details className={`group w-full rounded-2xl border bg-white text-left text-ink transition-colors duration-300 ${status === "failed" ? "border-alert/50" : "border-line"} ${className}`}>
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 text-[15px] focus-visible:outline-2 focus-visible:outline-sky [&::-webkit-details-marker]:hidden">
        <style href="ub-tool" precedence="medium">
          {css}
        </style>
        <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`size-5 shrink-0 stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${tint}`}>
          <circle cx="10" cy="10" r="8" className={status === "running" ? "opacity-20" : "fill-current/10 stroke-none"} />
          {status === "running" ? <path key="run" d="M10 2a8 8 0 0 1 8 8" className="ub-tool-ring" /> : null}
          {status === "done" ? <path key="done" d="m6.4 10.4 2.5 2.4 4.8-5.4" className="ub-tool-mark" /> : null}
          {status === "failed" ? <path key="failed" d="m7.2 7.2 5.6 5.6m0-5.6-5.6 5.6" className="ub-tool-mark" /> : null}
        </svg>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{title}</span>
          {name ? <code className="block font-mono text-[13px] wrap-anywhere text-slate">{name}</code> : null}
        </span>
        <span role="status" className={`shrink-0 text-[13px] ${status === "failed" ? "text-alert" : "text-slate"}`}>
          {words[status]}
        </span>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-3.5 shrink-0 stroke-slate stroke-2 transition-[rotate] duration-300 ease-soft group-open:rotate-90 [stroke-linecap:round] [stroke-linejoin:round] motion-reduce:transition-none">
          <path d="m6 3 5 5-5 5" />
        </svg>
      </summary>
      <dl className="grid gap-3 border-t border-line px-4 py-4 text-[14px]">
        {input ? (
          <div>
            <dt className="text-slate">Sent</dt>
            <dd className="mt-1">
              <pre className="rounded-xl bg-ink/6 px-3 py-2 font-mono text-[13px] leading-relaxed wrap-anywhere whitespace-pre-wrap">{input}</pre>
            </dd>
          </div>
        ) : null}
        <div>
          <dt className="text-slate">Came back</dt>
          <dd className="mt-1">{output ?? (status === "running" ? "Nothing yet." : "Nothing.")}</dd>
        </div>
      </dl>
    </details>
  );
}
