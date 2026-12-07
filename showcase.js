'use strict';
(() => {
  // Only owned or cleared assets belong in this manifest. Video entries use
  // {type:'video',src:'file.mp4',poster:'file.webp',duration:9000}.
  const slides = Object.freeze([
    {type:'scene', duration:6500},
    {type:'image', src:'california-market.webp', duration:6500}
  ]);
  const media = document.querySelector('#showcase-media');
  const home = document.querySelector('#home-view');
  const counter = document.querySelector('#slide-counter');
  const toggle = document.querySelector('#slide-toggle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, paused = motion.matches, timer, revision = 0;
  let active = null;
  const pad = number => String(number).padStart(2, '0');
  function updateToggle() {
    toggle.dataset.tAria = paused ? 'play' : 'pause';
    toggle.setAttribute('aria-label', TRANSLATIONS[document.documentElement.lang][toggle.dataset.tAria]);
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? '▶' : 'Ⅱ';
  }
  function schedule() {
    clearTimeout(timer);
    const playing = !paused && !home.hidden && !document.hidden;
    if (active instanceof HTMLVideoElement) {
      if (playing) active.play().catch(() => {}); else active.pause();
    }
    if (playing) timer = setTimeout(() => show(current + 1), slides[current].duration);
  }
  function show(index) {
    clearTimeout(timer);
    const token = ++revision;
    index = (index + slides.length) % slides.length;
    if (index === current) { schedule(); return; }
    const item = slides[index];
    if (item.type === 'scene') {
      const old = active;
      if (old instanceof HTMLVideoElement) old.pause();
      active = null;
      current = index;
      if (old) {
        old.classList.remove('current');
        setTimeout(() => old.remove(), 850);
      }
      counter.textContent = pad(current + 1) + ' / ' + pad(slides.length);
      schedule();
      return;
    }
    const node = document.createElement(item.type === 'video' ? 'video' : 'img');
    node.className = 'showcase-slide';
    if (item.type === 'video') {
      node.muted = true; node.playsInline = true; node.loop = true;
      node.preload = 'auto'; node.poster = item.poster || '';
    } else { node.alt = ''; node.decoding = 'async'; }
    const ready = () => {
      if (token !== revision) { node.remove(); return; }
      const old = active;
      if (old instanceof HTMLVideoElement) old.pause();
      active = node; current = index;
      media.append(node);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (node !== active) return;
        node.classList.add('current');
        if (old) { old.classList.remove('current'); setTimeout(() => old.remove(), 850); }
      }));
      counter.textContent = pad(current + 1) + ' / ' + pad(slides.length);
      schedule();
    };
    node.addEventListener(item.type === 'video' ? 'loadeddata' : 'load', ready, {once:true});
    node.addEventListener('error', () => {if(token===revision) schedule();}, {once:true});
    node.src = item.src;
    if (item.type === 'video') node.load();
  }
  document.querySelector('#slide-prev').addEventListener('click', () => show(current - 1));
  document.querySelector('#slide-next').addEventListener('click', () => show(current + 1));
  toggle.addEventListener('click', () => { paused = !paused; updateToggle(); schedule(); });
  document.addEventListener('showcase:render', () => { updateToggle(); schedule(); });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', event => { if(event.matches){paused=true;updateToggle();schedule();} });
  updateToggle(); schedule();
})();
