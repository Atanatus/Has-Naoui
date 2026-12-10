'use strict';
(() => {
  const language = document.querySelector('#language');
  const nav = [...document.querySelectorAll('[data-section]')];
  const views = [...document.querySelectorAll('[data-view]')];
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-kind]')];
  const filters = document.querySelector('#filters');
  const announcement = document.querySelector('#announcement');
  const state = { language: 'es', section: 'home', filter: 'liquid' };
  const seedsButton = nav.find(button => button.dataset.section === 'archive');
  const seedSidebar = document.querySelector('#seed-sidebar');
  let seedMenuOpen = false;
  function showSeedMenu(open) {
    seedMenuOpen = open;
    seedsButton.setAttribute('aria-expanded', String(open));
    seedSidebar.inert = !open;
    seedSidebar.setAttribute('aria-hidden', String(!open));
  }
  const routes = Object.freeze({home:'inicio', nutrition:'productos', archive:'semillas'});

  function render(announce = false) {
    const t = TRANSLATIONS[state.language];
    document.documentElement.lang = state.language;
    document.documentElement.dir = state.language === "ar-MA" ? "rtl" : "ltr";
    const ageLanguage = document.querySelector("#age-language");
    ageLanguage.value = state.language;
    ageLanguage.setAttribute("aria-label", t.language);
    language.value = state.language;
    language.setAttribute('aria-label', t.language);
    document.querySelector('.sidebar').setAttribute('aria-label', t.sections);
    document.querySelector('.nav').setAttribute('aria-label', t.sections);
    filters.setAttribute('aria-label', t.formats);
    document.querySelectorAll('[data-t]').forEach(element => {
      element.textContent = t[element.dataset.t];
    });
    document.querySelectorAll('[data-t-aria]').forEach(element => {
      element.setAttribute('aria-label', t[element.dataset.tAria]);
    });
    views.forEach(view => { view.hidden = view.dataset.view !== state.section; });
    nav.forEach(button => {
      const active = button.dataset.section === state.section;
      button.classList.toggle('selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === state.filter)));
    cards.forEach(card => { card.hidden = card.dataset.kind !== state.filter; });
    document.dispatchEvent(new CustomEvent('showcase:render', {detail:{...state}}));
    if (announce) announcement.textContent = state.section === 'nutrition'
      ? t.nutrition + ' · ' + t[state.filter] : t[state.section];
  }

  function navigate(section) {
    if (!Object.hasOwn(routes, section) || state.section === section) return;
    state.section = section;
    showSeedMenu(section === 'archive');
    history.pushState(null, '', '#' + routes[section]);
    render(true);
    document.querySelector('main').scrollTo({top:0,behavior:'instant'});
  }
  function readRoute() {
    const hash = location.hash.slice(1);
    const section = Object.keys(routes).find(key => routes[key] === hash);
    // The skip link is an accessibility anchor, not a new view.
    if (hash === 'content') return;
    if (section !== state.section) showSeedMenu(false);
    state.section = section || 'home';
    render(true);
    document.querySelector('main').scrollTo({top:0,behavior:'instant'});
  }
  language.addEventListener('change', () => {
    if (Object.hasOwn(TRANSLATIONS, language.value)) state.language = language.value;
    render(true);
  });
  nav.forEach(button => button.addEventListener('click', () => {
    if (button === seedsButton && state.section === 'archive') {
      showSeedMenu(!seedMenuOpen);
    } else {
      navigate(button.dataset.section);
    }
  }));
  function closeSeedMenuOnEscape(event) {
    if (event.key !== 'Escape' || !seedMenuOpen) return;
    event.preventDefault();
    seedsButton.focus({preventScroll:true});
    showSeedMenu(false);
  }
  seedsButton.addEventListener('keydown', closeSeedMenuOnEscape);
  seedSidebar.addEventListener('keydown', closeSeedMenuOnEscape);
  document.querySelector('.brand').addEventListener('click', event => {
    event.preventDefault();
    navigate('home');
  });
  filterButtons.forEach(button => button.addEventListener('click', () => {
    state.filter = button.dataset.filter;
    render(true);
  }));
  window.addEventListener('popstate', readRoute);
  window.addEventListener('hashchange', readRoute);
  readRoute();
})();
