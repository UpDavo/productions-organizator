"use client";

import { REELS, reelLabel } from "@/lib/rodaje";
import { notesOf } from "@/lib/store";
import { Drawer } from "./Drawer";

interface NotesDrawerProps {
  open: boolean;
  notes: Record<string, string>;
  onClose: () => void;
  onJump: (reelIndex: number) => void;
  onEdit: (id: string, i: number) => void;
}

/** Todas las notas por reel, en orden de rodaje; tocar el reel salta a él, tocar una nota la edita. */
export function NotesDrawer({ open, notes, onClose, onJump, onEdit }: NotesDrawerProps) {
  const rows = REELS.map((r) => ({ r, list: notesOf(notes, r.id) })).filter((x) => x.list.length);
  return (
    <Drawer open={open} onClose={onClose} title="Notas" subtitle={`${rows.length} reels con nota`}>
      {rows.length === 0 && (
        <p className="px-3 py-10 text-center font-light text-white/50">Aún no hay notas. Toca “Agregar nota” en cualquier reel.</p>
      )}
      <ul className="mt-2 flex flex-col">
        {rows.map(({ r, list }) => (
          <li key={r.id} className="border-b border-white/10 px-2 py-3">
            <button
              type="button"
              onClick={() => {
                onJump(r.index);
                onClose();
              }}
              className="flex items-baseline gap-2 text-left text-sm hover:text-white"
            >
              <span className="font-bold text-white/60 tabular-nums">{reelLabel(r)}</span>
              <span className="truncate font-light text-white/50">{r.titulo}</span>
            </button>
            <ul className="mt-1 flex flex-col gap-0.5">
              {list.map((n, j) => (
                <li key={j}>
                  <button type="button" onClick={() => onEdit(r.id, j)} className="text-left text-lg font-medium whitespace-pre-wrap text-yellow-200">
                    {n}
                  </button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Drawer>
  );
}
