# Rodaje Path · Navidad CH MODA

Guion de rodaje para seguir la filmación en un iPad (mismo stack que Theater Path: Next 16 + React 19 + Tailwind 4).
Cada **Siguiente** avanza un **reel**: quién está en set, cada outfit con fotos de las prendas, el texto a decir
y el video de referencia de TikTok.

## Uso

```bash
npm install
npm run dev        # o: npm run build && npm start  (sirve out/)
```

Abrir en el iPad (misma Wi-Fi): `http://<IP-de-la-Mac>:3000`.
En Safari: Compartir → "Agregar a pantalla de inicio".

- **Siguiente** / deslizar ← → / teclado o clicker (→ espacio AvPág, ← RePág). **G** marca grabado.
- **Marcar grabado** y **Agregar nota** (hasta 3 por reel: nombres de clips y apuntes).
- **Editar guion** (por escena): cambia, agrega o quita líneas; se guarda al escribir y se puede restaurar el original.
- **Agregar comentario** (por escena): sin límite; vacío se borra.
- **Orden**: reels agrupados por personas; tocar salta.
- **Prendas**: lista de vestuario a preparar por grupo, con foto y check.
- **Notas**: todas las notas por reel. **Exportar**: CSV con guion, comentarios y notas, respaldo JSON e importar.
- Todo se guarda en este dispositivo (localStorage). Descargar respaldo al terminar cada bloque.

## Cargar otra producción

Todo el contenido está en `src/data/produccion.ts` (tipo `Produccion` en `src/lib/rodaje.ts`):

- `reels` en orden de rodaje. La app los agrupa sola por `personas` ("Hombre", "Mujer", "Modelo 1"…);
  sin `personas` se muestran como "Reel N".
- Cada reel: `titulo`, `looks` (vestuario por persona con `foto` opcional en `/public`, y líneas del guion),
  `referencias` (links de TikTok), `desc`, `edicion`.
- El progreso se guarda por `id` de reel: usar ids nuevos para otra producción.

Fuente de esta producción: Canva "Navidad" → https://canva.link/50gd5goxlmsp0lk (fotos recortadas en `public/outfits`).
