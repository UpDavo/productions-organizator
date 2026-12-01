import { cn } from "@/lib/cn";
import { GROUPS, REELS, SETS, STATE_STYLE, reelStatus } from "@/lib/rodaje";

interface TimelineProps {
  index: number;
  done: Record<string, string>;
  onJump: (reelIndex: number) => void;
}

/** Reels en orden de producción; color = quién está en set, badge = estado (rojo pendiente, amarillo en proceso, verde grabado). */
export function Timeline({ index, done, onJump }: TimelineProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        {SETS.map((g) => {
          const reels = REELS.filter((r) => r.group.set === g.set);
          const recorded = reels.filter((r) => reelStatus(r, done).state === "done").length;
          return (
            <span key={g.set} className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-white/50 uppercase">
              <span className={cn("size-2.5 rounded-sm", g.color.bar)} />
              {g.label}
              <span className="font-light tabular-nums">
                {recorded}/{reels.length}
              </span>
            </span>
          );
        })}
      </div>
      <div className="flex w-full gap-2 pt-1" role="navigation" aria-label="Línea de tiempo de reels">
        {GROUPS.map((g) => {
          const reels = REELS.filter((r) => r.group.key === g.key);
          return (
            <div key={g.key} className="flex min-w-0 gap-[3px]" style={{ flexGrow: reels.length, flexBasis: 0 }}>
              {reels.map((r) => {
                const isCurrent = r.index === index;
                const st = reelStatus(r, done);
                return (
                  <button
                    key={r.id}
                    type="button"
                    title={`Reel ${r.num} · ${r.titulo} · ${g.label} · ${STATE_STYLE[st.state].label} ${st.recorded}/${st.total}`}
                    aria-label={`Ir al reel ${r.num}`}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => onJump(r.index)}
                    className={cn(
                      "relative flex h-9 min-w-0 flex-1 items-center justify-center rounded-lg text-[13px] font-bold text-white tabular-nums",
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
