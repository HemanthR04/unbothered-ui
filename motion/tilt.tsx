// MIT License. (c) 2026 Hemanth R and Studio Unbothered. https://unbothered.studio/library
"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type TiltProps = {
  children: ReactNode;
  /** The steepest angle, in degrees. */
  max?: number;
  className?: string;
};

/** Turns a card in space under the pointer, with light sliding across it. */
export function Tilt({ children, max = 10, className = "" }: TiltProps) {
  const card = useRef<HTMLDivElement>(null);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !card.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    const { style } = card.current;
    style.transitionDuration = "0.12s";
    style.transform = `rotateX(${(0.5 - y) * 2 * max}deg) rotateY(${(x - 0.5) * 2 * max}deg)`;
    style.setProperty("--light-x", `${x * 100}%`);
    style.setProperty("--light-y", `${y * 100}%`);
    style.setProperty("--light", "1");
  }

  function onPointerLeave() {
    if (!card.current) return;
    const { style } = card.current;
    style.transitionDuration = "";
    style.transform = "";
    style.setProperty("--light", "0");
  }

  return (
    <div onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className={`perspective-[900px] ${className}`}>
      <div
        ref={card}
        className="relative overflow-hidden rounded-[inherit] transition-transform duration-700 ease-soft will-change-transform motion-reduce:transform-none!"
      >
        {children}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--light-x,50%)_var(--light-y,50%),rgb(255_255_255/0.38),transparent_55%)] opacity-(--light,0) transition-opacity duration-500 motion-reduce:hidden"
        />
      </div>
    </div>
  );
}
