'use strict';
(() => {
  const slides = Object.freeze([
    {src:'presentation-01.mp4', poster:'presentation-01.webp'},
    {src:'presentation-02.mp4', poster:'presentation-02.webp'}
  ]);
  const media = document.querySelector('#showcase-media');
  const home = document.querySelector('#home-view');
  const toggle = document.querySelector('#motion-toggle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const videos = [];
  let current = 0, paused = motion.matches, started = false;
  let watchdog, retry, lastTime = 0, lastProgress = 0;
  const eligible = () => document.body.dataset.age === 'accepted' && !home.hidden && !document.hidden;
  const playing = () => eligible() && !paused;
  const active = () => videos[current];

  function updateToggle() {
    const key = paused ? 'motionPlay' : 'motionPause';
    toggle.dataset.t = key;
    toggle.textContent = TRANSLATIONS[document.documentElement.lang][key];
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.hidden = home.hidden;
  }
  function clearTimers() {
    clearTimeout(watchdog); clearTimeout(retry);
  }
  function monitor() {
    clearTimeout(watchdog);
    if (!playing() || !started) return;
    const node = active();
    if (node.currentTime > lastTime + .05) {
      lastTime = node.currentTime;
      lastProgress = performance.now();
    }
    // A stalled or blocked video is retried, not replaced by an endless blank slide.
    if (performance.now() - lastProgress > 14000) { advance(); return; }
    watchdog = setTimeout(monitor, 2000);
  }
  function playCurrent() {
    clearTimers();
    if (!started) return;
    const node = active();
    if (!playing()) { node.pause(); return; }
    lastTime = node.currentTime;
    lastProgress = performance.now();
    const result = node.play();
    if (result) result.catch(() => {
      if (active() !== node || !playing()) return;
      retry = setTimeout(() => {
        if (active() !== node || !playing()) return;
        node.play().catch(() => {});
      }, 1500);
    });
    monitor();
  }
  function advance() {
    if (!started || !playing()) return;
    clearTimers();
    const old = active();
    old.pause();
    current = (current + 1) % videos.length;
    const next = active();
    if (next.error) next.load();
    try { next.currentTime = 0; } catch {}
    next.classList.add('current');
    old.classList.remove('current');
    playCurrent();
  }
  function start() {
    if (started || !eligible()) return;
    started = true;
    slides.forEach((slide, index) => {
      const node = document.createElement('video');
      node.className = 'showcase-slide';
      node.muted = true; node.defaultMuted = true; node.volume = 0;
      node.playsInline = true; node.setAttribute('muted',''); node.setAttribute('playsinline','');
      node.preload = index === 0 || !motion.matches ? 'auto' : 'metadata';
      node.poster = slide.poster;
      node.addEventListener('ended', () => { if (node === active()) advance(); });
      node.addEventListener('error', () => {
        if (node === active() && playing()) {
          clearTimeout(retry);
          retry = setTimeout(() => { if (node === active()) advance(); }, 1500);
        }
      });
      node.src = slide.src;
      videos.push(node);
      media.append(node);
    });
    active().classList.add('current');
    playCurrent();
  }
  function sync() {
    updateToggle();
    if (!started && eligible()) start();
    else if (started) playCurrent();
  }
  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  document.addEventListener('age:accepted', sync);
  document.addEventListener('showcase:render', sync);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', event => { if (event.matches) paused = true; sync(); });
  sync();
})();
