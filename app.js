'use strict';
(() => {
  const language = document.querySelector('#language');
  const nav = [...document.querySelectorAll('[data-section]')];
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-kind]')];
  const title = document.querySelector('#section-title');
  const note = document.querySelector('#section-note');
  const filters = document.querySelector('#filters');
  const cardGrid = document.querySelector('#cards');
  const archive = document.querySelector('#archive-panel');
  const announcement = document.querySelector('#announcement');
  const state = { language: 'es', section: 'nutrition', filter: 'all' };

  function render(announce = false) {
    const t = TRANSLATIONS[state.language];
    document.documentElement.lang = state.language;
    language.value = state.language;
    language.setAttribute('aria-label', t.language);
    document.querySelector('.sidebar').setAttribute('aria-label', t.sections);
    document.querySelector('.nav').setAttribute('aria-label', t.sections);
    filters.setAttribute('aria-label', t.formats);
    document.querySelectorAll('[data-t]').forEach(element => {
      element.textContent = t[element.dataset.t];
    });
    const isNutrition = state.section === 'nutrition';
    title.textContent = t[state.section];
    note.textContent = isNutrition ? t.sectionNote : t.archiveDesc;
    document.querySelector('#section-index').textContent = isNutrition ? '01 / STUDIO' : '02 / STUDIO';
    filters.hidden = !isNutrition;
    cardGrid.hidden = !isNutrition;
    archive.hidden = isNutrition;
    nav.forEach(button => {
      const active = button.dataset.section === state.section;
      button.classList.toggle('selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === state.filter)));
    cards.forEach(card => {
      card.hidden = state.filter !== 'all' && card.dataset.kind !== state.filter;
    });
    if (announce) announcement.textContent = isNutrition ? t.nutrition + ' · ' + t[state.filter] : t.archive;
  }

  language.addEventListener('change', () => {
    if (Object.hasOwn(TRANSLATIONS, language.value)) state.language = language.value;
    render(true);
  });
  nav.forEach(button => button.addEventListener('click', () => {
    state.section = button.dataset.section;
    render(true);
  }));
  filterButtons.forEach(button => button.addEventListener('click', () => {
    state.filter = button.dataset.filter;
    render(true);
  }));
  render();
})();
