"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { GROUPS, REELS, STATE_STYLE, reelStatus } from "@/lib/rodaje";
import { notesOf } from "@/lib/store";
import { Drawer } from "./Drawer";

interface OrderDrawerProps {
  open: boolean;
  index: number;
  done: Record<string, string>;
  notes: Record<string, string>;
  onClose: () => void;
  onJump: (reelIndex: number) => void;
}

/** Orden de rodaje por grupo; tocar un reel salta a él. */
export function OrderDrawer({ open, index, done, notes, onClose, onJump }: OrderDrawerProps) {
  const currentRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) currentRef.current?.scrollIntoView({ block: "center" });
  }, [open]);

  const recorded = REELS.filter((r) => reelStatus(r, done).state === "done").length;

  return (
    <Drawer open={open} onClose={onClose} title="Orden de rodaje" subtitle={`${recorded}/${REELS.length} reels grabados`}>
      {GROUPS.map((g) => (
        <section key={g.key} className="mt-4">
          <h3 className="sticky top-0 z-10 bg-[#1c1c1f] px-2 py-2 text-[12px] font-bold tracking-[0.16em] text-white/45 uppercase">{g.label}</h3>
          <ul className="flex flex-col gap-0.5">
            {REELS.filter((r) => r.group.key === g.key).map((r) => {
              const active = r.index === index;
              const n = notesOf(notes, r.id);
              const st = reelStatus(r, done);
              return (
                <li key={r.id}>
                  <button
                    ref={active ? currentRef : undefined}
                    type="button"
                    onClick={() => {
                      onJump(r.index);
                      onClose();
                    }}
                    className={cn(
                      "flex w-full items-baseline gap-3 rounded-xl px-3 py-2.5 text-left",
                      active ? "bg-white text-neutral-900" : "hover:bg-white/5",
                      st.state === "done" && !active && "text-white/40",
                    )}
                  >
                    <span className="w-6 shrink-0 text-sm font-light tabular-nums opacity-60">{r.num}</span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-[15px] font-semibold">{r.titulo}</span>
                      {n.length > 0 && <span className="truncate text-xs font-light opacity-70">{n.join(" · ")}</span>}
                    </span>
                    <span className={cn("shrink-0 text-[11px] font-bold tracking-wide uppercase tabular-nums", STATE_STYLE[st.state].text)}>
                      {STATE_STYLE[st.state].label}
                      {st.state === "progress" && ` ${st.recorded}/${st.total}`}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </Drawer>
  );
}
