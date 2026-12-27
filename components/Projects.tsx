"use client";

import { AnimatePresence, motion, useSpring } from "framer-motion";
import { type PointerEvent, useState } from "react";
import { categories, projects, type Category, type Project, type Tone } from "@/content/projects";
import { useStill } from "@/lib/hooks";
import type { OpenProject } from "./Portfolio";
import { previews } from "./previews";
import { RevealWords } from "./Reveal";
import { TechList } from "./TechIcon";

/** Each project keeps one accent colour for its details. */
export const accents: Record<Tone, string> = { ember: "#ff8a3d", violet: "#a98bff", cyan: "#35e0ff" };

/** Rows of two with alternating widths, after the full-width cards. */
function spanFor(i: number, full: number) {
  if (i < full) return 12;
  const n = i - full;
  const row = Math.floor(n / 2);
  return row % 2 === n % 2 ? 7 : 5;
}
const spans: Record<number, string> = { 5: "md:col-span-5", 7: "md:col-span-7", 12: "md:col-span-12" };

export function Projects({ onOpen }: { onOpen: OpenProject }) {
  const [filter, setFilter] = useState<Category | "all">("all");
  const shown = projects.filter((p) => filter === "all" || p.category.includes(filter));
  // The first card with highlights is always full width. An even count then needs a second one to fill every row.
  const full = shown.length % 2 || (shown[0]?.highlights ? 2 : 0);
  const tabs = [{ id: "all" as const, label: "All" }, ...categories];

  return (
    <section id="projects" className="relative border-t border-line px-[max(5vw,20px)] py-[clamp(112px,11vw,170px)]">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <RevealWords text="Projects" className="display text-[clamp(2.7rem,8vw,7rem)]" />
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 pb-2">
            {tabs.map(({ id, label }) => {
              const count = id === "all" ? projects.length : projects.filter((p) => p.category.includes(id)).length;
              return (
                <button
                  key={id}
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                  className={`relative min-h-11 rounded-full px-4 text-[15px] font-bold transition-colors ${filter === id ? "text-coal" : "text-mist hover:text-white"}`}
                >
                  {filter === id && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">
                    {label} <span className="font-semibold opacity-60">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-[clamp(32px,4vw,60px)] grid gap-5 md:grid-cols-12 md:gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((project, i) => {
              const span = spanFor(i, full);
              return (
                <motion.div
                  key={project.id}
                  layout
                  className={spans[span]}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.16 } }}
                  transition={{ type: "spring", stiffness: 170, damping: 24 }}
                >
                  <Card project={project} wide={span === 12} onOpen={onOpen} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function OutLink({ href, label, name }: { href: string; label: string; name: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label}: ${name}`}
      className="relative z-20 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-white/35 px-5 text-[15px] font-bold transition-colors hover:border-white hover:bg-white hover:text-coal"
    >
      {label}
      <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 10 10 2M3.5 2H10v6.5" />
      </svg>
    </a>
  );
}

function Card({ project, wide, onOpen }: { project: Project; wide: boolean; onOpen: OpenProject }) {
  const still = useStill();
  const accent = accents[project.tone];
  const Preview = previews[project.preview];
  const tiltX = useSpring(0, { stiffness: 160, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 160, damping: 18 });
  // The first card has room for more detail, under a short picture.
  const lead = wide && !!project.highlights;
  const amount = wide ? 2.5 : 5;

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    e.currentTarget.style.setProperty("--ex", `${x * 100}%`);
    e.currentTarget.style.setProperty("--ey", `${y * 100}%`);
    if (still) return;
    tiltX.set((0.5 - y) * amount);
    tiltY.set((x - 0.5) * amount);
  };
  const leave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    // The wrapper only rises into view. Its opacity stays at 1, so a card is never invisible.
    <motion.div
      className="h-full"
      initial={{ y: 56 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 90, damping: 18 }}
    >
      <motion.div className="h-full" style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1100 }}>
        <motion.article
          layoutId={`project-${project.id}`}
          data-opens
          onPointerMove={move}
          onPointerLeave={leave}
          className={`edge group relative flex h-full flex-col overflow-hidden bg-coal-2 ${wide && !lead ? "md:flex-row" : ""}`}
          style={{ borderRadius: 24, "--glow": accent } as React.CSSProperties}
        >
          <div className={`relative overflow-hidden ${lead ? "h-[clamp(130px,14vw,190px)]" : wide ? "min-h-[290px] md:min-h-[500px] md:w-[56%]" : "h-[clamp(250px,27vw,360px)]"}`}>
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.05]">
              <Preview />
            </div>
          </div>
          <div className={`flex flex-1 flex-col gap-5 border-line p-[clamp(20px,2.5vw,36px)] ${wide && !lead ? "border-t md:justify-center md:border-l md:border-t-0" : "border-t"}`}>
            <div className={lead ? "grid gap-x-[clamp(32px,5vw,80px)] gap-y-7 md:grid-cols-2" : "contents"}>
              <div className={lead ? "flex flex-col gap-5" : "contents"}>
                <div>
                  <h3 className={`display ${lead ? "text-[clamp(1.8rem,3.6vw,3.3rem)]" : "text-[clamp(1.65rem,2.7vw,2.5rem)]"}`}>
                    <button data-cover onClick={(e) => onOpen(project, e.currentTarget)} className="text-left after:absolute after:inset-0 after:z-10 after:content-['']">
                      {project.name}
                    </button>
                  </h3>
                  <p className="mt-2 text-xl font-semibold leading-snug" style={{ color: accent }}>
                    {project.tagline}
                  </p>
                </div>
                <p className="max-w-[56ch] text-mist">{project.summary}</p>
              </div>
              <div className={lead ? "flex flex-col gap-6" : "contents"}>
                <dl className="grid grid-cols-2 gap-5">
                  {project.metrics.slice(0, lead ? 4 : 2).map(({ value, label }) => (
                    <div key={label} className="flex flex-col-reverse justify-end">
                      <dt className="text-[15px] leading-snug text-mist">{label}</dt>
                      <dd className="display whitespace-nowrap text-[clamp(1.5rem,2.2vw,2rem)]">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            {lead && (
              <ul className="grid gap-x-[clamp(32px,5vw,80px)] md:grid-cols-2">
                {project.highlights?.map((line) => (
                  <li key={line} className="border-t border-line py-3 text-white/85">
                    {line}
                  </li>
                ))}
              </ul>
            )}
            <div className={`flex gap-5 ${lead ? "flex-wrap items-center justify-between" : `flex-col ${wide ? "" : "mt-auto"}`}`}>
              <TechList names={project.stack} />
              <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden className="inline-flex min-h-11 items-center rounded-full px-5 text-[15px] font-bold text-coal" style={{ background: accent }}>
                  Technical details
                </span>
                {project.demo && <OutLink href={project.demo} label="Live demo" name={project.name} />}
                {project.repo && <OutLink href={project.repo} label="GitHub" name={project.name} />}
              </div>
            </div>
          </div>
        </motion.article>
      </motion.div>
    </motion.div>
  );
}
