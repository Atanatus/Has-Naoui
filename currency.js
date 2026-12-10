'use strict';
// Fixed indicative EUR conversions, 2026-12-07. USD: ECB. MAD: LeBrief (Bank Al-Maghrib).
// Visual prototype only; not live transaction rates.
const HN_CURRENCY = (() => {
  const rates = Object.freeze({EUR:1,MAD:11.0232,USD:1.0865});
  const labels = Object.freeze({
    es:'Moneda',en:'Currency',it:'Valuta',fr:'Devise','ar-MA':'العملة'
  });
  const select = document.querySelector('#currency');
  let selected = 'EUR';
  function sync() {
    const label = labels[document.documentElement.lang] || labels.es;
    document.querySelector('#currency-label').textContent = label;
    select.setAttribute('aria-label',label);
    select.title = label + ' · EUR / MAD / USD';
  }
  select.addEventListener('change',() => {
    if (!Object.hasOwn(rates,select.value)) return;
    selected = select.value;
    document.dispatchEvent(new CustomEvent('currency:change',{detail:{currency:selected}}));
  });
  document.addEventListener('showcase:render',sync);
  sync();
  function formatCents(cents, unit) {
    return new Intl.NumberFormat(document.documentElement.lang || 'es',{
      style:'currency',currency:selected,currencyDisplay:'symbol',
      minimumFractionDigits:unit ? 2 : 0,maximumFractionDigits:2
    }).format(cents / 100);
  }
  const toCents = value => Math.round(value * rates[selected] * 100);
  return Object.freeze({
    format(value, {unit=false} = {}) {
      return formatCents(toCents(value),unit);
    },
    formatQuantity(unitValue, quantity, {unit=false} = {}) {
      // Convert and round one unit before multiplying so its displayed price stays exact.
      const cents = toCents(unitValue) * quantity;
      return formatCents(cents,unit || cents % 100 !== 0);
    }
  });
})();
