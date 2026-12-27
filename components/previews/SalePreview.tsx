"use client";

import { useState } from "react";
import { useLive, useTicker } from "@/lib/hooks";

const UNITS = 100;
const BUYERS = 10000;
const ROUND = 12; // buyers who read the stock at the same moment

type Sale = { sold: number; seen: number };

/** One round of the race. Without the atomic step, everyone trusts the same stale count. */
function step({ sold, seen }: Sale, atomic: boolean): Sale {
  const buyers = Math.min(ROUND, BUYERS - seen);
  const stockRead = sold;
  for (let i = 0; i < buyers; i++) if ((atomic ? sold : stockRead) < UNITS) sold++;
  return { sold, seen: seen + buyers };
}

export function SalePreview({ detail = false }: { detail?: boolean }) {
  const { ref, live, still } = useLive<HTMLDivElement>();
  const [atomic, setAtomic] = useState(true);
  const [sale, setSale] = useState<Sale>({ sold: 0, seen: 0 });
  const [rest, setRest] = useState(0);

  useTicker(
    () => {
      if (sale.seen < BUYERS) {
        let next = sale;
        const rounds = sale.sold < UNITS ? 1 : 40;
        for (let i = 0; i < rounds && next.seen < BUYERS; i++) next = step(next, atomic);
        setSale(next);
      } else if (!detail) {
        // On the card, pause on the result and then run again.
        if (rest > 22) {
          setSale({ sold: 0, seen: 0 });
          setRest(0);
        } else setRest(rest + 1);
      }
    },
    130,
    live,
  );

  const finish = (mode: boolean) => {
    let next: Sale = { sold: 0, seen: 0 };
    while (next.seen < BUYERS) next = step(next, mode);
    return next;
  };
  const run = (mode: boolean) => {
    setAtomic(mode);
    setSale(still ? finish(mode) : { sold: 0, seen: 0 });
  };
  const shown = still && sale.seen === 0 ? finish(atomic) : sale;
  const over = Math.max(0, shown.sold - UNITS);

  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-5 p-[clamp(20px,4vw,48px)]">
      {detail && (
        <div className="flex flex-wrap gap-3">
          {[true, false].map((mode) => (
            <button
              key={String(mode)}
              aria-pressed={atomic === mode}
              onClick={() => run(mode)}
              className={`min-h-11 rounded-full border-2 px-5 font-bold transition-colors ${atomic === mode ? "border-ember bg-ember text-coal" : "border-white/35 hover:border-white"}`}
            >
              {mode ? "Atomic reserve" : "Check, then write"}
            </button>
          ))}
        </div>
      )}
      <div aria-hidden className="grid grid-cols-20 gap-[clamp(3px,0.5vw,7px)]">
        {Array.from({ length: Math.max(UNITS, shown.sold) }, (_, i) => (
          <span
            key={i}
            className={`${detail ? "aspect-[4/5]" : "aspect-[3/5]"} rounded-[3px] border-2 transition-all duration-300 ${
              i >= UNITS ? "scale-110 border-white bg-white" : i < shown.sold ? "border-ember bg-ember" : "border-ember/40"
            }`}
          />
        ))}
      </div>
      <dl className="flex flex-wrap gap-x-[clamp(14px,3vw,36px)] gap-y-2 tabular-nums">
        {(
          [
            ["buyers served", shown.seen],
            ["phones sold", shown.sold],
            ["oversold", over],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-[15px] text-mist">{label}</dt>
            <dd className="display text-[clamp(1.6rem,3vw,2.6rem)]">{value.toLocaleString("en")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
