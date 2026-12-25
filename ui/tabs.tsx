"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type TabsProps = {
  /** Names the set of tabs for screen readers. */
  label: string;
  items: { label: string; content: ReactNode }[];
  className?: string;
};

/** Tabs with one marker that slides to the chosen tab. Arrow keys, Home and End work. */
export function Tabs({ label, items, className = "" }: TabsProps) {
  const id = useId();
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  // Keep the marker on the chosen tab, also when the text or the window changes size.
  useEffect(() => {
    const row = list.current;
    if (!row) return;
    const place = () => {
      const tab = row.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!tab || !marker.current) return;
      marker.current.style.width = `${tab.offsetWidth}px`;
      marker.current.style.translate = `${tab.offsetLeft}px 0`;
    };
    place();
    const watch = new ResizeObserver(place);
    row.querySelectorAll('[role="tab"]').forEach((tab) => watch.observe(tab));
    return () => watch.disconnect();
  }, [active, items]);

  function onKeyDown(event: KeyboardEvent) {
    const last = items.length - 1;
    const to = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    setActive(to);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[to].focus();
  }

  return (
    <div className={`w-full text-left ${className}`}>
      <div className="overflow-x-auto rounded-full bg-ink/8 p-1 [scrollbar-width:none]">
        <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} className="relative flex w-max min-w-full">
          <span
            ref={marker}
            aria-hidden
            className="absolute inset-y-0 left-0 w-0 rounded-full bg-white shadow-[0_2px_10px_rgb(35_39_66/0.14)] transition-[translate,width] duration-400 ease-soft motion-reduce:transition-none"
          />
          {items.map((item, i) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-controls={`${id}-panel-${i}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="relative flex-1 cursor-pointer rounded-full px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap text-slate transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky aria-selected:text-ink"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {items.map((item, i) => (
        <div
          key={item.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="rounded-xl px-3 pt-5 leading-relaxed text-ink focus-visible:outline-2 focus-visible:outline-sky"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
