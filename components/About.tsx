"use client";

import { motion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import { about, site } from "@/content/site";
import { useStill } from "@/lib/hooks";
import { Reveal, RevealWords } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative px-[max(5vw,20px)] py-[clamp(112px,11vw,170px)]">
      <div className="mx-auto grid max-w-[1360px] items-center gap-x-[clamp(40px,7vw,110px)] gap-y-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Reveal>
          <Portrait />
        </Reveal>
        <div>
          <RevealWords text={about.title} className="display text-[clamp(2.6rem,6.2vw,5.6rem)]" />
          <Reveal className="mt-7 grid max-w-[60ch] gap-4 text-lg text-mist" delay={0.08}>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="mt-10" delay={0.12}>
            <dl className="grid gap-x-10 sm:grid-cols-2">
              {about.facts.map(({ label, value, note }) => (
                <div key={label} className="border-t border-line py-4">
                  <dt className="text-[15px] font-semibold text-ember">{label}</dt>
                  <dd className="mt-1">
                    <b className="block leading-snug">{value}</b>
                    <span className="mt-1 block text-[15px] leading-snug text-mist">{note}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Photo frame that leans toward the pointer. Shows a marked placeholder until a photo is set. */
function Portrait() {
  const still = useStill();
  const x = useSpring(0, { stiffness: 140, damping: 16 });
  const y = useSpring(0, { stiffness: 140, damping: 16 });
  const move = (e: PointerEvent<HTMLElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    y.set(((e.clientX - box.left) / box.width - 0.5) * 12);
    x.set((0.5 - (e.clientY - box.top) / box.height) * 12);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <figure className="relative mx-auto w-full max-w-[440px]" onPointerMove={move} onPointerLeave={leave}>
      <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] border-2 border-ember" />
      <motion.div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-coal-2 ring-1 ring-white/20" style={{ rotateX: x, rotateY: y, transformPerspective: 900 }}>
        {about.photo ? (
          // Plain img, so the site can be exported and hosted anywhere.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={about.photo} alt={`${site.firstName} ${site.lastName}`} className="h-full w-full object-cover" />
        ) : (
          <>
            <svg aria-hidden viewBox="0 0 400 500" className="h-full w-full">
              <circle cx="200" cy="205" r="78" fill="#3a3a43" />
              <path d="M48 500c0-104 62-176 152-176s152 72 152 176Z" fill="#3a3a43" />
              <g fill="none" stroke="#fff" strokeWidth="3" opacity=".6">
                <path d="M28 68V28h40M332 28h40v40M372 432v40h-40M68 472H28v-40" />
              </g>
            </svg>
            <figcaption className="absolute inset-x-0 bottom-9 text-center">
              <b className="block text-lg">Your photo goes here</b>
              <span className="text-[15px] text-mist">Portrait, 4 by 5</span>
            </figcaption>
          </>
        )}
      </motion.div>
    </figure>
  );
}
