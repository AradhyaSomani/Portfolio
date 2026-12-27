"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { allProjects } from "@/content/projects";
import { jobs, stack } from "@/content/site";
import type { OpenProject } from "./Portfolio";
import { Reveal, RevealWords } from "./Reveal";
import { TechIcon } from "./TechIcon";

/** Everything that uses a skill: listed in its stack, or named by id in `used`. */
function places(name: string, used: string[] = []) {
  const hit = (item: { id: string; stack: string[] }) => item.stack.includes(name) || used.includes(item.id);
  return { work: jobs.filter(hit), projects: allProjects.filter(hit) };
}

/** Every technology at a glance. Choosing one opens a list of where it was used. */
export function Stack({ onOpen }: { onOpen: OpenProject }) {
  const [chosen, setChosen] = useState<string | null>("PyTorch");

  return (
    <section id="stack" className="relative border-t border-line px-[max(5vw,20px)] py-[clamp(112px,11vw,170px)]">
      <div className="mx-auto max-w-[1360px]">
        <RevealWords text="Tech stack" className="display text-[clamp(2.7rem,8vw,7rem)]" />
        <Reveal>
          <p className="mt-5 max-w-[56ch] text-lg text-mist">Choose a bright tile to see where I’ve used it.</p>
        </Reveal>
        <div className="mt-[clamp(32px,4vw,60px)]">
          {stack.map(({ group, color, skills }) => {
            const open = skills.find((s) => s.name === chosen);
            const where = open && places(open.name, open.used);
            return (
              <Reveal key={group}>
                <div className="grid gap-x-10 gap-y-4 border-t border-line py-7 md:grid-cols-[210px_minmax(0,1fr)]">
                  <h3 className="display text-2xl md:pt-3">{group}</h3>
                  <div>
                    <ul className="flex flex-wrap gap-2.5">
                      {skills.map(({ name, used }) => {
                        const found = places(name, used);
                        const linked = found.work.length + found.projects.length > 0;
                        const on = name === chosen;
                        return (
                          <li key={name}>
                            {linked ? (
                              <motion.button
                                aria-expanded={on}
                                onClick={() => setChosen(on ? null : name)}
                                whileHover={{ y: -4 }}
                                whileTap={{ scale: 0.95 }}
                                transition={{ type: "spring", stiffness: 420, damping: 18 }}
                                className="tile inline-flex min-h-13 items-center gap-3 rounded-2xl border px-4 text-base font-bold"
                                style={{ "--tile": color, ...(on ? { background: color, borderColor: color, color: "#131316" } : {}) } as React.CSSProperties}
                              >
                                <TechIcon name={name} />
                                {name}
                              </motion.button>
                            ) : (
                              <span className="inline-flex min-h-13 items-center gap-3 rounded-2xl border border-white/10 px-4 text-base font-semibold text-mist">
                                <TechIcon name={name} />
                                {name}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                    <AnimatePresence initial={false}>
                      {open && where && (
                        <motion.div
                          key="where"
                          className="overflow-hidden"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ type: "spring", stiffness: 260, damping: 32 }}
                        >
                          <div data-used-in className="flex flex-wrap items-center gap-2 pt-5">
                            <span className="mr-2 text-mist">{open.name} used in</span>
                            {where.work.map((job) => (
                              <a key={job.id} href={`#${job.id}`} className={place}>
                                {job.company}
                                <Arrow />
                              </a>
                            ))}
                            {where.projects.map((project) => (
                              <button key={project.id} onClick={(e) => onOpen(project, e.currentTarget)} className={place}>
                                {project.name}
                                <Arrow />
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const place =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/35 px-4 text-left text-[15px] font-semibold transition-colors hover:border-white hover:bg-white hover:text-coal";

function Arrow() {
  return (
    <svg aria-hidden className="shrink-0" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 6h9M6.5 2 10.5 6l-4 4" />
    </svg>
  );
}
