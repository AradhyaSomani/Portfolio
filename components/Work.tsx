"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { jobs } from "@/content/site";
import { Reveal, RevealWords } from "./Reveal";
import { TechList } from "./TechIcon";

/** Internships, joined by a line that draws itself as you scroll. */
export function Work() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 65%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="work" className="relative border-t border-line px-[max(5vw,20px)] py-[clamp(112px,11vw,170px)]">
      <div className="mx-auto max-w-[1360px]">
        <RevealWords text="Internships" className="display text-[clamp(2.7rem,8vw,7rem)]" />
        <ol ref={list} className="relative mt-[clamp(40px,6vw,80px)] grid gap-[clamp(64px,8vw,120px)] pl-9 md:pl-16">
          <span aria-hidden className="absolute bottom-0 left-[9px] top-2 w-1 rounded-full bg-coal-3" />
          <motion.span aria-hidden className="absolute bottom-0 left-[9px] top-2 w-1 origin-top rounded-full bg-violet-soft" style={{ scaleY: line }} />
          {jobs.map(({ id, company, role, when, where, summary, areas, stack }) => (
            <li key={id} id={id} className="landing relative">
              <motion.span
                aria-hidden
                className="absolute -left-9 top-3 size-[22px] rounded-full border-[5px] border-violet-soft bg-coal md:-left-16"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -25% 0px" }}
                transition={{ type: "spring", stiffness: 260, damping: 14 }}
              />
              <Reveal className="grid gap-x-12 gap-y-5 md:grid-cols-[minmax(0,1fr)_auto]">
                <div>
                  <h3 className="display text-[clamp(2rem,4.6vw,4rem)]">{company}</h3>
                  <p className="mt-2 text-xl font-semibold text-violet-soft">{role}</p>
                </div>
                <p className="text-mist md:pt-3 md:text-right">
                  <b className="block text-white">{when}</b>
                  {where}
                </p>
                <p className="max-w-[68ch] text-lg text-white/85 md:col-span-2">{summary}</p>
              </Reveal>
              <ul className={`mt-9 grid gap-x-10 sm:grid-cols-2 ${areas.length % 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {areas.map(({ title, text }, i) => (
                  <li key={title}>
                    <Reveal className="h-full border-t border-line py-5" delay={(i % 3) * 0.07}>
                      <h4 className="text-lg font-bold">{title}</h4>
                      <p className="mt-1.5 text-mist">{text}</p>
                    </Reveal>
                  </li>
                ))}
              </ul>
              <Reveal className="mt-4">
                <TechList names={stack} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
