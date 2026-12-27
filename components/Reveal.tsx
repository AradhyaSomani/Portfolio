"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** Rises into place the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ type: "spring", stiffness: 90, damping: 18, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Headline whose words rise out of a clipped line, one after another. */
export function RevealWords({ text, className, as = "h2" }: { text: string; className?: string; as?: "h2" | "h3" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ staggerChildren: 0.06 }}
      variants={{ hidden: {}, shown: {} }}
    >
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-top">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "115%" }, shown: { y: 0, transition: { type: "spring", stiffness: 110, damping: 18 } } }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
