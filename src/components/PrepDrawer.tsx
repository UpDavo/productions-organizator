"use client";

import { cn } from "@/lib/cn";
import { GROUPS, REELS, isGarment } from "@/lib/rodaje";
import { Drawer } from "./Drawer";

interface PrepDrawerProps {
  open: boolean;
  prep: Record<string, string>;
  onToggle: (key: string, on: boolean) => void;
  onClose: () => void;
}

/** Prendas a preparar por grupo, con foto y check de "lista en set". */
export function PrepDrawer({ open, prep, onToggle, onClose }: PrepDrawerProps) {
  const groups = GROUPS.map((g) => {
    const map = new Map<string, { foto?: string; reels: Set<number> }>();
    for (const r of REELS.filter((x) => x.group.key === g.key))
      for (const l of r.looks)
        for (const [, items] of l.w)
          for (const p of items) {
            if (!isGarment(p.nombre) || p.nombre === "Outfit intro") continue;
            const e = map.get(p.nombre) ?? { foto: p.foto, reels: new Set<number>() };
            e.foto ??= p.foto;
            e.reels.add(r.num);
            map.set(p.nombre, e);
          }
    return { g, items: [...map].sort((a, c) => a[0].localeCompare(c[0])) };
  }).filter((x) => x.items.length);

  const total = groups.reduce((a, x) => a + x.items.length, 0);
  const ready = Object.keys(prep).length;

  return (
    <Drawer open={open} onClose={onClose} title="Prendas" subtitle={`${ready}/${total} listas en set`}>
      {groups.map(({ g, items }) => (
        <section key={g.key} className="mt-4">
          <h3 className="sticky top-0 z-10 bg-[#1c1c1f] px-2 py-2 text-[12px] font-bold tracking-[0.16em] text-white/45 uppercase">
            {g.label} <span className="font-light">({items.length})</span>
          </h3>
          <ul className="flex flex-col gap-1">
            {items.map(([x, { foto, reels }]) => {
              const key = `${g.key}|${x}`;
              const on = !!prep[key];
              return (
                <li key={key}>
                  <label className={cn("flex cursor-pointer items-center gap-3 rounded-2xl px-2 py-2", on ? "text-white/40" : "hover:bg-white/5")}>
                    <input type="checkbox" checked={on} onChange={(e) => onToggle(key, e.target.checked)} className="size-5 shrink-0 accent-emerald-500" />
                    {foto ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={foto} alt="" loading="lazy" className={cn("h-14 w-11 shrink-0 rounded-lg object-cover", on && "opacity-40")} />
                    ) : (
                      <span className="h-14 w-11 shrink-0 rounded-lg bg-white/5" />
                    )}
                    <span className={cn("flex-1 text-[15px]", on && "line-through")}>{x}</span>
                    <span className="text-xs font-light text-white/40 tabular-nums">{[...reels].map((n) => `R${n}`).join(" ")}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </Drawer>
  );
}
