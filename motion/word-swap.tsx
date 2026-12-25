// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library
"use client";

import { useEffect, useRef, useState } from "react";

type WordSwapProps = {
  words: string[];
  /** Seconds each word stays. */
  every?: number;
  /** Stops on the current word. Give people a way to set it if the page keeps moving. */
  paused?: boolean;
  className?: string;
};

/** One word in a sentence rolls over to the next, and the sentence makes room for it. */
export function WordSwap({ words, every = 2.2, paused = false, className = "" }: WordSwapProps) {
  const [turn, setTurn] = useState(0);
  const box = useRef<HTMLSpanElement>(null);
  const active = turn % words.length;

  useEffect(() => {
    if (paused || words.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setTurn((t) => t + 1), every * 1000);
    return () => clearInterval(timer);
  }, [paused, every, words.length]);

  // The width is set in em, so it stays right when the text changes size.
  useEffect(() => {
    const el = box.current;
    const word = el?.children[active] as HTMLElement | undefined;
    if (!el || !word) return;
    const fit = () => {
      el.style.width = `${word.offsetWidth / parseFloat(getComputedStyle(el).fontSize)}em`;
    };
    fit();
    // Measure again once the web font has arrived.
    document.fonts.ready.then(fit);
  }, [active, words]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span
        ref={box}
        aria-hidden
        className="relative -my-[0.2em] inline-block overflow-clip py-[0.2em] align-bottom whitespace-nowrap transition-[width] duration-700 ease-soft [overflow-clip-margin:0.05em]"
      >
        {words.map((word, i) => {
          const leaving = turn > 0 && i === (turn - 1) % words.length;
          return (
            <span
              key={word}
              className={`inline-block ${i === active ? "relative" : "absolute left-0"} ${
                i === active || leaving ? "transition-[translate,opacity] duration-700 ease-soft" : ""
              } ${i === active ? "" : leaving ? "-translate-y-[130%] opacity-0" : "translate-y-[130%] opacity-0"}`}
            >
              {word}
            </span>
          );
        })}
      </span>
    </span>
  );
}
