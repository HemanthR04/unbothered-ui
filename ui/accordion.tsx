import type { ReactNode } from "react";

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

type AccordionProps = {
  /** Items that share a name close each other. Give each accordion its own. */
  name?: string;
  items: { title: string; content: ReactNode }[];
  className?: string;
};

// Browsers without ::details-content sizing open at once and still fade the text in.
const css = `
.ub-accordion { interpolate-size: allow-keywords; }
@media (prefers-reduced-motion: no-preference) {
  .ub-accordion details::details-content {
    height: 0;
    overflow: clip;
    transition: height 0.4s var(--ease-soft), content-visibility 0.4s allow-discrete;
  }
  .ub-accordion details[open]::details-content { height: auto; }
  .ub-accordion details[open] > div { animation: ub-accordion-in 0.5s var(--ease-soft); }
}
@keyframes ub-accordion-in { from { opacity: 0; translate: 0 -8px; } }
`;

/** Questions that open in place. Plain details elements, so it works without JavaScript. */
export function Accordion({ name, items, className = "" }: AccordionProps) {
  return (
    <div className={`ub-accordion w-full border-t border-line text-left text-ink ${className}`}>
      <style href="ub-accordion" precedence="medium">
        {css}
      </style>
      {items.map((item) => (
        <details key={item.title} name={name} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-4 text-[17px] font-semibold focus-visible:outline-2 focus-visible:outline-sky [&::-webkit-details-marker]:hidden">
            {item.title}
            <span aria-hidden className="relative size-4 shrink-0 transition-[rotate] duration-400 ease-soft group-open:rotate-180 motion-reduce:transition-none">
              <span className="absolute inset-x-0 top-[7px] h-0.5 rounded-full bg-current" />
              <span className="absolute inset-x-0 top-[7px] h-0.5 rotate-90 rounded-full bg-current transition-[rotate] duration-400 ease-soft group-open:rotate-0 motion-reduce:transition-none" />
            </span>
          </summary>
          <div className="pr-10 pb-5 leading-relaxed text-slate">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
