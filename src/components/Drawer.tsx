"use client";

import { cn } from "@/lib/cn";

interface DrawerProps {
  open: boolean;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
}

/** Panel lateral derecho (mismo estilo que el libreto de Theater Path). */
export function Drawer({ open, title, subtitle, onClose, children }: DrawerProps) {
  return (
    <div className={cn("fixed inset-0 z-40 transition-opacity", open ? "opacity-100" : "pointer-events-none opacity-0")}>
      <button type="button" aria-label="Cerrar" onClick={onClose} className="absolute inset-0 bg-black/60" />
      <aside
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-xl flex-col border-l border-white/10 bg-[#1c1c1f] transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center gap-3 border-b border-white/10 px-5 pt-[max(env(safe-area-inset-top),16px)] pb-4">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          {subtitle && <span className="text-[15px] font-light text-white/45">{subtitle}</span>}
          <button type="button" onClick={onClose} className="ml-auto rounded-full px-3 py-1.5 text-[15px] font-medium text-white/60 hover:bg-white/10 hover:text-white">
            Cerrar
          </button>
        </header>
        <div className="flex-1 overflow-y-auto overscroll-contain px-3 pb-10">{children}</div>
      </aside>
    </div>
  );
}
