"use client";

import { useState, type ReactNode } from "react";
import { MAIN_PY } from "@/lib/generated-code";
import { CodeBlock } from "../CodeBlock";
import { Code, H3, P, Section } from "../ui";

const LINES = MAIN_PY.split("\n");
/** 1-based line numbers of the code between two markers (start inclusive, end exclusive) */
function range(start: string, end?: string) {
  const s = LINES.findIndex((l) => l.includes(start));
  const e = end ? LINES.findIndex((l, i) => i > s && l.includes(end)) : s + 1;
  return Array.from({ length: Math.max(1, e - s) }, (_, i) => s + 1 + i);
}

const PARTS: { key: string; title: string; lines: number[]; body: ReactNode }[] = [
  {
    key: "pins",
    title: "Pin & jenis kontrol",
    lines: range("SERVO_PIN = 0", "# ---"),
    body: (
      <>
        Servo tersambung ke <b>GP0</b>, tombol atau touch sensor ke <b>GP1</b>, sama seperti diagram.{" "}
        <Code>INPUT_TYPE</Code> memberi tahu program kontrol mana yang kamu pasang.
      </>
    ),
  },
  {
    key: "servo",
    title: "Pengaturan servo",
    lines: range("SERVO_FREQ = 50", "# ---"),
    body: (
      <>
        Servo menerima denyut 50 kali per detik. Lebar denyut 1500 µs berarti posisi tengah, dan sayap mengepak
        di antara 1300 dan 1700 µs. Program tidak pernah mengirim denyut di luar 1000–2000 µs.
      </>
    ),
  },
  {
    key: "input",
    title: "Membaca tombol / sensor",
    lines: [...range("DEBOUNCE_MS = 30"), ...range('if INPUT_TYPE == "button"', "def set_pulse")],
    body: (
      <>
        Push button terbaca 0 saat ditekan, touch sensor terbaca 1 saat disentuh. Program menunggu sinyalnya
        stabil selama 30 ms dulu, supaya satu tekanan tidak terbaca dua kali.
      </>
    ),
  },
  {
    key: "check",
    title: "Pengecekan angka",
    lines: range("# Cek pengaturan", "# ---"),
    body: <>Kalau ada angka yang salah ketik, program berhenti dengan pesan yang jelas, bukan menggerakkan servo secara aneh.</>,
  },
  {
    key: "start",
    title: "Saat pertama menyala",
    lines: range("current_us = CENTER_US", "# ---"),
    body: <>Sayap dibawa ke posisi tengah, lalu program menunggu. Sayap tidak langsung mengepak sendiri.</>,
  },
  {
    key: "loop",
    title: "Gerakan sayap",
    lines: range("# --- gerakkan sayap", "time.sleep_ms(1)"),
    body: <>Setiap 20 ms posisi digeser 10 µs. Sampai di ujung, arahnya dibalik. Satu kali jalan butuh sekitar 0,8 detik.</>,
  },
  {
    key: "stop",
    title: "Saat dihentikan",
    lines: range("except KeyboardInterrupt", 'print("Servo dilepas'),
    body: <>Saat kamu klik Stop di Thonny, program berhenti mengirim denyut, jadi servo tidak bergerak mendadak.</>,
  },
];

const KNOBS: [ReactNode, string, string][] = [
  [<Code key="t">INPUT_TYPE</Code>, '"button"', 'Ganti ke "touch" kalau kamu memakai touch sensor.'],
  [
    <span key="f">
      <Code>FLAP_LOW_US</Code> / <Code>FLAP_HIGH_US</Code>
    </span>,
    "1300 / 1700",
    "Lebar kepakan. Makin jauh dari 1500, makin lebar. Ubah per 50 dan tetap di 1000–2000.",
  ],
  [<Code key="c">CENTER_US</Code>, "1500", "Posisi istirahat saat menyala. Harus di antara LOW dan HIGH."],
  [<Code key="s">STEP_US</Code>, "10", "Besar langkah. Makin besar, makin cepat. Disarankan 5–20."],
  [<Code key="i">STEP_INTERVAL_MS</Code>, "20", "Jeda antar langkah. Makin besar, makin pelan. Jangan di bawah 20."],
  [<Code key="d">DEBOUNCE_MS</Code>, "30", "Naikkan ke 50 kalau satu tekanan terbaca dua kali."],
];

export function CodeChapter() {
  const [active, setActive] = useState<string | null>(null);
  const part = PARTS.find((p) => p.key === active);

  return (
    <Section
      id="code"
      n={4}
      title="Meet the Code"
      lead={<>Ini program lengkapnya. Pilih salah satu bagian untuk menyorot barisnya di kode.</>}
    >
      <div className="grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        <div>
          <div role="group" aria-label="Sorot bagian kode" className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
            {PARTS.map((p) => {
              const on = active === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(on ? null : p.key)}
                  className={`rounded-full px-3.5 py-1.5 text-left text-[0.95rem] font-bold ring-1 transition-colors lg:rounded-none lg:border-l-2 lg:px-4 lg:py-2 lg:ring-0 ${
                    on
                      ? "bg-grape text-white ring-grape lg:border-grape lg:bg-blush/70 lg:text-grape"
                      : "text-grape ring-lilac hover:bg-lavender lg:border-lavender lg:hover:bg-mist"
                  }`}
                >
                  {p.title}
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="mt-4 text-[0.98rem] leading-relaxed text-ink/85 lg:px-4">
            {part ? part.body : <span className="text-ink/55">Belum ada bagian yang dipilih.</span>}
          </p>
        </div>
        <CodeBlock code={MAIN_PY} filename="main.py" highlightLines={part?.lines ?? []} maxHeight={560} />
      </div>

      <H3>Angka yang boleh kamu ubah</H3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[0.95rem]">
          <thead className="text-grape">
            <tr className="border-b border-lilac">
              <th className="py-2 pr-4 font-bold">Nama</th>
              <th className="py-2 pr-4 font-bold">Awal</th>
              <th className="hidden py-2 font-bold sm:table-cell">Efeknya</th>
            </tr>
          </thead>
          <tbody>
            {KNOBS.map(([name, val, eff], i) => (
              <tr key={i} className="border-b border-lavender align-top">
                <td className="py-2.5 pr-4">
                  <span>{name}</span>
                  <span className="mt-1 block text-ink/80 sm:hidden">{eff}</span>
                </td>
                <td className="whitespace-nowrap py-2.5 pr-4 font-mono text-[0.85rem]">{val}</td>
                <td className="hidden py-2.5 sm:table-cell">{eff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <P className="text-ink/70">
        Setelah mengubah angka: klik Run untuk mencoba, lalu simpan lagi sebagai <Code>main.py</Code>.
      </P>
    </Section>
  );
}
