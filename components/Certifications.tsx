import { certifications } from "@/content/site";
import { Reveal, RevealWords } from "./Reveal";

/** Plain list of courses. The whole row opens the public verification page. */
export function Certifications() {
  return (
    <section id="certifications" className="relative border-t border-line px-[max(5vw,20px)] py-[clamp(112px,11vw,170px)]">
      <div className="mx-auto max-w-[1360px]">
        <RevealWords text="Certifications" className="display text-[clamp(2.3rem,8vw,7rem)]" />
        <ul className="mt-[clamp(32px,4vw,60px)] border-b border-line">
          {certifications.map(({ name, issuer, date, verify }, i) => (
            <li key={name} className="group relative border-t border-line">
              <Reveal className="grid items-center gap-x-10 gap-y-1.5 py-6 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1.1fr)_auto_auto]" delay={i * 0.06}>
                <h3 className="text-[clamp(1.2rem,1.9vw,1.6rem)] font-bold leading-tight transition-colors group-hover:text-violet-soft">{name}</h3>
                <p className="text-mist">{issuer}</p>
                <p className="text-mist">{date}</p>
                <a
                  href={verify}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Verify on Coursera: ${name}`}
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-violet-soft after:absolute after:inset-0 after:content-[''] md:justify-end"
                >
                  Verify
                  <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 10 10 2M3.5 2H10v6.5" />
                  </svg>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
