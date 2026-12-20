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
  const menus = {
    home: document.querySelector('#home-subnav'),
    archive: document.querySelector('#seed-sidebar')
  };
  const main = document.querySelector('main');
  const connection = document.querySelector('#la-conexion');
  function showMenu(section, open) {
    const panel = menus[section];
    if (!panel) return;
    nav.find(button => button.dataset.section === section).setAttribute('aria-expanded', String(open));
    panel.inert = !open;
    panel.setAttribute('aria-hidden', String(!open));
  }
  function showConnection(focus = false) {
    if (document.body.dataset.age !== 'accepted') return;
    requestAnimationFrame(() => {
      if (state.section !== 'home' || !['#la-conexion','#marruecos'].includes(location.hash)) return;
      const target = location.hash === '#marruecos' ? document.querySelector('#marruecos') : connection;
      if (focus) target.querySelector('h2').focus({preventScroll:true});
      target.scrollIntoView({block:'start',behavior:'instant'});
    });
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
    for (const key of Object.keys(menus)) showMenu(key,key === section);
    history.pushState(null, '', '#' + routes[section]);
    render(true);
    main.scrollTo({top:0,behavior:'instant'});
  }
  function readRoute() {
    const hash = location.hash.slice(1);
    // The skip link is an accessibility anchor, not a new view.
    if (hash === 'content') return;
    const isConnection = hash === 'la-conexion' || hash === 'marruecos';
    const section = isConnection ? 'home' : Object.keys(routes).find(key => routes[key] === hash) || 'home';
    for (const key of Object.keys(menus)) if (key !== section) showMenu(key,false);
    if (isConnection) showMenu('home',true);
    state.section = section;
    render(true);
    if (isConnection) showConnection();
    else main.scrollTo({top:0,behavior:'instant'});
  }
  language.addEventListener('change', () => {
    if (Object.hasOwn(TRANSLATIONS, language.value)) state.language = language.value;
    render(true);
  });
  nav.forEach(button => {
    const section = button.dataset.section;
    const panel = menus[section];
    button.addEventListener('click', () => {
      if (panel && state.section === section) showMenu(section,panel.inert);
      else navigate(section);
    });
    if (!panel) return;
    const closeOnEscape = event => {
      if (event.key !== 'Escape' || panel.inert) return;
      event.preventDefault();
      button.focus({preventScroll:true});
      showMenu(section,false);
    };
    button.addEventListener('keydown',closeOnEscape);
    panel.addEventListener('keydown',closeOnEscape);
  });
  document.querySelectorAll('.home-subnav-link, .hero-doc-link, .rif-jump').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null,'',link.hash);
      showConnection(true);
    });
  });
  document.addEventListener('age:accepted',() => {
    if (['#la-conexion','#marruecos'].includes(location.hash)) showConnection();
  });
  document.querySelector('.brand').addEventListener('click', event => {
    event.preventDefault();
    if (state.section !== 'home') navigate('home');
    else {
      if (location.hash !== '#inicio') history.pushState(null,'','#inicio');
      main.scrollTo({top:0,behavior:'instant'});
    }
  });
  filterButtons.forEach(button => button.addEventListener('click', () => {
    state.filter = button.dataset.filter;
    render(true);
  }));
  window.addEventListener('popstate', readRoute);
  window.addEventListener('hashchange', readRoute);
  readRoute();
})();
