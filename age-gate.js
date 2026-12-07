'use strict';
(() => {
  const gate = document.querySelector('#age-gate');
  const accept = document.querySelector('#age-accept');
  const decline = document.querySelector('#age-decline');
  const choice = document.querySelector('#age-language');
  const language = document.querySelector('#language');
  const denied = document.querySelector('#age-denied');
  const key = 'has-naoui-age-21-session';
  function unlock() {
    if (document.body.dataset.age === 'accepted') return;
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
  accept.addEventListener('click', () => {
    try { sessionStorage.setItem(key, 'yes'); } catch {}
    unlock();
  });
  decline.addEventListener('click', () => {
    try { sessionStorage.removeItem(key); } catch {}
    denied.hidden = false;
    document.dispatchEvent(new Event('age:declined'));
  });
  let accepted = false;
  try { accepted = sessionStorage.getItem(key) === 'yes'; } catch {}
  if (accepted) unlock();
  else accept.focus();
})();
