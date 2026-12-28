# AZUCK — Sitio Oficial 🎤

Página web premium del artista **Azuck**: reproductor propio con visualizador de audio, discografía con carátulas y enlaces directos a plataformas, sección de videos, bio y **panel administrativo**.

## 🚀 Demo en vivo
- GitHub Pages: `https://zdcosmicsunset-jpg.github.io/azuck-music/`

## ▶️ Cómo verlo localmente
```bash
cd azuck-music
python3 -m http.server 8080
# abre http://localhost:8080
```

## 🎛️ Panel Admin
1. Entra a `admin.html`
2. Contraseña demo: `azuck2026`
3. Añade/edita/elimina canciones, sube carátulas y pega los enlaces de Spotify, Apple Music, YouTube y SoundCloud.

> ⚠️ Cambia la contraseña en `admin.js` (`ADMIN_PASSWORD`) antes de publicar de verdad.

## 📁 Estructura
```
index.html        → página pública (hero, discografía, plataformas, videos, bio)
styles.css        → diseño premium (tema oscuro + lima neón)
app.js            → reproductor, visualizador, filtros, cola
admin.html/js     → panel de administración
assets/           → héroe y carátulas generadas
```

## 🔗 Plataformas enlazadas
Spotify · Apple Music · YouTube · YouTube Music · SoundCloud · Deezer · Tidal · Amazon Music

## ✍️ Datos de ejemplo
Las 6 canciones y carátulas son ejemplos. Reemplázalos desde el panel admin por tu música real (MP3 + carátula + enlaces).
