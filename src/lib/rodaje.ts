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

/** Paleta de grupos (se asigna en orden de aparición). */
const GROUP_COLORS = [
  { bar: "bg-rose-700/80" },
  { bar: "bg-sky-700/80" },
  { bar: "bg-fuchsia-700/80" },
  { bar: "bg-violet-700/80" },
  { bar: "bg-amber-700/80" },
  { bar: "bg-teal-700/80" },
];

export interface Group {
  key: string;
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

/** Reels agrupados por personas (en orden de primera aparición), respetando el orden dentro de cada grupo. */
function build(): { reels: Reel[]; groups: Group[] } {
  const groups: Group[] = [];
  const byKey = new Map<string, ReelData[]>();
  for (const r of PRODUCCION.reels) {
    const k = groupKey(r);
    if (!byKey.has(k)) {
      byKey.set(k, []);
      groups.push({ key: k, label: k || "Reels", color: GROUP_COLORS[groups.length % GROUP_COLORS.length] });
    }
    byKey.get(k)!.push(r);
  }
  const reels: Reel[] = [];
  for (const g of groups) for (const r of byKey.get(g.key)!) reels.push({ ...r, num: r.numero ?? reels.length + 1, index: reels.length, group: g });
  return { reels, groups };
}

export const { reels: REELS, groups: GROUPS } = build();
export const LAST = REELS.length - 1;

/** Nombre corto del reel: "Reel 3". */
export const reelLabel = (r: Reel) => `Reel ${r.num}`;

/** Prendas reales (sin indicaciones tipo "(ver Canva)"). */
export const isGarment = (x: string) => !x.startsWith("(") && !/no especificad|ver Canva|Micrófono|Aprovechar/.test(x);
