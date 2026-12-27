"use client";

import { useMemo, useState } from "react";
import { seeded, useLive, useTicker } from "@/lib/hooks";

type State = "free" | "taken" | "mine";

/** A curved seat map that fills up on its own. Free seats can be picked, up to four. */
export function SeatPreview({ detail = false }: { detail?: boolean }) {
  const { ref, live } = useLive<HTMLDivElement>();
  const seats = useMemo(
    () =>
      Array.from({ length: 6 }, (_, row) => {
        const count = 10 + row;
        const radius = 420 + row * 40;
        return Array.from({ length: count }, (_, i) => {
          const angle = ((i - (count - 1) / 2) * 34) / radius;
          return {
            id: `${"ABCDEF"[row]}${i + 1}`,
            x: +(300 + Math.sin(angle) * radius).toFixed(1),
            y: +(-300 + Math.cos(angle) * radius).toFixed(1),
          };
        });
      }).flat(),
    [],
  );
  const [states, setStates] = useState<State[]>(() => {
    const random = seeded(7);
    return seats.map(() => (random() < 0.32 ? "taken" : "free"));
  });
  const mine = states.filter((s) => s === "mine").length;

  useTicker(
    () =>
      setStates((now) => {
        const free = now.flatMap((s, i) => (s === "free" ? [i] : []));
        // Nearly sold out: everyone else's seats open up again.
        if (free.length < 14) return now.map((s) => (s === "taken" && Math.random() < 0.7 ? "free" : s));
        const pick = free[Math.floor(Math.random() * free.length)];
        return now.map((s, i) => (i === pick ? "taken" : s));
      }),
    420,
    live,
  );

  const toggle = (i: number) =>
    setStates((now) => {
      const held = now.filter((s) => s === "mine").length;
      if (now[i] === "taken" || (now[i] === "free" && held >= 4)) return now;
      return now.map((s, n) => (n === i ? (s === "mine" ? "free" : "mine") : s));
    });

  return (
    <div ref={ref} className="relative h-full">
      <svg viewBox="0 0 600 392" preserveAspectRatio="xMidYMid meet" className="h-full w-full" role="group" aria-label="Seat map">
        <path d="M150 42Q300 78 450 42" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <path d="M150 42Q300 78 450 42L540 345H60Z" fill="#a98bff" opacity=".09" />
        {seats.map((seat, i) => {
          const state = states[i];
          // Seats are keyboard stops only in the detail view, where they are the main thing to try.
          const keyboard = detail && state !== "taken";
          return (
            <circle
              key={seat.id}
              cx={seat.x}
              cy={seat.y}
              r={state === "mine" ? 14 : 11.5}
              fill={state === "mine" ? "#ff8a3d" : state === "taken" ? "#4a3a8c" : "#fff"}
              className={`transition-all duration-300 ${state === "taken" ? "" : "relative z-10 cursor-pointer hover:fill-cyan"}`}
              onClick={(e) => {
                e.stopPropagation();
                toggle(i);
              }}
              {...(keyboard && {
                role: "button",
                tabIndex: 0,
                "aria-pressed": state === "mine",
                "aria-label": `Seat ${seat.id}`,
                onKeyDown: (e: React.KeyboardEvent) => {
                  if (e.key !== "Enter" && e.key !== " ") return;
                  e.preventDefault();
                  toggle(i);
                },
              })}
            />
          );
        })}
      </svg>
      {mine > 0 && (
        <p role="status" className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ember px-4 py-1.5 text-[15px] font-bold text-coal">
          {mine === 4 ? "4 seats held, that’s the limit" : `${mine} seat${mine > 1 ? "s" : ""} held for you`}
        </p>
      )}
    </div>
  );
}
