'use strict';
(() => {
  const media = document.querySelector('#showcase-media');
  const home = document.querySelector('#home-view');
  const toggle = document.querySelector('#motion-toggle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const video = document.createElement('video');
  video.className = 'showcase-slide current';
  video.muted = true; video.defaultMuted = true; video.volume = 0;
  video.playsInline = true; video.loop = true;
  video.setAttribute('muted',''); video.setAttribute('playsinline','');
  video.setAttribute('loop',''); video.preload = 'auto';
  video.poster = 'presentation-01.webp';
  video.src = 'presentation-loop.mp4';
  media.append(video);
  let paused = motion.matches, timer, lastTime = 0, lastProgress = 0, lastReload = 0;
  const eligible = () => document.body.dataset.age === 'accepted' && !home.hidden && !document.hidden;
  const playing = () => eligible() && !paused;
  function updateToggle() {
    const key = paused ? 'motionPlay' : 'motionPause';
    toggle.dataset.t = key;
    toggle.textContent = TRANSLATIONS[document.documentElement.lang][key];
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.hidden = home.hidden;
  }
  function tryPlay() {
    if (!playing()) return;
    video.muted = true;
    const result = video.play();
    if (result) result.catch(() => {});
  }
  function monitor() {
    clearTimeout(timer);
    if (!playing()) return;
    const now = performance.now();
    // The time moves backwards on a natural loop; that is also progress.
    if (Math.abs(video.currentTime - lastTime) > .05) {
      lastTime = video.currentTime;
      lastProgress = now;
    }
    if (video.ended) {
      try { video.currentTime = 0; } catch {}
      tryPlay();
    } else if (video.paused) {
      tryPlay();
    }
    if ((video.error || now - lastProgress > 15000) && now - lastReload > 15000) {
      lastReload = now;
      lastProgress = now;
      video.load();
      tryPlay();
    }
    timer = setTimeout(monitor, 2000);
  }
  function sync() {
    updateToggle();
    clearTimeout(timer);
    if (!playing()) {
      video.pause();
      return;
    }
    lastTime = video.currentTime;
    lastProgress = performance.now();
    tryPlay();
    monitor();
  }
  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  document.addEventListener('age:accepted', () => {
    try { video.currentTime = 0; } catch {}
    sync(); // synchronous user gesture for iOS
  });
  document.addEventListener('age:locked', sync);
  document.addEventListener('age:declined', sync);
  document.addEventListener('showcase:render', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  video.addEventListener('canplay', () => { if (playing() && video.paused) tryPlay(); });
  video.addEventListener('ended', () => {
    if (!playing()) return;
    try { video.currentTime = 0; } catch {}
    tryPlay();
  });
  const retryGesture = () => { if (playing() && video.paused) tryPlay(); };
  document.addEventListener('pointerdown', retryGesture, {passive:true});
  document.addEventListener('keydown', retryGesture);
  motion.addEventListener('change', e => { if (e.matches) paused = true; sync(); });
  sync();
})();
