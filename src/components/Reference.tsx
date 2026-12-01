"use client";

import { cn } from "@/lib/cn";

/** Video(s) de referencia de TikTok embebidos (sacados del Canva). */
export function Reference({ urls, className }: { urls: string[]; className?: string }) {
  if (!urls.length) {
    return (
      <div className={cn("flex flex-1 items-center justify-center rounded-[24px] border border-white/10 bg-neutral-900/60 p-6 text-center text-[15px] font-light text-white/45", className)}>
        Sin video de referencia en Canva.
      </div>
    );
  }
  return (
    <div className={cn("flex flex-col gap-2 rounded-[24px] border border-white/10 bg-neutral-900/60 p-3", className)}>
      <p className="px-1 text-[12px] font-bold tracking-[0.16em] text-white/40 uppercase">
        Referencia{urls.length > 1 ? `s (${urls.length})` : ""}
      </p>
      <div className={cn("grid gap-2", urls.length > 1 && "grid-cols-2")}>
        {urls.map((u) => {
          const id = u.match(/video\/(\d+)/)?.[1];
          return (
            <div key={u} className="flex flex-col gap-1">
              <iframe
                // Remonta al cambiar de video para que no siga sonando el anterior.
                key={id}
                src={`https://www.tiktok.com/player/v1/${id}?controls=1&description=1&music_info=0&rel=0`}
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                loading="lazy"
                title="Video de referencia"
                className="aspect-[9/16] w-full rounded-2xl border-0 bg-black"
              />
              <a href={u} target="_blank" rel="noopener noreferrer" className="px-1 text-xs text-white/45 hover:text-white">
                Abrir en TikTok
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
