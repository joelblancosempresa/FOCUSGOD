# FocusGod — web (focusgodapp.com)

Web de marketing de la app FocusGod (iOS). Todo en español, textos cortos y humanos.

## Dónde está todo

| Qué | Dónde |
|---|---|
| Código | GitHub `joelblancosempresa/FOCUSGOD`, rama `main` (esta carpeta es la raíz del repo) |
| En el Mac de Joel | `~/Desktop/Focusgod claude/focusgod-web` |
| Hosting | Render → servicio **Static Site** `focusgod-web` (id `srv-dcrefeuc6qcc739ubvu0`), workspace "My Workspace" |
| Se publica | **Solo con hacer `git push` a `main`**: Render construye y publica en 2–4 min |
| URL | https://www.focusgodapp.com (focusgodapp.com redirige a www) · también https://focusgod-web.onrender.com |
| Dominio / DNS | Namecheap. `@` A → `216.24.57.1` (Render) · `www` CNAME → `focusgod-web.onrender.com` |
| App Store | id `6796825429` |

**No tocar en Namecheap** (son de otras cosas): MX/TXT de reenvío de correo, `asistente` (asistente de Instagram en Render), `libro` (web del devocional en Render), `guias` (GitHub Pages), los `cka*`/`ckespa` de ConvertKit, `_dmarc`, y el redirect `app`.

## Cómo está hecha

- Next.js 14 (App Router) + Tailwind, **exportación estática**: `next.config.mjs` tiene `output: "export"`, `trailingSlash: true`, `images.unoptimized`. Sale a `out/`. No hay servidor ni API routes (no se pueden usar).
- Render: build `npm ci && npm run build`, publish dir `out`. Regla de redirección en el panel de Render: `/app` → App Store (301). `render.yaml` es solo de referencia.
- Probar en local: `npm run build` y servir `out/` (p. ej. `cd out && python3 -m http.server 3018`).
- Banner de descarga de Safari (Smart App Banner): `itunes.appId` en `app/layout.tsx`. Solo sale en Safari de iPhone. Su texto viene de la ficha del App Store, no de la web.
- Enlaces de descarga: `lib/cta.ts` (`CTA_HREF`, `CTA_PROPS`).

## La home (estilo Opal)

La home está copiada de la estructura y medidas de opalapp.com, con nuestro contenido.

- `app/page.tsx` → pinta `<Home dark app />` (versión oscura con el fondo de la app `#131F24`).
- `app/v2/Home.tsx` — todas las secciones en orden: portada, cifra que cambia al bajar, vídeo «Tu vela» (`DiaConDios`), tarjeta «Bloqueos», cubo «Primero, Dios», gente/reseñas (huecos por rellenar), velas de colores, momentos, prensa, blog, final, pie.
- `app/v2/client.tsx` — piezas con JS: `Nav`, velas Lottie (`Candle`, `HeroCandles`, colores de llama `LLAMAS` iguales que la app), `Saved`, `Reveal`, `HoursCounter` (contador de abajo).
- `app/v2/HeroSky.tsx` — fondo animado de la portada (shader WebGL): nubes claras a los lados como la cueva de Opal, rayos que bajan desde arriba, estrellas.
- `app/v2/Shell.tsx` — marco oscuro de las páginas interiores (`/blog`, artículos, `/ciencia`, `/about`, `/download`, `/soporte`, legales) y el pie, también el de la home. El menú está en `client.tsx` (`MENU`).
- Colores de las tarjetas de los vídeos: `--grad-card` en `v2.css` (oro, naranja y coral). Velas que flotan junto al título: `FLOATS` en `Home.tsx`.
- `app/v2/v2.css` — todo el estilo. Los bloques `.fg2--dark` / `.fg2--app` son la versión oscura que se usa; al final del archivo están los ajustes más recientes.
- `components/PhoneScreens.tsx` — móviles animados (`ChooseAppsPhone`, `BibleScanPhone` y `ChatPhone`, el chat de soporte). El marco (`.fg-phone`) está en `app/globals.css` y se escala con `--s`; siempre entero.
- Animación de la vela: `public/v2/vela.js` (Lottie). Logo sin fondo: `public/logo-vela.png`.
- Otras versiones para comparar (noindex): `/v1` (la home antigua), `/v2` (clara), `/v3` (negro puro), `/v4` (= la actual).
- Versión anterior de la portada (cielo de noche con velas) guardada en el tag git `portada-noche-velas`.

## Pendiente / datos inventados

- Contador «horas para Dios con FocusGod»: la cifra es inventada (`BASE`, `POR_SEG` en `client.tsx`). Cambiar cuando haya dato real.
- Cifras de usuarios (`STATS` en `Home.tsx`, 94/91/89 %): **de ejemplo**, con la nota «Cifras de ejemplo» debajo. No quitar la nota hasta tener datos reales.
- Testimonios y reseñas: huecos negros (`fg2-tbd`). **No inventar reseñas ni cifras.**
- Pasar la web al inglés cuando esté acabada (idea: `/en` y redirigir según idioma).

## Reglas

- Textos en español, cortos y humanos.
- Nada de estadísticas, reseñas o premios inventados.
- Revisar siempre en móvil (390 px de ancho): casi todo el tráfico viene del iPhone.
- Commit + `git push origin main` publica. Comprobar después en https://www.focusgodapp.com.

## Versiones de diseño guardadas
`CIFRAS_DE_EJEMPLO` en `app/v2/Home.tsx` enseña u oculta el contador y las cifras inventadas (a la vista para probar; ponerlo en `false` o meter datos reales antes de promocionar la web). Los cambios sin publicar van en la rama `pruebas-diseno`; `main` es lo publicado. Cada diseño se guarda con un tag para poder volver: `diseno-1-opal` (antes de las nubes nuevas), `diseno-2-nubes`, `diseno-3-nubes-vivas`, `diseno-4-intermedio`, `diseno-5-iphone` y `diseno-6-iphone` (portada compacta y nubes más nítidas solo en móvil; probar siempre a 402×591, lo que deja Safari con el aviso del App Store). `diseno-7-video`: vídeo real, móviles enteros y soporte nuevo.

## Vídeo de gente real
`public/v2/dia-con-dios.mp4`: cinco planos de 2,6 s de coverr.co (licencia: uso comercial gratis, sin atribución): a-religious-woman-places-a-lit-candle-and-prays-6910, flicking-through-bible-pages-3558, a-woman-walks-up-the-stairs-to-the-church-5766, a-man-carefully-reading-a-book-at-night-5418 y man-stands-by-the-sea-at-sunset. Aro, número  y palabra se dibujan con código (`DIA` en `client.tsx`). Ojo con Mixkit: casi todos sus vídeos de orar y Biblia son «Restricted» (solo uso personal).

El número sube una sola vez en todo el vídeo y acaba en 100. El vídeo de X bloqueada en un móvil real se descartó; está entero en la etiqueta `diseno-9-x-resenas`.

## Reseñas
`RESENAS` en `app/v2/Home.tsx`: las diez reales de la app (`Phase5_Commitment.swift`). No añadir inventadas.
Etiquetas: `diseno-8-fotos` (fotos en momentos del día), `diseno-9-x-resenas` (vídeo de X, reseñas y marcador a 100). `diseno-10`: reseñas en una fila como Opal y móvil animado de vuelta. `diseno-11`: caja final animada. `diseno-12-opal-movil`: medidas de Opal a 390 px (bloque al final de `v2.css`: vídeo 334×286, márgenes 28, secciones a 80).
