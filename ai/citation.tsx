"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useEffect, useRef, useState } from "react";

type CitationProps = {
  /** The number shown in the text. */
  number: number;
  href: string;
  title: string;
  /** Where it is from, such as the site's name. */
  source: string;
  /** The passage the claim rests on. */
  quote?: string;
};

/** A small numbered link. Point at it or focus it to see the source before you leave. */
export function Citation({ number, href, title, source, quote }: CitationProps) {
  const [open, setOpen] = useState(false);
  const card = useRef<HTMLSpanElement>(null);

  // Slide the card sideways if the screen, or a box that clips, would cut it off.
  useEffect(() => {
    const el = card.current;
    if (!open || !el) return;
    el.style.marginLeft = "0px";
    const { left, right } = el.getBoundingClientRect();
    let min = 12;
    let max = document.documentElement.clientWidth - 12;
    for (let box = el.parentElement; box && box !== document.body; box = box.parentElement) {
      if (getComputedStyle(box).overflowX === "visible") continue;
      const edge = box.getBoundingClientRect();
      min = Math.max(min, edge.left + 8);
      max = Math.min(max, edge.right - 8);
    }
    if (left < min) el.style.marginLeft = `${min - left}px`;
    else if (right > max) el.style.marginLeft = `${Math.max(max - right, min - left)}px`;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <span
      className="relative inline-block"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Source ${number}: ${title}, ${source}. Opens in a new tab`}
        className="mx-0.5 inline-grid h-6 min-w-6 -translate-y-px place-items-center rounded-full bg-sky/14 px-1.5 text-[13px] leading-none font-semibold text-sky no-underline transition-colors duration-200 hover:bg-sky hover:text-white focus-visible:bg-sky focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
      >
        {number}
      </a>
      {/* The link already says this out loud. The padding lets the pointer cross over. */}
      <span
        ref={card}
        aria-hidden
        className={`absolute bottom-full left-1/2 z-10 w-72 max-w-[calc(100vw-24px)] -translate-x-1/2 pb-2 transition-[opacity,translate,visibility] duration-200 ease-soft ${open ? "visible opacity-100" : "invisible opacity-0 motion-safe:translate-y-1.5"}`}
      >
        <span className="block rounded-2xl border border-line bg-white p-4 text-left text-[14px] leading-snug text-ink shadow-[0_16px_40px_rgb(35_39_66/0.16)]">
          <span className="block text-slate">{source}</span>
          <span className="mt-0.5 block text-[15px] font-semibold">{title}</span>
          {quote ? <span className="mt-2 block border-l-2 border-sky pl-3 text-slate">{quote}</span> : null}
        </span>
      </span>
    </span>
  );
}
