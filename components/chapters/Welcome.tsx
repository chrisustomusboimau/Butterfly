"use client";

import { useState } from "react";
import { ButterflyGlyph, ButterflySvg } from "../Butterfly";
import { ZoomImage } from "../Zoom";

const BOOT_LINES = ["Butterfly is ready!", "Press button to start/stop."];

/** A drawn 6x6 tactile push button: same behaviour as the real one in the program. */
function TactileButton({ pressedState, onPress }: { pressedState: boolean; onPress: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressedState}
      aria-label={pressedState ? "Tekan tombol untuk menghentikan kepakan" : "Tekan tombol untuk mulai mengepak"}
      onClick={onPress}
      className="group relative grid size-[76px] shrink-0 place-items-center"
    >
      {/* legs */}
      <span aria-hidden className="absolute left-1 top-[14px] h-1.5 w-3 rounded-sm bg-[#a8a4b0]" />
      <span aria-hidden className="absolute right-1 top-[14px] h-1.5 w-3 rounded-sm bg-[#a8a4b0]" />
      <span aria-hidden className="absolute bottom-[14px] left-1 h-1.5 w-3 rounded-sm bg-[#a8a4b0]" />
      <span aria-hidden className="absolute bottom-[14px] right-1 h-1.5 w-3 rounded-sm bg-[#a8a4b0]" />
      {/* body */}
      <span aria-hidden className="grid size-[56px] place-items-center rounded-[7px] bg-[#3a3a44] shadow-[inset_0_-3px_0_#24242b]">
        {/* cap */}
        <span className="size-[30px] rounded-full bg-[#18181c] shadow-[0_3px_0_#000,inset_0_2px_0_rgba(255,255,255,0.12)] transition-[transform,box-shadow] duration-100 group-active:translate-y-[2px] group-active:shadow-[0_1px_0_#000,inset_0_2px_0_rgba(255,255,255,0.08)]" />
      </span>
    </button>
  );
}

export function Welcome() {
  const [flapping, setFlapping] = useState(false);
  const [shell, setShell] = useState<string[]>(BOOT_LINES);

  function press() {
    const next = !flapping;
    setFlapping(next);
    setShell((s) => [...s, next ? "Butterfly STARTED!" : "Butterfly STOPPED!"].slice(-3));
  }

  return (
    <>
      <header className="mx-auto max-w-[1120px] px-5 pb-8 pt-12 sm:px-8 sm:pt-20">
        <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="font-hand text-[1.75rem] leading-none text-violet">untuk kamu, yang paling suka ungu</p>
            <h1 className="mt-5 font-display text-[3rem] leading-[0.98] tracking-[-0.01em] text-grape sm:text-[4.5rem] lg:text-[5rem]">
              Hi Eileen,
              <br />
              <span className="whitespace-nowrap">
                Happy
              </span>{" "}
              <span className="whitespace-nowrap">
                Birthdayyy! <ButterflyGlyph />
              </span>
            </h1>
            <p className="mt-7 max-w-[38ch] text-[1.25rem] leading-relaxed">
              Hadiah kali ini adalah jepit rambut kupu-kupu yang bisa mengepakkan sayapnya. Bedanya, kupu-kupu
              ini belum jadi: kamu sendiri yang akan menghidupkannya.
            </p>
            <a
              href="#components"
              className="mt-9 inline-flex items-center rounded-full bg-grape px-7 py-3.5 text-[1.1rem] font-bold text-white transition-colors hover:bg-[#573180]"
            >
              Let’s Build Your Butterfly!
            </a>
          </div>

          <figure className="flex flex-col items-center">
            <ButterflySvg flapping={flapping} className="w-full max-w-[420px]" title="Kupu-kupu dengan dua sayap yang berputar pada roda gigi" />
            <figcaption className="mt-2 flex w-full max-w-[420px] items-center gap-4">
              <TactileButton pressedState={flapping} onPress={press} />
              <div className="min-w-0 flex-1">
                <p className="text-[0.95rem] font-bold text-grape">Coba tekan tombolnya</p>
                <div aria-live="polite" className="mt-1 rounded-lg bg-mist px-3 py-2 font-mono text-[0.78rem] leading-[1.6] text-ink ring-1 ring-lavender">
                  {shell.map((line, i) => (
                    <span key={`${shell.length}-${i}`} className={`block truncate ${i === shell.length - 1 && shell.length > 2 ? "type-in" : "text-ink/55"}`}>
                      {line}
                    </span>
                  ))}
                </div>
              </div>
            </figcaption>
          </figure>
        </div>
      </header>

      <section aria-label="Cerita di balik hadiah ini" className="mx-auto max-w-[1120px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="hidden lg:block" />
          <div className="max-w-[60ch] space-y-4">
            <p className="font-display text-[1.9rem] leading-tight text-grape">Jadi, masih ingat ini?</p>
            <p>
              Jadiii, hadiah aku kali ini adalah kupu-kupu ini. Yayyy! Tapi biar lebih seru, aku nggak mau bikin
              semuanya sendirian. Aku pengen kamu ikut ambil bagian dengan menyelesaikan hadiahmu sendiri. Seru,
              kan? Hehe.
            </p>
            <p>
              Supaya prosesnya simpel, semua komponennya sudah aku siapkan. Sebenarnya aku sempat cari file 3D
              model asli kupu-kupu ini, tapi ternyata pemiliknya menjual file itu dengan harga yang lumayan mahal.
              Dalam dolar pula, dan rupiah kita lagi kurang bersahabat. Jadi aku cari model alternatif, dan
              itulah yang sekarang kamu pegang.
            </p>
            <p className="font-hand text-[1.7rem] leading-tight text-violet">Selama merakit, pakai kacamata yaaa.</p>
          </div>
          <ZoomImage
            src="/images/inspirasi-instagram.webp"
            alt="Inspirasi: video ‘how I built a flapping butterfly hairclip’ dari @resetwithregine"
            width={1166}
            height={856}
            sizes="(max-width: 1024px) 100vw, 460px"
            caption="Inspirasinya: flapping butterfly hairclip dari @resetwithregine. Model yang kita pakai berbeda, tapi semangatnya sama."
          />
        </div>
      </section>
    </>
  );
}
