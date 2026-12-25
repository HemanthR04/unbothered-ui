"use client";
// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library

import { useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";

type PromptInputProps = {
  onSend: (text: string) => void;
  /** While true, the send button is a stop button. */
  busy?: boolean;
  onStop?: () => void;
  placeholder?: string;
  /** Names the box for screen readers. */
  label?: string;
  /** Openers shown above an empty box. Choosing one puts it in the box. */
  suggestions?: string[];
  /** Your own buttons, such as attach or a model picker. */
  tools?: ReactNode;
  className?: string;
};

/** A message box that grows with the text. Enter sends, Shift and Enter starts a new line. */
export function PromptInput({
  onSend,
  busy = false,
  onStop,
  placeholder = "Ask anything",
  label = "Message",
  suggestions = [],
  tools,
  className = "",
}: PromptInputProps) {
  const id = useId();
  const [text, setText] = useState("");
  const box = useRef<HTMLTextAreaElement>(null);
  const empty = text.trim() === "";

  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (busy || empty) return;
    onSend(text.trim());
    setText("");
    box.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent) {
    // Enter also confirms a word in Japanese, Chinese or Hindi input, and on a
    // touch keyboard it is the only way to start a new line.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    if (matchMedia("(pointer: coarse)").matches) return;
    event.preventDefault();
    submit();
  }

  return (
    <form onSubmit={submit} className={`w-full text-left ${className}`}>
      {suggestions.length > 0 && text === "" && !busy ? (
        <ul className="mb-3 flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <li key={suggestion}>
              <button
                type="button"
                onClick={() => {
                  setText(suggestion);
                  box.current?.focus();
                }}
                className="cursor-pointer rounded-full border border-ink/25 bg-white px-4 py-2 text-left text-[14px] text-ink transition-colors duration-200 hover:border-sky hover:text-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
              >
                {suggestion}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="rounded-[26px] border border-ink/50 bg-white p-2 transition-[border-color,box-shadow] duration-300 focus-within:border-sky focus-within:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-sky)_20%,transparent),0_18px_40px_-18px_color-mix(in_srgb,var(--color-sky)_70%,transparent)]">
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <textarea
          ref={box}
          id={id}
          rows={1}
          value={text}
          placeholder={placeholder}
          enterKeyHint="enter"
          onChange={(event) => setText(event.target.value)}
          onKeyDown={onKeyDown}
          className="block field-sizing-content max-h-48 min-h-11 w-full resize-none bg-transparent px-3.5 py-2.5 text-[16px] leading-6 text-ink outline-none placeholder:text-slate"
        />
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1">{tools}</div>
          <button
            type={busy ? "button" : "submit"}
            onClick={busy ? onStop : undefined}
            aria-label={busy ? "Stop" : "Send"}
            aria-disabled={!busy && empty}
            className="relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-white transition-[background-color,color,scale] duration-300 ease-soft hover:bg-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky active:scale-[0.94] aria-disabled:cursor-default aria-disabled:bg-ink/10 aria-disabled:text-slate"
          >
            {/* The arrow lifts away and a square takes its place. */}
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden
              className={`absolute size-5 stroke-current stroke-2 transition-[translate,opacity] duration-300 ease-soft [stroke-linecap:round] [stroke-linejoin:round] motion-reduce:transition-none ${busy ? "-translate-y-3 opacity-0" : ""}`}
            >
              <path d="M10 16V4.5M5 9.5l5-5 5 5" />
            </svg>
            <span
              aria-hidden
              className={`size-3.5 rounded-[4px] bg-current transition-[scale,opacity] duration-300 ease-soft motion-reduce:transition-none ${busy ? "" : "scale-50 opacity-0"}`}
            />
          </button>
        </div>
      </div>
    </form>
  );
}
