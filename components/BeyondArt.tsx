/** Small moving drawings. The motion is CSS, and stops when reduced motion is on. */
const drawings = {
  sub: (
    <>
      {[62, 84, 48].map((x, i) => (
        <circle key={x} className="rise" cx={x} cy={96 - i * 5} r={6 - i * 1.5} fill="none" stroke="#fff" strokeWidth="2.5" style={{ animationDelay: `${i * -1.2}s` }} />
      ))}
      <path d="M0 24q15-10 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#35e0ff" strokeWidth="4" />
      <g className="float">
        <path d="M112 70V48h26v22" fill="#0f9fb8" />
        <path d="M130 48V36h14" fill="none" stroke="#0f9fb8" strokeWidth="6" />
        <rect x="70" y="68" width="124" height="52" rx="26" fill="#35e0ff" />
        <circle cx="164" cy="94" r="13" fill="#131316" />
        <circle cx="168" cy="90" r="4" fill="#fff" />
        <circle cx="128" cy="94" r="6" fill="#131316" />
        <circle cx="106" cy="94" r="6" fill="#131316" />
        <rect x="58" y="89" width="14" height="10" fill="#0f9fb8" />
        <rect className="spin" x="50" y="70" width="9" height="48" rx="4.5" fill="#fff" />
      </g>
      <path d="M0 158q40-16 86-6t74 0 80-4v32H0Z" fill="#2f2f36" />
    </>
  ),
  pass: (
    <g className="swing">
      <path d="M92 0 120 58 148 0" fill="none" stroke="#c85f1a" strokeWidth="11" />
      <rect x="111" y="50" width="18" height="16" rx="4" fill="#fff" />
      <rect x="76" y="62" width="88" height="110" rx="12" fill="#ff8a3d" />
      <rect x="107" y="70" width="26" height="6" rx="3" fill="#131316" />
      <circle cx="120" cy="100" r="13" fill="#131316" />
      <path d="M97 134c0-14 10-21 23-21s23 7 23 21Z" fill="#131316" />
      <rect x="94" y="143" width="52" height="7" rx="3.5" fill="#131316" />
      <rect x="102" y="155" width="36" height="6" rx="3" fill="#8a3f0d" />
    </g>
  ),
  placards: (
    <>
      {[
        [20, 62, "#6d3df5", "-0.4s"],
        [156, 54, "#6d3df5", "-1.1s"],
        [84, 26, "#a98bff", "0s"],
      ].map(([x, y, fill, delay]) => (
        <g key={x} className="bob" style={{ animationDelay: delay as string }}>
          <rect x={Number(x) + 31} y={Number(y) + 40} width="8" height="120" fill="#77758a" />
          <rect x={x} y={y} width="70" height="48" rx="7" fill={fill as string} />
          <path d={`M${Number(x) + 12} ${Number(y) + 18}h46M${Number(x) + 12} ${Number(y) + 31}h28`} stroke="#fff" strokeWidth="5" />
        </g>
      ))}
      <path d="M0 150h240v30H0Z" fill="#2f2f36" />
    </>
  ),
  letter: (
    <>
      <path d="M50 84 120 34l70 50v84H50Z" fill="#8a3f0d" />
      <g className="slide">
        <rect x="68" y="30" width="104" height="110" rx="7" fill="#fff" />
        <path d="M84 52h44M84 68h72M84 82h60" stroke="#77758a" strokeWidth="6" />
      </g>
      <path d="m50 84 70 46 70-46v76a10 10 0 0 1-10 10H60a10 10 0 0 1-10-10Z" fill="#ff8a3d" />
      <path d="m54 167 48-46M186 167l-48-46" stroke="#c85f1a" strokeWidth="4" />
    </>
  ),
};

export function BeyondArt({ name }: { name: keyof typeof drawings }) {
  return (
    <svg aria-hidden viewBox="0 0 240 180" className="art block w-full overflow-hidden rounded-2xl bg-coal-2">
      {drawings[name]}
    </svg>
  );
}
