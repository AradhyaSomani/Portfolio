"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { seeded, useLive, useTicker } from "@/lib/hooks";

type Line = 0 | 1 | 2 | 3;
/** A squad of 15: keepers, defenders, midfielders and forwards. */
const squad = [2, 5, 5, 3].flatMap((count, line) => Array.from({ length: count }, (_, i) => ({ id: `${line}-${i}`, line: line as Line, base: [3.6, 3.7, 4.2, 4.1][line] - i * 0.35 })));
const least = [1, 3, 2, 1];
const columns = [9, 29, 52, 74];

/** The best legal eleven: the fewest each line allows, then the highest scores left. One keeper only. */
function choose(points: number[]) {
  const order = squad.map((_, i) => i).sort((a, b) => points[b] - points[a]);
  const must = least.flatMap((count, line) => order.filter((i) => squad[i].line === line).slice(0, count));
  const rest = order.filter((i) => squad[i].line > 0 && !must.includes(i)).slice(0, 4);
  return { eleven: new Set([...must, ...rest]), captain: order[0] };
}

/** A pitch where the line-up is picked again each week from new predicted points. */
export function PitchPreview() {
  const { ref, live } = useLive<HTMLDivElement>();
  const [week, setWeek] = useState(0);
  useTicker(() => setWeek((w) => (w + 1) % 12), 2600, live);

  const { points, eleven, captain } = useMemo(() => {
    const random = seeded(97 + week * 1013);
    random();
    const points = squad.map(({ base }) => Math.max(0.8, base + (random() + random() - 1) * 2.4));
    return { points, ...choose(points) };
  }, [week]);

  const place = (i: number) => {
    const { line } = squad[i];
    const on = eleven.has(i);
    const group = squad.flatMap((p, n) => (eleven.has(n) === on && (!on || p.line === line) ? [n] : []));
    return { left: `${on ? columns[line] : 93}%`, top: `${((group.indexOf(i) + 0.5) / group.length) * 88 + 6}%` };
  };

  return (
    <div ref={ref} className="relative h-full overflow-hidden" role="img" aria-label="A football pitch with eleven players and their predicted points, and four on the bench">
      <div aria-hidden className="absolute inset-y-[5%] left-[3%] right-[14%] border-2 border-white/20">
        <span className="absolute inset-y-0 left-1/2 border-l-2 border-white/20" />
        <span className="absolute left-1/2 top-1/2 aspect-square h-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/20" />
        <span className="absolute inset-y-[24%] left-0 w-[13%] border-2 border-l-0 border-white/20" />
        <span className="absolute inset-y-[24%] right-0 w-[13%] border-2 border-r-0 border-white/20" />
      </div>
      {squad.map(({ id }, i) => {
        const on = eleven.has(i);
        const lead = i === captain;
        return (
          <motion.span
            key={id}
            aria-hidden
            className={`absolute -ml-[19px] -mt-[19px] grid size-[38px] place-items-center rounded-full text-[15px] font-bold tabular-nums transition-colors duration-500 md:-ml-6 md:-mt-6 md:size-12 md:text-base ${lead ? "bg-ember text-coal" : on ? "bg-cyan text-coal" : "border-2 border-white/30 bg-coal text-mist"}`}
            initial={false}
            animate={place(i)}
            transition={{ type: "spring", stiffness: 70, damping: 15 }}
          >
            {points[i].toFixed(1)}
            {lead && <b className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-white text-[13px] leading-none text-coal">C</b>}
          </motion.span>
        );
      })}
    </div>
  );
}
