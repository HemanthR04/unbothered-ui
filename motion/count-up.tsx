"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  to: number;
  from?: number;
  /** Seconds. */
  duration?: number;
  /** Any Intl.NumberFormat options, such as a currency or decimals. */
  format?: Intl.NumberFormatOptions;
  locale?: string;
  className?: string;
};

/** Counts to a number the first time it is seen, quickly at first and then settling. */
export function CountUp({ to, from = 0, duration = 1.8, format, locale = "en", className = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  // The page is served with the real number, so it is right without script.
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return setValue(from);
      watch.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(Math.max((now - start) / (duration * 1000), 0), 1);
        setValue(t === 1 ? to : from + (to - from) * (1 - (1 - t) ** 4));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      step(start);
    });
    watch.observe(el);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, from, duration]);

  const text = new Intl.NumberFormat(locale, { maximumFractionDigits: 0, ...format });
  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      <span className="sr-only">{text.format(to)}</span>
      <span aria-hidden>{text.format(value)}</span>
    </span>
  );
}
