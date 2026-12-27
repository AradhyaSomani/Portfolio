"use client";

import { useEffect, useRef } from "react";
import { useLive } from "@/lib/hooks";

const height = (x: number, y: number) =>
  0.5 + 0.24 * Math.sin(x * 5.1 + y * 2.2) + 0.2 * Math.cos(y * 6.4 - x * 2.7) + 0.12 * Math.sin((x + y) * 11);

/** Dot-matrix terrain. Dots under the water line turn cyan, and the shoreline burns orange. */
export function FloodPreview() {
  const { ref, live } = useLive<HTMLDivElement>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const time = useRef(2.2);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const ratio = Math.min(devicePixelRatio, 2);
      if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
        el.width = Math.round(w * ratio);
        el.height = Math.round(h * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const gap = Math.max(13, w / 46);
      const water = 0.44 + 0.24 * Math.sin(time.current * 0.55);
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const ground = height(x / w, y / w);
          const ripple = 0.018 * Math.sin(time.current * 2.4 + x * 0.05 + y * 0.03);
          const depth = water + ripple - ground;
          ctx.fillStyle = depth > 0.03 ? "#35e0ff" : depth > -0.03 ? "#ff8a3d" : "#77758a";
          ctx.beginPath();
          ctx.arc(x, y, gap * (depth > 0 ? 0.24 + Math.min(depth, 0.5) * 0.42 : 0.1 + ground * 0.13), 0, 7);
          ctx.fill();
        }
      }
    };
    const loop = (now: number) => {
      if (last) time.current += Math.min(now - last, 50) / 1000;
      last = now;
      draw();
      frame = requestAnimationFrame(loop);
    };
    const sizes = new ResizeObserver(draw);
    sizes.observe(el);
    if (live) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
    };
  }, [live]);

  return (
    <div ref={ref} className="h-full">
      <canvas ref={canvas} role="img" aria-label="Water rising and falling over dotted terrain" className="block h-full w-full" />
    </div>
  );
}
