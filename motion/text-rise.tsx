// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library
"use client";

import { useEffect, useRef } from "react";

type TextRiseProps = {
  /** Plain text. It is split into words for you. */
  children: string;
  /** Seconds before the first word. */
  delay?: number;
  /** Seconds between one word and the next. */
  stagger?: number;
  className?: string;
};

const css = `
.ub-rise-clip { display: inline-block; overflow: clip; overflow-clip-margin: 0.04em; padding-block: 0.12em 0.2em; margin-block: -0.12em -0.2em; vertical-align: top; }
.ub-rise-word { display: inline-block; animation: ub-rise-fade 0.8s both; }
.ub-rise[data-wait] .ub-rise-word { animation: none; opacity: 0; }
@keyframes ub-rise-fade { from { opacity: 0; } }
@media (prefers-reduced-motion: no-preference) {
  .ub-rise-word { transform-origin: 0 100%; animation: ub-rise 1s var(--ease-soft) both; }
  .ub-rise[data-wait] .ub-rise-word { animation: none; }
}
@keyframes ub-rise { from { transform: translateY(115%) rotate(6deg); } }
`;

/** A headline whose words climb into place one after another. Put it inside your own h1 or h2. */
export function TextRise({ children, delay = 0, stagger = 0.07, className = "" }: TextRiseProps) {
  const ref = useRef<HTMLSpanElement>(null);

  // Hold the animation back while the headline is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-wait", !entry.isIntersecting);
      if (entry.isIntersecting) watch.disconnect();
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  return (
    <span ref={ref} className={`ub-rise ${className}`}>
      <style href="ub-rise" precedence="medium">
        {css}
      </style>
      {/* Screen readers get the sentence whole, not word by word. */}
      <span className="sr-only">{children}</span>
      <span aria-hidden>
        {children.split(/\s+/).map((word, i) => (
          <span key={i}>
            {i > 0 ? " " : null}
            <span className="ub-rise-clip">
              <span className="ub-rise-word" style={{ animationDelay: `${(delay + i * stagger).toFixed(3)}s` }}>
                {word}
              </span>
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
