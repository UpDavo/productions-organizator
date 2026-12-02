"use client";

import { useRef } from "react";
import { REELS, SPEAKER, STATE_STYLE, formatStamp, reelLabel, reelStatus, sceneKey, type Line, type Reel } from "@/lib/rodaje";
import { commentsOf, notesOf, scriptOf, type StrMap } from "@/lib/store";
import { Drawer } from "./Drawer";

export interface Backup {
  done: StrMap;
  notes: StrMap;
  prep: StrMap;
  scripts: StrMap;
  comments: StrMap;
}

interface ExportDrawerProps {
  open: boolean;
  data: Backup;
  onRestore: (b: Backup) => void;
  onClose: () => void;
}

const scriptText = (lines: Line[]) =>
  lines
    .filter(([, t]) => t.trim())
    .map(([s, t]) => `${SPEAKER[s].label}: ${t.trim()}`)
    .join("\n") || "(sin diálogo)";

const sceneComments = (data: Backup, r: Reel) =>
  r.looks.flatMap((_, i) =>
    commentsOf(data.comments, sceneKey(r, i))
      .filter((c) => c.trim())
      .map((c) => `Escena ${i + 1}: ${c.trim()}`),
  );

const editedScripts = (data: Backup, r: Reel) =>
  r.looks.flatMap((_, i) => {
    const s = scriptOf(data.scripts, sceneKey(r, i));
    return s ? [`Escena ${i + 1} (guion editado):\n${scriptText(s)}`] : [];
  });

const stamp = () => new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");

function download(name: string, text: string, type: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/** Exportar el registro de looks, guion, comentarios y notas (CSV / texto) y respaldar o restaurar todo el progreso. */
export function ExportDrawer({ open, data, onRestore, onClose }: ExportDrawerProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const rows = () =>
    REELS.map((r) => ({
      orden: r.num,
      grupo: r.group.label,
      reel: reelLabel(r),
      titulo: r.titulo,
      prendas: r.looks
        .map((l, i) => `Escena ${i + 1}: ` + l.w.map(([w, it]) => `${w}: ${it.map((p) => p.nombre).join(" + ")}`).join(" / "))
        .join(" | "),
      estado: STATE_STYLE[reelStatus(r, data.done).state].label,
      escenas: `${reelStatus(r, data.done).recorded}/${r.looks.length}`,
      grabadas: r.looks
        .map((_, i) => data.done[sceneKey(r, i)] && `Escena ${i + 1}: ${formatStamp(data.done[sceneKey(r, i)]) || "sí"}`)
        .filter(Boolean)
        .join(" | "),
      guion: r.looks
        .map((l, i) => {
          const s = scriptOf(data.scripts, sceneKey(r, i));
          return `Escena ${i + 1}${s ? " (editado)" : ""}:\n${scriptText(s ?? l.l)}`;
        })
        .join("\n\n"),
      comentarios: sceneComments(data, r).join("\n"),
      nota_1: notesOf(data.notes, r.id)[0] ?? "",
      nota_2: notesOf(data.notes, r.id)[1] ?? "",
      nota_3: notesOf(data.notes, r.id)[2] ?? "",
    }));

  const csv = () => {
    const r = rows();
    const cols = Object.keys(r[0]) as (keyof (typeof r)[number])[];
    const q = (x: unknown) => `"${String(x).replace(/"/g, '""')}"`;
    download(`rodaje-navidad_${stamp()}.csv`, "﻿" + [cols.join(";"), ...r.map((o) => cols.map((c) => q(o[c])).join(";"))].join("\n"), "text/csv");
  };

  const copy = () => {
    const t =
      REELS.map((r) => {
        const head = `${reelLabel(r)} ${r.titulo}`;
        const n = notesOf(data.notes, r.id);
        const extra = [...sceneComments(data, r), ...editedScripts(data, r)];
        if (!n.length && !extra.length) return "";
        return [n.length ? `${head}  ←  ${n.join(" · ")}` : head, ...extra].join("\n");
      })
        .filter(Boolean)
        .join("\n") || "(sin notas, comentarios ni cambios de guion)";
    navigator.clipboard?.writeText(t).then(
      () => window.alert("Copiado:\n\n" + t),
      () => window.alert(t),
    );
  };

  const restore = async (f: File) => {
    try {
      const b = JSON.parse(await f.text()) as Partial<Backup>;
      // Los respaldos anteriores no traen guion ni comentarios: en ese caso se conservan los actuales.
      onRestore({
        done: b.done ?? {},
        notes: b.notes ?? {},
        prep: b.prep ?? {},
        scripts: b.scripts ?? data.scripts,
        comments: b.comments ?? data.comments,
      });
      window.alert("Respaldo importado.");
    } catch {
      window.alert("Archivo no válido.");
    }
  };

  const btn = "flex w-full items-baseline gap-3 border-b border-white/10 px-2 py-4 text-left text-lg font-semibold hover:bg-white/5";

  return (
    <Drawer open={open} onClose={onClose} title="Exportar" subtitle="guion, notas y respaldo">
      <p className="px-2 py-4 text-[15px] font-light text-white/50">
        Todo se guarda solo en este dispositivo. Descarga un respaldo al terminar cada bloque.
      </p>
      <div className="flex flex-col gap-2">
        <button type="button" onClick={csv} className={btn}>
          Descargar CSV <span className="font-light text-white/50">reel · escenas · estado · guion · comentarios · notas</span>
        </button>
        <button type="button" onClick={copy} className={btn}>Copiar resumen de notas, comentarios y guion editado</button>
        <button type="button" onClick={() => download(`rodaje-navidad_respaldo_${stamp()}.json`, JSON.stringify(data, null, 2), "application/json")} className={btn}>
          Descargar respaldo <span className="font-light text-white/50">JSON</span>
        </button>
        <button type="button" onClick={() => fileRef.current?.click()} className={btn}>Importar respaldo <span className="font-light text-white/50">JSON</span></button>
        <button
          type="button"
          onClick={() => {
            if (window.confirm("¿Borrar TODOS los checks, notas, comentarios, cambios de guion y prendas? Descarga un respaldo antes. No se puede deshacer."))
              onRestore({ done: {}, notes: {}, prep: {}, scripts: {}, comments: {} });
          }}
          className={btn + " text-red-300"}
        >
          Borrar todo el progreso
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) restore(f);
          e.target.value = "";
        }}
      />
    </Drawer>
  );
}
