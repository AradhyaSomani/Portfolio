"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { seeded, useLive } from "@/lib/hooks";

const DAYS = 26; // five trading days before the call to twenty after
const CALL = 5;

/** A voice on the left. On the right, two share prices that part at the call and then drift nowhere. */
export function TonePreview() {
  const { ref, live, still } = useLive<HTMLDivElement>();
  const { bars, better, worse } = useMemo(() => {
    const random = seeded(23);
    const bars = Array.from({ length: 34 }, (_, i) => ({ size: 0.16 + 0.84 * Math.abs(Math.sin(i * 0.62) * Math.cos(i * 0.21)) * (0.55 + 0.45 * random()), tone: random() }));
    const path = (side: number) =>
      Array.from({ length: DAYS }, (_, d) => {
        const moved = d <= CALL - 1 ? 0 : d === CALL ? 0.72 : 1;
        const y = 50 - side * moved * 26 + (random() - 0.5) * 5;
        return `${d ? "L" : "M"}${((d / (DAYS - 1)) * 100).toFixed(1)} ${y.toFixed(1)}`;
      }).join("");
    return { bars, better: path(1), worse: path(-1) };
  }, []);

  return (
    <div ref={ref} className="flex h-full flex-col p-[clamp(18px,2.6vw,40px)]" role="img" aria-label="A sketch of the result. Prices part on the day of the call and then stay flat">
      <div aria-hidden className="grid min-h-0 flex-1 grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(18px,3vw,52px)]">
        <div className="flex items-center gap-[2px] sm:gap-[3px]">
          {bars.map(({ size, tone }, i) => (
            <motion.span
              key={i}
              className="min-w-0 flex-1 rounded-full"
              style={{ height: `${size * 82}%`, background: tone > 0.62 ? "#a98bff" : tone < 0.16 ? "#ff8a3d" : "#5b5968" }}
              animate={live ? { scaleY: [1, 0.45 + tone * 0.4, 1] } : { scaleY: 1 }}
              transition={live ? { duration: 0.9 + tone, repeat: Infinity, ease: "easeInOut", delay: i * 0.04 } : { duration: 0 }}
            />
          ))}
        </div>
        <div className="relative">
          <span className="absolute inset-y-0 border-l-2 border-dashed border-white/35" style={{ left: `${((CALL - 0.5) / (DAYS - 1)) * 100}%` }} />
          <motion.svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            initial={still ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: [0.3, 0.1, 0.2, 1] }}
          >
            {[
              [worse, "#ff8a3d"],
              [better, "#a98bff"],
            ].map(([d, color]) => (
              <path key={color} d={d} fill="none" stroke={color} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            ))}
          </motion.svg>
          <span className="absolute right-0 top-[4%] text-[15px] font-bold">Tone improved</span>
          <span className="absolute bottom-[4%] right-0 text-[15px] font-bold">Tone fell</span>
        </div>
      </div>
      <div aria-hidden className="mt-3 grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(18px,3vw,52px)] text-[15px] text-mist">
        <span>The call</span>
        <span className="flex justify-between gap-3">
          <span>Share price</span>
          <span>Sketch</span>
        </span>
      </div>
    </div>
  );
}
