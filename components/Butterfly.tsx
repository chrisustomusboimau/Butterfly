import { useId } from "react";

/** 10-tooth spur gear path centred on (cx, cy): same tooth count as the printed wing gears. */
function gearPath(cx: number, cy: number, rOuter: number, rRoot: number, teeth = 10) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const seq: [number, number][] = [
      [a - step * 0.25, rRoot],
      [a - step * 0.14, rOuter],
      [a + step * 0.14, rOuter],
      [a + step * 0.25, rRoot],
    ];
    for (const [ang, r] of seq) {
      pts.push(`${(cx + r * Math.cos(ang)).toFixed(2)} ${(cy + r * Math.sin(ang)).toFixed(2)}`);
    }
  }
  return `M${pts.join(" L")} Z`;
}

const PIVOT_L = { x: 186, y: 226 };
const PIVOT_R = { x: 214, y: 226 };

function Wing({ ids }: { ids: { grad: string; grad2: string } }) {
  return (
    <>
      {/* upper wing */}
      <path
        d="M184 214 C150 128 78 36 40 66 C6 94 40 170 178 220 Z"
        fill={`url(#${ids.grad})`}
        stroke="#683d91"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M170 204 C140 146 94 86 64 90 C46 96 66 150 162 206 Z" fill="#fff" opacity="0.55" />
      <path d="M150 182 C128 150 100 116 84 118" stroke="#683d91" strokeWidth="2" fill="none" opacity="0.45" />
      {/* lower wing */}
      <path
        d="M182 230 C130 232 62 254 78 292 C94 326 158 290 186 236 Z"
        fill={`url(#${ids.grad2})`}
        stroke="#683d91"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M168 240 C132 248 96 266 102 284 C110 298 146 276 170 246 Z" fill="#fff" opacity="0.5" />
      <circle cx="64" cy="70" r="6" fill="#fff" opacity="0.9" />
      <circle cx="86" cy="62" r="3.5" fill="#fff" opacity="0.8" />
      <circle cx="92" cy="292" r="4" fill="#fff" opacity="0.8" />
    </>
  );
}

export function ButterflySvg({
  flapping,
  className = "",
  showGears = true,
  title = "Kupu-kupu ungu",
  onDark = false,
}: {
  flapping: boolean;
  className?: string;
  showGears?: boolean;
  title?: string;
  /** draw the body and antennae light, for use on the deep purple band */
  onDark?: boolean;
}) {
  const body = onDark ? "#fff" : "#683d91";
  const uid = useId().replace(/:/g, "");
  const ids = { grad: `wg-${uid}`, grad2: `wg2-${uid}` };
  return (
    <svg viewBox="0 0 400 330" className={`${flapping ? "flapping" : ""} ${className}`} role="img" aria-label={title}>
      <defs>
        <linearGradient id={ids.grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9b3ec" />
          <stop offset="0.55" stopColor="#9b72cf" />
          <stop offset="1" stopColor="#f8dceb" />
        </linearGradient>
        <linearGradient id={ids.grad2} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f8dceb" />
          <stop offset="1" stopColor="#b48fe0" />
        </linearGradient>
      </defs>

      {/* "servo body" the wings sit on */}
      <rect x="168" y="232" width="64" height="44" rx="10" fill="#e8ddf8" stroke="#683d91" strokeWidth="2.5" />
      <rect x="178" y="244" width="44" height="8" rx="4" fill="#9b72cf" opacity="0.5" />

      {/* left wing + its gear rotate around the left pivot (= servo shaft) */}
      <g className="wing-left" style={{ transformOrigin: `${PIVOT_L.x}px ${PIVOT_L.y}px` }}>
        <Wing ids={ids} />
        {showGears && (
          <>
            <path d={gearPath(PIVOT_L.x, PIVOT_L.y, 15.5, 11.5)} fill="#fff" stroke="#683d91" strokeWidth="2" />
            <circle cx={PIVOT_L.x} cy={PIVOT_L.y} r="3.5" fill="#683d91" />
          </>
        )}
      </g>

      {/* right wing is a mirror image, pivoting on the bracket pin */}
      <g className="wing-right" style={{ transformOrigin: `${PIVOT_R.x}px ${PIVOT_R.y}px` }}>
        <g transform="translate(400 0) scale(-1 1)">
          <Wing ids={ids} />
        </g>
        {showGears && (
          <>
            <path
              d={gearPath(PIVOT_R.x, PIVOT_R.y, 15.5, 11.5)}
              transform={`rotate(18 ${PIVOT_R.x} ${PIVOT_R.y})`}
              fill="#fff"
              stroke="#683d91"
              strokeWidth="2"
            />
            <circle cx={PIVOT_R.x} cy={PIVOT_R.y} r="3.5" fill="#683d91" />
          </>
        )}
      </g>

      {/* body + antennae */}
      <path d="M200 120 C192 150 192 196 200 214 C208 196 208 150 200 120 Z" fill={body} />
      <path d="M198 124 C190 102 176 92 166 90" stroke={body} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M202 124 C210 102 224 92 234 90" stroke={body} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="166" cy="90" r="4" fill="#d9659f" />
      <circle cx="234" cy="90" r="4" fill="#d9659f" />
    </svg>
  );
}

/** Small inline butterfly that stands in for the 🦋 emoji, so it stays in the page's purples on every device. */
export function ButterflyGlyph({ className = "", light = false }: { className?: string; light?: boolean }) {
  const wing = light ? "#e8ddf8" : "#9b72cf";
  const wing2 = light ? "#f8dceb" : "#c9b3ec";
  const body = light ? "#fff" : "#683d91";
  return (
    <svg viewBox="0 0 48 40" role="img" aria-label="kupu-kupu" className={`inline-block h-[0.72em] w-auto align-[-0.02em] ${className}`}>
      <path d="M23 18 C18 6 9 0 4 3 C0 6 3 15 22 20 Z" fill={wing} />
      <path d="M25 18 C30 6 39 0 44 3 C48 6 45 15 26 20 Z" fill={wing} />
      <path d="M22 21 C14 21 6 25 8 31 C10 36 18 31 23 23 Z" fill={wing2} />
      <path d="M26 21 C34 21 42 25 40 31 C38 36 30 31 25 23 Z" fill={wing2} />
      <path d="M24 12 C22 17 22 26 24 30 C26 26 26 17 24 12 Z" fill={body} />
      <path d="M23.5 13 C22 9 20 7 18 6.5 M24.5 13 C26 9 28 7 30 6.5" stroke={body} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
