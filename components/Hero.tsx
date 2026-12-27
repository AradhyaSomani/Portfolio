"use client";

import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useLive, useStill, useTicker } from "@/lib/hooks";
import { Magnetic } from "./Magnetic";
import { Sculpture } from "./Sculpture";
import { StretchName } from "./StretchName";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { type: "spring" as const, stiffness: 110, damping: 18, delay },
});

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const sink = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [0, 220]);
  const lift = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [0, -90]);

  // The sculpture leans a few pixels away from the pointer.
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => {
      px.set((0.5 - e.clientX / innerWidth) * 44);
      py.set((0.5 - e.clientY / innerHeight) * 32);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [px, py, still]);

  return (
    <section id="top" ref={section} className="relative flex min-h-svh flex-col justify-between gap-8 overflow-clip px-[max(5vw,20px)] pb-8 pt-28">
      <motion.div
        className="absolute right-[-22vw] top-[8svh] aspect-square w-[108vw] max-w-[92svh] md:right-[-2vw] md:top-[3svh] md:w-[56vw]"
        style={{ y: sink }}
      >
        <motion.div
          className="h-full w-full"
          style={{ x: px, y: py }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 40, damping: 14, delay: 0.15 }}
        >
          <Sculpture className="h-full w-full" />
        </motion.div>
      </motion.div>

      <motion.div className="relative" {...rise(0.9)}>
        <a href="#contact" className="glass inline-flex min-h-11 items-center gap-3 rounded-full px-5 text-[15px] font-semibold hover:text-cyan">
          <span className="relative flex size-2.5">
            <span className="absolute inset-0 animate-[ping_2.2s_ease-out_infinite] rounded-full bg-cyan" />
            <span className="relative size-2.5 rounded-full bg-cyan" />
          </span>
          {site.availability}
        </a>
      </motion.div>

      <motion.div className="pointer-events-none relative drop-shadow-[0_6px_30px_#131316b0]" style={{ y: lift }}>
        <StretchName lines={[site.firstName, site.lastName]} />
      </motion.div>

      <div className="relative grid items-end gap-x-12 gap-y-7 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <motion.div {...rise(1.05)}>
          <Headline />
        </motion.div>
        <motion.div className="flex flex-col items-start gap-6" {...rise(1.2)}>
          <p className="max-w-[46ch] text-white [text-shadow:0_1px_14px_#131316]">{site.intro}</p>
          <div className="flex w-full items-center justify-between gap-6">
            <Magnetic>
              <a href="#projects" className="inline-flex min-h-14 items-center rounded-full bg-ember px-8 text-lg font-bold text-coal shadow-[0_14px_50px_-10px_#ff8a3d99] transition-colors hover:bg-white">
                Explore my work
              </a>
            </Magnetic>
            <a href="#about" aria-label="Scroll down" className="flex h-14 w-9 justify-center rounded-full border-2 border-white/50 pt-2.5 hover:border-cyan">
              <motion.span
                className="h-3 w-1 rounded-full bg-white"
                animate={still ? undefined : { y: [0, 18, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** The headline keeps its first half and swaps its ending every few seconds. */
function Headline() {
  const { ref, live } = useLive<HTMLParagraphElement>();
  const [n, setN] = useState(0);
  useTicker(() => setN((v) => (v + 1) % site.headlineEndings.length), 3400, live);

  return (
    <p ref={ref} className="text-[clamp(1.6rem,3.1vw,2.9rem)] font-semibold leading-[1.12] tracking-[-0.02em] [text-wrap:balance] [text-shadow:0_2px_20px_#131316]">
      <span className="sr-only">
        {site.headline} {site.headlineEndings[0]}
      </span>
      <span aria-hidden>
        {site.headline}
        <span className="relative block h-[1.25em] overflow-hidden text-cyan">
          <AnimatePresence initial={false}>
            <motion.span
              key={n}
              className="absolute inset-x-0 top-0 whitespace-nowrap"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              exit={{ y: "-110%" }}
              transition={{ type: "spring", stiffness: 130, damping: 20 }}
            >
              {site.headlineEndings[n]}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </p>
  );
}
