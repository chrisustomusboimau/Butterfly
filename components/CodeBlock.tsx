"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const KEYWORDS = new Set([
  "from", "import", "def", "return", "if", "elif", "else", "while", "for", "in", "not", "and", "or",
  "True", "False", "None", "try", "except", "finally", "raise", "as", "pass", "break", "continue",
]);
const BUILTINS = new Set(["print", "max", "min", "int", "range", "ValueError", "KeyboardInterrupt", "Pin", "PWM", "time"]);

type Tok = { t: string; c?: string };

/** Very small Python tokenizer: good enough for highlighting this program. */
function highlightLine(line: string): Tok[] {
  const out: Tok[] = [];
  const re =
    /(#.*$)|("""[^]*?"""|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null;
  let prev = "";
  while ((m = re.exec(line))) {
    const [all, comment, str, num, word] = m;
    if (comment) out.push({ t: all, c: "tok-comment" });
    else if (str) out.push({ t: all, c: "tok-string" });
    else if (num) out.push({ t: all, c: "tok-number" });
    else if (word) {
      if (KEYWORDS.has(word)) out.push({ t: all, c: "tok-keyword" });
      else if (prev === "def") out.push({ t: all, c: "tok-def" });
      else if (BUILTINS.has(word)) out.push({ t: all, c: "tok-builtin" });
      else if (/^[A-Z][A-Z0-9_]+$/.test(word)) out.push({ t: all, c: "tok-const" });
      else out.push({ t: all });
      prev = word;
      continue;
    } else out.push({ t: all });
    if (all.trim()) prev = "";
  }
  return out;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers that block the async clipboard API
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

/** "Salin kode" button: the label itself confirms the copy. */
export function CopyButton({ text, label = "Salin kode", className = "" }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  return (
    <button
      type="button"
      onClick={async () => {
        setState((await copyText(text)) ? "ok" : "fail");
        setTimeout(() => setState("idle"), 2200);
      }}
      className={`inline-flex min-w-[8.5rem] items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-[0.9rem] font-bold transition-colors ${
        state === "ok" ? "bg-lavender text-grape" : "bg-grape text-white hover:bg-[#573180]"
      } ${className}`}
      aria-live="polite"
    >
      {state === "ok" ? (
        <>
          <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="m3.5 8.5 3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Tersalin
        </>
      ) : state === "fail" ? (
        "Gagal, salin manual"
      ) : (
        label
      )}
    </button>
  );
}

export function CodeBlock({
  code,
  filename,
  highlightLines = [],
  maxHeight,
}: {
  code: string;
  filename: string;
  highlightLines?: number[];
  maxHeight?: number;
}) {
  const lines = useMemo(() => code.replace(/\n$/, "").split("\n").map(highlightLine), [code]);
  const hl = new Set(highlightLines);
  const scroller = useRef<HTMLDivElement>(null);
  const first = highlightLines.length ? Math.min(...highlightLines) : 0;

  // bring the highlighted part into view inside the listing (not the page)
  useEffect(() => {
    const box = scroller.current;
    if (!box || !first) return;
    const row = box.querySelector<HTMLElement>(`[data-line="${first}"]`);
    if (row) box.scrollTo({ top: row.offsetTop - 24, behavior: "smooth" });
  }, [first]);

  function download() {
    const blob = new Blob([code], { type: "text/x-python" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-mist ring-1 ring-lavender">
      <div className="flex flex-wrap items-center gap-2 border-b border-lavender px-4 py-2.5">
        <span className="flex-1 font-mono text-[0.85rem] font-semibold text-grape">{filename}</span>
        <button
          type="button"
          onClick={download}
          className="rounded-full px-3.5 py-1.5 text-[0.9rem] font-bold text-grape ring-1 ring-lilac transition-colors hover:bg-lavender"
        >
          Unduh
        </button>
        <CopyButton text={code} />
      </div>
      <div ref={scroller} className="relative overflow-auto" style={maxHeight ? { maxHeight } : undefined}>
        <pre className="min-w-max py-3 font-mono text-[0.8rem] leading-[1.65] sm:text-[0.84rem]">
          <code>
            {lines.map((toks, i) => (
              <span
                key={i}
                data-line={i + 1}
                className={`block pr-6 transition-colors duration-300 ${hl.has(i + 1) ? "bg-blush" : ""}`}
              >
                <span className="inline-block w-11 select-none pr-4 text-right text-ink/30">{i + 1}</span>
                {toks.map((tk, j) =>
                  tk.c ? (
                    <span key={j} className={tk.c}>
                      {tk.t}
                    </span>
                  ) : (
                    <span key={j}>{tk.t}</span>
                  ),
                )}
                {toks.length === 0 && " "}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
