"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { cloneElement, useEffect, useId, useState, type ReactElement } from "react";

type TooltipProps = {
  /** A few words. Anything people must read belongs on the page instead. */
  text: string;
  side?: "top" | "bottom";
  /** One element that can take focus, such as a button or a link. */
  children: ReactElement<{ "aria-describedby"?: string }>;
};

/** A short note on hover and on keyboard focus. Escape hides it. */
export function Tooltip({ text, side = "top", children }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <span
      className="relative inline-flex"
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {cloneElement(children, { "aria-describedby": id })}
      {/* The padding bridges the gap, so the pointer can move onto the note. */}
      <span
        className={`absolute left-1/2 z-10 w-max max-w-56 -translate-x-1/2 transition-[opacity,translate,visibility] duration-200 ease-soft ${
          side === "top" ? "bottom-full pb-2.5" : "top-full pt-2.5"
        } ${open ? "visible opacity-100" : `invisible opacity-0 ${side === "top" ? "motion-safe:translate-y-1.5" : "motion-safe:-translate-y-1.5"}`}`}
      >
        <span id={id} role="tooltip" className="block rounded-xl bg-ink px-3.5 py-2 text-center text-[14px] leading-snug text-white">
          {text}
        </span>
      </span>
    </span>
  );
}
