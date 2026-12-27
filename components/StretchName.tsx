"use client";

import { useEffect, useRef } from "react";
import { useStill } from "@/lib/hooks";

const REST = 100;

/**
 * The name, set in a variable-width typeface. Letters unfold on load, then
 * widen near the pointer while their neighbours tighten up to make room.
 */
export function StretchName({ lines }: { lines: string[] }) {
  const root = useRef<HTMLHeadingElement>(null);
  const still = useStill();

  useEffect(() => {
    const letters = [...(root.current?.querySelectorAll<HTMLElement>("[data-letter]") ?? [])];
    const paint = (el: HTMLElement, width: number, rise: number) => {
      el.style.fontVariationSettings = `"wdth" ${width.toFixed(1)}`;
      el.style.transform = `translateY(${rise.toFixed(1)}%)`;
    };
    if (still) {
      letters.forEach((el) => paint(el, REST, 0));
      return;
    }

    const width = letters.map(() => 50);
    const rise = letters.map(() => 115);
    const start = performance.now();
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const loop = (now: number) => {
      frame = 0;
      let moving = false;
      const boxes = letters.map((el) => el.parentElement!.getBoundingClientRect());
      const reach = innerWidth * 0.2;
      letters.forEach((el, i) => {
        if (now - start < 250 + i * 55) {
          moving = true;
          return;
        }
        let target = REST;
        if (pointer) {
          const dx = pointer.x - (boxes[i].left + boxes[i].width / 2);
          const dy = pointer.y - (boxes[i].top + boxes[i].height / 2);
          const near = Math.max(0, 1 - Math.hypot(dx, dy * 1.4) / reach);
          const sameLine = Math.max(0, 1 - Math.abs(dy) / reach);
          target = REST + near * 50 - (1 - near) * sameLine * 22;
        }
        width[i] += (target - width[i]) * 0.12;
        rise[i] += (0 - rise[i]) * 0.11;
        if (Math.abs(target - width[i]) > 0.15 || rise[i] > 0.15) moving = true;
        paint(el, width[i], rise[i]);
      });
      if (moving) frame = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || scrollY > innerHeight) return;
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };
    wake();
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [still]);

  return (
    <h1 ref={root} className="font-display text-[clamp(3.6rem,min(17vw,30svh),17rem)] font-extrabold leading-[0.8] tracking-[-0.03em]">
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, n) => (
        <span key={line} aria-hidden className={`flex whitespace-nowrap ${n ? "md:pl-[12vw]" : ""}`}>
          {[...line].map((letter, i) => (
            <span key={i} className="-mb-[0.22em] inline-block overflow-hidden pb-[0.22em] pt-[0.08em]">
              <span data-letter className="inline-block" style={{ transform: "translateY(115%)" }}>
                {letter}
              </span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
