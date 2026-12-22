"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Full-screen viewer with zoom buttons. Works for images and for inline SVG diagrams. */
export function ZoomDialog({
  open,
  onClose,
  title,
  children,
  baseWidth = 1000,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  baseWidth?: number;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const close = () => {
    setScale(1);
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      aria-label={title}
      className="m-auto h-[92dvh] w-[96vw] max-w-6xl overflow-hidden rounded-2xl bg-white p-0 text-ink shadow-[0_30px_80px_-30px_rgba(46,26,71,0.5)] backdrop:bg-ink/45"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-lavender px-4 py-3">
          <p className="min-w-0 flex-1 truncate font-display text-lg text-grape">{title}</p>
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(1, +(s - 0.5).toFixed(1)))}
            className="grid size-10 place-items-center rounded-full text-xl font-bold text-grape ring-1 ring-lavender hover:bg-lavender disabled:opacity-40"
            disabled={scale <= 1}
            aria-label="Perkecil"
          >
            −
          </button>
          <span className="w-12 text-center text-sm font-bold tabular-nums">{Math.round(scale * 100)}%</span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(4, s + 0.5))}
            className="grid size-10 place-items-center rounded-full text-xl font-bold text-grape ring-1 ring-lavender hover:bg-lavender disabled:opacity-40"
            disabled={scale >= 4}
            aria-label="Perbesar"
          >
            +
          </button>
          <button
            type="button"
            onClick={close}
            className="ml-1 grid size-10 place-items-center rounded-full bg-grape text-lg font-bold text-white hover:bg-violet"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>
        <div className="flex-1 overflow-auto bg-mist p-3 sm:p-6">
          <div style={{ width: `${scale * 100}%`, maxWidth: scale === 1 ? baseWidth : undefined }} className="mx-auto">
            {children}
          </div>
        </div>
      </div>
    </dialog>
  );
}

/** "Perbesar" label shared by images and the wiring diagram. */
export function ZoomHint({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.8rem] font-bold text-grape ring-1 ring-lavender transition-colors group-hover:bg-lavender ${className}`}
    >
      <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="7" cy="7" r="4.5" />
        <path d="M10.5 10.5 14 14M7 5v4M5 7h4" strokeLinecap="round" />
      </svg>
      Perbesar
    </span>
  );
}

export function ZoomImage({
  src,
  alt,
  width,
  height,
  caption,
  className = "",
  frame = "plain",
  fit = "contain",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 900px",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
  className?: string;
  /** "plate": product photo on a mist plate (white photo backgrounds melt into it) */
  frame?: "plain" | "plate";
  fit?: "contain" | "cover";
  priority?: boolean;
  sizes?: string;
}) {
  const [open, setOpen] = useState(false);
  const plate = frame === "plate";
  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative block w-full cursor-zoom-in overflow-hidden ${
          plate ? "aspect-[4/3] rounded-2xl bg-mist" : "rounded-xl ring-1 ring-lavender"
        }`}
        aria-label={`Perbesar gambar: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className={
            plate
              ? fit === "cover"
                ? "size-full object-cover"
                : "size-full object-contain p-6 mix-blend-multiply"
              : "h-auto w-full"
          }
        />
        <ZoomHint className="absolute bottom-2.5 right-2.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100" />
      </button>
      {caption && <figcaption className="mt-3 max-w-[62ch] text-[0.95rem] leading-snug text-ink/70">{caption}</figcaption>}
      <ZoomDialog open={open} onClose={() => setOpen(false)} title={alt} baseWidth={Math.max(width, 900)}>
        <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full rounded-xl bg-white" />
      </ZoomDialog>
    </figure>
  );
}
