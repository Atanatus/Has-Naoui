'use strict';
(() => {
  const card = document.querySelector('.age-card');
  const button = document.querySelector('#age-motion');
  if (!card || !button) return;
  const labels = {
    es:['Pausar animación','Reanudar animación'],
    en:['Pause animation','Resume animation'],
    fr:['Mettre en pause l’animation','Reprendre l’animation'],
    it:['Metti in pausa animazione','Riprendi animazione'],
    'ar-MA':['إيقاف الحركة مؤقتاً','استئناف الحركة']
  };
  let paused = false;
  function sync() {
    card.dataset.motion = paused ? 'paused' : 'playing';
    const label = (labels[document.documentElement.lang] || labels.es)[Number(paused)];
    button.setAttribute('aria-label',label);
    button.setAttribute('aria-pressed',String(paused));
    button.title = label;
    button.textContent = paused ? '▶' : 'Ⅱ';
  }
  button.addEventListener('click', () => { paused = !paused; sync(); });
  document.addEventListener('showcase:render', sync);
  document.addEventListener('age:locked', () => { paused = false; sync(); });
  sync();
})();
