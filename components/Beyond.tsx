"use client";

import { beyond } from "@/content/site";
import { BeyondArt } from "./BeyondArt";
import { Reveal, RevealWords } from "./Reveal";

const colors = { pass: "#ff8a3d", sub: "#35e0ff", placards: "#a98bff", letter: "#ff8a3d" };

/** Clubs, teams and debates. Reached by scrolling; it has no tab. */
export function Beyond() {
  return (
    <section id="beyond" className="relative border-t border-line px-[max(5vw,20px)] py-[clamp(112px,11vw,170px)]">
      <div className="mx-auto max-w-[1360px]">
        <RevealWords text="Beyond the code" className="display text-[clamp(2.7rem,8vw,7rem)]" />
        <ul className="mt-[clamp(32px,4vw,60px)] grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          {beyond.map(({ art, title, role, text }, i) => (
            <li key={title} className="bg-coal">
              <Reveal className="h-full p-[clamp(20px,2vw,30px)]" delay={i * 0.07}>
                <BeyondArt name={art} />
                <h3 className="mt-6 text-2xl font-bold leading-tight">{title}</h3>
                <p className="mt-2 font-semibold leading-snug" style={{ color: colors[art] }}>
                  {role}
                </p>
                <p className="mt-3 text-mist">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
