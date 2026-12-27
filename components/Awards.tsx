"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { awardProject as project } from "@/content/projects";
import { awards } from "@/content/site";
import { CertificateDialog } from "./CertificateDialog";
import type { OpenProject } from "./Portfolio";
import { previews } from "./previews";
import { Reveal, RevealWords } from "./Reveal";

export function Awards({ onOpen }: { onOpen: OpenProject }) {
  const Preview = previews[project.preview];
  const certificate = useRef<HTMLDialogElement>(null);
  return (
    <section id="awards" className="relative overflow-clip border-t border-line px-[max(5vw,20px)] py-[clamp(112px,11vw,170px)]">
      <div className="mx-auto max-w-[1360px]">
        <RevealWords text="Awards" className="display text-[clamp(2.7rem,8vw,7rem)]" />
        <div className="mt-[clamp(32px,4vw,60px)] grid items-center gap-x-[clamp(32px,6vw,96px)] gap-y-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <Reveal>
            <p className="flex items-center gap-4 text-lg font-bold text-ember">
              <Medal />
              <span>
                Winner
                <span className="block text-base font-semibold text-white">{awards.contest}</span>
              </span>
            </p>
            <h3 className="display mt-7 text-[clamp(2.2rem,5.4vw,4.8rem)]">{project.name}</h3>
            <p className="mt-3 text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold leading-tight text-ember">{project.tagline}</p>
            <p className="mt-5 max-w-[54ch] text-lg text-mist">{project.summary}</p>
            <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
              {project.metrics.map(({ value, label }) => (
                <div key={label} className="flex max-w-[15ch] flex-col-reverse justify-end">
                  <dt className="text-[15px] leading-snug text-mist">{label}</dt>
                  <dd className="display whitespace-nowrap text-[clamp(1.6rem,2.6vw,2.3rem)]">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <button onClick={(e) => onOpen(project, e.currentTarget)} className="min-h-14 rounded-full bg-ember px-8 text-lg font-bold text-coal transition-colors hover:bg-white">
                See how it works
              </button>
              <button
                onClick={() => certificate.current?.showModal()}
                className="min-h-14 rounded-full border-2 border-white/35 px-7 text-lg font-bold transition-colors hover:border-white hover:bg-white hover:text-coal"
              >
                View certificate
              </button>
            </div>
          </Reveal>
          <Preview />
        </div>
      </div>
      <CertificateDialog ref={certificate} certificate={awards.certificate} />
    </section>
  );
}

function Medal() {
  return (
    <motion.svg
      aria-hidden
      width="60"
      height="76"
      viewBox="0 0 60 76"
      initial={{ rotate: -14 }}
      whileInView={{ rotate: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 90, damping: 5 }}
      style={{ originX: 0.5, originY: 0 }}
    >
      <path d="M12 0h14l10 30-11 6Z" fill="#6d3df5" />
      <path d="M48 0H34L24 30l11 6Z" fill="#a98bff" />
      <circle cx="30" cy="52" r="22" fill="#c85f1a" />
      <circle cx="30" cy="50" r="22" fill="#ff8a3d" />
      <circle cx="30" cy="50" r="16.5" fill="none" stroke="#ffd1ae" strokeWidth="1.8" />
      <path d="m30 39.5 3.2 6.7 7.3 1-5.3 5.1 1.3 7.3L30 56.1l-6.5 3.5 1.3-7.3-5.3-5.1 7.3-1Z" fill="#131316" />
    </motion.svg>
  );
}
