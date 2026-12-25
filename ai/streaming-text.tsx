"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useState } from "react";

type StreamingTextProps = {
  /** Everything received so far. Pass the longer string each time more arrives. */
  children: string;
  /** True until the last piece has arrived. */
  streaming: boolean;
  className?: string;
};

const css = `
@keyframes ub-stream-fade { from { opacity: 0; } }
@keyframes ub-stream { from { opacity: 0; filter: blur(6px); } }
@keyframes ub-stream-dot { 50% { opacity: 0.35; scale: 0.8; } }
.ub-stream span { animation: ub-stream-fade 0.3s both; }
@media (prefers-reduced-motion: no-preference) {
  .ub-stream span { animation: ub-stream 0.55s ease-out both; }
  .ub-stream i { animation: ub-stream-dot 1.1s ease-in-out infinite; }
}
`;

/** A reply that clears into view as it is written, like breath leaving a window. */
export function StreamingText({ children, streaming, className = "" }: StreamingTextProps) {
  // A saved reply shows at once. Only one that was seen arriving is animated.
  const [live, setLive] = useState(streaming);
  if (streaming && !live) setLive(true);

  return (
    <div className={`whitespace-pre-wrap ${live ? "ub-stream" : ""} ${className}`} aria-busy={streaming}>
      <style href="ub-stream" precedence="medium">
        {css}
      </style>
      {live
        ? // Each word is mounted once, so each one fades in once.
          (children.match(/\s*\S+|\s+$/g) ?? []).map((word, i) => <span key={i}>{word}</span>)
        : children}
      {streaming ? <i aria-hidden className="ml-1.5 inline-block size-2.5 rounded-full bg-sky align-baseline" /> : null}
      {/* Announces the start and the end instead of every word. */}
      <b role="status" className="sr-only font-normal">
        {streaming ? "Writing a reply" : live ? "Reply finished" : ""}
      </b>
    </div>
  );
}
