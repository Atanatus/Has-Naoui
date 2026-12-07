'use strict';
(() => {
  const slides = Object.freeze([
    {type:'scene', duration:6500},
    {type:'video', src:'presentation-01.mp4', poster:'presentation-01.webp', duration:10000},
    {type:'video', src:'presentation-02.mp4', poster:'presentation-02.webp', duration:10000},
    {type:'image', src:'california-market.webp', duration:6500}
  ]);
  const media = document.querySelector('#showcase-media');
  const home = document.querySelector('#home-view');
  const counter = document.querySelector('#slide-counter');
  const toggle = document.querySelector('#slide-toggle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, paused = motion.matches, timer, revision = 0;
  let active = null, loading = false;
  const pad = number => String(number).padStart(2, '0');
  const playing = () => !paused && !home.hidden && !document.hidden;
  function updateToggle() {
    toggle.dataset.tAria = paused ? 'play' : 'pause';
    toggle.setAttribute('aria-label', TRANSLATIONS[document.documentElement.lang][toggle.dataset.tAria]);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? '▶' : 'Ⅱ';
  }
  function schedule() {
    clearTimeout(timer);
    if (!playing()) {
      if (active instanceof HTMLVideoElement) active.pause();
      return;
    }
    if (loading) return;
    const node = active;
    const item = slides[current];
    if (node instanceof HTMLVideoElement) {
      if (node.ended) { show(current + 1); return; }
      const remaining = Math.max(0, (node.duration - node.currentTime) * 1000);
      // The ended event drives rotation; this watchdog handles stalled decoding.
      timer = setTimeout(() => show(current + 1), (Number.isFinite(remaining) ? remaining : item.duration) + 4000);
      node.play().catch(() => {
        if (node !== active || !playing() || loading) return;
        clearTimeout(timer);
        timer = setTimeout(() => show(current + 1), item.duration);
      });
    } else {
      timer = setTimeout(() => show(current + 1), item.duration);
    }
  }
  function retire(node) {
    if (!node) return;
    if (node instanceof HTMLVideoElement) node.pause();
    node.classList.remove('current');
    setTimeout(() => {
      if (node instanceof HTMLVideoElement) { node.removeAttribute('src'); node.load(); }
      node.remove();
    }, 850);
  }
  function activate(node, index) {
    const old = active;
    active = node; current = index; loading = false;
    if (node) {
      media.append(node);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (node === active) node.classList.add('current');
        retire(old);
      }));
    } else retire(old);
    counter.textContent = pad(current + 1) + ' / ' + pad(slides.length);
    schedule();
  }
  function show(index) {
    clearTimeout(timer);
    const token = ++revision;
    index = (index + slides.length) % slides.length;
    if (index === current && !loading) { schedule(); return; }
    const item = slides[index];
    loading = true;
    if (active instanceof HTMLVideoElement) active.pause();
    if (item.type === 'scene') { activate(null, index); return; }

    let node = document.createElement(item.type === 'video' ? 'video' : 'img');
    node.className = 'showcase-slide';
    let timeout;
    let settled = false;
    const ready = () => {
      if (settled) return;
      settled = true; clearTimeout(timeout);
      if (token !== revision) { if(node instanceof HTMLVideoElement){node.removeAttribute('src');node.load();} return; }
      activate(node, index);
    };
    const fail = () => {
      if (settled) return;
      if (node instanceof HTMLVideoElement && item.poster) {
        node.removeAttribute('src'); node.load();
        node = document.createElement('img');
        node.className = 'showcase-slide'; node.alt = '';
        node.src = item.poster;
        ready();
      } else {
        settled = true; clearTimeout(timeout);
        if (token === revision) activate(null, index);
      }
    };
    if (node instanceof HTMLVideoElement) {
      node.defaultMuted = true; node.muted = true; node.volume = 0;
      node.setAttribute('muted', ''); node.playsInline = true;
      node.preload = 'auto'; node.poster = item.poster;
      node.addEventListener('ended', () => {
        if (node === active && playing() && !loading) show(current + 1);
      });
    } else { node.alt = ''; node.decoding = 'async'; }
    node.addEventListener(item.type === 'video' ? 'loadeddata' : 'load', ready, {once:true});
    node.addEventListener('error', fail, {once:true});
    timeout = setTimeout(fail, 12000);
    node.src = item.src;
    if (node instanceof HTMLVideoElement) node.load();
  }
  document.querySelector('#slide-prev').addEventListener('click', () => show(current - 1));
  document.querySelector('#slide-next').addEventListener('click', () => show(current + 1));
  toggle.addEventListener('click', () => { paused = !paused; updateToggle(); schedule(); });
  document.addEventListener('showcase:render', () => { updateToggle(); schedule(); });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', event => { if(event.matches){paused=true;updateToggle();schedule();} });
  updateToggle(); schedule();
})();
