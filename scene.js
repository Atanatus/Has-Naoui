// Small transform-only parallax. No permanent animation loop.
'use strict';
(() => {
  const scene = document.querySelector('#scene-image');
  const main = document.querySelector('main');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  let x = 0, y = 0, frame = 0;
  function paint() {
    frame = 0;
    const scroll = Math.min(9, main.scrollTop * .035);
    scene.style.setProperty('--scene-x', motion.matches ? '0px' : x + 'px');
    scene.style.setProperty('--scene-y', motion.matches ? '0px' : (y - scroll) + 'px');
  }
  function queue() { if (!frame) frame = requestAnimationFrame(paint); }
  function reset() { x = 0; y = 0; queue(); }
  window.addEventListener('pointermove', event => {
    if (motion.matches || !pointer.matches || event.pointerType !== 'mouse') return;
    x = (event.clientX / innerWidth - .5) * -24;
    y = (event.clientY / innerHeight - .5) * -16;
    queue();
  }, {passive:true});
  document.documentElement.addEventListener('pointerleave', reset);
  window.addEventListener('blur', reset);
  main.addEventListener('scroll', queue, {passive:true});
  motion.addEventListener('change', reset);
  pointer.addEventListener('change', reset);
})();
