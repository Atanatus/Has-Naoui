'use strict';
(() => {
  const labels = {
    es:{volume:'Más de 5.000 semillas',per:' / semilla',discount:'Descuento de la colección',label:'Precios de la colección'},
    en:{volume:'Over 5,000 seeds',per:' / seed',discount:'Collection discount',label:'Collection prices'},
    it:{volume:'Oltre 5.000 semi',per:' / seme',discount:'Sconto sulla collezione',label:'Prezzi della collezione'},
    fr:{volume:'Plus de 5 000 graines',per:' / graine',discount:'Remise sur la collection',label:'Prix de la collection'},
    'ar-MA':{volume:'أكثر من 5,000 بذرة',per:' / للبذرة',discount:'خصم المجموعة',label:'أسعار المجموعة'}
  };
  const $ = id => document.getElementById(id);
  const panel = $('seed-promo');
  function sync() {
    const t = labels[document.documentElement.lang] || labels.es;
    panel.setAttribute('aria-label',t.label);
    $('promo-volume').textContent = t.volume;
    $('promo-volume-price').textContent = HN_CURRENCY.format(.75,{unit:true}) + t.per;
    $('promo-discount').textContent = t.discount;
  }
  document.addEventListener('showcase:render',sync);
  document.addEventListener('currency:change',sync);
  sync();
})();
