"use client";

import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useId, useRef } from "react";
import { useLive } from "@/lib/hooks";

const HEX = "M300 62 425 134 425 278 300 350 175 278 175 134Z";
const CRACK = "M424 176 386 190 372 180 348 204 356 214 338 226";

function Part({ heat }: { heat?: boolean }) {
  const id = useId();
  return (
    <>
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={heat ? "#3b1fb0" : "#f1f3f7"} />
          <stop offset=".5" stopColor={heat ? "#2a1580" : "#a3a8b5"} />
          <stop offset="1" stopColor={heat ? "#1f1060" : "#5d6270"} />
        </linearGradient>
        <radialGradient id={`${id}h`}>
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset=".25" stopColor="#ff8a3d" />
          <stop offset=".6" stopColor="#d63b7a" stopOpacity=".7" />
          <stop offset="1" stopColor="#6d3df5" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <path d={HEX} />
        </clipPath>
      </defs>
      {!heat && <path d={HEX} transform="translate(12 18)" fill="#000" opacity=".5" />}
      <path d={HEX} fill={`url(#${id}m)`} stroke={heat ? "#35e0ff" : "#fff"} strokeWidth="3" strokeLinejoin="round" />
      <g clipPath={`url(#${id}c)`} fill="none" stroke={heat ? "#6d3df5" : "#fff"} opacity=".5">
        <circle cx="300" cy="206" r="116" strokeWidth="2" />
        <circle cx="300" cy="206" r="108" strokeWidth="1" />
      </g>
      <circle cx="300" cy="206" r="66" fill={heat ? "#131316" : "#2f3440"} stroke={heat ? "#35e0ff" : "#e4e7ee"} strokeWidth="5" />
      {[58, 52, 46].map((r) => (
        <circle key={r} cx="300" cy="206" r={r} fill="none" stroke={heat ? "#3b1fb0" : "#7b8191"} strokeWidth="2.5" />
      ))}
      <path d={CRACK} fill="none" stroke={heat ? "#fff" : "#4a4f5c"} strokeWidth={heat ? 3 : 2.5} strokeLinejoin="round" />
      {heat && <circle cx="380" cy="198" r="74" fill={`url(#${id}h)`} style={{ mixBlendMode: "screen" }} />}
    </>
  );
}

/** A machined nut with a hairline crack. The lens shows what a model would see. */
export function DefectPreview() {
  const { ref, live } = useLive<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const held = useRef(false);
  const x = useMotionValue(372);
  const y = useMotionValue(200);
  const sx = useSpring(x, { stiffness: 90, damping: 18 });
  const sy = useSpring(y, { stiffness: 90, damping: 18 });
  const clip = useMotionTemplate`circle(92px at ${sx}px ${sy}px)`;

  useAnimationFrame((t) => {
    if (!live || held.current) return;
    x.set(300 + Math.cos(t / 1500) * 96);
    y.set(206 + Math.sin(t / 1050) * 74);
  });

  return (
    <div
      ref={ref}
      className="h-full"
      onPointerMove={(e) => {
        const matrix = svg.current?.getScreenCTM()?.inverse();
        if (!matrix) return;
        const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix);
        held.current = true;
        x.set(point.x);
        y.set(point.y);
      }}
      onPointerLeave={() => (held.current = false)}
    >
      <svg ref={svg} viewBox="0 0 600 412" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="A metal nut with a crack that glows on the heatmap">
        <Part />
        <motion.g style={{ clipPath: clip }}>
          <rect width="600" height="412" fill="#131316" />
          <Part heat />
        </motion.g>
        <motion.circle cx={sx} cy={sy} r="92" fill="none" stroke="#35e0ff" strokeWidth="4" />
      </svg>
    </div>
  );
}
