'use strict';
(() => {
  const labels = {
    es:{volume:'50.000 semillas',per:' / semilla',discount:'Descuento de la colección',label:'Precios de la colección'},
    en:{volume:'50,000 seeds',per:' / seed',discount:'Collection discount',label:'Collection prices'},
    it:{volume:'50.000 semi',per:' / seme',discount:'Sconto sulla collezione',label:'Prezzi della collezione'},
    fr:{volume:'50 000 graines',per:' / graine',discount:'Remise sur la collection',label:'Prix de la collection'},
    'ar-MA':{volume:'50,000 بذرة',premium:'بريميوم',per:' / للبذرة',discount:'خصم المجموعة',label:'أسعار المجموعة'}
  };
  const $ = id => document.getElementById(id);
  const panel = $('seed-promo');
  function sync() {
    const t = labels[document.documentElement.lang] || labels.es;
    panel.setAttribute('aria-label',t.label);
    $('promo-volume').textContent = t.volume;
    $('promo-volume-price').textContent = HN_CURRENCY.format(.90,{unit:true}) + t.per;
    $('promo-premium-price').textContent = (t.premium || 'Premium') + ': ' + HN_CURRENCY.format(1.15,{unit:true}) + t.per;
    const crown = {'ar-MA':'بريميوم كورونا'}[document.documentElement.lang] || 'Premium Corona';
    $('promo-corona-price').textContent = crown + ': ' + HN_CURRENCY.format(1.35,{unit:true}) + t.per;
    $('promo-discount').textContent = t.discount;
  }
  document.addEventListener('showcase:render',sync);
  document.addEventListener('currency:change',sync);
  sync();
})();
