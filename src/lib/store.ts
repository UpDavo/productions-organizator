"use client";

import { useCallback, useMemo } from "react";
import { usePersisted } from "./persisted";

export type StrMap = Record<string, string>;

function parse(raw: string): StrMap {
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" ? (v as StrMap) : {};
  } catch {
    return {};
  }
}

/** Mapa texto→texto guardado en localStorage (este dispositivo). */
export function usePersistedMap(key: string) {
  const [raw, setRaw] = usePersisted<string>(key, "{}");
  const map = useMemo(() => parse(raw), [raw]);

  const set = useCallback(
    (name: string, value: string) => {
      setRaw((prev) => {
        const m = parse(prev);
        const v = value.trim();
        if (v) m[name] = v;
        else delete m[name];
        return JSON.stringify(m);
      });
    },
    [setRaw],
  );

  const replaceAll = useCallback((m: StrMap) => setRaw(JSON.stringify(m)), [setRaw]);

  return { map, set, replaceAll };
}

/** Escenas grabadas: clave = "idReel#n" (n desde 0), valor = fecha ISO de cuándo se marcó. */
export function useDone() {
  const { map, set, replaceAll } = usePersistedMap("rp:scene-done");
  return { done: map, setDone: set, replaceDone: replaceAll };
}

export const MAX_NOTES = 3;

/** Lista de notas de un reel (guardada como JSON en el mapa). */
export function notesOf(map: StrMap, id: string): string[] {
  try {
    const v = JSON.parse(map[id] ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim()) : [];
  } catch {
    return map[id] ? [map[id]] : [];
  }
}

/** Notas por reel (clave = id del reel): nombres de clips y apuntes, hasta 3. */
export function useNotes() {
  const { map, set, replaceAll } = usePersistedMap("rp:reel-notes");
  const setNotes = useCallback(
    (id: string, list: string[]) => {
      const clean = list.map((x) => x.trim()).filter(Boolean).slice(0, MAX_NOTES);
      set(id, clean.length ? JSON.stringify(clean) : "");
    },
    [set],
  );
  return { notes: map, setNotes, replaceNotes: replaceAll };
}

/** Prendas listas en set: clave = "grupo|prenda". */
export function usePrep() {
  const { map, set, replaceAll } = usePersistedMap("rp:prep");
  return { prep: map, setPrep: set, replacePrep: replaceAll };
}
