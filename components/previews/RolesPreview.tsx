"use client";

import { useState } from "react";
import { useLive, useTicker } from "@/lib/hooks";

const roles = ["User", "Member", "Admin"];
/** Lowest role that can use each feature. */
const features: [string, number][] = [
  ["Club events", 0],
  ["Own profile", 0],
  ["Meetings and RSVPs", 1],
  ["Announcements", 1],
  ["Member directory", 1],
  ["Schedule meetings", 2],
  ["Mark attendance", 2],
  ["Manage roles", 2],
];

/** Access table. The chosen role lights up what it can reach. */
export function RolesPreview({ detail = false }: { detail?: boolean }) {
  const { ref, live } = useLive<HTMLDivElement>();
  const [role, setRole] = useState(1);
  const [held, setHeld] = useState(false);
  useTicker(() => setRole((r) => (r + 1) % 3), 1900, live && !held);

  return (
    <div ref={ref} className="flex h-full flex-col justify-center gap-[clamp(10px,1.4vw,18px)] p-[clamp(18px,2.6vw,40px)]">
      <div className="flex gap-2">
        {roles.map((name, i) => {
          const look = `flex-1 rounded-full border-2 py-1.5 text-center text-[15px] font-bold transition-colors ${i === role ? "border-ember bg-ember text-coal" : "border-white/25"}`;
          return detail ? (
            <button
              key={name}
              aria-pressed={i === role}
              className={`${look} min-h-11`}
              onClick={() => {
                setHeld(true);
                setRole(i);
              }}
            >
              {name}
            </button>
          ) : (
            <span key={name} className={look}>
              {name}
            </span>
          );
        })}
      </div>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-[clamp(6px,0.9vw,12px)]">
        {features.map(([name, needs]) => {
          const on = role >= needs;
          return (
            <li key={name} className={`flex items-center gap-2.5 text-[15px] leading-tight transition-colors duration-300 ${on ? "font-semibold" : "text-white/45"}`}>
              <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" className="shrink-0">
                <circle cx="9" cy="9" r="8" fill={on ? "#ff8a3d" : "none"} stroke={on ? "#ff8a3d" : "#77758a"} strokeWidth="1.6" className="transition-all duration-300" />
                {on && <path d="m5.2 9.2 2.6 2.6 5-5.4" fill="none" stroke="#131316" strokeWidth="2" />}
              </svg>
              {name}
              <span className="sr-only">{on ? "allowed" : "not allowed"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
