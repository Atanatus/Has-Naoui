'use strict';
(() => {
  const gate = document.querySelector('#age-gate');
  const accept = document.querySelector('#age-accept');
  const decline = document.querySelector('#age-decline');
  const choice = document.querySelector('#age-language');
  const language = document.querySelector('#language');
  const denied = document.querySelector('#age-denied');
  // Remove the obsolete remembered confirmation; never persist a new one.
  try { sessionStorage.removeItem('has-naoui-age-21-session'); } catch {}
  function lock(focus = true) {
    document.body.dataset.age = 'pending';
    gate.hidden = false;
    denied.hidden = true;
    document.dispatchEvent(new Event('age:locked'));
    if (focus) accept.focus();
  }
  function unlock() {
    if (document.body.dataset.age !== 'pending') return;
    document.body.dataset.age = 'accepted';
    gate.hidden = true;
    document.dispatchEvent(new Event('age:accepted'));
    document.querySelector('.brand').focus();
  }
  choice.addEventListener('change', () => {
    language.value = choice.value;
    language.dispatchEvent(new Event('change'));
    choice.setAttribute('aria-label', TRANSLATIONS[choice.value].language);
  });
  accept.addEventListener('click', unlock);
  decline.addEventListener('click', () => {
    denied.hidden = false;
    document.dispatchEvent(new Event('age:declined'));
  });
  // A back/forward-cache restoration counts as a fresh entrance too.
  window.addEventListener('pagehide', () => lock(false));
  window.addEventListener('pageshow', event => { if (event.persisted) lock(); });
  lock();
})();
