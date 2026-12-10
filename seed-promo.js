'use strict';
(() => {
  const labels = {
    es:{badge:'SIMULACIÓN',volume:'Ejemplo por volumen · Más de 5.000 semillas',per:' / semilla',discount:'Descuento ilustrativo de la colección',label:'Simulación de precios · no comercial'},
    en:{badge:'SIMULATION',volume:'Volume example · Over 5,000 seeds',per:' / seed',discount:'Illustrative collection discount',label:'Non-commercial price simulation'},
    it:{badge:'SIMULAZIONE',volume:'Esempio per quantità · Oltre 5.000 semi',per:' / seme',discount:'Sconto illustrativo della collezione',label:'Simulazione prezzi non commerciale'},
    fr:{badge:'SIMULATION',volume:'Exemple par volume · Plus de 5 000 graines',per:' / graine',discount:'Remise illustrative de la collection',label:'Simulation de prix non commerciale'},
    'ar-MA':{badge:'محاكاة',volume:'مثال للكميات · أكثر من 5,000 بذرة',per:' / للبذرة',discount:'خصم توضيحي للمجموعة',label:'محاكاة أسعار غير تجارية'}
  };
  const $ = id => document.getElementById(id);
  const panel = $('seed-promo');
  function sync() {
    const t = labels[document.documentElement.lang] || labels.es;
    panel.setAttribute('aria-label',t.label);
    $('promo-badge').textContent = t.badge;
    $('promo-volume').textContent = t.volume;
    $('promo-volume-price').textContent = HN_CURRENCY.format(.75,{unit:true}) + t.per;
    $('promo-discount').textContent = t.discount;
  }
  document.addEventListener('showcase:render',sync);
  document.addEventListener('currency:change',sync);
  sync();
})();
