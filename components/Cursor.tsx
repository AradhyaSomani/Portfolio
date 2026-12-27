"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer, useStill } from "@/lib/hooks";

/** A small ring that trails the real cursor. It turns into an arrow over things that open. */
export function Cursor() {
  const fine = useFinePointer();
  const still = useStill();
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const ring = { stiffness: 900, damping: 48 };
  const rx = useSpring(x, ring);
  const ry = useSpring(y, ring);
  const [opens, setOpens] = useState(false);
  const [hot, setHot] = useState(false);
  const on = fine && !still;

  useEffect(() => {
    if (!on) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target instanceof Element ? e.target : null;
      const link = target?.closest("a, button");
      setHot(!!link);
      // Links inside a card keep the plain ring. Only the card itself shows the arrow.
      setOpens(!!target?.closest("[data-opens]") && (!link || link.hasAttribute("data-cover")));
    };
    // A click can open or close a view under a pointer that isn't moving.
    const click = () => setOpens(false);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("click", click);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("click", click);
    };
  }, [on, x, y]);

  if (!on) return null;
  const size = opens ? 18 : hot ? 15 : 10;
  return (
    <div aria-hidden className="pointer-events-none">
      <motion.div className="fixed left-0 top-0 z-[80]" style={{ x: rx, y: ry }}>
        <motion.div
          className="flex items-center justify-center rounded-full border-[1.5px] text-coal"
          initial={false}
          animate={{
            width: size,
            height: size,
            x: "-50%",
            y: "-50%",
            backgroundColor: opens ? "#ffffff" : "#ffffff00",
            borderColor: opens ? "#ffffff" : hot ? "#35e0ff" : "#ffffff90",
          }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
        >
          {opens && (
            <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M2 10 10 2M3.5 2H10v6.5" />
            </svg>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
