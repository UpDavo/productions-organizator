"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { usePersisted } from "@/lib/persisted";
import { LAST, REELS, SPEAKER, STATE_STYLE, TITLE, formatStamp, isGarment, reelLabel, reelStatus, sceneKey, type Line, type Look, type Prenda } from "@/lib/rodaje";
import { MAX_NOTES, commentsOf, notesOf, scriptOf, useComments, useDone, useNotes, usePrep, useScripts } from "@/lib/store";
import { Drawer } from "./Drawer";
import { ExportDrawer, type Backup } from "./ExportDrawer";
import { NotesDrawer } from "./NotesDrawer";
import { OrderDrawer } from "./OrderDrawer";
import { PersonBadge } from "./PersonBadge";
import { PrepDrawer } from "./PrepDrawer";
import { Reference } from "./Reference";
import { SceneComments, ScriptEditor } from "./SceneEdit";
import { Timeline } from "./Timeline";
import { ChevronLeft, ChevronRight } from "./icons";

type Panel = "order" | "prep" | "notes" | "export" | "ref" | null;

export function RodajePath() {
  const [stored, setIndex] = usePersisted<number>("rp:reel-index", 0);
  const [panel, setPanel] = useState<Panel>(null);
  const [zoom, setZoom] = useState<Prenda | null>(null);
  const { done, setDone, replaceDone } = useDone();
  const { notes, setNotes, replaceNotes } = useNotes();
  const { prep, setPrep, replacePrep } = usePrep();
  const { scripts, setScript, replaceScripts } = useScripts();
  const { comments, setComments, replaceComments } = useComments();

  const index = Math.min(Math.max(0, Number.isFinite(stored) ? stored : 0), LAST);
  const reel = REELS[index];
  const status = reelStatus(reel, done);
  const isDone = status.state === "done";
  const recorded = REELS.filter((r) => reelStatus(r, done).state === "done").length;
  const reelNotes = notesOf(notes, reel.id);

  const [dir, setDir] = useState(1);
  const go = useCallback(
    (to: number) => {
      const target = Math.min(Math.max(0, to), LAST);
      setDir(target >= index ? 1 : -1);
      setIndex(target);
    },
    [index, setIndex],
  );
  const goNext = useCallback(() => go(index + 1), [go, index]);
  const goPrev = useCallback(() => go(index - 1), [go, index]);
  /** Marca o desmarca todas las escenas del reel. */
  const toggleDone = useCallback(() => {
    const now = new Date().toISOString();
    // Al marcar todo, conserva la fecha de las escenas que ya estaban grabadas.
    reel.looks.forEach((_, i) => setDone(sceneKey(reel, i), isDone ? "" : done[sceneKey(reel, i)] || now));
  }, [setDone, reel, isDone, done]);
  const toggleScene = (i: number) => setDone(sceneKey(reel, i), done[sceneKey(reel, i)] ? "" : new Date().toISOString());

  /** Agrega (i = undefined) o edita la nota i de un reel. Vacía = borrar. */
  const editNote = (id: string = reel.id, i?: number) => {
    const list = notesOf(notes, id);
    if (i === undefined && list.length >= MAX_NOTES) return;
    const r = REELS.find((x) => x.id === id)!;
    const v = window.prompt(
      `${reelLabel(r)} · ${r.titulo}\nNota ${i === undefined ? list.length + 1 : i + 1} de ${MAX_NOTES} (clips, apuntes). Vacía para borrar:`,
      i === undefined ? "" : list[i],
    );
    if (v === null) return;
    const next = [...list];
    if (i === undefined) next.push(v);
    else next[i] = v;
    setNotes(id, next);
  };

  // Teclado y clickers: → / espacio / AvPág avanza, ← / RePág retrocede, G marca grabado.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (panel || zoom) {
        if (e.key === "Escape") setZoom(null);
        return;
      }
      const t = e.target as HTMLElement | null;
      if (t && (["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      if (["ArrowRight", "PageDown"].includes(e.key)) {
        e.preventDefault();
        goNext();
      } else if (["ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === "g") {
        toggleDone();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, toggleDone, panel, zoom]);

  useWakeLock();

  // Deslizar = adelante/atrás (tocar no avanza: el guion se lee y se desplaza).
  const start = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    // Seleccionar texto en un campo no debe cambiar de reel.
    if ((e.target as HTMLElement).closest("textarea, select")) return;
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const backup: Backup = { done, notes, prep, scripts, comments };
  const restore = (b: Backup) => {
    replaceDone(b.done);
    replaceNotes(b.notes);
    replacePrep(b.prep);
    replaceScripts(b.scripts);
    replaceComments(b.comments);
  };

  const refs = reel.referencias ?? [];
  const people = reel.personas?.length ? reel.personas : null;

  return (
    <div className="flex h-dvh flex-col gap-3 overflow-hidden px-3 pt-[max(env(safe-area-inset-top),10px)] pb-[max(env(safe-area-inset-bottom),10px)] select-none md:gap-4 md:px-6">
      <h1 className="sr-only">{TITLE}</h1>

      <Timeline index={index} done={done} onJump={go} />

      <main className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[1fr_340px]">
        <section
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (start.current = null)}
          className="flex min-h-0 touch-pan-y flex-col overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-neutral-900/60 p-4 md:overflow-hidden md:rounded-[28px] md:p-6"
        >
          <div key={index} className={cn("flex flex-col gap-4 md:min-h-0 md:flex-1", dir > 0 ? "cue-in-next" : "cue-in-prev")}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap gap-2">
                  {people ? (
                    people.map((p) => <PersonBadge key={p} who={p} />)
                  ) : (
                    <span className="text-[13px] font-bold tracking-[0.14em] text-white/45 uppercase">{reelLabel(reel)}</span>
                  )}
                </div>
                <h2 className="mt-2 text-[28px] leading-tight font-bold tracking-tight text-balance md:text-4xl lg:text-5xl">{reel.titulo}</h2>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2">
                {status.state === "progress" && (
                  <span className={cn("text-[13px] font-bold tracking-[0.12em] uppercase tabular-nums", STATE_STYLE.progress.text)}>
                    En proceso {status.recorded}/{status.total}
                  </span>
                )}
                <button
                  type="button"
                  onClick={toggleDone}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-[15px] font-bold tracking-wide transition-transform active:scale-95",
                    isDone ? "bg-emerald-400 text-neutral-900" : "border border-white/25 text-white",
                  )}
                >
                  {isDone ? "Grabado" : reel.looks.length > 1 ? "Marcar todo grabado" : "Marcar grabado"}
                </button>
                {reelNotes.length < MAX_NOTES && (
                  <button
                    type="button"
                    onClick={() => editNote()}
                    className="text-[15px] font-light text-white/45 underline decoration-white/20 underline-offset-4 hover:text-white"
                  >
                    Agregar nota
                  </button>
                )}
              </div>
            </div>

            {reelNotes.length > 0 && (
              <ul className="flex flex-col gap-1">
                {reelNotes.map((n, i) => (
                  <li key={i}>
                    <button type="button" onClick={() => editNote(reel.id, i)} className="flex items-baseline gap-3 text-left">
                      <span className="text-[12px] font-bold tracking-[0.14em] text-yellow-200/50 tabular-nums">NOTA {i + 1}</span>
                      <span className="text-xl font-medium whitespace-pre-wrap text-yellow-200">{n}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {reel.verificar && (
              <p className="text-sm font-bold tracking-wide text-amber-300">
                Verificar combinación en Canva <span className="font-light text-amber-200/70">— se dedujo del guion</span>
              </p>
            )}

            <div className="flex flex-col gap-8 border-t border-white/10 pt-5 select-text md:min-h-0 md:overflow-y-auto md:overscroll-contain">
              {(reel.desc || reel.edicion) && (
                <div className="flex flex-col gap-1.5 text-[15px] leading-relaxed font-light text-white/60">
                  {reel.desc && <p>{reel.desc}</p>}
                  {reel.edicion && (
                    <p>
                      <b className="font-bold text-white">Edición.</b> {reel.edicion}
                    </p>
                  )}
                </div>
              )}

              {reel.looks.map((look, i) => (
                <LookBlock
                  key={i}
                  look={look}
                  n={i + 1}
                  total={reel.looks.length}
                  recordedAt={done[sceneKey(reel, i)]}
                  onToggle={() => toggleScene(i)}
                  script={scriptOf(scripts, sceneKey(reel, i))}
                  onScript={(lines) => setScript(sceneKey(reel, i), lines, look.l)}
                  comments={commentsOf(comments, sceneKey(reel, i))}
                  onComments={(list) => setComments(sceneKey(reel, i), list)}
                  onZoom={setZoom}
                />
              ))}
            </div>
          </div>
        </section>

        <aside className="hidden min-h-0 flex-col gap-3 overflow-y-auto lg:flex">
          <Reference urls={refs} />
        </aside>
      </main>

      <footer className="flex flex-wrap items-center gap-2 md:gap-3 lg:flex-nowrap">
        <div className="flex w-full items-center gap-1 overflow-x-auto lg:contents">
          <p className="shrink-0 pr-2 text-sm whitespace-nowrap tabular-nums md:px-2 md:text-[15px]">
            <b className="text-xl font-bold md:text-2xl">{recorded}</b>
            <span className="font-light text-white/45">
              {" "}/ {REELS.length}<span className="hidden md:inline"> grabados</span>
            </span>
          </p>
          <div className="ml-auto flex items-center gap-1 md:gap-2 lg:ml-auto">
          <button type="button" onClick={() => setPanel("ref")} className={chip("lg:hidden")}>
            Referencia
          </button>
          <button type="button" onClick={() => setPanel("prep")} className={chip()}>
            Prendas
          </button>
          <button type="button" onClick={() => setPanel("notes")} className={chip()}>
            Notas
            {Object.keys(notes).length > 0 && <span className="font-light text-white/45 tabular-nums">{Object.keys(notes).length}</span>}
          </button>
          <button type="button" onClick={() => setPanel("export")} className={chip()}>
            Exportar
          </button>
          <button type="button" onClick={() => setPanel("order")} className={chip()}>
            Orden
          </button>
          </div>
        </div>

        <button
          type="button"
          onClick={goPrev}
          disabled={index === 0}
          aria-label="Reel anterior"
          className="flex size-14 shrink-0 items-center justify-center rounded-full border border-white/10 bg-neutral-800/70 active:scale-95 disabled:opacity-30 md:size-16"
        >
          <ChevronLeft className="size-8" />
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={index === LAST}
          className="flex h-14 flex-1 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-8 text-lg font-black md:h-16 md:text-xl text-neutral-900 transition-transform active:scale-95 disabled:opacity-30 lg:w-[340px] lg:flex-none"
        >
          {index === LAST ? "Fin del rodaje" : "Siguiente"}
          {index !== LAST && <ChevronRight className="size-7" />}
        </button>
      </footer>

      <OrderDrawer open={panel === "order"} index={index} done={done} notes={notes} onClose={() => setPanel(null)} onJump={go} />
      <PrepDrawer open={panel === "prep"} prep={prep} onToggle={(k, on) => setPrep(k, on ? "1" : "")} onClose={() => setPanel(null)} />
      <NotesDrawer open={panel === "notes"} notes={notes} onClose={() => setPanel(null)} onJump={go} onEdit={editNote} />
      <ExportDrawer open={panel === "export"} data={backup} onRestore={restore} onClose={() => setPanel(null)} />
      <Drawer open={panel === "ref"} onClose={() => setPanel(null)} title="Referencia" subtitle={reelLabel(reel)}>
        <div className="mx-auto mt-4 flex max-w-sm">{panel === "ref" && <Reference urls={refs} />}</div>
      </Drawer>

      {zoom?.foto && (
        <button type="button" onClick={() => setZoom(null)} className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/90 p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={zoom.foto} alt={zoom.nombre} className="max-h-[80dvh] max-w-full rounded-2xl object-contain" />
          <span className="text-2xl font-semibold">{zoom.nombre}</span>
        </button>
      )}
    </div>
  );
}

/** Una escena del reel: check de grabado, vestuario (con fotos), guion editable y comentarios. */
function LookBlock({
  look,
  n,
  total,
  recordedAt,
  onToggle,
  script,
  onScript,
  comments,
  onComments,
  onZoom,
}: {
  look: Look;
  n: number;
  total: number;
  /** Valor guardado (fecha ISO) si la escena está grabada. */
  recordedAt?: string;
  onToggle: () => void;
  /** Guion editado, o null si sigue el original. */
  script: Line[] | null;
  onScript: (lines: Line[]) => void;
  comments: string[];
  onComments: (list: string[]) => void;
  onZoom: (p: Prenda) => void;
}) {
  const recorded = !!recordedAt;
  const when = formatStamp(recordedAt);
  const [editing, setEditing] = useState(false);
  const lines = script ?? look.l;
  const visible = lines.filter(([, t]) => t.trim());
  const toggleEditing = () => {
    if (editing && visible.length !== lines.length) onScript(visible);
    setEditing(!editing);
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-[12px] font-bold tracking-[0.18em] text-white/35 uppercase tabular-nums">
          Escena {n} <span className="font-light">de {total}</span>
        </p>
        <button
          type="button"
          onClick={onToggle}
          className={cn(
            "rounded-full px-3.5 py-1 text-[13px] font-bold tracking-wide transition-transform active:scale-95",
            recorded ? "bg-emerald-400 text-neutral-900" : "border border-white/20 text-white/60 hover:text-white",
          )}
        >
          {recorded ? "Grabada" : "Marcar grabada"}
        </button>
        {when && <span className="text-[13px] font-light text-white/50 tabular-nums">{when}</span>}
        <div className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
          {script && <span className="font-bold tracking-wide text-sky-300">Guion editado</span>}
          {script && editing && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm(`¿Volver al guion original de la escena ${n}? Se pierden los cambios.`)) onScript(look.l);
              }}
              className="text-red-300"
            >
              Restaurar original
            </button>
          )}
          <button
            type="button"
            onClick={toggleEditing}
            className={cn("rounded-full px-3.5 py-1 font-bold tracking-wide", editing ? "bg-white text-neutral-900" : "border border-white/20 text-white/60 hover:text-white")}
          >
            {editing ? "Listo" : "Editar guion"}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-4">
          {look.w.map(([who, items]) => (
            <div key={who} className="flex flex-col gap-2">
              <PersonBadge who={who} size="sm" />
              <ul className="flex flex-col gap-2">
                {items.map((p) => (
                  <li key={p.nombre} className="flex items-center gap-3">
                    {p.foto && (
                      <button type="button" onClick={() => onZoom(p)} className="shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.foto} alt={p.nombre} loading="lazy" className="h-20 w-[60px] rounded-xl object-cover md:h-24 md:w-[72px]" />
                      </button>
                    )}
                    <span className={cn("text-lg leading-snug md:text-xl lg:text-2xl", isGarment(p.nombre) ? "font-semibold text-white" : "font-light text-white/40")}>
                      {p.nombre}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {editing ? (
          <ScriptEditor lines={lines} onChange={onScript} />
        ) : visible.length === 0 ? (
          <p className="text-2xl font-light text-white/40">Sin diálogo en este outfit.</p>
        ) : (
          <ul className="flex flex-col gap-4">
            {visible.map(([s, text], i) => (
              <li key={i}>
                {SPEAKER[s].person ? (
                  <PersonBadge who={SPEAKER[s].label} size="sm" />
                ) : (
                  <p className={cn("text-[12px] font-bold tracking-[0.14em] uppercase", s === "ACC" ? "text-white/35" : "text-white")}>{SPEAKER[s].label}</p>
                )}
                <p className={cn("mt-1.5 leading-snug whitespace-pre-wrap", s === "ACC" ? "text-lg font-light text-white/50 italic" : "text-xl font-medium md:text-2xl lg:text-[28px]")}>{text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <SceneComments comments={comments} onChange={onComments} />
      {n < total && <div className="mt-2 border-t border-white/10" />}
    </div>
  );
}

function chip(className?: string) {
  return cn(
    "flex h-10 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white md:h-14 md:gap-2 md:px-4 md:text-[15px]",
    className,
  );
}

/** Mantiene la pantalla encendida (solo funciona en HTTPS o localhost). */
function useWakeLock() {
  useEffect(() => {
    if (!("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    const request = () => {
      if (document.visibilityState === "visible") {
        navigator.wakeLock
          .request("screen")
          .then((l) => (lock = l))
          .catch(() => {});
      }
    };
    request();
    document.addEventListener("visibilitychange", request);
    return () => {
      document.removeEventListener("visibilitychange", request);
      lock?.release().catch(() => {});
    };
  }, []);
}
