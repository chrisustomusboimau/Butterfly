"use client";

import { useState } from "react";
import { ZoomDialog, ZoomHint } from "./Zoom";

export type PowerMode = "usb" | "battery";
export type Control = "button" | "touch";

/* ---------- breadboard geometry (mini breadboard: 17 columns x (5 + 5) holes) ---------- */
const P = 26;
const X0 = 330;
const colX = (c: number) => X0 + (c - 1) * P;
const ROWS = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"] as const;
type Row = (typeof ROWS)[number];
const rowY = (r: Row) => {
  const i = ROWS.indexOf(r);
  return i < 5 ? 210 + i * P : 392 + (i - 5) * P;
};
const h = (c: number, r: Row) => ({ x: colX(c), y: rowY(r) });

const INK = "#2e1a47";
const GRAPE = "#683d91";
const COLORS = {
  red: "#e04848",
  black: "#2b2433",
  orange: "#f08a24",
  blue: "#3b7be0",
  bridge: "#9b72cf",
  pink: "#d2489a",
};

type Wire = {
  n: number;
  color: string;
  path: string;
  label: { x: number; y: number };
  from: string;
  to: string;
  /** only drawn for this control */
  only?: Control;
  bridge?: boolean;
  direct?: boolean;
};

export const WIRES: Wire[] = [
  {
    n: 1,
    color: COLORS.orange,
    path: `M772 140 C 640 96, ${h(1, "a").x} 110, ${h(1, "a").x} ${h(1, "a").y}`,
    label: { x: 520, y: 112 },
    from: "Servo, kabel oranye (sinyal)",
    to: "Jalur GP0 (kolom 1, atas)",
  },
  {
    n: 2,
    color: COLORS.red,
    path: `M780 146 C 720 220, ${h(11, "f").x} 260, ${h(11, "f").x} ${h(11, "f").y}`,
    label: { x: 640, y: 236 },
    from: "Servo, kabel merah (+)",
    to: "Jalur 5V (kolom 11, bawah)",
  },
  {
    n: 3,
    color: COLORS.black,
    path: `M788 146 C 760 240, ${h(13, "f").x} 280, ${h(13, "f").x} ${h(13, "f").y}`,
    label: { x: 712, y: 262 },
    from: "Servo, kabel cokelat (−)",
    to: "Jalur GND (kolom 13, bawah)",
  },
  /* --- push button --- */
  {
    n: 4,
    only: "button",
    color: COLORS.blue,
    path: `M${h(2, "b").x} ${h(2, "b").y} C ${h(2, "b").x} 150, ${h(15, "b").x} 150, ${h(15, "b").x} ${h(15, "b").y}`,
    label: { x: 470, y: 166 },
    from: "Jalur GP1 (kolom 2, atas)",
    to: "Kaki tombol kiri-atas (kolom 15, atas)",
  },
  {
    n: 5,
    only: "button",
    color: COLORS.black,
    path: `M${h(17, "g").x} ${h(17, "g").y} C 730 462, 660 462, ${h(13, "g").x} ${h(13, "g").y}`,
    label: { x: 694, y: 468 },
    from: "Kaki tombol kanan-bawah (kolom 17, bawah)",
    to: "Jalur GND (kolom 13)",
  },
  /* --- touch sensor (pins in f15 = GND, f16 = VCC, f17 = I/O) --- */
  {
    n: 4,
    only: "touch",
    color: COLORS.blue,
    path: `M${h(17, "h").x} ${h(17, "h").y} C 850 444, 852 178, 720 176 C 560 172, ${h(2, "b").x} 150, ${h(2, "b").x} ${h(2, "b").y}`,
    label: { x: 838, y: 320 },
    from: "Touch sensor, pin I/O (kolom 17, bawah)",
    to: "Jalur GP1 (kolom 2, atas)",
  },
  {
    n: 5,
    only: "touch",
    color: COLORS.black,
    path: `M${h(15, "g").x} ${h(15, "g").y} C 694 462, 642 462, ${h(13, "g").x} ${h(13, "g").y}`,
    label: { x: 668, y: 474 },
    from: "Touch sensor, pin GND (kolom 15, bawah)",
    to: "Jalur GND (kolom 13)",
  },
  {
    n: 12,
    only: "touch",
    color: COLORS.pink,
    path: `M${h(16, "i").x} ${h(16, "i").y} C 724 586, 700 604, 640 604 L 430 604 C 392 604, ${h(3, "j").x} 560, ${h(3, "j").x} ${h(3, "j").y}`,
    label: { x: 470, y: 604 },
    from: "Touch sensor, pin VCC (kolom 16, bawah)",
    to: "Pin 3V3 Pico (kolom 3, bawah)",
  },
  /* --- power --- */
  {
    n: 6,
    color: COLORS.black,
    path: `M${h(2, "j").x} ${h(2, "j").y} C 380 552, 620 552, ${h(13, "i").x} ${h(13, "i").y}`,
    label: { x: 500, y: 531 },
    from: "Pin GND Pico (kolom 2, bawah)",
    to: "Jalur GND (kolom 13)",
  },
  {
    n: 7,
    color: COLORS.red,
    path: `M604 654 C 600 600, ${h(11, "j").x} 560, ${h(11, "j").x} ${h(11, "j").y}`,
    label: { x: 568, y: 574 },
    from: "MT3608, VOUT+",
    to: "Jalur 5V (kolom 11)",
  },
  {
    n: 8,
    color: COLORS.black,
    path: `M604 696 C 676 690, ${h(13, "j").x} 610, ${h(13, "j").x} ${h(13, "j").y}`,
    label: { x: 668, y: 640 },
    from: "MT3608, VOUT−",
    to: "Jalur GND (kolom 13)",
  },
  {
    n: 9,
    color: COLORS.bridge,
    bridge: true,
    path: `M${h(1, "i").x} ${h(1, "i").y} C 318 600, ${h(11, "h").x} 610, ${h(11, "h").x} ${h(11, "h").y}`,
    label: { x: 475, y: 566 },
    from: "Pin 5V Pico (kolom 1, bawah)",
    to: "Jalur 5V (kolom 11)",
  },
  {
    n: 10,
    color: COLORS.red,
    direct: true,
    path: "M262 650 C 340 650, 360 654, 436 654",
    label: { x: 350, y: 640 },
    from: "Baterai, kabel merah (+)",
    to: "MT3608, VIN+",
  },
  {
    n: 11,
    color: COLORS.black,
    direct: true,
    path: "M262 682 C 340 682, 360 696, 436 696",
    label: { x: 350, y: 704 },
    from: "Baterai, kabel hitam (−)",
    to: "MT3608, VIN−",
  },
];

const wiresFor = (control: Control) => WIRES.filter((w) => !w.only || w.only === control);

/* ---------- the drawing ---------- */
function Board({
  mode,
  control,
  selected,
  onSelect,
}: {
  mode: PowerMode;
  control: Control;
  selected: number | null;
  onSelect: (n: number | null) => void;
}) {
  const topPins = ["GP0", "GP1", "GP2", "GP3", "GP4", "GP5", "GP6", "GP7", "GP8"];
  const botPins = ["5V", "GND", "3V3", "29", "28", "27", "26", "15", "14"];
  const usedBottom = control === "touch" ? 3 : 2;

  return (
    <svg
      viewBox="0 0 1000 770"
      className="h-auto w-full select-none"
      role="img"
      aria-label={`Diagram rangkaian final: ${control === "button" ? "push button" : "touch sensor"}, ${
        mode === "usb" ? "mode USB (program dan tes)" : "mode baterai"
      }`}
    >
      <rect x="0" y="0" width="1000" height="770" fill="#fff" />
      {/* registration marks: this is a drawing sheet */}
      {[
        [14, 14, 1, 1],
        [986, 14, -1, 1],
        [14, 756, 1, -1],
        [986, 756, -1, -1],
      ].map(([x, y, dx, dy]) => (
        <path key={`${x}${y}`} d={`M${x} ${y + dy * 22} V${y} H${x + dx * 22}`} stroke="#c9b3ec" strokeWidth="2" fill="none" />
      ))}

      {/* --- laptop / USB --- */}
      {mode === "usb" ? (
        <g>
          <rect x="40" y="300" width="160" height="100" rx="12" fill="#fff" stroke={GRAPE} strokeWidth="2.5" />
          <rect x="54" y="312" width="132" height="66" rx="6" fill="#e8ddf8" />
          <rect x="24" y="400" width="192" height="12" rx="6" fill={GRAPE} />
          <text x="120" y="350" textAnchor="middle" fontSize="16" fontWeight="700" fill={GRAPE}>Laptop</text>
          <text x="120" y="370" textAnchor="middle" fontSize="12" fill={INK}>Thonny</text>
          <path d="M216 356 C 250 356, 260 358, 298 358" stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" />
          <text x="252" y="342" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>USB-C</text>
        </g>
      ) : (
        <g>
          <text x="150" y="350" textAnchor="middle" fontSize="15" fontWeight="700" fill={GRAPE}>USB dicabut</text>
          <text x="150" y="370" textAnchor="middle" fontSize="12" fill={INK}>Pico dapat daya dari</text>
          <text x="150" y="386" textAnchor="middle" fontSize="12" fill={INK}>kabel jembatan 9</text>
          <path d="M232 358 L 290 358" stroke="#c9b3ec" strokeWidth="4" strokeDasharray="6 6" />
        </g>
      )}

      {/* --- breadboard --- */}
      <rect x="304" y="186" width="468" height="334" rx="14" fill="#fff" stroke="#c9b3ec" strokeWidth="2.5" />
      <rect x="304" y="330" width="468" height="46" fill="#f3eefb" />
      <text x="606" y="357" textAnchor="middle" fontSize="10" fill="#9b72cf" fontWeight="700">parit tengah</text>
      {[1, 5, 10, 15, 17].map((c) => (
        <text key={c} x={colX(c)} y="178" textAnchor="middle" fontSize="11" fill="#9b72cf" fontWeight="700">{c}</text>
      ))}

      {/* strip highlights: "one 5-hole column = one connection" */}
      <rect x={colX(1) - 12} y={rowY("a") - 12} width="24" height={rowY("c") - rowY("a") + 24} rx="8" fill={COLORS.orange} opacity="0.22" />
      <rect x={colX(2) - 12} y={rowY("a") - 12} width="24" height={rowY("c") - rowY("a") + 24} rx="8" fill={COLORS.blue} opacity="0.2" />
      <rect x={colX(1) - 12} y={rowY("i") - 12} width="24" height={rowY("j") - rowY("i") + 24} rx="8" fill={COLORS.red} opacity="0.2" />
      <rect x={colX(2) - 12} y={rowY("i") - 12} width="24" height={rowY("j") - rowY("i") + 24} rx="8" fill={COLORS.black} opacity="0.14" />
      {control === "touch" && (
        <rect x={colX(3) - 12} y={rowY("i") - 12} width="24" height={rowY("j") - rowY("i") + 24} rx="8" fill={COLORS.pink} opacity="0.2" />
      )}
      <rect x={colX(11) - 12} y={rowY("f") - 12} width="24" height={rowY("j") - rowY("f") + 24} rx="8" fill={COLORS.red} opacity="0.2" />
      <rect x={colX(13) - 12} y={rowY("f") - 12} width="24" height={rowY("j") - rowY("f") + 24} rx="8" fill={COLORS.black} opacity="0.14" />
      {control === "button" ? (
        <>
          <rect x={colX(15) - 12} y={rowY("a") - 12} width="24" height={rowY("e") - rowY("a") + 24} rx="8" fill={COLORS.blue} opacity="0.12" />
          <rect x={colX(17) - 12} y={rowY("f") - 12} width="24" height={rowY("j") - rowY("f") + 24} rx="8" fill={COLORS.black} opacity="0.1" />
        </>
      ) : (
        <>
          <rect x={colX(15) - 12} y={rowY("f") - 12} width="24" height={rowY("j") - rowY("f") + 24} rx="8" fill={COLORS.black} opacity="0.1" />
          <rect x={colX(16) - 12} y={rowY("f") - 12} width="24" height={rowY("j") - rowY("f") + 24} rx="8" fill={COLORS.pink} opacity="0.14" />
          <rect x={colX(17) - 12} y={rowY("f") - 12} width="24" height={rowY("j") - rowY("f") + 24} rx="8" fill={COLORS.blue} opacity="0.14" />
        </>
      )}

      {ROWS.map((r) =>
        Array.from({ length: 17 }, (_, i) => (
          <rect key={`${r}${i}`} x={colX(i + 1) - 4.5} y={rowY(r) - 4.5} width="9" height="9" rx="2" fill="#ddd2ec" />
        )),
      )}
      {ROWS.map((r) => (
        <text key={r} x="316" y={rowY(r) + 4} textAnchor="middle" fontSize="10" fill="#b39dd0">{r}</text>
      ))}

      {/* bus labels */}
      <text x={colX(11)} y="536" textAnchor="middle" fontSize="12" fontWeight="800" fill={COLORS.red}>5V</text>
      <text x={colX(13)} y="536" textAnchor="middle" fontSize="12" fontWeight="800" fill={COLORS.black}>GND</text>

      {/* --- RP2040-Zero (USB-C to the left) --- */}
      <g>
        <rect x="296" y="338" width="30" height="40" rx="6" fill="#b9c0cc" stroke="#6b7280" strokeWidth="1.5" />
        <rect x="316" y="272" width="236" height="188" rx="12" fill="#2f5fb8" stroke="#1d3f7e" strokeWidth="2.5" />
        <text x="440" y="362" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">RP2040-Zero</text>
        <text x="440" y="382" textAnchor="middle" fontSize="11" fill="#dbe6ff">(USB-C menghadap kiri)</text>
        {topPins.map((p, i) => {
          const on = i < 2;
          return (
            <g key={p}>
              <circle cx={colX(i + 1)} cy={rowY("d")} r="6" fill="#f5c542" stroke="#8a6d10" />
              <text x={colX(i + 1)} y={rowY("d") + 22} textAnchor="middle" fontSize={on ? 11 : 9} fontWeight={on ? 800 : 500} fill={on ? "#fff" : "#b7c8ee"}>{p}</text>
            </g>
          );
        })}
        {botPins.map((p, i) => {
          const on = i < usedBottom;
          return (
            <g key={p}>
              <circle cx={colX(i + 1)} cy={rowY("h")} r="6" fill="#f5c542" stroke="#8a6d10" />
              <text x={colX(i + 1)} y={rowY("h") - 14} textAnchor="middle" fontSize={on ? 11 : 9} fontWeight={on ? 800 : 500} fill={on ? "#fff" : "#b7c8ee"}>{p}</text>
            </g>
          );
        })}
      </g>

      {/* --- control: push button or touch sensor, both straddle the channel at columns 15-17 --- */}
      {control === "button" ? (
        <g key="button" className="fade-in">
          <rect x="684" y="320" width="72" height="66" rx="8" fill="#3a3a44" stroke="#1d1d24" strokeWidth="2" />
          <circle cx="720" cy="353" r="19" fill="#18181c" />
          {[
            [15, "e"],
            [17, "e"],
            [15, "f"],
            [17, "f"],
          ].map(([c, r]) => {
            const used = (c === 15 && r === "e") || (c === 17 && r === "f");
            return (
              <circle
                key={`${c}${r}`}
                cx={colX(c as number)}
                cy={rowY(r as Row)}
                r="6"
                fill={used ? "#c9d1d9" : "#8b8f98"}
                stroke={used ? COLORS.bridge : "#555"}
                strokeWidth={used ? 3 : 1}
              />
            );
          })}
          <text x="720" y="306" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK}>Tombol</text>
        </g>
      ) : (
        <g key="touch" className="fade-in">
          <rect x="674" y="292" width="92" height="96" rx="8" fill="#3a3a44" stroke="#1d1d24" strokeWidth="2" />
          <text x="720" y="308" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#e8ddf8">Touch sensor</text>
          <circle cx="720" cy="338" r="18" fill="none" stroke="#c9b3ec" strokeWidth="2" />
          <circle cx="720" cy="338" r="10" fill="#c9b3ec" opacity="0.5" />
          {[
            [15, "GND"],
            [16, "VCC"],
            [17, "I/O"],
          ].map(([c, t]) => (
            <g key={t as string}>
              <text x={colX(c as number)} y="376" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">{t as string}</text>
              <circle cx={colX(c as number)} cy={rowY("f")} r="6" fill="#c9d1d9" stroke={COLORS.bridge} strokeWidth="3" />
            </g>
          ))}
        </g>
      )}

      {/* --- servo --- */}
      <g>
        <rect x="800" y="40" width="150" height="78" rx="10" fill="#7fa8f5" fillOpacity="0.55" stroke="#2f5fb8" strokeWidth="2.5" />
        <rect x="790" y="62" width="170" height="12" rx="4" fill="#7fa8f5" fillOpacity="0.7" stroke="#2f5fb8" />
        <circle cx="912" cy="48" r="16" fill="#fff" stroke="#2f5fb8" strokeWidth="2" />
        <text x="866" y="106" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1d3f7e">SG90</text>
        <rect x="764" y="128" width="34" height="20" rx="3" fill="#2b2433" />
        <text x="742" y="134" textAnchor="end" fontSize="10" fill={INK}>oranye, merah, cokelat</text>
        <path d="M806 112 C 800 124, 790 126, 788 130" stroke="#7a4a2a" strokeWidth="3" fill="none" />
      </g>

      {/* --- battery + MT3608 --- */}
      <g>
        <rect x="110" y="630" width="152" height="74" rx="10" fill="#eceff3" stroke="#8a8f99" strokeWidth="2" />
        <text x="186" y="662" textAnchor="middle" fontSize="15" fontWeight="800" fill={INK}>Baterai 3.7V</text>
        <text x="186" y="682" textAnchor="middle" fontSize="11" fill={INK}>LiPo 500 mAh</text>
        <text x="270" y="646" fontSize="14" fontWeight="800" fill={COLORS.red}>+</text>
        <text x="270" y="694" fontSize="16" fontWeight="800" fill={COLORS.black}>−</text>
      </g>
      <g>
        <rect x="420" y="636" width="200" height="80" rx="8" fill="#2f5fb8" stroke="#1d3f7e" strokeWidth="2.5" />
        <rect x="500" y="648" width="34" height="30" rx="3" fill="#4f8cf0" stroke="#c9d6f5" />
        <circle cx="517" cy="663" r="5" fill="#d4a62a" />
        <circle cx="560" cy="690" r="14" fill="#2b2b2b" />
        <text x="520" y="706" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">MT3608</text>
        {[
          [436, 654, "VIN+"],
          [436, 696, "VIN−"],
          [604, 654, "VOUT+"],
          [604, 696, "VOUT−"],
        ].map(([x, y, t]) => (
          <g key={t as string}>
            <circle cx={x as number} cy={y as number} r="7" fill="#d9d9d9" stroke="#fff" strokeWidth="2" />
            <text x={(x as number) + ((x as number) < 500 ? 12 : -12)} y={(y as number) + 4} fontSize="10" fontWeight="800" fill="#fff" textAnchor={(x as number) < 500 ? "start" : "end"}>{t as string}</text>
          </g>
        ))}
        <text x="520" y="740" textAnchor="middle" fontSize="12" fill={INK}>atur keluarannya ke 5V dulu</text>
      </g>

      {/* --- title block: says which version of the drawing this is --- */}
      <g>
        <rect x="744" y="652" width="226" height="88" rx="4" fill="#fff" stroke={GRAPE} strokeWidth="1.5" />
        <line x1="744" y1="684" x2="970" y2="684" stroke={GRAPE} strokeWidth="1" />
        <text x="758" y="674" fontSize="15" fill={GRAPE} style={{ fontFamily: "var(--font-display)" }}>Rangkaian final</text>
        <text x="758" y="706" fontSize="12" fill={INK}>
          <tspan fontWeight="800">Kontrol: </tspan>
          {control === "button" ? "push button" : "touch sensor"}
        </text>
        <text x="758" y="726" fontSize="12" fill={INK}>
          <tspan fontWeight="800">Daya: </tspan>
          {mode === "usb" ? "mode USB (laptop)" : "mode baterai"}
        </text>
      </g>

      {/* --- wires --- */}
      <g key={`${control}-${mode}`} className="fade-in">
        {wiresFor(control).map((w) => {
          const absent = w.bridge && mode === "usb";
          const isSel = selected === w.n;
          return (
            <g
              key={`${w.n}-${w.only ?? ""}`}
              opacity={selected !== null && !isSel ? 0.15 : 1}
              onClick={() => onSelect(isSel ? null : w.n)}
              className="cursor-pointer transition-opacity duration-200"
            >
              <path d={w.path} stroke="transparent" strokeWidth="18" fill="none" />
              <path
                d={w.path}
                stroke={absent ? "#c9b3ec" : w.color}
                strokeWidth={absent ? 3.5 : isSel ? 7.5 : 5.5}
                strokeDasharray={absent ? "8 8" : undefined}
                fill="none"
                strokeLinecap="round"
              />
              <circle cx={w.label.x} cy={w.label.y} r="13" fill={absent ? "#fff" : w.color} stroke={absent ? "#c9b3ec" : "#fff"} strokeWidth="2.5" />
              <text x={w.label.x} y={w.label.y + 4.5} textAnchor="middle" fontSize="13" fontWeight="800" fill={absent ? "#9b72cf" : "#fff"}>
                {w.n}
              </text>
              {absent && (
                <text x={w.label.x - 20} y={w.label.y + 4} textAnchor="end" fontSize="12" fontWeight="800" fill={GRAPE}>
                  jangan dipasang
                </text>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; text: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <span className="text-[0.95rem] font-bold text-ink/70">{label}</span>
      <div role="group" aria-label={label} className="inline-flex rounded-full bg-mist p-1 ring-1 ring-lavender">
        {options.map((o) => {
          const on = o.id === value;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(o.id)}
              className={`rounded-full px-3.5 py-1.5 text-[0.92rem] font-bold transition-colors duration-200 ${
                on ? "bg-grape text-white" : "text-grape hover:bg-lavender"
              }`}
            >
              {o.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function WiringDiagram() {
  const [control, setControl] = useState<Control>("button");
  const [mode, setMode] = useState<PowerMode>("usb");
  const [selected, setSelected] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const wires = wiresFor(control);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
        <Segmented
          label="Kontrol"
          value={control}
          onChange={(v) => {
            setControl(v);
            setSelected(null);
          }}
          options={[
            { id: "button", text: "Push button" },
            { id: "touch", text: "Touch sensor" },
          ]}
        />
        <Segmented
          label="Daya"
          value={mode}
          onChange={setMode}
          options={[
            { id: "usb", text: "Mode USB" },
            { id: "battery", text: "Mode baterai" },
          ]}
        />
      </div>

      <div className="relative mt-5 overflow-hidden rounded-2xl ring-1 ring-lavender">
        <Board mode={mode} control={control} selected={selected} onSelect={setSelected} />
        <button type="button" onClick={() => setZoom(true)} className="group absolute right-3 top-3" aria-label="Perbesar diagram">
          <ZoomHint />
        </button>
      </div>
      <p className="mt-3 max-w-[66ch] text-[0.95rem] text-ink/70">
        <span className="sm:hidden">Di HP, ketuk Perbesar supaya labelnya terbaca. </span>
        Ketuk nomor kabel atau baris tabel untuk menyorot satu kabel. Kotak berwarna di breadboard menandai jalur:
        lubang dalam satu jalur saling tersambung.
      </p>

      <ZoomDialog open={zoom} onClose={() => setZoom(false)} title="Diagram rangkaian final" baseWidth={1100}>
        <Board mode={mode} control={control} selected={selected} onSelect={setSelected} />
      </ZoomDialog>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-left text-[0.95rem]">
          <caption className="sr-only">Daftar semua kabel</caption>
          <thead className="text-grape">
            <tr className="border-b border-lilac">
              <th className="w-14 py-2 pr-3 font-bold">No.</th>
              <th className="py-2 pr-4 font-bold">Dari</th>
              <th className="hidden py-2 font-bold sm:table-cell">Ke</th>
            </tr>
          </thead>
          <tbody>
            {wires.map((w) => {
              const absent = w.bridge && mode === "usb";
              const sel = selected === w.n;
              return (
                <tr
                  key={`${w.n}-${w.only ?? ""}`}
                  onClick={() => setSelected(sel ? null : w.n)}
                  className={`cursor-pointer border-b border-lavender align-top transition-colors hover:bg-mist ${sel ? "bg-blush/60" : ""}`}
                >
                  <td className="py-2.5 pr-3">
                    <button
                      type="button"
                      aria-pressed={sel}
                      aria-label={`Sorot kabel ${w.n}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected(sel ? null : w.n);
                      }}
                      className="grid size-7 place-items-center rounded-full text-xs font-extrabold text-white"
                      style={{ background: absent ? "#c9b3ec" : w.color }}
                    >
                      {w.n}
                    </button>
                  </td>
                  <td className="py-2.5 pr-4">
                    {w.from}
                    <span className="block text-ink/70 sm:hidden">ke {w.to}</span>
                    {w.bridge && (
                      <span className="block text-[0.85rem] font-semibold text-grape sm:hidden">
                        {absent ? "Mode USB: jangan dipasang" : "Hanya dipasang saat USB dicabut"}
                      </span>
                    )}
                  </td>
                  <td className="hidden py-2.5 sm:table-cell">
                    {w.to}
                    {w.direct && <span className="block text-[0.85rem] text-ink/60">langsung, tidak lewat breadboard</span>}
                    {w.bridge && (
                      <span className="block text-[0.85rem] font-semibold text-grape">
                        {absent ? "Mode USB: jangan dipasang" : "Hanya dipasang saat USB dicabut"}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
