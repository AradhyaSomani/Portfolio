"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { contact, site } from "@/content/site";
import { Magnetic } from "./Magnetic";
import { RevealWords } from "./Reveal";

const sparks = Array.from({ length: 14 }, (_, i) => (i / 14) * Math.PI * 2);

export function Contact() {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const [burst, setBurst] = useState(0);
  const address = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (state === "idle") return;
    const id = setTimeout(() => setState("idle"), 2600);
    return () => clearTimeout(id);
  }, [state, burst]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setState("copied");
      setBurst((n) => n + 1);
    } catch {
      // Copying was blocked, so select the address for a manual copy.
      if (address.current) getSelection()?.selectAllChildren(address.current);
      setState("manual");
    }
  };
  const label = { idle: "Copy email", copied: "Copied", manual: "Selected, now press copy" }[state];

  return (
    <section id="contact" className="relative overflow-clip border-t border-line">
      <div className="relative mx-auto flex min-h-svh max-w-[1480px] flex-col justify-between gap-16 px-[max(5vw,20px)] pb-8 pt-[clamp(110px,13vw,190px)]">
        <RevealWords text={contact.title} className="display text-[clamp(3.9rem,16vw,15.5rem)] leading-[0.88]" />
        <div>
          <p className="mb-6 max-w-[46ch] text-xl text-mist">{contact.text}</p>
          <a ref={address} href={`mailto:${site.email}`} className="text-[clamp(1.2rem,3vw,2.3rem)] font-semibold underline decoration-ember decoration-2 underline-offset-8 [overflow-wrap:anywhere] hover:text-cyan">
            {site.email}
          </a>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Magnetic>
              <span className="relative inline-block">
                <button onClick={copy} className="relative min-h-14 overflow-hidden rounded-full bg-ember px-8 text-lg font-bold text-coal transition-colors hover:bg-white">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={state}
                      className="inline-flex items-center gap-2.5"
                      initial={{ y: 34, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -34, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    >
                      {state === "copied" && (
                        <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3">
                          <motion.path d="M3 10.5 8 15.5 17 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35 }} />
                        </svg>
                      )}
                      {label}
                    </motion.span>
                  </AnimatePresence>
                </button>
                {burst > 0 && (
                  <span key={burst} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
                    {sparks.map((angle, i) => (
                      <motion.span
                        key={angle}
                        className="absolute size-2.5 rounded-full"
                        style={{ background: ["#ff8a3d", "#35e0ff", "#ffffff"][i % 3] }}
                        initial={{ x: 0, y: 0, opacity: 1 }}
                        animate={{ x: Math.cos(angle) * 130, y: Math.sin(angle) * 80, opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    ))}
                  </span>
                )}
              </span>
            </Magnetic>
            {(
              [
                ["GitHub", site.github],
                ["LinkedIn", site.linkedin],
              ] as const
            ).map(([name, href]) => (
              <Magnetic key={name}>
                <a href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-14 items-center rounded-full border-2 border-white px-8 text-lg font-bold transition-colors hover:bg-white hover:text-coal">
                  {name}
                </a>
              </Magnetic>
            ))}
            <span role="status" className="sr-only">
              {state === "idle" ? "" : state === "copied" ? "Email address copied" : "Email address selected"}
            </span>
          </div>
          <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <span suppressHydrationWarning>
              {site.firstName} {site.lastName}, {new Date().getFullYear()}
            </span>
            <a href="#top" className="inline-flex min-h-11 items-center font-semibold hover:text-cyan">
              Back to top
            </a>
          </footer>
        </div>
      </div>
    </section>
  );
}
