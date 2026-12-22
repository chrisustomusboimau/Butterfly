"use client";

import { useState } from "react";
import { ButterflyGlyph, ButterflySvg } from "../Butterfly";

export function Finale() {
  const [flapping, setFlapping] = useState(true);

  return (
    <section id="finale" aria-labelledby="finale-title" className="scroll-mt-0 bg-grape pb-20 pt-20 text-white sm:pb-28 sm:pt-24">
      <div className="mx-auto max-w-[1120px] px-5 text-center sm:px-8">
        <ButterflySvg flapping={flapping} onDark className="mx-auto w-full max-w-[400px]" title="Kupu-kupu ungu yang mengepakkan sayap" />
        <h2 id="finale-title" className="mx-auto mt-6 max-w-[17ch] font-display text-[2.5rem] leading-[1.05] sm:text-[3.6rem]">
          And there you go! Your butterfly is finally{" "}
          <span className="whitespace-nowrap">
            alive. <ButterflyGlyph light />
          </span>
        </h2>
        <button
          type="button"
          aria-pressed={flapping}
          onClick={() => setFlapping((f) => !f)}
          className="mt-8 rounded-full px-5 py-2 text-[0.95rem] font-bold text-white ring-1 ring-white/50 transition-colors hover:bg-white/10"
        >
          {flapping ? "Istirahatkan sayapnya" : "Kepakkan lagi"}
        </button>

        <article className="mx-auto mt-14 max-w-[520px] rounded-2xl bg-white px-7 py-9 text-left sm:px-12 sm:py-11">
          <p className="font-hand text-[2.1rem] leading-[1.15] text-grape sm:text-[2.4rem]">
            So yeah, enjoy your very own butterfly!
          </p>
          <p className="mt-4 text-right font-hand text-[2.1rem] leading-none text-violet sm:text-[2.4rem]">— Chris</p>
        </article>
      </div>
    </section>
  );
}
