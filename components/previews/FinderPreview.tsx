"use client";

import { useEffect, useRef, useState } from "react";
import { seeded, useLive, useTicker } from "@/lib/hooks";

const ALL = 5648;
/** What the site's search returned for prices of 24 December 2026. */
const searches = [
  { ask: "Low debt and growing fast", rules: ["Sales growth ≥ 15%", "Profit growth ≥ 15%", "Debt to equity < 1"], found: 402 },
  { ask: "Near 52 week high with low debt", rules: ["Within 5% of the high", "Debt to equity < 1"], found: 104 },
  { ask: "P/E below 15 and promoters buying", rules: ["Promoters raised their stake", "P/E < 15"], found: 49 },
  { ask: "Large pharma companies with ROE above 20", rules: ["Large", "Healthcare", "ROE > 20%"], found: 7 },
];

/** Plain words become rules, and the matching companies light up. One dot is one company. */
export function FinderPreview({ detail = false }: { detail?: boolean }) {
  const { ref, live, still } = useLive<HTMLDivElement>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useTicker(() => setAt((i) => (i + 1) % searches.length), 3400, live && !held);
  const { ask, rules, found } = searches[at];

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const random = seeded(311 + at * 77);
    const lit = new Set<number>();
    while (lit.size < found) lit.add(Math.floor(random() * ALL));
    const order = [...lit];
    let frame = 0;
    let shown = still ? 1 : 0;

    const draw = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio, 2);
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const across = Math.ceil(Math.sqrt((ALL * w) / h));
      const gap = Math.min(w / across, h / Math.ceil(ALL / across));
      const left = (w - gap * across) / 2;
      const dot = (n: number, size: number) => {
        ctx.beginPath();
        ctx.arc(left + ((n % across) + 0.5) * gap, (Math.floor(n / across) + 0.5) * gap, size, 0, 7);
        ctx.fill();
      };
      ctx.fillStyle = "#4a4856";
      for (let n = 0; n < ALL; n++) if (!lit.has(n)) dot(n, gap * 0.2);
      ctx.fillStyle = "#a98bff";
      for (const n of order.slice(0, Math.ceil(order.length * shown))) dot(n, Math.max(gap * 0.46, 1.3));
    };
    const start = performance.now();
    const grow = (now: number) => {
      shown = Math.min(1, (now - start) / 800);
      draw();
      if (shown < 1) frame = requestAnimationFrame(grow);
    };
    if (still) draw();
    else frame = requestAnimationFrame(grow);
    const sizes = new ResizeObserver(draw);
    sizes.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
    };
  }, [at, found, still]);

  return (
    <div ref={ref} className="flex h-full flex-col gap-3.5 p-[clamp(18px,2.6vw,40px)]">
      {detail ? (
        <div role="group" aria-label="Example searches" className="flex flex-wrap gap-2">
          {searches.map((s, i) => (
            <button
              key={s.ask}
              aria-pressed={i === at}
              onClick={() => {
                setHeld(true);
                setAt(i);
              }}
              className={`min-h-11 rounded-full border-2 px-4 text-left text-[15px] font-bold transition-colors ${i === at ? "border-violet-soft bg-violet-soft text-coal" : "border-white/25 hover:border-white"}`}
            >
              {s.ask}
            </button>
          ))}
        </div>
      ) : (
        <p className="truncate rounded-xl border-2 border-white/30 bg-coal px-4 py-2 font-semibold">{ask}</p>
      )}
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-semibold text-white/85">
        {rules.map((rule) => (
          <li key={rule} className="whitespace-nowrap">
            {rule}
          </li>
        ))}
      </ul>
      <canvas ref={canvas} role="img" aria-label={`${found} of ${ALL.toLocaleString("en-US")} companies lit`} className={`block min-h-0 w-full ${detail ? "h-[clamp(170px,26vw,300px)]" : "flex-1"}`} />
      <p className="text-[15px] text-mist">
        <b className="text-white">{found}</b> of {ALL.toLocaleString("en-US")} companies
      </p>
    </div>
  );
}
