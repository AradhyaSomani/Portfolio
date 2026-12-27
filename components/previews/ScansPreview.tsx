"use client";

import { useMemo, useState } from "react";
import { useLive, useTicker } from "@/lib/hooks";

/** Name, grid resolution, and how tightly the method focuses. */
const methods: [string, number, number][] = [
  ["Grad-CAM", 7, 5],
  ["Grad-CAM++", 8, 7],
  ["Score-CAM", 7, 8],
  ["SmoothGrad", 18, 9],
  ["Integrated Gradients", 20, 13],
  ["Occlusion", 5, 6],
  ["Prediction difference", 10, 7],
  ["LIME", 6, 4],
];
const ramp = ["#241a4d", "#4a2bb0", "#8a4be0", "#d9568f", "#ff8a3d", "#ffd9a8"];

/** Eight abstract heatmaps of the same spot, one for each explanation method. */
export function ScansPreview({ detail = false }: { detail?: boolean }) {
  const { ref, live } = useLive<HTMLDivElement>();
  const [lit, setLit] = useState(0);
  useTicker(() => setLit((n) => (n + 1) % methods.length), 1100, live);

  const tiles = useMemo(
    () =>
      methods.map(([name, grid, focus], m) => {
        const cells = [];
        for (let r = 0; r < grid; r++)
          for (let c = 0; c < grid; c++) {
            const x = (c + 0.5) / grid;
            const y = (r + 0.5) / grid;
            const inside = Math.hypot(x - 0.5, (y - 0.52) * 0.92) < 0.45;
            if (!inside) continue;
            const spot = Math.exp(-focus * 1.6 * ((x - 0.62) ** 2 + (y - 0.4) ** 2) * 2.4);
            const texture = grid > 12 ? (Math.sin(c * 12.9 + r * 78.2 + m) * 43758.5) % 1 : 0;
            const heat = Math.max(0, Math.min(0.999, spot * (1 + texture * 0.7)));
            cells.push({ c, r, fill: ramp[Math.floor(heat * ramp.length)] });
          }
        return { name, grid, cells };
      }),
    [],
  );

  return (
    <div ref={ref} className={`grid h-full content-center gap-[clamp(8px,1.2vw,18px)] p-[clamp(14px,2vw,32px)] ${detail ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-4"}`}>
      {tiles.map(({ name, grid, cells }, i) => (
        <figure key={name} className={`transition-opacity duration-500 ${i === lit ? "" : "opacity-55"}`}>
          <svg aria-hidden viewBox={`0 0 ${grid} ${grid}`} className="block w-full" shapeRendering="crispEdges">
            {cells.map(({ c, r, fill }) => (
              <rect key={`${c}-${r}`} x={c} y={r} width="1.02" height="1.02" fill={fill} />
            ))}
          </svg>
          <figcaption className={detail ? "mt-2 text-center text-[15px]" : "sr-only"}>{name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
