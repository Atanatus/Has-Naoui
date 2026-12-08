'use strict';
(() => {
  const labels = {
    es:{badge:'SIMULACIÓN',volume:'Ejemplo por volumen · Más de 1.000 semillas',per:' / semilla',discount:'Descuento ilustrativo de la colección',pause:'Pausar animación',play:'Reanudar animación',label:'Simulación de precios · no comercial'},
    en:{badge:'SIMULATION',volume:'Volume example · Over 1,000 seeds',per:' / seed',discount:'Illustrative collection discount',pause:'Pause animation',play:'Resume animation',label:'Non-commercial price simulation'},
    it:{badge:'SIMULAZIONE',volume:'Esempio per quantità · Oltre 1.000 semi',per:' / seme',discount:'Sconto illustrativo della collezione',pause:'Metti in pausa animazione',play:'Riprendi animazione',label:'Simulazione prezzi non commerciale'},
    fr:{badge:'SIMULATION',volume:'Exemple par volume · Plus de 1 000 graines',per:' / graine',discount:'Remise illustrative de la collection',pause:'Mettre en pause l’animation',play:'Reprendre l’animation',label:'Simulation de prix non commerciale'},
    'ar-MA':{badge:'محاكاة',volume:'مثال للكميات · أكثر من 1,000 بذرة',per:' / للبذرة',discount:'خصم توضيحي للمجموعة',pause:'إيقاف الحركة مؤقتاً',play:'استئناف الحركة',label:'محاكاة أسعار غير تجارية'}
  };
  const $ = id => document.getElementById(id);
  const panel = $('seed-promo'), button = $('promo-pause');
  let paused = false;
  function sync() {
    const t = labels[document.documentElement.lang] || labels.es;
    panel.setAttribute('aria-label',t.label);
    $('promo-badge').textContent = t.badge;
    $('promo-volume').textContent = t.volume;
    $('promo-volume-price').textContent = HN_CURRENCY.format(.75,{unit:true}) + t.per;
    $('promo-discount').textContent = t.discount;
    button.setAttribute('aria-label',paused ? t.play : t.pause);
    button.title = paused ? t.play : t.pause;
    button.setAttribute('aria-pressed',String(paused));
    button.textContent = paused ? '▶' : 'Ⅱ';
    panel.classList.toggle('paused',paused);
  }
  button.addEventListener('click',() => { paused = !paused; sync(); });
  document.addEventListener('showcase:render',sync);
  document.addEventListener('currency:change',sync);
  sync();
})();
