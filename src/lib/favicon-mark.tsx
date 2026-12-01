/** Versión simple del ícono para tamaños chicos (16–48 px): claqueta + barra. */
export function FaviconMark() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 32 32">
      <rect width="32" height="32" rx="7" fill="#0a0a0a" />
      <rect x="4" y="5" width="24" height="5" rx="1" fill="#ffffff" transform="rotate(-10 4 10)" />
      <rect x="4" y="11" width="24" height="13" rx="1.5" fill="#c8102e" />
      <path d="M14 14 L20 17.5 L14 21 Z" fill="#ffffff" />
      <rect x="4" y="26" width="8" height="3" rx="1.5" fill="#fb7185" />
      <rect x="13" y="26" width="10" height="3" rx="1.5" fill="#e879f9" />
      <rect x="24" y="26" width="4" height="3" rx="1.5" fill="#fbbf24" />
    </svg>
  );
}
