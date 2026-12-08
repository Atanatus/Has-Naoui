'use strict';
(() => {
  const home = document.querySelector('#home-view');
  const toggle = document.querySelector('#motion-toggle');
  const video = document.querySelector('#showcase-video');
  const poster = document.querySelector('#showcase-poster');
  const fallback = document.querySelector('#showcase-fallback');
  const videoSrc = 'presentation-compatible.mp4?v=20';
  const fallbackSrc = 'presentation-fallback.gif?v=20';
  let paused = false, mode = 'video', timer = 0, attempt = 0;
  let lastTime = 0, lastProgress = 0, pending = false;
  const eligible = () => document.body.dataset.age === 'accepted' && !home.hidden && !document.hidden;
  const shouldPlay = () => eligible() && !paused;
  const show = element => [poster, video, fallback].forEach(node => node.classList.toggle('current', node === element));

  function updateToggle() {
    const key = paused ? 'motionPlay' : 'motionPause';
    toggle.dataset.t = key;
    toggle.textContent = TRANSLATIONS[document.documentElement.lang][key];
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.hidden = home.hidden;
  }

  function stop() {
    clearTimeout(timer);
    attempt++;
    pending = false;
    video.autoplay = false;
    video.pause();
    fallback.removeAttribute('src');
    show(poster);
  }

  function activateFallback() {
    if (!shouldPlay()) return;
    mode = 'fallback';
    attempt++;
    pending = false;
    clearTimeout(timer);
    video.autoplay = false;
    video.pause();
    // Animated images do not depend on the HTML media autoplay policy.
    if (!fallback.hasAttribute('src')) fallback.src = fallbackSrc;
    if (fallback.complete && fallback.naturalWidth) show(fallback);
  }

  function tryPlay() {
    if (!shouldPlay() || mode !== 'video' || pending) return;
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.autoplay = true;
    if (!video.hasAttribute('src')) {
      video.src = videoSrc;
      video.preload = 'auto';
    }
    const request = ++attempt;
    pending = true;
    try {
      const promise = video.play();
      Promise.resolve(promise).then(() => {
        if (request !== attempt) return;
        pending = false;
        if (shouldPlay() && mode === 'video') show(video);
      }).catch(error => {
        if (request !== attempt) return;
        pending = false;
        if (error.name !== 'AbortError') activateFallback();
      });
    } catch {
      pending = false;
      activateFallback();
    }
  }

  function monitor() {
    clearTimeout(timer);
    if (!shouldPlay() || mode !== 'video') return;
    const now = performance.now();
    if (Math.abs(video.currentTime - lastTime) > 0.04) {
      lastTime = video.currentTime;
      lastProgress = now;
      show(video);
    }
    if (video.error || now - lastProgress > 4500) {
      activateFallback();
      return;
    }
    if (video.ended) {
      video.currentTime = 0;
      tryPlay();
    } else if (video.paused) tryPlay();
    timer = setTimeout(monitor, 500);
  }

  function sync() {
    updateToggle();
    clearTimeout(timer);
    if (!shouldPlay()) {
      stop();
      return;
    }
    if (mode === 'fallback') {
      activateFallback();
      return;
    }
    lastTime = video.currentTime;
    lastProgress = performance.now();
    tryPlay();
    monitor();
  }

  fallback.addEventListener('load', () => {
    if (shouldPlay() && mode === 'fallback') show(fallback);
  });
  fallback.addEventListener('error', () => {
    if (shouldPlay() && mode === 'fallback') show(poster);
  });
  video.addEventListener('playing', () => {
    if (shouldPlay() && mode === 'video') show(video);
  });
  video.addEventListener('error', activateFallback);
  video.addEventListener('ended', () => {
    if (!shouldPlay() || mode !== 'video') return;
    video.currentTime = 0;
    tryPlay();
  });
  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  document.addEventListener('age:accepted', () => {
    paused = false;
    mode = 'video';
    try { video.currentTime = 0; } catch {}
    sync();
  });
  document.addEventListener('age:locked', sync);
  document.addEventListener('age:declined', sync);
  document.addEventListener('showcase:render', sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  sync();
})();
