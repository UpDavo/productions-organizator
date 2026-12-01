import { cn } from "@/lib/cn";

/** Color por persona; cualquier otra etiqueta (Ambos, Modelos, Audio…) usa el neutro. */
const STYLE: Record<string, string> = {
  hombre: "bg-sky-400/15 text-sky-300 ring-sky-400/40",
  mujer: "bg-pink-400/15 text-pink-300 ring-pink-400/40",
  "modelo 1": "bg-pink-400/15 text-pink-300 ring-pink-400/40",
  "modelo 2": "bg-violet-400/15 text-violet-300 ring-violet-400/40",
  ambos: "bg-teal-400/15 text-teal-300 ring-teal-400/40",
  "voz en off": "bg-amber-400/15 text-amber-300 ring-amber-400/40",
  audio: "bg-amber-400/15 text-amber-300 ring-amber-400/40",
};
const NEUTRAL = "bg-white/10 text-white/70 ring-white/20";

interface PersonBadgeProps {
  who: string;
  size?: "sm" | "md";
  className?: string;
}

/** Badge de persona (Hombre, Mujer, Modelo 1…) con color fijo para diferenciar de un vistazo. */
export function PersonBadge({ who, size = "md", className }: PersonBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center rounded-full font-bold uppercase ring-1 ring-inset",
        size === "sm" ? "px-2.5 py-0.5 text-[11px] tracking-[0.1em]" : "px-3 py-1 text-[12px] tracking-[0.12em]",
        STYLE[who.toLowerCase()] ?? NEUTRAL,
        className,
      )}
    >
      {who}
    </span>
  );
}
