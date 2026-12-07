/* Line drawings for the home page. Ink outlines, one soft color per drawing. */

const ink = "#111111";
const sw = 1.6;

export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 380" className={className} role="img" aria-label="Line drawing of a house with a fence, a shed, and solar panels on the roof">
      {/* soft shapes, offset from the lines on purpose */}
      <circle cx="372" cy="104" r="64" fill="#E1F3FE" />
      <rect x="98" y="150" width="200" height="190" rx="10" fill="#FBF3DB" />
      <rect x="352" y="282" width="100" height="60" rx="6" fill="#EDF3EC" />
      <g fill="none" stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
        {/* ground */}
        <path d="M16 340H464" />
        {/* house */}
        <rect x="110" y="190" width="190" height="150" fill="#fff" />
        <path d="M94 192 205 108 316 192Z" fill="#fff" />
        <path d="M262 151V100H284V168" />
        <rect x="188" y="268" width="38" height="72" />
        <circle cx="218" cy="306" r="1.5" fill={ink} />
        <rect x="128" y="222" width="42" height="42" />
        <path d="M149 222v42M128 243h42" />
        <rect x="246" y="222" width="42" height="42" />
        <path d="M267 222v42M246 243h42" />
        {/* solar panels on the roof */}
        <path d="M218 140 256 168 242 188 204 160Z" fill="#E1F3FE" />
        <path d="M231 150 217 170M243 159 229 179" />
        {/* shed */}
        <rect x="360" y="282" width="92" height="58" fill="#fff" />
        <path d="M350 284 406 250 462 284Z" fill="#fff" />
        <rect x="394" y="304" width="26" height="36" />
        {/* fence */}
        <path d="M16 304H100M16 324H100" />
        <path d="M24 290v50M44 290v50M64 290v50M84 290v50" />
        
        {/* section tag */}
        <rect x="18" y="196" width="88" height="30" rx="6" fill="#fff" />
        <path d="M62 226v62" strokeDasharray="3 4" />
      </g>
      <text x="62" y="216" textAnchor="middle" fontSize="13" fill={ink} style={{ fontFamily: "var(--font-geist-mono), monospace" }}>
        § 170-91
      </text>
    </svg>
  );
}

type StepKind = "ask" | "find" | "answer";

export function StepArt({ kind }: { kind: StepKind }) {
  const bg = { ask: "bg-sky-soft", find: "bg-amber-soft", answer: "bg-forest-soft" }[kind];
  return (
    <div className={`grid h-36 place-items-center rounded-lg ${bg}`}>
      <svg viewBox="0 0 200 120" className="h-full w-full" role="img" aria-hidden>
        <g fill="none" stroke={ink} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
          {kind === "ask" && (
            <>
              <rect x="30" y="26" width="130" height="46" rx="8" fill="#fff" />
              <path d="M52 72 46 90 70 72" fill="#fff" />
              <path d="M46 44H118M46 56H92" />
              
              <circle cx="152" cy="92" r="11" fill="#fff" />
              <path d="m160 100 10 10" />
            </>
          )}
          {kind === "find" && (
            <>
              <rect x="58" y="14" width="86" height="92" rx="5" fill="#fff" />
              <path d="M72 32H128M72 78H118M72 90H104" />
              <rect x="68" y="44" width="68" height="20" rx="3" fill="#F6E3A6" stroke="none" />
              <path d="M72 54H124" />
              <circle cx="46" cy="86" r="14" fill="#fff" />
            </>
          )}
          {kind === "answer" && (
            <>
              <rect x="34" y="20" width="132" height="80" rx="8" fill="#fff" />
              <circle cx="62" cy="48" r="13" fill="#C9DEC7" />
              <path d="m56 48 5 5 9-10" />
              <path d="M84 42H146M84 54H128M52 76H148M52 88H116" />
            </>
          )}
        </g>
        
        {kind === "find" && (
          <text x="46" y="91" textAnchor="middle" fontSize="16" fill={ink} style={{ fontFamily: "var(--font-instrument), serif" }}>
            §
          </text>
        )}
      </svg>
    </div>
  );
}

export function StaffChartArt() {
  const bars = [14, 22, 18, 30, 12, 26, 38, 20];
  return (
    <div className="grid h-32 place-items-center rounded-lg bg-sky-soft px-4">
      <svg viewBox="0 0 200 80" className="h-full w-full" role="img" aria-hidden>
        <path d="M10 70H190" stroke={ink} strokeWidth={sw} strokeLinecap="round" />
        {bars.map((h, i) => (
          <rect key={i} x={16 + i * 22} y={70 - h * 1.6} width="14" height={h * 1.6} rx="2" fill={i === 6 ? ink : "#fff"} stroke={ink} strokeWidth={sw} />
        ))}
      </svg>
    </div>
  );
}
