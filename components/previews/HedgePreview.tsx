"use client";

import { motion, useInView } from "framer-motion";
import { useMemo, useRef } from "react";
import { seeded, useStill } from "@/lib/hooks";

const W = 600;
const H = 100;

/** A fan of simulated price paths. The five that end lowest are the tail. It stretches to fit any shape of box. */
export function HedgePreview() {
  const still = useStill();
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true });
  const layers = useMemo(() => {
    const random = seeded(41);
    const all = Array.from({ length: 44 }, () => {
      let y = 0;
      return Array.from({ length: 41 }, (_, i) => (i ? (y += random() + random() + random() - 1.5) : 0));
    }).sort((a, b) => b[40] - a[40]);
    const values = all.flat();
    const low = Math.min(...values);
    const range = Math.max(...values) - low;
    const draw = (points: number[]) => points.map((y, i) => `${i ? "L" : "M"}${(i / 40) * W} ${(6 + ((y - low) / range) * (H - 12)).toFixed(2)}`).join("");
    return [
      { paths: all.slice(5).map(draw), stroke: "url(#hedge-line)", width: 1.5, opacity: 0.6, delay: 0 },
      { paths: all.slice(0, 5).map(draw), stroke: "#ff8a3d", width: 3, opacity: 1, delay: 0.8 },
    ];
  }, []);

  return (
    <div ref={box} className="relative h-full w-full" role="img" aria-label="Simulated price paths with the worst few highlighted">
      {layers.map(({ paths, stroke, width, opacity, delay }) => (
        <motion.svg
          key={stroke}
          aria-hidden
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
          initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
          animate={{ clipPath: seen || still ? "inset(0% 0% 0% 0%)" : "inset(0% 100% 0% 0%)" }}
          transition={still ? { duration: 0 } : { duration: 2, delay, ease: [0.3, 0.1, 0.2, 1] }}
        >
          <defs>
            <linearGradient id="hedge-line" gradientUnits="userSpaceOnUse" x1="0" x2={W}>
              <stop offset="0" stopColor="#6d3df5" />
              <stop offset="1" stopColor="#35e0ff" />
            </linearGradient>
          </defs>
          {paths.map((d) => (
            <path key={d} d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinejoin="round" opacity={opacity} vectorEffect="non-scaling-stroke" />
          ))}
        </motion.svg>
      ))}
    </div>
  );
}
