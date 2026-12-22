import type { ReactNode } from "react";
import { TouchSensorArt } from "../TouchSensorArt";
import { ZoomImage } from "../Zoom";
import { Section } from "../ui";

type Part = {
  nickname: string;
  name: string;
  img?: { src: string; w: number; h: number; fit?: "contain" | "cover" };
  art?: ReactNode;
  text: ReactNode;
};

const PARTS: Part[] = [
  {
    nickname: "the brain",
    name: "Raspberry Pi Pico RP2040-Zero",
    img: { src: "/images/rp2040-zero.webp", w: 1080, h: 811, fit: "cover" },
    text: (
      <>
        Komputer super mini yang menjalankan program MicroPython. Ia membaca tombol atau touch sensor, lalu
        memberi tahu servo kapan harus bergerak dan kapan berhenti.
      </>
    ),
  },
  {
    nickname: "the muscles",
    name: "SG90 Micro Servo Motor",
    img: { src: "/images/sg90-servo.webp", w: 576, h: 339 },
    text: (
      <>
        Motor kecil yang memutar sayap bolak-balik. Posisinya diatur lewat denyut sinyal dari Pico, dan ia
        butuh daya sekitar 5V.
      </>
    ),
  },
  {
    nickname: "the energy source",
    name: "Baterai 3.7V",
    img: { src: "/images/baterai-3v7.webp", w: 566, h: 558 },
    text: (
      <>
        Baterai Li-Po 500 mAh yang membuat kupu-kupu bisa hidup tanpa kabel ke laptop. Rangkaian ini tidak
        punya saklar, jadi untuk mematikannya cukup cabut baterainya.
      </>
    ),
  },
  {
    nickname: "the power booster",
    name: "MT3608 Step-Up Boost Converter",
    img: { src: "/images/mt3608-boost.webp", w: 572, h: 512 },
    text: (
      <>
        Menaikkan tegangan baterai dari sekitar 3,7V menjadi 5V untuk servo dan Pico. Besar keluarannya diatur
        dengan sekrup kecil di atasnya.
      </>
    ),
  },
  {
    nickname: "the nerves",
    name: "Kabel Jumper",
    img: { src: "/images/kabel-jumper.webp", w: 1200, h: 1200 },
    text: <>Membawa daya dan sinyal dari satu komponen ke komponen lain. Gampang dipasang dan dilepas.</>,
  },
  {
    nickname: "the switch",
    name: "Push Button",
    img: { src: "/images/push-button.webp", w: 447, h: 447 },
    text: <>Tombol untuk memulai atau menghentikan kepakan sayap. Tekan sekali untuk mulai, sekali lagi untuk berhenti.</>,
  },
  {
    nickname: "the gentle switch",
    name: "Touch Sensor",
    art: <TouchSensorArt className="size-full p-5" />,
    text: (
      <>
        Pengganti push button yang cukup disentuh, tanpa ditekan. Bentuknya lebih pipih. Pilih salah satu
        saja: push button atau touch sensor.
      </>
    ),
  },
  {
    nickname: "the foundation",
    name: "Mini Breadboard",
    img: { src: "/images/mini-breadboard.webp", w: 447, h: 447 },
    text: (
      <>
        Papan tempat semua sambungan dirangkai tanpa solder. Lubang dalam satu jalur saling tersambung di
        dalamnya.
      </>
    ),
  },
];

export function Components() {
  return (
    <Section
      id="components"
      n={1}
      title="Meet Your Components"
      note="semuanya sudah aku siapkan, tinggal dirakit"
      lead={<>Sebelum merakit, kenalan dulu sama bahan-bahannya. Ketuk fotonya untuk memperbesar.</>}
    >
      <ul className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
        {PARTS.map((p) => (
          <li key={p.name}>
            {p.img ? (
              <ZoomImage
                src={p.img.src}
                alt={`Foto ${p.name}`}
                width={p.img.w}
                height={p.img.h}
                frame="plate"
                fit={p.img.fit}
                sizes="(max-width: 640px) 100vw, 440px"
              />
            ) : (
              <div className="aspect-[4/3] rounded-2xl bg-mist">{p.art}</div>
            )}
            <p className="mt-5 font-hand text-[1.45rem] leading-none text-violet">{p.nickname}</p>
            <h3 className="mt-1.5 font-display text-[1.5rem] leading-tight text-grape">{p.name}</h3>
            <p className="mt-2 max-w-[46ch] text-ink/85">{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
