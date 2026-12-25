"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useId, useRef, type ComponentProps, type ReactNode } from "react";

type DialogProps = Omit<ComponentProps<"dialog">, "title"> & {
  /** The button that opens it. */
  trigger: ReactNode;
  title: string;
  /** Put buttons in a form with method="dialog" and they close it. */
  children: ReactNode;
};

const css = `
html:has(.ub-dialog[open]) { overflow: hidden; }
.ub-dialog, .ub-dialog::backdrop {
  opacity: 0;
  transition: opacity 0.25s, scale 0.35s var(--ease-soft), translate 0.35s var(--ease-soft),
    display 0.35s allow-discrete, overlay 0.35s allow-discrete;
}
.ub-dialog::backdrop { background: linear-gradient(rgb(35 39 66 / 0.72), rgb(70 98 172 / 0.55)); }
.ub-dialog[open], .ub-dialog[open]::backdrop { opacity: 1; }
@starting-style {
  .ub-dialog[open], .ub-dialog[open]::backdrop { opacity: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .ub-dialog { scale: 0.96; translate: 0 16px; }
  .ub-dialog[open] { scale: 1; translate: 0 0; }
  @starting-style {
    .ub-dialog[open] { scale: 0.96; translate: 0 16px; }
  }
}
`;

/** A native dialog: focus, Escape and the page behind it are handled by the browser. */
export function Dialog({ trigger, title, children, className = "", ...rest }: DialogProps) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <style href="ub-dialog" precedence="medium">
        {css}
      </style>
      {/* Clicks and key presses on the button bubble up to here. */}
      <span className="contents" onClick={() => dialog.current?.showModal()}>
        {trigger}
      </span>
      <dialog
        {...rest}
        ref={dialog}
        aria-labelledby={id}
        // The content fills the dialog, so a click on the dialog itself is a click outside.
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className={`ub-dialog m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-md overflow-y-auto overscroll-contain rounded-[28px] bg-white p-0 text-left text-ink shadow-[0_30px_80px_rgb(20_24_50/0.35)] ${className}`}
      >
        <div className="p-7 md:p-9">
          <div className="flex items-start justify-between gap-4">
            <h2 id={id} className="text-[24px] leading-tight font-semibold">
              {title}
            </h2>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="-mt-2 -mr-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-ink/8 focus-visible:outline-2 focus-visible:outline-sky"
            >
              <svg viewBox="0 0 16 16" aria-hidden className="size-4 stroke-current stroke-2 [stroke-linecap:round]">
                <path d="m3 3 10 10M13 3 3 13" />
              </svg>
            </button>
          </div>
          <div className="mt-3 leading-relaxed text-slate">{children}</div>
        </div>
      </dialog>
    </>
  );
}
