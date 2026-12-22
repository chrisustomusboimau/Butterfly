import type { ReactNode } from "react";

/** A note in the giver's handwriting. The only "decoration" on the page, so use it sparingly. */
export function HandNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-hand text-[1.6rem] leading-[1.15] text-violet ${className}`}>{children}</p>;
}

/**
 * One chapter of the journal. On wide screens the chapter number (and an optional handwritten
 * note) sits in a left margin column; on phones they stack above the title.
 */
export function Section({
  id,
  n,
  title,
  lead,
  note,
  children,
}: {
  id: string;
  n?: number;
  title: string;
  lead?: ReactNode;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1120px] gap-x-10 px-5 sm:px-8 lg:grid-cols-[150px_minmax(0,1fr)]">
        <div className="mb-4 lg:mb-0">
          {n !== undefined && (
            <p aria-hidden className="font-display text-[2rem] leading-none text-violet lg:pt-2 lg:text-[2.75rem]">
              {String(n).padStart(2, "0")}
            </p>
          )}
          {note && <HandNote className="mt-6 hidden -rotate-3 lg:block">{note}</HandNote>}
        </div>
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="font-display text-[2.4rem] leading-[1.05] text-grape sm:text-[3.1rem]">
            {title}
          </h2>
          {lead && <div className="mt-5 max-w-[62ch] space-y-4 text-[1.2rem] leading-relaxed">{lead}</div>}
          {note && <HandNote className="mt-4 lg:hidden">{note}</HandNote>}
          <div className="mt-10">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="mb-4 mt-14 font-display text-[1.6rem] leading-tight text-grape">{children}</h3>;
}

export function P({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`my-4 max-w-[66ch] ${className}`}>{children}</p>;
}

/* ---------- numbered steps (true sequences only), joined by a thin line ---------- */
export function Steps({ children, start = 1 }: { children: ReactNode; start?: number }) {
  return (
    <ol start={start} className="max-w-[66ch]" style={{ counterReset: `step ${start - 1}` }}>
      {children}
    </ol>
  );
}

export function Step({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <li className="relative pb-8 pl-14 [counter-increment:step] before:absolute before:left-0 before:top-0 before:grid before:size-9 before:place-items-center before:rounded-full before:border-[1.5px] before:border-grape before:bg-white before:text-[0.95rem] before:font-bold before:text-grape before:content-[counter(step)] after:absolute after:bottom-1 after:left-[17.5px] after:top-11 after:w-px after:bg-lavender last:pb-0 last:after:hidden">
      <p className="pt-1 font-bold leading-snug text-ink">{title}</p>
      {children && <div className="mt-1.5 space-y-2 text-ink/85">{children}</div>}
    </li>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="whitespace-nowrap rounded border border-lilac bg-white px-1.5 py-0.5 font-mono text-[0.8em] text-grape">
      {children}
    </kbd>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="rounded bg-lavender/70 px-1.5 py-0.5 font-mono text-[0.84em] text-grape">{children}</code>;
}

/** A few lines of Thonny's Shell output. */
export function Shell({ lines }: { lines: string[] }) {
  return (
    <pre className="overflow-x-auto rounded-lg bg-mist px-4 py-2.5 font-mono text-[0.85rem] leading-relaxed text-ink ring-1 ring-lavender">
      {lines.join("\n")}
    </pre>
  );
}

export function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-semibold text-grape underline decoration-lilac decoration-2 underline-offset-[3px] hover:decoration-grape"
    >
      {children}
    </a>
  );
}
