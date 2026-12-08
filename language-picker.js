'use strict';
(() => {
  // Flag PNGs: Flagpedia / Wikimedia Commons (public domain).
  const languages = Object.freeze([
    {value:'es', flag:'es', short:'ES', name:'Español'},
    {value:'en', flag:'us', short:'EN', name:'English'},
    {value:'it', flag:'it', short:'IT', name:'Italiano'},
    {value:'fr', flag:'fr', short:'FR', name:'Français'},
    {value:'ar-MA', flag:'ma', short:'العربية', name:'العربية'}
  ]);
  const pickers = [];
  const make = (tag, cls) => Object.assign(document.createElement(tag), {className:cls});
  const flag = item => {
    const img = make('img','language-flag');
    img.src = 'flag-' + item.flag + '.png';
    img.alt = '';
    img.width = 30;
    img.height = 20;
    img.decoding = 'async';
    return img;
  };
  function close(picker, focus = false) {
    picker.menu.hidden = true;
    picker.trigger.setAttribute('aria-expanded','false');
    if (focus) picker.trigger.focus();
  }
  function open(picker, focusOption = true) {
    pickers.forEach(other => { if (other !== picker) close(other); });
    picker.menu.hidden = false;
    picker.trigger.setAttribute('aria-expanded','true');
    const active = picker.options.find(option => option.getAttribute('aria-pressed') === 'true');
    if (focusOption) (active || picker.options[0]).focus();
  }
  function sync(picker) {
    const item = languages.find(lang => lang.value === picker.select.value) || languages[0];
    const label = TRANSLATIONS[document.documentElement.lang].language;
    picker.image.src = 'flag-' + item.flag + '.png';
    picker.text.textContent = item.short;
    picker.text.lang = item.value;
    picker.text.dir = item.value === 'ar-MA' ? 'rtl' : 'ltr';
    picker.trigger.setAttribute('aria-label',label + ': ' + item.name);
    picker.menu.setAttribute('aria-label',label);
    picker.options.forEach(option => option.setAttribute('aria-pressed',String(option.dataset.language === item.value)));
  }
  for (const id of ['age-language','language']) {
    const select = document.getElementById(id);
    if (!select) continue;
    const wrapper = make('div','language-picker' + (id === 'age-language' ? ' language-picker-age' : ''));
    const trigger = make('button','language-trigger');
    trigger.type = 'button';
    trigger.id = id + '-trigger';
    trigger.setAttribute('aria-expanded','false');
    trigger.setAttribute('aria-controls',id + '-options');
    const image = flag(languages[0]);
    const text = make('span','language-current');
    const caret = make('span','language-caret');
    caret.setAttribute('aria-hidden','true');
    trigger.append(image,text,caret);
    const menu = make('div','language-options');
    menu.id = id + '-options';
    menu.setAttribute('role','group');
    menu.hidden = true;
    const options = languages.map(item => {
      const option = make('button','language-option');
      option.type = 'button';
      option.dataset.language = item.value;
      option.setAttribute('aria-pressed','false');
      const name = make('span','language-option-name');
      name.lang = item.value;
      name.dir = item.value === 'ar-MA' ? 'rtl' : 'ltr';
      name.textContent = item.name;
      const check = make('span','language-check');
      check.textContent = '✓';
      check.setAttribute('aria-hidden','true');
      option.append(flag(item),name,check);
      menu.append(option);
      return option;
    });
    wrapper.append(trigger,menu);
    select.after(wrapper);
    select.hidden = true;
    const label = document.querySelector('label[for="'+id+'"]');
    if (label) label.htmlFor = trigger.id;
    const picker = {wrapper,select,trigger,menu,image,text,options};
    pickers.push(picker);
    trigger.addEventListener('click',event => menu.hidden ? open(picker,event.detail === 0) : close(picker));
    options.forEach(option => option.addEventListener('click',() => {
      select.value = option.dataset.language;
      select.dispatchEvent(new Event('change',{bubbles:true}));
      close(picker,true);
    }));
    wrapper.addEventListener('keydown',event => {
      if (event.key === 'Escape' && !menu.hidden) {
        event.preventDefault();
        close(picker,true);
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (menu.hidden) { open(picker); return; }
        const current = options.indexOf(document.activeElement);
        const offset = event.key === 'ArrowDown' ? 1 : -1;
        options[(current + offset + options.length) % options.length].focus();
      } else if (!menu.hidden && (event.key === 'Home' || event.key === 'End')) {
        event.preventDefault();
        options[event.key === 'Home' ? 0 : options.length - 1].focus();
      }
    });
    wrapper.addEventListener('focusout',event => {
      if (event.relatedTarget && !wrapper.contains(event.relatedTarget)) close(picker);
    });
    if (id === 'age-language') {
      const nativeMedia = matchMedia('(max-width:640px), (pointer:coarse)');
      const useNative = () => {
        const enabled = nativeMedia.matches;
        close(picker);
        select.hidden = !enabled;
        select.classList.toggle('age-native-select',enabled);
        trigger.tabIndex = enabled ? -1 : 0;
        if (enabled) trigger.setAttribute('aria-hidden','true'); else trigger.removeAttribute('aria-hidden');
        if (label) label.htmlFor = enabled ? select.id : trigger.id;
      };
      [...select.options].forEach(option => { option.textContent = languages.find(item => item.value === option.value)?.name || option.textContent; });
      if (nativeMedia.addEventListener) nativeMedia.addEventListener('change',useNative); else nativeMedia.addListener(useNative);
      useNative();
    }
    sync(picker);
  }
  document.addEventListener('showcase:render',() => pickers.forEach(sync));
  document.addEventListener('pointerdown',event => {
    pickers.forEach(picker => { if (!picker.wrapper.contains(event.target)) close(picker); });
  });
  document.addEventListener('age:locked',() => pickers.forEach(picker => close(picker)));
  document.addEventListener('age:accepted',() => pickers.forEach(picker => close(picker)));
})();
