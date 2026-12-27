"use client";

import { motion } from "framer-motion";
import { allProjects } from "@/content/projects";
import { papers, type Figure } from "@/content/research";
import type { OpenProject } from "./Portfolio";
import { accents, OutLink } from "./Projects";
import { Reveal, RevealWords } from "./Reveal";

const grow = { type: "spring", stiffness: 70, damping: 18 } as const;

/** Write-ups with their main figure. It has no tab. */
export function Research({ onOpen }: { onOpen: OpenProject }) {
  return (
    <section id="research" className="relative border-t border-line px-[max(5vw,20px)] py-[clamp(112px,11vw,170px)]">
      <div className="mx-auto max-w-[1360px]">
        <RevealWords text="Research" className="display text-[clamp(2.7rem,8vw,7rem)]" />
        <div className="mt-[clamp(32px,4vw,60px)] grid gap-[clamp(64px,7vw,104px)]">
          {papers.map(({ title, kind, date, abstract, finding, links, project: id, figure }) => {
            const project = allProjects.find((p) => p.id === id);
            const accent = project ? accents[project.tone] : accents.violet;
            return (
              <article key={title} className="grid gap-x-[clamp(40px,6vw,100px)] gap-y-10 border-t border-line pt-8 lg:grid-cols-2">
                <Reveal>
                  <p className="flex flex-wrap justify-between gap-x-6 font-semibold">
                    <span style={{ color: accent }}>{kind}</span>
                    <span className="text-mist">{date}</span>
                  </p>
                  <h3 className="mt-4 text-[clamp(1.5rem,2.6vw,2.3rem)] font-bold leading-[1.15] [text-wrap:balance]">{title}</h3>
                  <p className="mt-5 text-lg text-mist">{abstract}</p>
                  <p className="mt-4 text-lg">{finding}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {links.map(({ label, href }) => (
                      <OutLink key={href} href={href} label={label} name={title} />
                    ))}
                    {project && (
                      <button
                        onClick={(e) => onOpen(project, e.currentTarget)}
                        className="min-h-11 rounded-full px-5 text-[15px] font-bold text-coal transition-opacity hover:opacity-80"
                        style={{ background: accent }}
                      >
                        Technical details
                      </button>
                    )}
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <figure>
                    <h4 className="text-lg font-bold">{figure.title}</h4>
                    {figure.type === "bars" ? <Bars figure={figure} accent={accent} /> : <Intervals figure={figure} accent={accent} />}
                    <figcaption className="mt-5 text-[15px] text-mist">{figure.note}</figcaption>
                  </figure>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Bars({ figure, accent }: { figure: Extract<Figure, { type: "bars" }>; accent: string }) {
  return (
    <ul className="mt-6 grid gap-5">
      {figure.rows.map(({ label, value, main }) => (
        <li key={label}>
          <span className="flex justify-between gap-6">
            <span className={main ? "font-bold" : "text-mist"}>{label}</span>
            <span className="font-bold tabular-nums">{value}%</span>
          </span>
          <span aria-hidden className="mt-1.5 block h-4 bg-white/[0.07]">
            <motion.span
              className="block h-full origin-left rounded-r"
              style={{ width: `${value}%`, background: main ? accent : "#77758a" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={grow}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Estimates with their intervals, against a line at zero. */
function Intervals({ figure, accent }: { figure: Extract<Figure, { type: "intervals" }>; accent: string }) {
  const rows = figure.groups.flatMap((g) => g.rows);
  const left = Math.floor(Math.min(...rows.map((r) => r.low)) * 10) / 10;
  const at = (v: number) => `${((v - left) / -left) * 100}%`;
  const show = (v: number) => v.toFixed(3).replace("-", "−");
  const grid = "grid grid-cols-[56px_minmax(0,1fr)_60px] gap-x-3";

  return (
    <div className="mt-6">
      {figure.groups.map(({ label, rows }) => (
        <div key={label} className="mb-3">
          <h5 className="font-semibold text-mist">{label}</h5>
          <ul>
            {rows.map((r) => (
              <li key={r.label} className={`${grid} h-9 items-center text-[15px] tabular-nums`} title={`95% interval: ${show(r.low)} to ${show(r.high)}`}>
                <span>{r.label}</span>
                <span aria-hidden className="relative h-full border-r-2 border-white/60">
                  <span className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
                  <motion.span
                    className="absolute top-1/2 -mt-px h-0.5 origin-right"
                    style={{ left: at(r.low), width: `${((r.high - r.low) / -left) * 100}%`, background: accent }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={grow}
                  />
                  <motion.span
                    className="absolute top-1/2 -ml-[6px] -mt-[6px] size-3 rounded-full ring-2 ring-coal"
                    style={{ background: accent }}
                    initial={{ left: "100%" }}
                    whileInView={{ left: at(r.value) }}
                    viewport={{ once: true }}
                    transition={grow}
                  />
                </span>
                <span className="text-right font-bold">
                  {show(r.value)}
                  <span className="sr-only">
                    , 95% interval {show(r.low)} to {show(r.high)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div aria-hidden className={`${grid} text-[15px] text-mist`}>
        <span />
        <span className="flex justify-between">
          <span>{left.toFixed(1).replace("-", "−")}</span>
          <span>{figure.zero}</span>
        </span>
      </div>
    </div>
  );
}
