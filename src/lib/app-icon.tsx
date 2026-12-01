/** Ícono de la app: claqueta + línea de tiempo con los colores de los bloques. */
export function AppIcon({ size }: { size: number }) {
  const s = size / 180; // diseñado a 180px
  const bars = [
    { c: "#fb7185", w: 26 },
    { c: "#38bdf8", w: 8 },
    { c: "#e879f9", w: 34 },
    { c: "#a78bfa", w: 12 },
    { c: "#fbbf24", w: 4 },
  ];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        background: "#0a0a0a",
        position: "relative",
        paddingBottom: 26 * s,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 180 180" style={{ position: "absolute", top: 0, left: 0 }}>
        {/* Claqueta: palo superior */}
        <g transform="rotate(-12 30 52)">
          <rect x="30" y="30" width="122" height="24" rx="4" fill="#ffffff" />
          <path d="M48 30 L62 54 H78 L64 30 Z M88 30 L102 54 H118 L104 30 Z M128 30 L142 54 H152 V44 L144 30 Z" fill="#0a0a0a" />
        </g>
        {/* Cuerpo */}
        <rect x="30" y="60" width="122" height="76" rx="6" fill="#c8102e" />
        <path d="M30 66 H152 V76 H30 Z" fill="#ffffff" fillOpacity="0.9" />
        <path d="M58 66 L66 76 M88 66 L96 76 M118 66 L126 76" stroke="#0a0a0a" strokeWidth="6" />
        <path d="M82 92 L108 106 L82 120 Z" fill="#ffffff" />
      </svg>
      <div style={{ display: "flex", gap: 3 * s, width: 140 * s, height: 12 * s }}>
        {bars.map((b, i) => (
          <div key={i} style={{ flexGrow: b.w, height: "100%", borderRadius: 3 * s, background: b.c }} />
        ))}
      </div>
    </div>
  );
}
