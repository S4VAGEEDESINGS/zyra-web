# ZYRA — Web de descarga

Landing estática (HTML + CSS + JS, sin build ni dependencias) para publicar en Cloudflare Pages, GitHub Pages, Netlify o cualquier hosting estático.

## Configuración

Edita `site.config.js`:

- `githubRepo`: `"usuario/zyra"` → el botón de descarga coge automáticamente el último `ZYRA-Setup-x.y.z.exe` de GitHub Releases.
- `downloadUrl`: URL directa de descarga (fallback o alternativa a GitHub Releases).
- `donations`: array de `{ label, url }`. Si está vacío, la sección de donaciones y los enlaces se ocultan.
- `version`: versión mostrada.

## Publicar gratis (Cloudflare Pages)

1. Sube esta carpeta `WebSite/` a un repositorio de GitHub (o crea un proyecto Pages directamente).
2. En Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build command: *(ninguno)* · Output directory: `/` (o la carpeta donde esté `WebSite`).
4. Deploy → tendrás una URL gratis `https://tu-proyecto.pages.dev`. Puedes conectar un dominio propio después.

Alternativas: Vercel, Netlify Drop (arrastrar la carpeta) o GitHub Pages.

## Probar en local

Simplemente abre `index.html` en el navegador, o ejecuta:

```bash
npx serve .
```
