// AZUCK — Admin Panel Logic
const ADMIN_PASSWORD = 'azuck2026'; // ⚠️ Cambia esta contraseña antes de publicar

const DEFAULT_SONGS = [
  { id:1, title:"Neón Eterno", artist:"Azuck", genre:"Urbano", duration:"3:24", cover:"assets/covers/neon-eterno.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-1.mp3", spotify:"https://open.spotify.com/search/Azuck%20Ne%C3%B3n%20Eterno", apple:"https://music.apple.com/search?term=Azuck%20Ne%C3%B3n%20Eterno", youtube:"https://www.youtube.com/results?search_query=Azuck+Neon+Eterno", soundcloud:"https://soundcloud.com/search?q=Azuck%20Neon%20Eterno" },
  { id:2, title:"Midnight Drive", artist:"Azuck", genre:"Trap", duration:"2:58", cover:"assets/covers/midnight-drive.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-2.mp3", spotify:"https://open.spotify.com/search/Azuck%20Midnight%20Drive", apple:"https://music.apple.com/search?term=Azuck%20Midnight%20Drive", youtube:"https://www.youtube.com/results?search_query=Azuck+Midnight+Drive", soundcloud:"https://soundcloud.com/search?q=Azuck%20Midnight%20Drive" },
  { id:3, title:"Fuego Lento", artist:"Azuck", genre:"Latín", duration:"3:12", cover:"assets/covers/fuego-lento.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-3.mp3", spotify:"https://open.spotify.com/search/Azuck%20Fuego%20Lento", apple:"https://music.apple.com/search?term=Azuck%20Fuego%20Lento", youtube:"https://www.youtube.com/results?search_query=Azuck+Fuego+Lento", soundcloud:"https://soundcloud.com/search?q=Azuck%20Fuego%20Lento" },
  { id:4, title:"Sin Control", artist:"Azuck", genre:"Urbano", duration:"2:47", cover:"assets/covers/sin-control.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-4.mp3", spotify:"https://open.spotify.com/search/Azuck%20Sin%20Control", apple:"https://music.apple.com/search?term=Azuck%20Sin%20Control", youtube:"https://www.youtube.com/results?search_query=Azuck+Sin+Control", soundcloud:"https://soundcloud.com/search?q=Azuck%20Sin%20Control" },
  { id:5, title:"Luna de Maracaibo", artist:"Azuck", genre:"Afrobeat", duration:"3:05", cover:"assets/covers/luna-maracaibo.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-5.mp3", spotify:"https://open.spotify.com/search/Azuck%20Luna%20de%20Maracaibo", apple:"https://music.apple.com/search?term=Azuck%20Luna%20de%20Maracaibo", youtube:"https://www.youtube.com/results?search_query=Azuck+Luna+de+Maracaibo", soundcloud:"https://soundcloud.com/search?q=Azuck%20Luna%20de%20Maracaibo" },
  { id:6, title:"Última Llamada", artist:"Azuck", genre:"Trap", duration:"3:31", cover:"assets/covers/ultima-llamada.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-6.mp3", spotify:"https://open.spotify.com/search/Azuck%20Ultima%20Llamada", apple:"https://music.apple.com/search?term=Azuck%20Ultima%20Llamada", youtube:"https://www.youtube.com/results?search_query=Azuck+Ultima+Llamada", soundcloud:"https://soundcloud.com/search?q=Azuck%20Ultima%20Llamada" },
];

function getSongs(){
  try{
    const s = localStorage.getItem('azuck_songs');
    if(s){ const p = JSON.parse(s); if(Array.isArray(p) && p.length) return p; }
  }catch(e){}
  return JSON.parse(JSON.stringify(DEFAULT_SONGS));
}
function saveSongs(list){ localStorage.setItem('azuck_songs', JSON.stringify(list)); }

let songs = getSongs();
let coverDataUrl = '';

function showMsg(text, ok=true){
  const m = document.getElementById('adminMsg');
  m.textContent = text;
  m.className = 'msg ' + (ok ? 'ok' : 'err');
  setTimeout(()=>{ m.className='msg'; }, 4000);
}

function login(){
  const pass = document.getElementById('adminPass').value;
  const err = document.getElementById('loginErr');
  if(pass === ADMIN_PASSWORD){
    sessionStorage.setItem('azuck_admin','1');
    document.getElementById('loginBox').hidden = true;
    document.getElementById('dashboard').hidden = false;
    document.getElementById('logoutBtn').hidden = false;
    renderAdmin();
  } else {
    err.style.display='block';
    setTimeout(()=> err.style.display='none', 3000);
  }
}
document.getElementById('adminPass').addEventListener('keydown', e=>{ if(e.key==='Enter') login(); });
document.getElementById('logoutBtn').addEventListener('click', ()=>{
  sessionStorage.removeItem('azuck_admin');
  location.reload();
});
if(sessionStorage.getItem('azuck_admin')==='1'){
  document.getElementById('loginBox').hidden = true;
  document.getElementById('dashboard').hidden = false;
  document.getElementById('logoutBtn').hidden = false;
}

function renderAdmin(){
  const list = document.getElementById('adminSongList');
  list.innerHTML = songs.map(s=>`
    <div class="song-row">
      <img src="${s.cover}" alt="" onerror="this.src='assets/covers/neon-eterno.jpg'">
      <div class="song-row-info"><strong>${s.title}</strong><span>${s.artist||'Azuck'} • ${s.genre||''} • ${s.duration||''}</span></div>
      <div class="song-row-actions">
        <button class="btn btn-ghost2 btn-sm" onclick="editSong(${s.id})">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="deleteSong(${s.id})">🗑</button>
      </div>
    </div>`).join('') || '<p style="color:var(--muted)">Sin canciones. Añade la primera →</p>';

  document.getElementById('statTotal').textContent = songs.length;
  document.getElementById('statGenres').textContent = new Set(songs.map(s=>s.genre)).size;
  let links = 0;
  songs.forEach(s=>{ ['spotify','apple','youtube','soundcloud'].forEach(k=>{ if(s[k]) links++; }); });
  document.getElementById('statLinks').textContent = links;
}

function previewCover(){
  const url = document.getElementById('fCover').value.trim();
  const img = document.getElementById('coverPreview');
  if(url){ img.src = url; img.style.display='block'; }
  else if(coverDataUrl){ img.src = coverDataUrl; img.style.display='block'; }
  else img.style.display='none';
}
document.getElementById('fCoverFile').addEventListener('change', function(){
  const file = this.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = e=>{ coverDataUrl = e.target.result; previewCover(); };
  reader.readAsDataURL(file);
});

document.getElementById('songForm').addEventListener('submit', e=>{
  e.preventDefault();
  const idVal = document.getElementById('songId').value;
  const data = {
    title: document.getElementById('fTitle').value.trim(),
    artist: document.getElementById('fArtist').value.trim() || 'Azuck',
    genre: document.getElementById('fGenre').value,
    duration: document.getElementById('fDuration').value.trim(),
    audio: document.getElementById('fAudio').value.trim(),
    cover: coverDataUrl || document.getElementById('fCover').value.trim() || 'assets/covers/neon-eterno.jpg',
    spotify: document.getElementById('fSpotify').value.trim(),
    apple: document.getElementById('fApple').value.trim(),
    youtube: document.getElementById('fYoutube').value.trim(),
    soundcloud: document.getElementById('fSoundcloud').value.trim(),
  };
  if(idVal){
    const idx = songs.findIndex(s=>String(s.id)===idVal);
    if(idx>-1) songs[idx] = { ...songs[idx], ...data };
    showMsg('✅ Canción actualizada. Revisa la página pública.');
  } else {
    songs.unshift({ id: Date.now(), ...data });
    showMsg('✅ Canción añadida. Ya aparece en la página pública.');
  }
  saveSongs(songs);
  resetForm();
  renderAdmin();
});

function editSong(id){
  const s = songs.find(x=>x.id===id);
  if(!s) return;
  document.getElementById('songId').value = s.id;
  document.getElementById('fTitle').value = s.title||'';
  document.getElementById('fArtist').value = s.artist||'Azuck';
  document.getElementById('fGenre').value = s.genre||'Urbano';
  document.getElementById('fDuration').value = s.duration||'';
  document.getElementById('fAudio').value = s.audio||'';
  document.getElementById('fCover').value = s.cover && !s.cover.startsWith('data:') ? s.cover : '';
  coverDataUrl = s.cover && s.cover.startsWith('data:') ? s.cover : '';
  document.getElementById('fSpotify').value = s.spotify||'';
  document.getElementById('fApple').value = s.apple||'';
  document.getElementById('fYoutube').value = s.youtube||'';
  document.getElementById('fSoundcloud').value = s.soundcloud||'';
  document.getElementById('formTitle').textContent = '✏️ Editando: ' + s.title;
  document.getElementById('saveBtn').textContent = '💾 Guardar cambios';
  document.getElementById('cancelEditBtn').hidden = false;
  previewCover();
  window.scrollTo({top:0, behavior:'smooth'});
}
function deleteSong(id){
  if(!confirm('¿Eliminar esta canción?')) return;
  songs = songs.filter(s=>s.id!==id);
  saveSongs(songs);
  renderAdmin();
  showMsg('🗑 Canción eliminada.');
}
function resetForm(){
  document.getElementById('songForm').reset();
  document.getElementById('songId').value = '';
  coverDataUrl = '';
  document.getElementById('coverPreview').style.display='none';
  document.getElementById('formTitle').textContent = '➕ Añadir nueva canción';
  document.getElementById('saveBtn').textContent = '💾 Guardar canción';
  document.getElementById('cancelEditBtn').hidden = true;
  document.getElementById('fArtist').value = 'Azuck';
}
document.getElementById('cancelEditBtn').addEventListener('click', resetForm);

function exportJSON(){
  const blob = new Blob([JSON.stringify(songs,null,2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'azuck-canciones.json';
  a.click();
  showMsg('⬇ JSON exportado. Guárdalo para respaldo o para subirlo al repo.');
}
document.getElementById('importFile').addEventListener('change', function(){
  const file = this.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = e=>{
    try{
      const parsed = JSON.parse(e.target.result);
      if(Array.isArray(parsed)){ songs = parsed; saveSongs(songs); renderAdmin(); showMsg('✅ Canciones importadas.'); }
      else showMsg('❌ El archivo no es un JSON válido de canciones.', false);
    }catch(err){ showMsg('❌ Error al leer el archivo.', false); }
  };
  reader.readAsText(file);
});
function resetAll(){
  if(!confirm('¿Restaurar las 6 canciones de ejemplo? Se perderán tus cambios locales.')) return;
  songs = JSON.parse(JSON.stringify(DEFAULT_SONGS));
  saveSongs(songs);
  renderAdmin();
  showMsg('↺ Ejemplos restaurados.');
}

renderAdmin();
