/**
 * Top view of the two 10-tooth gears from the assembly sheet: P1 on the servo shaft, P2 on the
 * bracket pin, 11.68 mm apart. Drawn at 14 px per mm so the teeth really mesh.
 */
const S = 14;
const CY = 150;
const X2 = 112; // P2 (left)
const X1 = X2 + 11.68 * S; // P1 (right)
const R_TIP = 6.9 * S; // Ø13.8 mm
const R_ROOT = 5.0 * S;

function gear(cx: number, offset: number) {
  const pt = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(CY + r * Math.sin(a)).toFixed(1)}`;
  };
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const t = offset + k * 36;
    pts.push(pt(R_ROOT, t - 10), pt(R_TIP, t - 5.5), pt(R_TIP, t + 5.5), pt(R_ROOT, t + 10));
  }
  return pts.join(" ");
}

function arc(cx: number, from: number, to: number, r = 118) {
  const p = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)} ${(CY + r * Math.sin(a)).toFixed(1)}`;
  };
  return `M${p(from)} A${r} ${r} 0 0 ${to > from ? 1 : 0} ${p(to)}`;
}

export function GearFig({ className = "" }: { className?: string }) {
  const dimY = CY + R_TIP + 26;
  return (
    <svg
      viewBox="0 0 400 330"
      className={className}
      role="img"
      aria-label="Tampak atas dua roda gigi yang saling mengunci. P1 di poros servo berputar searah jarum jam, P2 di pin braket berputar ke arah sebaliknya. Jarak kedua sumbunya 11,68 mm."
    >
      <defs>
        <marker id="gear-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#683d91" />
        </marker>
      </defs>

      {/* centre lines */}
      <g stroke="#9b72cf" strokeWidth="1" strokeDasharray="10 4 2 4">
        <path d={`M${X2} ${CY - R_TIP - 8} V${dimY + 6}`} />
        <path d={`M${X1} ${CY - R_TIP - 8} V${dimY + 6}`} />
      </g>

      <polygon points={gear(X2, 18)} fill="#e3f1e8" stroke="#1f8a4c" strokeWidth="2.5" strokeLinejoin="round" />
      <polygon points={gear(X1, 0)} fill="#e4ebf8" stroke="#2f5fb8" strokeWidth="2.5" strokeLinejoin="round" />

      {/* P2 hole on the bracket pin, P1 hole on the servo spline */}
      <circle cx={X2} cy={CY} r={2.0 * S} fill="#fff" stroke="#1f8a4c" strokeWidth="2" />
      <circle cx={X2} cy={CY} r={1.75 * S} fill="#efe4fb" stroke="#8a3fd1" strokeWidth="2" />
      <path d={`M${X2} ${CY - 1.75 * S} V${CY + 1.75 * S}`} stroke="#8a3fd1" strokeWidth="2" />
      <circle cx={X1} cy={CY} r={2.25 * S} fill="#fff" stroke="#2f5fb8" strokeWidth="2" />
      <circle cx={X1} cy={CY} r={1.0 * S} fill="#2e1a47" />

      {/* rotation */}
      <g fill="none" stroke="#683d91" strokeWidth="2.5" strokeLinecap="round">
        <path d={arc(X1, -112, -40)} markerEnd="url(#gear-arrow)" />
        <path d={arc(X2, -68, -140)} markerEnd="url(#gear-arrow)" />
      </g>

      {/* centre distance */}
      <g stroke="#683d91" strokeWidth="1.5">
        <path d={`M${X2 + 4} ${dimY} H${X1 - 4}`} markerStart="url(#gear-arrow)" markerEnd="url(#gear-arrow)" />
      </g>
      <g fill="#683d91" textAnchor="middle" style={{ fontFamily: "var(--font-sans)" }}>
        <text x={(X1 + X2) / 2} y={dimY - 8} fontSize="16" fontWeight="700">
          11,68 mm
        </text>
        <text x={X2} y={dimY + 34} fontSize="17" fontWeight="800" fill="#1f8a4c">
          P2
        </text>
        <text x={X2} y={dimY + 54} fontSize="15">
          di pin braket
        </text>
        <text x={X1} y={dimY + 34} fontSize="17" fontWeight="800" fill="#2f5fb8">
          P1
        </text>
        <text x={X1} y={dimY + 54} fontSize="15">
          di poros servo
        </text>
      </g>
    </svg>
  );
}
