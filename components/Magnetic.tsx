"use client";

import { motion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { useStill } from "@/lib/hooks";

/** Pulls its child gently toward the pointer. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const still = useStill();
  const x = useSpring(0, { stiffness: 220, damping: 14 });
  const y = useSpring(0, { stiffness: 220, damping: 14 });

  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * strength);
    y.set((e.clientY - box.top - box.height / 2) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <span className="-m-4 inline-block p-4" onPointerMove={move} onPointerLeave={leave}>
      <motion.span className="inline-block" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
