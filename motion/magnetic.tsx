// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library
"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type MagneticProps = {
  children: ReactNode;
  /** 0 stays put, 1 follows the pointer all the way. */
  strength?: number;
  className?: string;
};

/** Leans towards the pointer and springs back when it leaves. */
export function Magnetic({ children, strength = 0.35, className = "" }: MagneticProps) {
  const inner = useRef<HTMLSpanElement>(null);

  function onPointerMove(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse" || !inner.current) return;
    // Measure the outer box: it never moves, so the pull stays steady.
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) * strength;
    const y = (event.clientY - box.top - box.height / 2) * strength;
    inner.current.style.transitionDuration = "0.15s";
    inner.current.style.translate = `${x}px ${y}px`;
  }

  function onPointerLeave() {
    if (!inner.current) return;
    inner.current.style.transitionDuration = "";
    inner.current.style.translate = "";
  }

  return (
    <span onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className={`-m-4 inline-block p-4 ${className}`}>
      {/* The linear() curve is a spring: it overshoots, then settles. */}
      <span
        ref={inner}
        className="inline-block transition-[translate] duration-700 ease-[linear(0,0.32_9%,0.86_21%,1.09_30%,1.13_36%,1.07_47%,0.99_62%,0.98_70%,1)] motion-reduce:translate-none!"
      >
        {children}
      </span>
    </span>
  );
}
