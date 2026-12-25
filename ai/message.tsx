"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useEffect, useState, type ReactNode } from "react";

type MessageProps = {
  from: "person" | "assistant";
  /** Who is speaking, for screen readers. */
  name?: string;
  /** Shown beside an assistant message, such as an Orb or a logo. */
  avatar?: ReactNode;
  /** Adds a copy button that copies this text. */
  copy?: string;
  children: ReactNode;
  className?: string;
};

const css = `
@keyframes ub-message-fade { from { opacity: 0; } }
.ub-message { animation: ub-message-fade 0.4s both; }
@media (prefers-reduced-motion: no-preference) {
  .ub-message { animation: ub-message 0.6s var(--ease-soft) both; }
}
@keyframes ub-message { from { opacity: 0; translate: 0 14px; scale: 0.97; } }
`;

/** One turn in a conversation. People speak in bubbles, the assistant speaks on the page. */
export function Message({ from, name, avatar, copy, children, className = "" }: MessageProps) {
  const [copied, setCopied] = useState(false);
  const person = from === "person";

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <article
      aria-label={name ?? (person ? "You" : "Assistant")}
      className={`ub-message flex w-full gap-3 text-left text-[16px] leading-relaxed text-ink ${person ? "origin-bottom-right justify-end" : "origin-top-left"} ${className}`}
    >
      <style href="ub-message" precedence="medium">
        {css}
      </style>
      {avatar && !person ? <div className="mt-0.5 shrink-0">{avatar}</div> : null}
      <div className={person ? "max-w-[82%] rounded-[22px] rounded-br-md bg-sky px-4.5 py-2.5 wrap-anywhere whitespace-pre-wrap text-white" : "min-w-0 flex-1 wrap-anywhere"}>
        {children}
        {copy ? (
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(copy).then(() => setCopied(true))}
            className={`mt-2 -ml-2 flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 text-[13px] focus-visible:outline-2 focus-visible:outline-current ${person ? "text-white" : "text-slate hover:text-ink"}`}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4 stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]">
              {copied ? <path d="m3.5 8.5 3 3 6-7" /> : <path d="M5.5 5.5v-3h8v8h-3m-8-5h8v8h-8z" />}
            </svg>
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        ) : null}
      </div>
    </article>
  );
}
