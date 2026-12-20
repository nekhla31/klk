# VAN PRINT — sitio web

## Editar
- Textos de las páginas: `src/es/*.html` (español) y `src/fr/*.html` (francés).
- Cabecera y pie: `src/_layout-es.html` y `src/_layout-fr.html`.
- Estilos: `assets/css/style.css` · Número de WhatsApp en JS: `assets/js/main.js`.
- Dominio, WhatsApp e Instagram: arriba de `build.ps1`.

## Generar el sitio
```
powershell -ExecutionPolicy Bypass -File build.ps1
```
Genera los `.html` del español en la raíz, el francés en `fr/`, más `sitemap.xml` y `robots.txt`.
No edites los `.html` generados directamente: se sobrescriben al volver a ejecutar el script.

## Antes de publicar
1. Cambia `$SiteUrl` en `build.ps1` por tu dominio real y vuelve a ejecutar el script.
2. Sustituye las opiniones de ejemplo (`index.html`, `opiniones.html`, `avis.html`) por reseñas reales.
3. Sustituye las ilustraciones SVG por fotos reales de tus trabajos (`assets/img/`).
4. Completa los datos legales en `privacidad.html` / `confidentialite.html`.
5. Da de alta el sitio en Google Search Console, envía `sitemap.xml` y crea tu ficha de Google Business Profile.
