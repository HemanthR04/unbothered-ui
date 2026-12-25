// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library
"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  from?: "below" | "left" | "right" | "mask" | "blur";
  /** Seconds to wait. Step it up across a row to stagger the items. */
  delay?: number;
  className?: string;
};

const css = `
.ub-reveal { animation: ub-reveal-fade 0.8s var(--ease-soft) both; }
.ub-reveal[data-wait] { animation: none; opacity: 0; }
@keyframes ub-reveal-fade { from { opacity: 0; } }
@media (prefers-reduced-motion: no-preference) {
  .ub-reveal { animation: ub-reveal 0.9s var(--ease-soft) both; }
  .ub-reveal[data-from="left"] { --x: -40px; --y: 0; }
  .ub-reveal[data-from="right"] { --x: 40px; --y: 0; }
  .ub-reveal[data-from="blur"] { animation-name: ub-reveal-blur; }
  .ub-reveal[data-from="mask"] { animation-name: ub-reveal-mask; }
  .ub-reveal[data-wait] { animation: none; }
}
@keyframes ub-reveal { from { opacity: 0; translate: var(--x, 0) var(--y, 40px); } }
@keyframes ub-reveal-blur { from { opacity: 0; filter: blur(14px); scale: 1.03; } }
@keyframes ub-reveal-mask { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }
`;

/** Brings its content in once: on load if it is on screen, otherwise when you scroll to it. */
export function Reveal({ children, from = "below", delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  // The animation is plain CSS and runs without this. All the script does is
  // hold it back while the element is off screen.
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
    <div ref={ref} data-from={from} style={{ animationDelay: `${delay}s` }} className={`ub-reveal ${className}`}>
      <style href="ub-reveal" precedence="medium">
        {css}
      </style>
      {children}
    </div>
  );
}
