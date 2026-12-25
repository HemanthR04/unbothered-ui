import type { ComponentProps, ReactNode } from "react";

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & { children: ReactNode };

/** A native checkbox whose tick is drawn like a pen stroke. */
export function Checkbox({ children, className = "", ...input }: CheckboxProps) {
  return (
    <label
      className={`group inline-flex cursor-pointer items-start gap-3 py-1.5 text-left text-[16px] leading-6 text-ink has-disabled:cursor-not-allowed has-disabled:opacity-50 ${className}`}
    >
      <span className="relative mt-px grid size-[22px] shrink-0 place-items-center">
        <input
          {...input}
          type="checkbox"
          className="peer absolute inset-0 cursor-[inherit] appearance-none rounded-[7px] border border-ink/50 bg-white transition-colors duration-200 group-hover:border-ink checked:border-sky checked:bg-sky group-hover:checked:border-sky focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky"
        />
        <svg
          viewBox="0 0 22 22"
          fill="none"
          aria-hidden
          className="pointer-events-none relative size-full stroke-white stroke-[2.4] [stroke-dasharray:20] [stroke-dashoffset:20] [stroke-linecap:round] [stroke-linejoin:round] opacity-0 transition-[stroke-dashoffset] duration-300 ease-soft peer-checked:opacity-100 peer-checked:[stroke-dashoffset:0] motion-reduce:transition-none"
        >
          <path d="M5.5 11.6 9.4 15.4 16.6 7.2" />
        </svg>
      </span>
      <span>{children}</span>
    </label>
  );
}
