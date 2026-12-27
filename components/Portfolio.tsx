"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { About } from "./About";
import { Awards } from "./Awards";
import { Backdrop } from "./Backdrop";
import { Beyond } from "./Beyond";
import { Certifications } from "./Certifications";
import { Contact } from "./Contact";
import { Cursor } from "./Cursor";
import { Hero } from "./Hero";
import { Nav } from "./Nav";
import { ProjectDialog } from "./ProjectDialog";
import { Projects } from "./Projects";
import { Research } from "./Research";
import { Stack } from "./Stack";
import { Work } from "./Work";

/** Opens a project. `from` is the button pressed, which gets focus back on closing. */
export type OpenProject = (project: Project, from: HTMLElement) => void;

export function Portfolio() {
  const [open, setOpen] = useState<{ project: Project; fromCard: boolean } | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const show = (fromCard: boolean): OpenProject => (project, from) => {
    opener.current = from;
    setOpen({ project, fromCard });
  };
  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus({ preventScroll: true });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#projects"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-cyan px-5 py-3 font-semibold text-coal focus:translate-y-0"
      >
        Skip to projects
      </a>
      <Backdrop />
      <Nav />
      <main className="relative">
        <Hero />
        <About />
        <Work />
        <Projects onOpen={show(true)} />
        <Research onOpen={show(false)} />
        <Awards onOpen={show(false)} />
        <Stack onOpen={show(false)} />
        <Certifications />
        <Beyond />
        <Contact />
      </main>
      <AnimatePresence>
        {open && <ProjectDialog key={open.project.id} project={open.project} fromCard={open.fromCard} onClose={close} />}
      </AnimatePresence>
      <Cursor />
    </MotionConfig>
  );
}
