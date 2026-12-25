import type { ComponentProps, ReactNode } from "react";

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

type SwitchProps = Omit<ComponentProps<"input">, "type" | "role"> & { children: ReactNode };

/** Off is a moon at night, on is the sun in a clear sky. */
export function Switch({ children, className = "", ...input }: SwitchProps) {
  return (
    <label
      className={`inline-flex cursor-pointer items-center gap-3 py-1 text-[16px] text-ink has-disabled:cursor-not-allowed has-disabled:opacity-50 ${className}`}
    >
      <span className="relative block h-8 w-14 shrink-0">
        <input
          {...input}
          type="checkbox"
          role="switch"
          className="peer absolute inset-0 cursor-[inherit] appearance-none rounded-full bg-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky"
        />
        {/* The day sky, fading in over the night. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-linear-to-b from-sky to-[#7f97d6] opacity-0 transition-opacity duration-500 peer-checked:opacity-100"
        />
        {/* Stars */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-2 right-3 size-[3px] rounded-full bg-white shadow-[-7px_8px_0_-0.5px_#fff,3px_12px_0_-0.5px_#fff] transition-opacity duration-300 peer-checked:opacity-0"
        />
        {/* The crescent is a shadow inside the disc; it slides away to leave a sun. */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-1 left-1 size-6 rounded-full bg-transparent shadow-[inset_-7px_-3px_0_1px_#f6f1ee] transition-[translate,box-shadow,background-color] duration-500 ease-soft peer-checked:translate-x-6 peer-checked:bg-[#ffe9c9] peer-checked:shadow-[inset_0_0_0_1px_#ffe9c9] motion-reduce:transition-none"
        />
      </span>
      {children}
    </label>
  );
}
