"use client";

import { motion } from "framer-motion";
import { type KeyboardEvent, type ReactNode, useEffect, useRef, useState } from "react";
import type { DataTable, PreviewId, Project } from "@/content/projects";
import { Code } from "./Code";
import { previews } from "./previews";
import { accents, OutLink } from "./Projects";
import { TechList } from "./TechIcon";

const pad = "px-[clamp(20px,4vw,56px)]";
/** Previews made of controls set their own height, and the hedging chart is a short band. */
const heights: Partial<Record<PreviewId, string>> = { sale: "", bill: "", roles: "", scans: "", finder: "", hedge: "h-[clamp(120px,14vw,170px)]" };

/** Full technical view. Opened from a card, the card itself grows into this panel. */
export function ProjectDialog({ project, fromCard, onClose }: { project: Project; fromCard: boolean; onClose: () => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("overview");
  const accent = accents[project.tone];
  const Preview = previews[project.preview];
  const max = Math.max(...(project.bars?.rows.map((r) => r.value) ?? [1]));
  const sections = [
    ["overview", "Overview"],
    ["architecture", "Architecture"],
    ["engineering", "Engineering"],
    ["results", "Results"],
    ["tools", "Tools"],
  ] as const;

  useEffect(() => {
    closer.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    const gap = innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    root.style.paddingRight = `${gap}px`;
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id.replace("part-", ""));
      },
      { root: scroller.current, rootMargin: "-25% 0px -70% 0px" },
    );
    panel.current?.querySelectorAll("section[id]").forEach((el) => watcher.observe(el));
    return () => {
      watcher.disconnect();
      root.style.overflow = "";
      root.style.paddingRight = "";
    };
  }, []);

  // On phones the row of parts scrolls sideways, so keep the current one in sight.
  useEffect(() => {
    const row = tabs.current;
    const current = row?.querySelector<HTMLElement>("[aria-current]");
    if (row && current) row.scrollTo({ left: current.offsetLeft - row.offsetLeft - 40, behavior: "smooth" });
  }, [active]);

  const keys = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key !== "Tab" || !panel.current) return;
    const stops = panel.current.querySelectorAll<HTMLElement | SVGElement>("a[href], button, [tabindex='0']");
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div ref={scroller} className="fixed inset-0 z-50 overflow-y-auto overscroll-contain" onKeyDown={keys}>
      <motion.div
        className="fixed inset-0 bg-[#08080aeb]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.18 } }}
        onClick={onClose}
      />
      <div className="pointer-events-none relative mx-auto max-w-[1220px] px-2 py-2 sm:px-6 sm:py-8">
        <motion.div
          ref={panel}
          {...(fromCard
            ? { layoutId: `project-${project.id}` }
            : { initial: { opacity: 0, y: 70, scale: 0.94 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 24, transition: { duration: 0.18 } } })}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
          className="pointer-events-auto relative overflow-clip bg-coal-2"
          style={{ borderRadius: 24, boxShadow: "inset 0 0 0 1px #ffffff24" }}
          transition={{ type: "spring", stiffness: 210, damping: 28 }}
        >
          <motion.div layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.1 } }} exit={{ opacity: 0, transition: { duration: 0.12 } }}>
            <div className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-coal-2 px-3 py-2.5 sm:px-5">
              <div ref={tabs} role="group" aria-label="Parts of this project" className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
                {sections.map(([id, label]) => (
                  <button
                    key={id}
                    aria-current={active === id ? "true" : undefined}
                    onClick={() => document.getElementById(`part-${id}`)?.scrollIntoView({ block: "start" })}
                    className={`min-h-11 flex-none rounded-full px-4 text-[15px] font-bold transition-colors ${active === id ? "bg-white/15 text-white" : "text-mist hover:text-white"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button ref={closer} onClick={onClose} className="min-h-11 flex-none rounded-full bg-white px-5 text-[15px] font-bold text-coal transition-colors hover:bg-cyan">
                Close
              </button>
            </div>

            <section id="part-overview" className="scroll-mt-20">
              <div className={`${pad} grid gap-x-14 gap-y-8 pt-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]`}>
                <div>
                  <h2 id="project-title" className="display text-[clamp(2.1rem,5vw,4.2rem)]">
                    {project.name}
                  </h2>
                  <p className="mt-3 text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold leading-tight" style={{ color: accent }}>
                    {project.tagline}
                  </p>
                  <p className="mt-5 max-w-[62ch] text-lg text-white/85">{project.problem}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.demo && <OutLink href={project.demo} label="Live demo" name={project.name} />}
                    {project.repo && <OutLink href={project.repo} label="GitHub" name={project.name} />}
                  </div>
                </div>
                <dl className="self-end">
                  {project.facts.map(({ label, value }) => (
                    <div key={label} className="flex justify-between gap-6 border-t border-line py-3">
                      <dt className="text-mist">{label}</dt>
                      <dd className="text-right font-bold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={`mt-8 ${heights[project.preview] ?? "h-[clamp(260px,40vw,460px)]"}`}>
                <Preview detail />
              </div>
              <p className={`${pad} pt-3 text-[15px] text-mist`}>{project.previewNote}</p>
            </section>

            <Part id="architecture" title="How it’s put together">
              <ol className="grid gap-9 md:grid-cols-5 md:gap-7">
                {project.architecture.map(({ name, tech, text }, i) => (
                  <motion.li
                    key={name}
                    className="relative rounded-2xl border border-white/20 bg-coal p-5"
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 130, damping: 18, delay: i * 0.08 }}
                  >
                    {i > 0 && (
                      <svg aria-hidden viewBox="0 0 24 24" className="absolute -top-[30px] left-1/2 size-6 -translate-x-1/2 rotate-90 md:-left-[26px] md:top-8 md:translate-x-0 md:rotate-0" fill="none" stroke={accent} strokeWidth="2.5">
                        <path d="M2 12h19M14 5l7 7-7 7" />
                      </svg>
                    )}
                    <h4 className="text-lg font-bold leading-tight">{name}</h4>
                    <p className="mt-1 text-[15px] font-semibold leading-snug" style={{ color: accent }}>
                      {tech}
                    </p>
                    <p className="mt-3 text-[15px] leading-normal text-mist">{text}</p>
                  </motion.li>
                ))}
              </ol>
              {project.setup && (
                <>
                  <h4 className="mt-12 text-xl font-bold">{project.setup.title}</h4>
                  <dl className="mt-4 grid gap-x-12 md:grid-cols-2">
                    {project.setup.rows.map(({ label, value }) => (
                      <div key={label} className="grid gap-x-6 border-t border-line py-3.5 sm:grid-cols-[150px_minmax(0,1fr)]">
                        <dt className="font-bold">{label}</dt>
                        <dd className="text-mist">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
              {project.reference?.map((table) => (
                <Table key={table.title ?? table.caption} {...table} />
              ))}
            </Part>

            <Part id="engineering" title="Engineering decisions">
              <ul className="grid gap-x-12 md:grid-cols-2">
                {project.decisions.map(({ title, text }) => (
                  <li key={title} className="border-t border-line py-5">
                    <h4 className="text-lg font-bold">{title}</h4>
                    <p className="mt-1.5 text-mist">{text}</p>
                  </li>
                ))}
              </ul>
              {project.code && (
                <figure className="mt-8 overflow-hidden rounded-2xl border border-white/20 bg-[#0e0e10]">
                  <figcaption className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-line px-5 py-3 text-[15px]">
                    <b className="break-all font-mono text-[14px]">{project.code.file}</b>
                    <span className="text-mist">{project.code.note}</span>
                  </figcaption>
                  <Code text={project.code.text} />
                </figure>
              )}
            </Part>

            <Part id="results" title="Results">
              <dl className={`grid gap-x-10 gap-y-6 ${project.metrics.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
                {project.metrics.map(({ value, label }) => (
                  <div key={label} className="flex flex-col-reverse justify-end border-t border-line pt-4">
                    <dt className="text-mist">{label}</dt>
                    <dd className="display text-[clamp(2rem,4vw,3.2rem)]" style={{ color: accent }}>
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              {project.questions && (
                <>
                  <h4 className="mt-12 text-xl font-bold">{project.questions.title}</h4>
                  <ol className="mt-4">
                    {project.questions.rows.map(({ question, answer, text }) => (
                      <li key={question} className="grid gap-x-10 gap-y-1.5 border-t border-line py-4 md:grid-cols-2">
                        <p className="text-lg font-semibold leading-snug">{question}</p>
                        <p className="text-mist">
                          <b style={{ color: accent }}>{answer}.</b> {text}
                        </p>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              {project.bars && (
                <figure className="mt-10">
                  <div className="grid gap-3.5">
                    {project.bars.rows.map(({ label, value, best }) => (
                      <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1">
                        <span className={best ? "font-bold" : "text-mist"}>{label}</span>
                        <span className="tabular-nums">{value.toFixed(project.bars?.digits ?? 3)}</span>
                        <span className="col-span-2 h-4 rounded-full bg-coal-3">
                          <motion.span
                            className={`block h-full origin-left rounded-full ${best ? "" : "bg-[#62606f]"}`}
                            style={{ width: `${(value / max) * 100}%`, background: best ? accent : undefined }}
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 70, damping: 18 }}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                  <figcaption className="mt-4 text-[15px] text-mist">{project.bars.caption}</figcaption>
                </figure>
              )}
              {project.tables?.map((table) => (
                <Table key={table.title ?? table.caption} {...table} />
              ))}
              {(project.testing || project.limits) && (
                <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
                  {project.testing && <Notes title="How I checked it" lines={project.testing} />}
                  {project.limits && <Notes title="Known limits" lines={project.limits} />}
                </div>
              )}
            </Part>

            <Part id="tools" title="Tools">
              <TechList names={project.stack} className="mb-7" />
              <dl className="grid gap-x-12 sm:grid-cols-2">
                {project.tools.map(({ group, items }) => (
                  <div key={group} className="border-t border-line py-4">
                    <dt className="font-bold">{group}</dt>
                    <dd className="mt-0.5 text-mist">{items}</dd>
                  </div>
                ))}
              </dl>
            </Part>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={`part-${id}`} className={`${pad} mt-14 scroll-mt-14 border-t border-line pb-2 pt-10 last:pb-14`}>
      <h3 className="display mb-7 text-[clamp(1.6rem,3vw,2.4rem)]">{title}</h3>
      {children}
    </section>
  );
}

function Table({ title, caption, head, rows }: DataTable) {
  return (
    <figure className={title ? "mt-12" : "mt-10"}>
      {title && <h4 className="mb-2 text-xl font-bold">{title}</h4>}
      <div tabIndex={0} role="region" aria-label={title ?? caption} className="overflow-x-auto">
        <table className={`w-full border-collapse text-left text-[15px] tabular-nums ${head.length > 2 ? "min-w-[640px]" : ""}`}>
          <thead>
            <tr>
              {head.map((cell) => (
                <th key={cell} className="border-b-2 border-white/40 py-2.5 pr-5 align-bottom font-bold">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([first, ...rest]) => (
              <tr key={first}>
                <th scope="row" className="border-b border-line py-3 pr-5 align-top font-bold">
                  {first}
                </th>
                {rest.map((cell, i) => (
                  <td key={i} className="border-b border-line py-3 pr-5 align-top text-white/85">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="mt-3 text-[15px] text-mist">{caption}</figcaption>}
    </figure>
  );
}

function Notes({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div>
      <h4 className="text-lg font-bold">{title}</h4>
      <ul className="mt-3 grid gap-3 text-mist">
        {lines.map((line) => (
          <li key={line} className="border-t border-line pt-3">
            {line}
          </li>
        ))}
      </ul>
    </div>
  );
}
