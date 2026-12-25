import type { ComponentProps, ReactNode } from "react";

// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

type Look = {
  variant?: "solid" | "outline" | "quiet";
  size?: "sm" | "md" | "lg";
  /** Shows moving dots and blocks clicks. Buttons only. */
  loading?: boolean;
  children: ReactNode;
};
type ButtonProps = Look &
  (({ href: string } & ComponentProps<"a">) | ({ href?: undefined } & ComponentProps<"button">));

const base =
  "group/btn relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full font-semibold whitespace-nowrap select-none " +
  "transition-[scale,color,border-color,background-color] duration-300 ease-soft active:scale-[0.97] " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-sky disabled:cursor-not-allowed disabled:opacity-50 aria-busy:opacity-100";

const variants = {
  solid: "bg-ink text-white",
  outline: "border border-ink/50 text-ink hover:border-sky hover:text-white focus-visible:text-white",
  quiet: "text-ink hover:bg-ink/8",
};

const sizes = {
  sm: "h-9 px-4 text-[14px]",
  md: "h-12 px-6 text-[16px]",
  lg: "h-14 px-8 text-[18px]",
};

/** A pill that fills with sky from below on hover and focus. */
export function Button({ variant = "solid", size = "md", loading = false, className = "", children, ...rest }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const inside = (
    <>
      {variant === "quiet" ? null : (
        <span
          aria-hidden
          className="absolute -inset-px -z-10 translate-y-[102%] rounded-t-[50%] bg-linear-to-b from-[#5a74bb] to-[#3a549c] transition-[translate,border-radius] duration-500 ease-soft group-hover/btn:translate-y-0 group-hover/btn:rounded-none group-focus-visible/btn:translate-y-0 group-focus-visible/btn:rounded-none group-disabled/btn:hidden motion-reduce:transition-none"
        />
      )}
      <span className={`inline-flex items-center gap-2 ${loading ? "opacity-0" : ""}`}>{children}</span>
      {loading ? (
        <span aria-hidden className="absolute inset-0 flex items-center justify-center gap-1.5">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              style={{ animationDelay: `${delay}ms` }}
              className="size-1.5 animate-pulse rounded-full bg-current motion-reduce:animate-none"
            />
          ))}
        </span>
      ) : null}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <a {...rest} className={classes}>
        {inside}
      </a>
    );
  }
  return (
    <button type="button" {...rest} disabled={rest.disabled || loading} aria-busy={loading || undefined} className={classes}>
      {inside}
    </button>
  );
}
