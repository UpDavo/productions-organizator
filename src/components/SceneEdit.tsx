"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { SPEAKER, type Line, type Speaker } from "@/lib/rodaje";

/** Textarea que crece con el texto. */
function AutoTextarea({ className, ...props }: React.ComponentProps<"textarea"> & { value: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [props.value]);
  return (
    <textarea
      ref={ref}
      rows={1}
      className={cn("block w-full resize-none overflow-hidden rounded-xl border border-white/10 bg-black/30 px-3 py-2 outline-none focus:border-white/40", className)}
      {...props}
    />
  );
}

/** Edita las líneas de una escena. Cada cambio se guarda al escribir. */
export function ScriptEditor({ lines, onChange }: { lines: Line[]; onChange: (lines: Line[]) => void }) {
  const update = (i: number, line: Line) => onChange(lines.map((l, j) => (j === i ? line : l)));
  return (
    <div className="flex flex-col gap-4">
      {lines.map(([s, text], i) => (
        <div key={i} className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <select
              value={s}
              onChange={(e) => update(i, [e.target.value as Speaker, text])}
              aria-label={`Quién dice la línea ${i + 1}`}
              className="rounded-lg border border-white/10 bg-neutral-800 px-2 py-1 text-[16px]"
            >
              {(Object.keys(SPEAKER) as Speaker[]).map((k) => (
                <option key={k} value={k}>
                  {SPEAKER[k].label}
                </option>
              ))}
            </select>
            <button type="button" onClick={() => onChange(lines.filter((_, j) => j !== i))} className="ml-auto px-2 py-1 text-[13px] text-red-300">
              Quitar línea
            </button>
          </div>
          <AutoTextarea
            value={text}
            autoFocus={!text}
            aria-label={`Texto de la línea ${i + 1}`}
            onChange={(e) => update(i, [s, e.target.value])}
            className="text-xl leading-snug font-medium md:text-2xl"
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...lines, [lines.at(-1)?.[0] ?? "M", ""]])}
        className="self-start rounded-full border border-white/20 px-3.5 py-1 text-[13px] font-bold text-white/60 hover:text-white"
      >
        Agregar línea
      </button>
    </div>
  );
}

/** Comentarios de una escena. Se guardan al escribir; uno vacío se borra al salir del campo. */
export function SceneComments({ comments, onChange }: { comments: string[]; onChange: (list: string[]) => void }) {
  const [adding, setAdding] = useState(false);
  const shown = adding ? [...comments, ""] : comments;
  return (
    <div className="flex flex-col gap-2">
      {shown.map((c, i) => (
        <div key={i} className="flex flex-col gap-1">
          <span className="text-[12px] font-bold tracking-[0.14em] text-yellow-200/50 uppercase tabular-nums">Comentario {i + 1}</span>
          <AutoTextarea
            value={c}
            autoFocus={!c}
            aria-label={`Comentario ${i + 1}`}
            placeholder="Escribe un comentario. Vacío para borrar."
            onChange={(e) => {
              const next = [...shown];
              next[i] = e.target.value;
              setAdding(false);
              onChange(next);
            }}
            onBlur={() => {
              setAdding(false);
              if (comments.some((x) => !x.trim())) onChange(comments.filter((x) => x.trim()));
            }}
            className="text-lg font-medium text-yellow-200 placeholder:font-light placeholder:text-white/30 md:text-xl"
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => setAdding(true)}
        className="self-start text-[15px] font-light text-white/45 underline decoration-white/20 underline-offset-4 hover:text-white"
      >
        Agregar comentario
      </button>
    </div>
  );
}
