import { cn } from "@/lib/cn";
import { GROUPS, REELS } from "@/lib/rodaje";

interface TimelineProps {
  index: number;
  done: Record<string, string>;
  onJump: (reelIndex: number) => void;
}

/** Reels agrupados por personas; verde = grabado. */
export function Timeline({ index, done, onJump }: TimelineProps) {
  return (
    <div className="flex w-full gap-3" role="navigation" aria-label="Línea de tiempo de reels">
      {GROUPS.map((g) => {
        const reels = REELS.filter((r) => r.group.key === g.key);
        const recorded = reels.filter((r) => done[r.id]).length;
        return (
          <div key={g.key} className="flex min-w-0 flex-col gap-1" style={{ flexGrow: reels.length, flexBasis: 0, minWidth: `${g.label.length * 0.5 + 3}rem` }}>
            <p className="truncate px-0.5 text-[11px] whitespace-nowrap font-bold tracking-[0.14em] text-white/45 uppercase">
              {g.label} <span className="font-light tabular-nums">· {recorded}/{reels.length}</span>
            </p>
            <div className="flex gap-[3px]">
              {reels.map((r) => {
                const isCurrent = r.index === index;
                const complete = !!done[r.id];
                return (
                  <button
                    key={r.id}
                    type="button"
                    title={`Reel ${r.num} · ${r.titulo}`}
                    aria-label={`Ir al reel ${r.num}`}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => onJump(r.index)}
                    className={cn(
                      "flex h-9 min-w-0 flex-1 items-center justify-center rounded-lg text-[13px] font-bold text-white tabular-nums transition-opacity",
                      complete ? "bg-emerald-600" : g.color.bar,
                      isCurrent ? "ring-2 ring-white ring-offset-2 ring-offset-black" : complete ? "opacity-70" : "opacity-85",
                    )}
                  >
                    {r.num}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
