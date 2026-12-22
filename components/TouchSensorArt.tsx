/** Line drawing of a 3-pin touch sensor module (GND, VCC, I/O): the PDF has no photo of it. */
export function TouchSensorArt({ className = "" }: { className?: string }) {
  const pins: [number, string][] = [
    [160, "GND"],
    [200, "VCC"],
    [240, "I/O"],
  ];
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label="Gambar garis touch sensor: modul kecil dengan bantalan sentuh bundar dan tiga pin GND, VCC, I/O"
    >
      <g fill="none" stroke="#683d91" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* board */}
        <rect x="120" y="40" width="160" height="176" rx="14" fill="#fff" />
        <circle cx="146" cy="66" r="7" />
        <circle cx="254" cy="66" r="7" />
        {/* touch pad */}
        <circle cx="200" cy="126" r="44" fill="#e8ddf8" />
        <circle cx="200" cy="126" r="30" strokeDasharray="4 7" opacity="0.7" />
        {/* tiny chip + LED */}
        <rect x="236" y="182" width="26" height="18" rx="3" />
        <circle cx="146" cy="191" r="5" fill="#f8dceb" />
        {/* header pins */}
        {pins.map(([x]) => (
          <g key={x}>
            <rect x={x - 8} y="216" width="16" height="12" rx="2" fill="#683d91" />
            <path d={`M${x} 228 V262`} strokeWidth="4" />
          </g>
        ))}
      </g>
      <g fill="#683d91" fontSize="14" fontWeight="800" textAnchor="middle" style={{ fontFamily: "var(--font-sans)" }}>
        {pins.map(([x, t]) => (
          <text key={t} x={x} y="286">
            {t}
          </text>
        ))}
      </g>
    </svg>
  );
}
