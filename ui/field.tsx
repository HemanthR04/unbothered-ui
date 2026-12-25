// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library
"use client";

import { useId, type ComponentProps } from "react";

type FieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  /** Help that is always on show under the input. */
  hint?: string;
  /** What went wrong and how to fix it. Replaces the hint. */
  error?: string;
};

/** A text input with its label, hint and error wired together. */
export function Field({ label, hint, error, className = "", ...input }: FieldProps) {
  const id = useId();
  const note = error ?? hint;

  return (
    <div className={`w-full text-left ${className}`}>
      <label htmlFor={id} className="mb-2 block text-[15px] font-semibold text-ink">
        {label}
      </label>
      <input
        {...input}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        className="h-12 w-full rounded-2xl border border-ink/50 bg-white px-4 text-[16px] text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-slate hover:border-ink focus:border-sky focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-sky)_22%,transparent)] focus:outline-2 focus:-outline-offset-1 focus:outline-sky disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-alert aria-invalid:focus:outline-alert"
      />
      {/* The live region is always here, so a new error is read out. */}
      <p id={`${id}-note`} aria-live="polite" className={`mt-2 min-h-5 text-[14px] leading-5 ${error ? "text-alert" : "text-slate"}`}>
        {note}
      </p>
    </div>
  );
}
