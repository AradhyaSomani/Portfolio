import { icons } from "@/lib/icons";

/** Logo for a technology. Ones without a logo get their initials in a small frame. */
export function TechIcon({ name, size = 22 }: { name: string; size?: number }) {
  const path = icons[name];
  if (path) {
    return (
      <svg aria-hidden className="shrink-0" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
        <path d={path} />
      </svg>
    );
  }
  const initials = (name.match(/[A-Z0-9]/g) ?? [name[0]]).slice(0, 2).join("");
  return (
    <svg aria-hidden className="shrink-0" width={size} height={size} viewBox="0 0 24 24">
      <rect x="1.2" y="1.2" width="21.6" height="21.6" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="12" y="16" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="currentColor">
        {initials}
      </text>
    </svg>
  );
}

/** Row of small logo-and-name labels. */
export function TechList({ names, className = "" }: { names: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2.5 ${className}`}>
      {names.map((name) => (
        <li key={name} className="inline-flex items-center gap-2 text-[15px] font-semibold text-white/85">
          <TechIcon name={name} size={18} />
          {name}
        </li>
      ))}
    </ul>
  );
}
