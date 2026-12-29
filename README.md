# AZUCK — Sitio oficial de música

Sitio web de presentación para **AZUCK**, rapero y artista de trap independiente de **Maracaibo, Venezuela**. Diseño a medida, sin plantilla, con reproductor propio y administración de contenido.

## Páginas

| Página | Descripción |
|--------|-------------|
| `index.html` | Portada: hero full-bleed, lanzamiento destacado (Vista al Mar), tracklist de la discografía, plataformas, videos, biografía y newsletter. |
| `videos.html` | Sub-página con todos los videos oficiales y visualizers (embeds de YouTube). |
| `contacto.html` | Sub-página de contacto y booking, con formulario (guarda mensajes en localStorage). |
| `admin.html` | Panel de administración: login, gestión de canciones, importar/exportar JSON. |

## Reproductor

- Propio (vanilla JS + Web Audio API), con **visualizador**, random, repetir, lista de reproducción y control de volumen.
- Las canciones se cargan desde `localStorage` (`azuck_songs`) o, si no hay, de `DEFAULT_SONGS` en `app.js`.
- Para **publicar música real**, usa el panel `admin.html` (contraseña por defecto `azuck2026` — **cámbiala antes de publicar**).

## Contenido real de Azuck

Canciones integradas:
- **Vista al Mar** — `youtube.com/watch?v=eN1-tyxVybc`
- **Que el Ego Me Suban** — `youtube.com/watch?v=EgEZRTyGpBw`
- **BASKETBARS** — `youtube.com/watch?v=QBUVTeNgFMU`
- **BROLY** — `youtube.com/watch?v=moQkNHm270Q`
- **OTRO TRAP MÁS** (ft. K9) — `youtube.com/watch?v=oCW_pHhVCAQ`

Plataformas reales:
- **YouTube**: https://youtube.com/@azucklm
- **TikTok**: https://www.tiktok.com/@azuckmc
- Spotify, Apple Music, YouTube Music, SoundCloud, Deezer, Tidal.

## Desarrollo

```bash
node --check app.js
node --check admin.js
```

Solo HTML/CSS/JS, sin dependencias. Las imágenes de las portadas están en `assets/covers/`.
