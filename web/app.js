(() => {
  'use strict';
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ *
   *  Colores de la bomba (también son los "temas" del hero)
   * ------------------------------------------------------------------ */
  const COLORS = [
    { name: 'Seokjin',  word: 'SEOKJIN',  line: 'rojo · rosa intenso',        glow: '#FF4468', bg1: '#FFD6DE', bg2: '#FF7792', ink: '#4A0A1C' },
    { name: 'Namjoon',  word: 'NAMJOON',  line: 'morado · magenta',           glow: '#A855F7', bg1: '#EBD6FF', bg2: '#B07BEF', ink: '#2A0F4A' },
    { name: 'Jungkook', word: 'JUNGKOOK', line: 'azul',                       glow: '#3B7BFF', bg1: '#D3E2FF', bg2: '#6C97F4', ink: '#0F2350' },
    { name: 'Taehyung', word: 'TAEHYUNG', line: 'celeste · turquesa',         glow: '#36D3E6', bg1: '#D4F7FB', bg2: '#69D2E2', ink: '#07404A' },
    { name: 'Jimin',    word: 'JIMIN',    line: 'amarillo con toque verde',   glow: '#DDEB35', bg1: '#F8FCC8', bg2: '#D6E55F', ink: '#3A4207' },
    { name: 'Hoseok',   word: 'HOSEOK',   line: 'verde menta',                glow: '#6FF0B4', bg1: '#D9FCEA', bg2: '#8BE3BA', ink: '#0C4A31' },
    { name: 'Yoongi',   word: 'YOONGI',   line: 'rosa claro · pastel',        glow: '#FFB3CF', bg1: '#FFF1F6', bg2: '#FFC6DB', ink: '#5A1E3A' }
  ];

  const state = { color: 0, mode: 'fija', shake: false, music: false, vib: false, bpm: 0, bt: false, stage: false, heroOn: true };
  const hero = $('#hero'), heroBg = $('#heroBg'), bombWrap = $('#bombWrap'), stage = $('#stage');
  const toastEl = $('#toast');
  let toastTimer;
  const toast = (msg, ms = 2600) => {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
  };

  /* ------------------------------------------------------------------ *
   *  Texto gigante del hero
   * ------------------------------------------------------------------ */
  const giant = $('#giant');
  function setGiant(word) {
    giant.innerHTML = [...word].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
    giant.style.fontSize = '100px';
    const target = innerWidth * (innerWidth >= 900 ? 0.62 : 1.04);
    const w = giant.scrollWidth || 1;
    giant.style.fontSize = Math.min(100 * target / w, innerHeight * 0.55) + 'px';
  }

  /* ------------------------------------------------------------------ *
   *  Temas
   * ------------------------------------------------------------------ */
  const swatches = $('#swatches');
  COLORS.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = 'sw'; b.style.setProperty('--c', c.glow); b.setAttribute('role', 'listitem');
    b.setAttribute('aria-label', c.name); b.title = c.name;
    b.addEventListener('click', e => setColor(i, { x: e.clientX, y: e.clientY }));
    swatches.appendChild(b);
  });

  function paintStatic(c) {
    hero.style.setProperty('--ink', c.ink);
    hero.style.setProperty('--bg1', c.bg1);
    hero.style.setProperty('--bg2', c.bg2);
    hero.dataset.ink = c.ink;
    document.documentElement.style.setProperty('--prog', c.glow);
    document.querySelector('meta[name=theme-color]').content = c.bg1;
    if (state.heroOn) document.documentElement.style.setProperty('--head', c.ink);
  }

  function setColor(i, point, silent) {
    i = (i + COLORS.length) % COLORS.length;
    const c = COLORS[i], first = state.color === i && silent;
    state.color = i;
    if (!state.bt) { bombWrap.style.setProperty('--glow', c.glow); stage.style.setProperty('--glow', c.glow); }
    $$('.sw').forEach((b, k) => b.setAttribute('aria-current', k === i));
    $('#idx').textContent = String(i + 1).padStart(2, '0');
    $('#total').textContent = String(COLORS.length).padStart(2, '0');
    const name = $('#colorName');
    name.textContent = c.name; name.classList.remove('swap'); void name.offsetWidth; name.classList.add('swap');
    $('#colorLine').textContent = c.line;
    setGiant(c.word);
    if (state.stage) { const h = $('#stageHint'); h.textContent = c.name; h.style.opacity = 1; clearTimeout(h._t); h._t = setTimeout(() => (h.style.opacity = 0), 1600); }
    hero.style.setProperty('--ink', c.ink);
    document.documentElement.style.setProperty('--prog', c.glow);
    if (state.heroOn) document.documentElement.style.setProperty('--head', c.ink);
    document.querySelector('meta[name=theme-color]').content = c.bg1;

    if (point && !reduce && !silent && state.heroOn && !state.stage) {
      const wash = document.createElement('div');
      wash.className = 'wash';
      wash.style.background = `linear-gradient(165deg, ${c.bg1}, ${c.bg2})`;
      hero.insertBefore(wash, hero.children[1]);
      const rect = hero.getBoundingClientRect();
      const x = point.x - rect.left, y = point.y - rect.top;
      const r = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
      const a = wash.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 850, easing: 'cubic-bezier(.7,0,.2,1)' }
      );
      a.onfinish = () => { hero.style.setProperty('--bg1', c.bg1); hero.style.setProperty('--bg2', c.bg2); wash.remove(); };
    } else {
      hero.style.setProperty('--bg1', c.bg1); hero.style.setProperty('--bg2', c.bg2);
    }
    return first;
  }
  const nextColor = point => setColor(state.color + 1, point);

  /* ------------------------------------------------------------------ *
   *  Modos de luz
   * ------------------------------------------------------------------ */
  function setMode(m) {
    state.mode = m;
    $$('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
    if (m !== 'flash') { state.bpm = 0; $('#tempoLabel').textContent = 'Tempo'; }
    cycleAt = performance.now();
  }
  $$('[data-mode]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); setMode(b.dataset.mode); }));

  /* ------------------------------------------------------------------ *
   *  Música (micrófono) · sacudir · tempo · vibración · bluetooth
   * ------------------------------------------------------------------ */
  let actx, analyser, freq, micStream, avg = 0, lastBeat = 0, pulse = 0, cycleAt = 0;

  async function startMusic() {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      actx = new (window.AudioContext || window.webkitAudioContext)();
      const src = actx.createMediaStreamSource(micStream);
      analyser = actx.createAnalyser(); analyser.fftSize = 1024; analyser.smoothingTimeConstant = 0.55;
      freq = new Uint8Array(analyser.frequencyBinCount); src.connect(analyser);
      state.music = true; setPressed('#tMusic', true);
      toast('Escuchando… pon tu música en el parlante 🎧❌');
    } catch (e) {
      state.music = false; setPressed('#tMusic', false);
      toast('Necesito permiso del micrófono para escuchar tu música.');
    }
  }
  function stopMusic() {
    state.music = false; setPressed('#tMusic', false);
    micStream && micStream.getTracks().forEach(t => t.stop()); actx && actx.close(); micStream = actx = analyser = null;
  }
  function setPressed(sel, v) { $(sel).setAttribute('aria-pressed', String(v)); }

  $('#tMusic').addEventListener('click', () => (state.music ? stopMusic() : startMusic()));

  let lastShake = 0, prevAcc = null;
  function onMotion(e) {
    const a = e.accelerationIncludingGravity; if (!a || a.x == null) return;
    if (prevAcc) {
      const d = Math.abs(a.x - prevAcc.x) + Math.abs(a.y - prevAcc.y) + Math.abs(a.z - prevAcc.z);
      const now = performance.now();
      if (d > 26 && now - lastShake > 650) { lastShake = now; nextColor(); navigator.vibrate && navigator.vibrate(25); }
    }
    prevAcc = { x: a.x, y: a.y, z: a.z };
  }
  async function setShake(on) {
    if (on) {
      try {
        if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
          const r = await DeviceMotionEvent.requestPermission();
          if (r !== 'granted') throw 0;
        }
        if (!('DeviceMotionEvent' in window)) throw 0;
        window.addEventListener('devicemotion', onMotion);
        state.shake = true; toast('Agita tu celular para cambiar de color ✨');
      } catch (e) { state.shake = false; toast('Este celular no permite el sensor de movimiento.'); }
    } else { window.removeEventListener('devicemotion', onMotion); state.shake = false; prevAcc = null; }
    setPressed('#tShake', state.shake);
  }
  $('#tShake').addEventListener('click', () => setShake(!state.shake));

  $('#tVib').addEventListener('click', () => {
    if (!navigator.vibrate) { toast('Tu navegador no permite vibración.'); return; }
    state.vib = !state.vib; setPressed('#tVib', state.vib); if (state.vib) navigator.vibrate(40);
  });

  let taps = [];
  $('#tTempo').addEventListener('click', () => {
    const now = performance.now();
    taps = taps.filter(t => now - t < 2500); taps.push(now);
    if (taps.length >= 3) {
      const gaps = taps.slice(1).map((t, i) => t - taps[i]);
      state.bpm = clamp(60000 / (gaps.reduce((a, b) => a + b) / gaps.length), 50, 200);
      $('#tempoLabel').textContent = Math.round(state.bpm) + ' BPM';
      $$('[data-mode]').forEach(b => b.classList.toggle('on', b.dataset.mode === 'flash'));
      state.mode = 'flash';
    } else toast('Sigue tocando al ritmo de la canción…', 1400);
  });

  let btOverride = false;
  $('#tBt').addEventListener('click', () => {
    if (state.bt) return;
    state.bt = true; btOverride = true;
    const blue = '#3B6CFF';
    bombWrap.style.setProperty('--glow', blue); stage.style.setProperty('--glow', blue);
    $('#tBt').classList.add('busy'); toast('Buscando tu bomba… (simulado)', 2400);
    setTimeout(() => toast('Conectada ✓ ya estás sincronizada 💜', 2200), 2600);
    setTimeout(() => {
      state.bt = false; btOverride = false; $('#tBt').classList.remove('busy');
      const c = COLORS[state.color];
      bombWrap.style.setProperty('--glow', c.glow); stage.style.setProperty('--glow', c.glow);
    }, 4400);
  });

  /* ------------------------------------------------------------------ *
   *  Bucle de intensidad (la "luz")
   * ------------------------------------------------------------------ */
  let last = performance.now();
  function frame(t) {
    const dt = Math.min(0.1, (t - last) / 1000); last = t;
    pulse = Math.max(0, pulse - dt * 3.4);

    if (state.music && analyser) {
      analyser.getByteFrequencyData(freq);
      let low = 0; for (let i = 1; i <= 9; i++) low += freq[i]; low /= 9;
      avg = avg * 0.94 + low * 0.06;
      if (low > avg * 1.16 + 8 && low > 62 && t - lastBeat > 230) {
        lastBeat = t; pulse = 1;
        if (state.vib && navigator.vibrate) navigator.vibrate(18);
        if (state.mode === 'ciclo') nextColor();
      }
    }

    if (state.heroOn || state.stage) {
      let L = 1;
      if (btOverride) L = (t % 520) < 260 ? 1 : 0.1;
      else if (state.music && analyser) L = 0.2 + 0.8 * pulse;
      else if (state.mode === 'suave') L = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t / 1000 * 2.1));
      else if (state.mode === 'flash') { const hz = state.bpm ? state.bpm / 60 : 4; L = ((t / 1000 * hz) % 1) < 0.5 ? 1 : 0.05; }
      else if (state.mode === 'ciclo' && !state.music && t - cycleAt > 1500) { cycleAt = t; nextColor(); }
      const v = L.toFixed(3);
      bombWrap.style.setProperty('--lvl', v);
      if (state.stage) stage.style.setProperty('--lvl', v);
    }
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------ *
   *  Pantalla completa (la luz)
   * ------------------------------------------------------------------ */
  let wake = null;
  async function openStage() {
    state.stage = true; stage.hidden = false; document.body.classList.add('locked');
    lenis && lenis.stop();
    history.pushState({ stage: 1 }, '');
    try { await stage.requestFullscreen({ navigationUI: 'hide' }); } catch (e) {}
    try { wake = await navigator.wakeLock.request('screen'); } catch (e) {}
    const h = $('#stageHint'); h.textContent = 'Toca para cambiar de color'; h.style.opacity = 1; clearTimeout(h._t); h._t = setTimeout(() => (h.style.opacity = 0), 3600);
  }
  function closeStage(fromPop) {
    if (!state.stage) return;
    state.stage = false; stage.hidden = true; document.body.classList.remove('locked');
    lenis && lenis.start();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    wake && wake.release().catch(() => {}); wake = null;
    if (!fromPop && history.state && history.state.stage) history.back();
  }
  $('#goLight').addEventListener('click', openStage);
  $('#stageClose').addEventListener('click', e => { e.stopPropagation(); closeStage(); });
  addEventListener('popstate', () => closeStage(true));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && state.stage) closeStage(); });
  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'visible' && state.stage) { try { wake = await navigator.wakeLock.request('screen'); } catch (e) {} }
  });
  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('.stage-bar')) return;
    const r = document.createElement('div'); r.className = 'ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    stage.appendChild(r); setTimeout(() => r.remove(), 750);
    nextColor();
  });
  // toque rápido en el hero = siguiente color (como el botón de la vara)
  bombWrap.addEventListener('click', e => nextColor({ x: e.clientX, y: e.clientY }));

  /* ------------------------------------------------------------------ *
   *  Marquesina
   * ------------------------------------------------------------------ */
  (function marquee() {
    const words = ['Army Bomb', ...S.universes.map(u => u.title), 'Borahae'];
    const one = words.map(w => `<span>${w}</span><i>✦</i>`).join('');
    $('#marquee').innerHTML = one + one + one + one;
  })();

  /* ------------------------------------------------------------------ *
   *  Universos: tarjetas apiladas
   * ------------------------------------------------------------------ */
  const wrap = $('#universeStack');
  S.universes.forEach((u, i) => {
    const card = document.createElement('article');
    card.className = 'u-card'; card.id = u.id; card.dataset.ink = u.ink;
    card.style.cssText = `--u1:${u.bg1};--u2:${u.bg2};--uink:${u.ink};--uacc:${u.accent};--ucap:${u.capInk || u.ink};z-index:${i + 1}`;
    // Un universo puede traer `players` (una pila de fotos por jugadora, con su nickname en el marco)
    let stacks;
    if (u.players) {
      stacks = `<div class="players">${u.players.map(p => `<div class="photos">${p.photos.map((src, k) =>
        `<div class="ph" data-k="${k}"><img src="${src}" alt="${p.name} · ${p.agent}" loading="lazy" draggable="false"><span class="cap">${p.name}</span></div>`
      ).join('')}</div>`).join('')}</div>`;
    } else {
      const n = Math.max(3, Math.min(5, u.photos.length || 3));
      const photos = Array.from({ length: n }, (_, k) => {
        const item = u.photos[k];
        const src = item && (item.src || item);
        const pos = item && item.pos ? ` style="object-position:${item.pos}"` : ''; // encuadre: "x% y%"
        const img = `<img src="${src}" alt="${u.title}" loading="lazy" draggable="false"`;
        const inner = src
          ? (item.fit === 'contain'
              ? `<div class="imwrap" style="background-image:url('${src}')">${img} style="object-fit:contain"></div>` // foto apaisada completa
              : `${img}${pos}>`)
          : `<div class="fill"><div>${u.mark}<small>${k === 0 ? 'tu foto aquí' : u.title}</small></div></div>`;
        return `<div class="ph" data-k="${k}">${inner}</div>`;
      }).join('');
      stacks = `<div class="photos">${photos}</div>`;
    }
    card.innerHTML = `
      <div class="u-giant" aria-hidden="true">${u.giant}</div>
      <div class="u-num">${String(i + 1).padStart(2, '0')} / ${String(S.universes.length).padStart(2, '0')}</div>
      <div class="u-kanji" aria-hidden="true">${u.kanji}</div>
      ${stacks}
      <div class="u-copy">
        <h3>${u.title}</h3>
        <p>${u.tagline}</p>
        <div class="chips">${u.chips.map(c => `<span>${c}</span>`).join('')}</div>
      </div>`;
    wrap.appendChild(card);
    $$('.photos', card).forEach(initStack);
  });

  function initStack(box) {
    let order = $$('.ph', box);
    const layout = () => order.forEach((p, k) => {
      const n = order.length - 1 - k; // 0 = al frente
      p.style.zIndex = String(order.length - n);
      p.style.setProperty('--r', (n === 0 ? 0 : (n % 2 ? 1 : -1) * (3 + n * 2.2)) + 'deg');
      p.style.setProperty('--x', (n === 0 ? 0 : (n % 2 ? 1 : -1) * n * 7) + 'px');
      p.style.setProperty('--y', n * 9 + 'px');
      p.style.setProperty('--s', 1 - n * 0.035);
    });
    // order: el último del array está al frente
    order.reverse(); layout();
    const flip = () => {
      const top = order[order.length - 1];
      top.classList.add('gone');
      setTimeout(() => { order.pop(); order.unshift(top); top.classList.remove('gone'); layout(); }, 520);
    };
    let sx = 0, moved = false;
    box.addEventListener('pointerdown', e => { sx = e.clientX; moved = false; });
    box.addEventListener('pointerup', e => { if (Math.abs(e.clientX - sx) > 36 || Math.abs(e.clientX - sx) < 6) flip(); });
  }

  const cards = $$('.u-card');
  const header = $('#top');
  function onScroll() {
    const vh = innerHeight, wr = wrap.getBoundingClientRect();
    const prog = $('#progress');
    const max = document.documentElement.scrollHeight - vh;
    prog.style.transform = `scaleX(${clamp(scrollY / max, 0, 1)})`;
    cards.forEach((card, i) => {
      const y = -wr.top / vh - i; // -1 entrando · 0 activa · 1 cubierta
      if (y > -0.9 && !card.classList.contains('live')) card.classList.add('live');
      const g = $('.u-giant', card);
      g.style.transform = `translate(calc(-50% + ${clamp(y, -1.2, 1.2) * -16}vw), -50%)`;
      const cover = clamp(y, 0, 1);
      card.style.transform = cover > 0 ? `scale(${1 - cover * 0.07})` : '';
      card.style.filter = cover > 0 ? `brightness(${1 - cover * 0.28})` : '';
    });
  }

  /* color del encabezado según la sección visible */
  const sections = [hero, ...cards, $('#musica'), $('#tulipanes'), $('.foot')];
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        const ink = e.target.dataset.ink || '#4a1630';
        document.documentElement.style.setProperty('--head', ink);
        if (e.target === hero) state.heroOn = true;
      }
      if (e.target === hero) state.heroOn = e.isIntersecting;
    });
  }, { rootMargin: '-2% 0px -96% 0px' });
  sections.forEach(s => io.observe(s));
  new IntersectionObserver(es => es.forEach(e => { if (e.target === hero) state.heroOn = e.isIntersecting; }), { threshold: 0 }).observe(hero);
  // el "head" del hero depende del tema activo
  hero.dataset.ink = COLORS[0].ink;

  /* ------------------------------------------------------------------ *
   *  Playlists
   * ------------------------------------------------------------------ */
  const pls = $('#playlists');
  S.playlists.forEach((p, i) => {
    const a = document.createElement(p.url ? 'a' : 'div');
    a.className = 'pl' + (p.url ? '' : ' soon'); a.style.cssText = `--a:${p.colors[0]};--b:${p.colors[1]};--i:${i}`;
    if (p.url) { a.href = p.url; a.target = '_blank'; a.rel = 'noopener'; }
    a.innerHTML = `<div class="disc"></div><div><h3>${p.title}</h3><p>${p.note}</p><span class="go">${p.url ? 'Abrir en Spotify ↗' : 'Pronto'}</span></div>`;
    pls.appendChild(a);
  });
  const revealIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { threshold: 0.2 });
  $$('.pl').forEach(el => revealIO.observe(el));

  /* ------------------------------------------------------------------ *
   *  Video de tulipanes: solo se reproduce cuando se ve
   * ------------------------------------------------------------------ */
  const vid = $('#tulipVideo');
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { vid.currentTime = 0; vid.play().catch(() => {}); } else vid.pause();
  }), { threshold: 0.45 }).observe(vid);

  /* ------------------------------------------------------------------ *
   *  Instalar como app (PWA)
   * ------------------------------------------------------------------ */
  let deferred;
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); deferred = e; $('#install').hidden = false; $('#installHint').hidden = true;
  });
  $('#install').addEventListener('click', async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $('#install').hidden = true; });
  addEventListener('appinstalled', () => { $('#install').hidden = true; $('#installHint').textContent = '¡Instalada! Búscala en tu pantalla de inicio 💜'; $('#installHint').hidden = false; });
  if (matchMedia('(display-mode: standalone)').matches) { $('#installHint').hidden = true; }

  /* ------------------------------------------------------------------ *
   *  Scroll suave (Lenis) + arranque
   * ------------------------------------------------------------------ */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    lenis.on('scroll', onScroll);
  } else addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { setGiant(COLORS[state.color].word); onScroll(); });

  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href')); if (!t) return;
    e.preventDefault(); lenis ? lenis.scrollTo(t, { duration: 1.6 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  paintStatic(COLORS[0]);
  setColor(0, null, true);
  setMode('fija');
  onScroll();
  requestAnimationFrame(frame);
  if (location.hash) setTimeout(() => { const t = document.querySelector(location.hash); t && (lenis ? lenis.scrollTo(t, { immediate: true }) : t.scrollIntoView()); }, 60);

  const born = performance.now();
  const hide = () => setTimeout(() => $('#loader').classList.add('done'), Math.max(0, 1500 - (performance.now() - born)));
  document.readyState === 'complete' ? hide() : addEventListener('load', hide);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
