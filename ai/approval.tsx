"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type ApprovalProps = {
  /** The action, said plainly: "Send this email to the team?" */
  title: string;
  /** Exactly what will happen, such as the email itself. */
  children?: ReactNode;
  onDecide: (allowed: boolean) => void;
  allowLabel?: string;
  declineLabel?: string;
  /** What the card says afterwards. */
  allowedText?: string;
  declinedText?: string;
  className?: string;
};

/** The model asks before it does something that can't be undone. */
export function Approval({
  title,
  children,
  onDecide,
  allowLabel = "Allow",
  declineLabel = "Don't allow",
  allowedText = "You allowed this",
  declinedText = "You didn't allow this",
  className = "",
}: ApprovalProps) {
  const id = useId();
  const [answer, setAnswer] = useState<boolean | null>(null);
  const result = useRef<HTMLParagraphElement>(null);

  // The buttons are gone after a choice, so focus moves to what replaced them.
  useEffect(() => {
    if (answer !== null) result.current?.focus({ preventScroll: true });
  }, [answer]);

  function decide(allowed: boolean) {
    setAnswer(allowed);
    onDecide(allowed);
  }

  const button =
    "h-11 cursor-pointer rounded-full px-6 text-[15px] font-semibold transition-[background-color,scale] duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky";

  return (
    <div role="group" aria-labelledby={id} className={`w-full overflow-hidden rounded-3xl border border-line bg-white text-left text-ink ${className}`}>
      {/* A strip of sky that turns grey if the answer is no. */}
      <div aria-hidden className={`h-1.5 transition-colors duration-500 ${answer === false ? "bg-ink/25" : "bg-sky"}`} />
      <div className="p-6">
        <p id={id} className="text-[18px] leading-snug font-semibold">
          {title}
        </p>
        {children ? <div className="mt-3 text-[15px] leading-relaxed text-slate">{children}</div> : null}
        <div className="mt-5 flex min-h-11 flex-wrap items-center gap-2">
          {answer === null ? (
            <>
              <button type="button" onClick={() => decide(true)} className={`${button} bg-ink text-white hover:bg-sky`}>
                {allowLabel}
              </button>
              <button type="button" onClick={() => decide(false)} className={`${button} hover:bg-ink/8`}>
                {declineLabel}
              </button>
            </>
          ) : (
            <p ref={result} tabIndex={-1} className="flex items-center gap-2 text-[15px] font-semibold outline-none">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden className={`size-4 stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${answer ? "stroke-sky" : "stroke-slate"}`}>
                <path d={answer ? "m3 8.5 3.2 3.2L13 4.5" : "m4 4 8 8m0-8-8 8"} />
              </svg>
              {answer ? allowedText : declinedText}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
