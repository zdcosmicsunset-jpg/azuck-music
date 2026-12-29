// AZUCK — Player + Songs Logic
// Canciones reales de Azuck (canal @azucklm)
const DEFAULT_SONGS = [
  { id:1, title:"Vista al Mar", artist:"Azuck", genre:"Trap", duration:"3:12", cover:"assets/covers/vista-al-mar.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-1.mp3", spotify:"https://open.spotify.com/search/Azuck%20Vista%20al%20Mar", apple:"https://music.apple.com/search?term=Azuck%20Vista%20al%20Mar", youtube:"https://www.youtube.com/watch?v=eN1-tyxVybc", soundcloud:"https://soundcloud.com/search?q=Azuck%20Vista%20al%20Mar" },
  { id:2, title:"Que el Ego Me Suban", artist:"Azuck", genre:"Trap", duration:"3:05", cover:"assets/covers/que-el-ego-me-suban.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-2.mp3", spotify:"https://open.spotify.com/search/Azuck%20Que%20el%20Ego%20Me%20Suban", apple:"https://music.apple.com/search?term=Azuck%20Que%20el%20Ego%20Me%20Suban", youtube:"https://www.youtube.com/watch?v=EgEZRTyGpBw", soundcloud:"https://soundcloud.com/search?q=Azuck%20Que%20el%20Ego" },
  { id:3, title:"BASKETBARS", artist:"Azuck", genre:"Trap", duration:"2:48", cover:"assets/covers/basketbars.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-3.mp3", spotify:"https://open.spotify.com/search/Azuck%20Basketbars", apple:"https://music.apple.com/search?term=Azuck%20Basketbars", youtube:"https://www.youtube.com/watch?v=QBUVTeNgFMU", soundcloud:"https://soundcloud.com/search?q=Azuck%20Basketbars" },
  { id:4, title:"BROLY", artist:"Azuck", genre:"Trap", duration:"3:22", cover:"assets/covers/broly.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-4.mp3", spotify:"https://open.spotify.com/search/Azuck%20Broly", apple:"https://music.apple.com/search?term=Azuck%20Broly", youtube:"https://www.youtube.com/watch?v=moQkNHm270Q", soundcloud:"https://soundcloud.com/search?q=Azuck%20Broly" },
  { id:5, title:"OTRO TRAP MÁS", artist:"Azuck ft. K9", genre:"Trap", duration:"3:18", cover:"assets/covers/otro-trap-mas.jpg", audio:"https://www.soundhelix.com/examples/soundhelix-songs-5.mp3", spotify:"https://open.spotify.com/search/Azuck%20Otro%20Trap%20Mas", apple:"https://music.apple.com/search?term=Azuck%20Otro%20Trap%20Mas", youtube:"https://www.youtube.com/watch?v=oCW_pHhVCAQ", soundcloud:"https://soundcloud.com/search?q=Azuck%20Otro%20Trap%20Mas" },
];

function getSongs(){
  try{
    const saved = localStorage.getItem('azuck_songs');
    if(saved){ const parsed = JSON.parse(saved); if(Array.isArray(parsed) && parsed.length) return parsed; }
  }catch(e){}
  return DEFAULT_SONGS;
}

let songs = getSongs();
let currentIndex = 0;
let isShuffle = false;
let isRepeat = false;
let currentFilter = 'all';

const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const progressWrap = document.getElementById('progressWrap');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeInput = document.getElementById('volume');
const playerCover = document.getElementById('playerCover');
const playerTitle = document.getElementById('playerTitle');
const playerArtist = document.getElementById('playerArtist');
const songsGrid = document.getElementById('songsGrid');
const emptyMsg = document.getElementById('emptyMsg');
const queuePanel = document.getElementById('queuePanel');
const queueList = document.getElementById('queueList');
const queueBtn = document.getElementById('queueBtn');

function fmtTime(s){
  if(!s || isNaN(s)) return '0:00';
  const m = Math.floor(s/60), sec = Math.floor(s%60);
  return m + ':' + String(sec).padStart(2,'0');
}

function playSVG(){return '<svg width="14" height="16" viewBox="0 0 10 12" fill="currentColor"><path d="M0 0l10 6-10 6V0z"/></svg>';}
function pauseSVG(){return '<svg width="12" height="14" viewBox="0 0 14 16" fill="currentColor"><path d="M3 1h3v14H3V1zm8 0h3v14h-3V1z"/></svg>';}

function renderSongs(){
  const filtered = currentFilter==='all' ? songs : songs.filter(s=>s.genre===currentFilter);
  songsGrid.innerHTML = filtered.map((s,n)=>{
    const idx = songs.indexOf(s);
    const isPlaying = idx===currentIndex && !audio.paused;
    const num = String(n+1).padStart(2,'0');
    return `
    <div class="track ${idx===currentIndex?'playing':''}" data-id="${s.id}" onclick="playSong(${idx})">
      <span class="track-num">${num}</span>
      <div class="track-cover"><img src="${s.cover}" alt="${s.title}" loading="lazy" onerror="this.src='assets/covers/neon-eterno.jpg'"></div>
      <div class="track-main">
        <div class="track-title">
          <strong>${s.title}</strong>
          <span>${s.artist||'Azuck'}</span>
        </div>
        <div class="track-links">
          ${s.spotify?`<a href="${s.spotify}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Spotify</a>`:''}
          ${s.apple?`<a href="${s.apple}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Apple</a>`:''}
          ${s.youtube?`<a href="${s.youtube}" target="_blank" rel="noopener" onclick="event.stopPropagation()">YouTube</a>`:''}
          ${s.soundcloud?`<a href="${s.soundcloud}" target="_blank" rel="noopener" onclick="event.stopPropagation()">SoundCloud</a>`:''}
        </div>
      </div>
      <span class="track-genre">${s.genre||'Urbano'}</span>
      <span class="track-dur">${s.duration||'--:--'}</span>
      <button class="track-play" aria-label="Reproducir ${s.title}">${isPlaying?pauseSVG():playSVG()}</button>
    </div>`;
  }).join('');
  emptyMsg.hidden = filtered.length>0;
  document.getElementById('stat-songs').textContent = songs.length;
  renderQueue();
}

function renderQueue(){
  queueList.innerHTML = songs.map((s,i)=>`
    <div class="queue-item ${i===currentIndex?'active':''}" onclick="playSong(${i})">
      <img src="${s.cover}" alt="">
      <div><strong>${s.title}</strong><span>${s.artist||'Azuck'} · ${s.duration||''}</span></div>
      ${i===currentIndex?'<svg width="12" height="14" viewBox="0 0 10 12" fill="currentColor"><path d="M0 0l10 6-10 6V0z"/></svg>':''}
    </div>`).join('');
}

function loadSong(index, autoplay=true){
  currentIndex = (index + songs.length) % songs.length;
  const s = songs[currentIndex];
  if(!s) return;
  audio.src = s.audio;
  playerCover.src = s.cover;
  playerTitle.textContent = s.title;
  playerArtist.textContent = s.artist || 'Azuck';
  document.title = s.title + ' — Azuck';
  renderSongs();
  if(autoplay) audio.play().catch(()=>{});
}

function playSong(index){
  if(index===currentIndex && audio.src){
    if(audio.paused) audio.play(); else audio.pause();
    updatePlayUI();
    return;
  }
  loadSong(index, true);
}

function updatePlayUI(){
  const playing = !audio.paused;
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  if(playIcon && pauseIcon){
    playIcon.style.display = playing ? 'none' : 'block';
    pauseIcon.style.display = playing ? 'block' : 'none';
  } else {
    playBtn.textContent = playing ? '⏸' : '▶';
  }
  playerCover.classList.toggle('spinning', playing);
  renderSongs();
}

playBtn.addEventListener('click', ()=>{
  if(!audio.src){ loadSong(currentIndex,true); return; }
  audio.paused ? audio.play() : audio.pause();
});
prevBtn.addEventListener('click', ()=> loadSong(currentIndex-1,true));
nextBtn.addEventListener('click', ()=>{
  if(isShuffle){ loadSong(Math.floor(Math.random()*songs.length),true); }
  else loadSong(currentIndex+1,true);
});
shuffleBtn.addEventListener('click', ()=>{ isShuffle=!isShuffle; shuffleBtn.classList.toggle('active',isShuffle); });
repeatBtn.addEventListener('click', ()=>{ isRepeat=!isRepeat; repeatBtn.classList.toggle('active',isRepeat); });

audio.addEventListener('play', updatePlayUI);
audio.addEventListener('pause', updatePlayUI);
audio.addEventListener('ended', ()=>{
  if(isRepeat){ audio.currentTime=0; audio.play(); }
  else if(isShuffle){ loadSong(Math.floor(Math.random()*songs.length),true); }
  else loadSong(currentIndex+1,true);
});
audio.addEventListener('timeupdate', ()=>{
  if(audio.duration){
    progressFill.style.width = (audio.currentTime/audio.duration*100)+'%';
    currentTimeEl.textContent = fmtTime(audio.currentTime);
    durationEl.textContent = fmtTime(audio.duration);
  }
});
audio.addEventListener('loadedmetadata', ()=>{ durationEl.textContent = fmtTime(audio.duration); });
progressWrap.addEventListener('click', (e)=>{
  if(!audio.duration) return;
  const rect = progressWrap.getBoundingClientRect();
  const pct = (e.clientX - rect.left)/rect.width;
  audio.currentTime = pct * audio.duration;
});
volumeInput.addEventListener('input', ()=>{ audio.volume = parseFloat(volumeInput.value); });
audio.volume = 0.8;

queueBtn.addEventListener('click', ()=>{ queuePanel.hidden = !queuePanel.hidden; });

// Filters
document.querySelectorAll('.filter').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderSongs();
  });
});

// Newsletter
const nlForm = document.getElementById('newsletterForm');
if(nlForm) nlForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  const msg = document.getElementById('newsletterMsg');
  try{
    const list = JSON.parse(localStorage.getItem('azuck_newsletter')||'[]');
    list.push({email, date:new Date().toISOString()});
    localStorage.setItem('azuck_newsletter', JSON.stringify(list));
  }catch(err){}
  msg.textContent = '✅ ¡Bienvenido al movimiento, Azuck fan! Revisa tu correo.';
  nlForm.reset();
});

// Visualizer (Web Audio API — fake bars if CORS blocks analyser)
const canvas = document.getElementById('visualizer');
const ctx = canvas.getContext('2d');
let analyser=null, audioCtx=null, dataArray=null;
function initVisualizer(){
  try{
    audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    const source = audioCtx.createMediaElementSource(audio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 64;
    source.connect(analyser);
    analyser.connect(audioCtx.destination);
    dataArray = new Uint8Array(analyser.frequencyBinCount);
  }catch(e){ /* CORS fallback: animated bars */ }
}
function drawVisualizer(){
  requestAnimationFrame(drawVisualizer);
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);
  if(analyser && dataArray){
    analyser.getByteFrequencyData(dataArray);
    const bars = 24;
    const bw = w/bars;
    for(let i=0;i<bars;i++){
      const v = dataArray[i*2]/255;
      const bh = Math.max(3, v*h);
      ctx.fillStyle = i%3===0 ? '#D4FF3F' : 'rgba(255,255,255,.75)';
      ctx.fillRect(i*bw+1, h-bh, bw-2, bh);
    }
  } else {
    // Fallback animated bars when analyser unavailable
    const t = Date.now()/300;
    const bars = 24, bw = w/bars;
    for(let i=0;i<bars;i++){
      const playing = !audio.paused;
      const v = playing ? (Math.sin(t+i*.7)*.5+.5) * (0.4+Math.random()*.6) : .12;
      const bh = Math.max(3, v*h);
      ctx.fillStyle = i%3===0 ? '#D4FF3F' : 'rgba(255,255,255,.75)';
      ctx.fillRect(i*bw+1, h-bh, bw-2, bh);
    }
  }
}
canvas.addEventListener('click', ()=>{ if(audioCtx && audioCtx.state==='suspended') audioCtx.resume(); });
// Inicializa el visualizador al primer click/touch (browsers exigen interacción para AudioContext)
let visualizerInited = false;
function ensureVisualizer(){
  if(visualizerInited) return;
  visualizerInited = true;
  try{
    if(audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }catch(e){}
}
['pointerdown','keydown'].forEach(ev => {
  if(visualizerInited) return;
  const handler = ()=>{ ensureVisualizer(); };
  document.addEventListener(ev, handler, { once:true, passive:true });
});
drawVisualizer();

// Reveal animations (scroll-triggered)
(function initReveals(){
  const els = document.querySelectorAll('.reveal');
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){
    els.forEach(el=>el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },{ threshold:0.12, rootMargin:'0px 0px -8% 0px' });
  els.forEach(el=>io.observe(el));
})();

// Nav scrolled state + burger
(function initNav(){
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if(nav){
    const onScroll = ()=>{ nav.classList.toggle('scrolled', window.scrollY > 20); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive:true });
  }
  if(burger && navLinks){
    burger.addEventListener('click', ()=>{
      burger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a=>{
      a.addEventListener('click', ()=>{ burger.classList.remove('open'); navLinks.classList.remove('open'); });
    });
  }
})();

// Init
loadSong(0,false);
renderSongs();
