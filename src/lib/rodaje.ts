import { PRODUCCION } from "@/data/produccion";

/** HOOK, M (mujer), H (hombre), A (ambos), M1/M2 (modelos), VO (voz en off), CTA, ACC (acción). */
export type Speaker = "HOOK" | "M" | "H" | "A" | "M1" | "M2" | "VO" | "CTA" | "ACC";
export type Line = [Speaker, string];
export interface Prenda {
  nombre: string;
  /** Ruta en /public (ej. "/outfits/r01/vestido.jpg"). */
  foto?: string;
}
/** [quién, prendas] */
export type Wardrobe = [string, Prenda[]];
export interface Look {
  w: Wardrobe[];
  l: Line[];
}
export interface ReelData {
  id: string;
  /** Número visible (ej. el del Canva). Si falta, se numera por posición. */
  numero?: number;
  titulo: string;
  /** Quién está en set. Define el grupo en la línea de tiempo. */
  personas?: string[];
  desc?: string;
  edicion?: string;
  verificar?: boolean;
  /** Links de TikTok de referencia. */
  referencias?: string[];
  looks: Look[];
}
export interface Produccion {
  titulo: string;
  reels: ReelData[];
}

export const TITLE = PRODUCCION.titulo;

/** Hablantes del guion: los que son personas se muestran como badge; Hook/CTA/Acción como texto. */
export const SPEAKER: Record<Speaker, { label: string; person: boolean }> = {
  HOOK: { label: "Hook", person: false },
  CTA: { label: "CTA", person: false },
  ACC: { label: "Acción", person: false },
  M: { label: "Mujer", person: true },
  M1: { label: "Modelo 1", person: true },
  M2: { label: "Modelo 2", person: true },
  H: { label: "Hombre", person: true },
  A: { label: "Ambos", person: true },
  VO: { label: "Voz en off", person: true },
};

/** Paleta de grupos: un color fijo por set de personas. */
const GROUP_COLORS = [
  { bar: "bg-rose-700/80" },
  { bar: "bg-sky-700/80" },
  { bar: "bg-fuchsia-700/80" },
  { bar: "bg-violet-700/80" },
  { bar: "bg-amber-700/80" },
  { bar: "bg-teal-700/80" },
];

/** Mismos colores que <PersonBadge />: Hombre azul, Mujer rosa, pareja verde azulado… */
const SET_COLORS: Record<string, (typeof GROUP_COLORS)[number]> = {
  hombre: { bar: "bg-sky-700/80" },
  mujer: { bar: "bg-pink-700/80" },
  "hombre + mujer": { bar: "bg-teal-700/80" },
  "modelo 1 + modelo 2": { bar: "bg-violet-700/80" },
  "voz en off": { bar: "bg-amber-700/80" },
};

export interface Group {
  /** Único por tramo. */
  key: string;
  /** Set de personas ("Hombre + Mujer"); igual en todos los tramos con las mismas personas. */
  set: string;
  /** "Hombre + Mujer", "Mujer"… o "Reels" si no hay personas. */
  label: string;
  color: (typeof GROUP_COLORS)[number];
}

export interface Reel extends ReelData {
  /** Número visible: `numero` del reel o su posición (1…N). */
  num: number;
  index: number;
  group: Group;
}

const groupKey = (r: ReelData) => (r.personas?.length ? r.personas.join(" + ") : "");

/**
 * Respeta el orden de la producción tal cual. Los reels seguidos con las mismas personas
 * forman un grupo en la línea de tiempo (el mismo set de personas puede aparecer en varios tramos).
 */
function build(): { reels: Reel[]; groups: Group[] } {
  const groups: Group[] = [];
  const reels: Reel[] = [];
  const colorOf = new Map<string, (typeof GROUP_COLORS)[number]>();
  let prev: string | null = null;
  for (const r of PRODUCCION.reels) {
    const k = groupKey(r);
    if (k !== prev) {
      if (!colorOf.has(k)) colorOf.set(k, SET_COLORS[k.toLowerCase()] ?? GROUP_COLORS[colorOf.size % GROUP_COLORS.length]);
      groups.push({ key: `${groups.length}:${k}`, set: k, label: k || "Reels", color: colorOf.get(k)! });
      prev = k;
    }
    const g = groups[groups.length - 1];
    reels.push({ ...r, num: r.numero ?? reels.length + 1, index: reels.length, group: g });
  }
  return { reels, groups };
}

export const { reels: REELS, groups: GROUPS } = build();

/** Sets de personas únicos (para la leyenda y las prendas), en orden de aparición. */
export const SETS = [...new Map(GROUPS.map((g) => [g.set, g])).values()];
export const LAST = REELS.length - 1;

/** Clave de storage de una escena del reel. */
export const sceneKey = (r: { id: string }, i: number) => `${r.id}#${i}`;

export type ReelState = "pending" | "progress" | "done";

/** Estado del reel según sus escenas grabadas: rojo (pendiente), amarillo (en proceso), verde (completo). */
export function reelStatus(r: ReelData, done: Record<string, string>) {
  const total = r.looks.length;
  const recorded = r.looks.filter((_, i) => done[sceneKey(r, i)]).length;
  const state: ReelState = recorded === 0 ? "pending" : recorded === total ? "done" : "progress";
  return { recorded, total, state };
}

export const STATE_STYLE: Record<ReelState, { label: string; dot: string; text: string }> = {
  pending: { label: "Pendiente", dot: "bg-red-500", text: "text-red-400" },
  progress: { label: "En proceso", dot: "bg-yellow-400", text: "text-yellow-300" },
  done: { label: "Grabado", dot: "bg-emerald-400", text: "text-emerald-400" },
};

/** "1 dic, 14:32" en hora de Ecuador (America/Guayaquil) a partir del valor guardado (fecha ISO). Vacío si no es fecha. */
export function formatStamp(v?: string) {
  if (!v) return "";
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("es-EC", {
    timeZone: "America/Guayaquil",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/** Nombre corto del reel: "Reel 3". */
export const reelLabel = (r: Reel) => `Reel ${r.num}`;

/** Prendas reales (sin indicaciones tipo "(ver Canva)"). */
export const isGarment = (x: string) => !x.startsWith("(") && !/no especificad|ver Canva|Micrófono|Aprovechar/.test(x);
