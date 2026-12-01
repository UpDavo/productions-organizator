import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { GROUPS, REELS, SETS, STATE_STYLE, reelStatus } from "@/lib/rodaje";

interface TimelineProps {
  index: number;
  done: Record<string, string>;
  onJump: (reelIndex: number) => void;
}

/** Reels en orden de producción; color = quién está en set, badge = estado (rojo pendiente, amarillo en proceso, verde grabado). */
export function Timeline({ index, done, onJump }: TimelineProps) {
  const currentRef = useRef<HTMLButtonElement>(null);
  // En mobile la barra scrollea: mantener visible el reel actual.
  useEffect(() => {
    currentRef.current?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [index]);

  return (
    <div className="flex flex-col gap-2">
      <div className="-mx-3 flex items-center gap-x-4 overflow-x-auto px-3 md:mx-0 md:flex-wrap md:gap-x-5 md:gap-y-1 md:px-0 [&::-webkit-scrollbar]:hidden">
        {SETS.map((g) => {
          const reels = REELS.filter((r) => r.group.set === g.set);
          const recorded = reels.filter((r) => reelStatus(r, done).state === "done").length;
          return (
            <span key={g.set} className="flex shrink-0 items-center gap-2 text-[11px] whitespace-nowrap font-bold tracking-[0.14em] text-white/50 uppercase">
              <span className={cn("size-2.5 rounded-sm", g.color.bar)} />
              {g.label}
              <span className="font-light tabular-nums">
                {recorded}/{reels.length}
              </span>
            </span>
          );
        })}
      </div>
      <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pt-1.5 pb-1 md:mx-0 md:w-full md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden" role="navigation" aria-label="Línea de tiempo de reels">
        {GROUPS.map((g) => {
          const reels = REELS.filter((r) => r.group.key === g.key);
          return (
            <div key={g.key} className="flex shrink-0 gap-[3px] md:min-w-0 md:shrink md:grow md:basis-0" style={{ flexGrow: reels.length }}>
              {reels.map((r) => {
                const isCurrent = r.index === index;
                const st = reelStatus(r, done);
                return (
                  <button
                    key={r.id}
                    ref={isCurrent ? currentRef : undefined}
                    type="button"
                    title={`Reel ${r.num} · ${r.titulo} · ${g.label} · ${STATE_STYLE[st.state].label} ${st.recorded}/${st.total}`}
                    aria-label={`Ir al reel ${r.num}`}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => onJump(r.index)}
                    className={cn(
                      "relative flex h-9 w-10 shrink-0 items-center justify-center rounded-lg md:w-auto md:min-w-0 md:flex-1 text-[13px] font-bold text-white tabular-nums",
                      g.color.bar,
                      isCurrent && "ring-2 ring-white ring-offset-2 ring-offset-black",
                    )}
                  >
                    {r.num}
                    <span className={cn("absolute -top-1 -right-1 size-3 rounded-full ring-2 ring-black", STATE_STYLE[st.state].dot)} />
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
