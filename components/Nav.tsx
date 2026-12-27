"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";

export function Nav() {
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });

  useEffect(() => {
    // A section is active while it crosses the middle of the screen. The last two have no tab, so no tab is lit there.
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["top", ...nav.map((n) => n.id), "certifications", "beyond"]) {
      const el = document.getElementById(id);
      if (el) watcher.observe(el);
    }
    return () => watcher.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Main"
      className="glass fixed inset-x-0 top-4 z-40 mx-auto flex w-fit items-center overflow-hidden rounded-full p-1.5 shadow-[0_18px_50px_-18px_#000]"
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.5 }}
    >
      {nav.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "true" : undefined}
          className={`relative flex min-h-11 items-center rounded-full whitespace-nowrap px-2 text-[13px] min-[400px]:px-2.5 min-[400px]:text-[14px] font-semibold transition-colors sm:px-5 sm:text-[15px] ${
            active === id ? "text-coal" : "text-white hover:text-cyan"
          }`}
        >
          {active === id && (
            <motion.span
              layoutId="nav-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          )}
          <span className="relative">{label}</span>
        </a>
      ))}
      <motion.span aria-hidden className="absolute inset-x-6 bottom-0 h-0.5 origin-left bg-ember" style={{ scaleX: progress }} />
    </motion.nav>
  );
}
