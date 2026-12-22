/**
 * Top view of the SG90 bracket (P4) with the servo sliding in from the open side.
 * The plate hides the servo, so the servo is drawn with dashed (hidden) lines.
 */
const S = 8.5; // px per mm
const SHIFT = 78; // how far the servo still sticks out, in px

export function BracketFig({ className = "" }: { className?: string }) {
  // servo body 22.5 x 12.2 mm, ears 4.7 mm each side; shaft 5.9 mm from the left end
  const bodyW = 22.5 * S;
  const bodyH = 12.2 * S;
  const earW = 4.7 * S;
  const bx = 121; // centres the drawing in the 400px viewBox
  const by = 80;
  const shaftX = bx + 5.9 * S;
  const pinX = shaftX - 11.68 * S - 16; // nudged left so it clears the ear slot in this schematic
  const cy = by + bodyH / 2;
  const plate = { x: pinX - 26, y: by - 22, w: bx + bodyW + earW + 18 - (pinX - 26), h: bodyH + 22 };

  return (
    <svg
      viewBox="0 0 400 340"
      className={className}
      role="img"
      aria-label="Tampak atas braket P4. Servo didorong masuk dari sisi braket yang terbuka sampai telinganya mentok di ujung slot, sehingga poros servo berada tepat di bawah lubang pelat. Pin untuk P2 ada di sebelah lubang itu."
    >
      <defs>
        <marker id="br-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#683d91" />
        </marker>
      </defs>

      {/* bracket plate, open along the bottom edge */}
      <rect x={plate.x} y={plate.y} width={plate.w} height={plate.h} rx="10" fill="#efe4fb" stroke="#8a3fd1" strokeWidth="2.5" />
      <path d={`M${plate.x + 6} ${plate.y + plate.h} H${plate.x + plate.w - 6}`} stroke="#fff" strokeWidth="5" />
      {/* ear slots */}
      {[bx - earW, bx + bodyW].map((x) => (
        <rect key={x} x={x - 3} y={by - 8} width={earW + 6} height={bodyH + 8} fill="#fff" stroke="#8a3fd1" strokeWidth="1.5" />
      ))}
      {/* shaft hole and split pin */}
      <circle cx={shaftX} cy={cy} r={3 * S} fill="#fff" stroke="#8a3fd1" strokeWidth="2" />
      <circle cx={pinX} cy={cy} r={1.75 * S} fill="#8a3fd1" />
      <path d={`M${pinX} ${cy - 1.75 * S} V${cy + 1.75 * S}`} stroke="#fff" strokeWidth="2" />

      {/* servo, still sticking out of the open side (hidden lines) */}
      <g fill="none" stroke="#2e1a47" strokeWidth="2" strokeDasharray="7 5" transform={`translate(0 ${SHIFT})`}>
        <rect x={bx} y={by} width={bodyW} height={bodyH} rx="4" />
        <rect x={bx - earW} y={by} width={earW} height={bodyH} />
        <rect x={bx + bodyW} y={by} width={earW} height={bodyH} />
        <circle cx={shaftX} cy={cy} r={2.4 * S} />
      </g>

      {/* push direction */}
      <path d={`M${bx + bodyW / 2} ${by + bodyH + SHIFT + 46} V${by + bodyH + SHIFT + 8}`} stroke="#683d91" strokeWidth="3" fill="none" markerEnd="url(#br-arrow)" />

      <g fill="#683d91" fontSize="16" style={{ fontFamily: "var(--font-sans)" }}>
        <g stroke="#683d91" strokeWidth="1" fill="none">
          <path d={`M${pinX} ${cy - 1.75 * S - 2} V24`} />
          <path d={`M${shaftX + 3 * S * 0.7} ${cy - 3 * S * 0.7} L${shaftX + 52} 24`} />
          <path d={`M${bx + bodyW + earW / 2} ${by - 8} L${bx + bodyW + earW / 2 + 6} 24`} />
        </g>
        <text x={pinX} y="18" textAnchor="middle">pin P2</text>
        <text x={shaftX + 52} y="18" textAnchor="middle">lubang poros</text>
        <text x={bx + bodyW + earW / 2 + 6} y="18" textAnchor="middle">slot telinga</text>
        <text x={bx + bodyW / 2 + 12} y={by + bodyH + SHIFT + 40} fontWeight="700">dorong sampai mentok</text>
        <text x={bx - earW} y={by + bodyH + SHIFT + 24}>servo</text>
      </g>
    </svg>
  );
}
