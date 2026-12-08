'use strict';
(() => {
  const entries = Object.freeze([
    Object.freeze({
      id: 'moroccan-peaches-trop-cherry-5',
      name: 'Moroccan Peaches × Trop Cherry',
      units: 5,
      image: 'seed-moroccan-peaches-trop-cherry-5.webp',
      demoPrice: 100,
      description: {
        es: 'Moroccan Peaches se atribuye a Purple City Genetics. Las referencias publicadas no coinciden plenamente sobre su genealogía. Trop Cherry, de Relentless Genetics, desciende de Tropicana Cookies × Cherry Cookies F3.',
        en: 'Moroccan Peaches is attributed to Purple City Genetics. Published records differ on its exact lineage. Trop Cherry, by Relentless Genetics, descends from Tropicana Cookies × Cherry Cookies F3.',
        it: 'Moroccan Peaches è attribuita a Purple City Genetics. Le fonti pubblicate divergono sulla genealogia esatta. Trop Cherry, di Relentless Genetics, deriva da Tropicana Cookies × Cherry Cookies F3.',
        fr: 'Moroccan Peaches est attribuée à Purple City Genetics. Les sources publiées divergent sur sa généalogie exacte. Trop Cherry, de Relentless Genetics, descend de Tropicana Cookies × Cherry Cookies F3.',
        'ar-MA': 'تُنسب Moroccan Peaches إلى Purple City Genetics. وتختلف المراجع المنشورة بشأن سلالتها الجينية الدقيقة. أما Trop Cherry، من Relentless Genetics، فهي تنحدر من Tropicana Cookies × Cherry Cookies F3.'
      }
    }),
    Object.freeze({"id": "gmo-trop-cherry-5", "name": "GMO × Trop Cherry", "units": 5, "image": "seed-gmo-trop-cherry-5.webp","demoPrice":115}),
    Object.freeze({"id": "honey-banana-trop-cherry-5", "name": "Honey Banana × Trop Cherry", "units": 5, "image": "seed-honey-banana-trop-cherry-5.webp","demoPrice":95}),
    Object.freeze({"id": "strawguava-trop-cherry-5", "name": "Strawguava × Trop Cherry", "units": 5, "image": "seed-strawguava-trop-cherry-5.webp","demoPrice":100}),
    Object.freeze({"id": "tollymon-trop-cherry-5", "name": "Tollymon × Trop Cherry", "units": 5, "image": "seed-tollymon-trop-cherry-5.webp","demoPrice":90}),
    Object.freeze({"id": "papaya-oz-melon-trop-cherry-5", "name": "Papaya Oz Melon × Trop Cherry", "units": 5, "image": "seed-papaya-oz-melon-trop-cherry-5.webp","demoPrice":120}),
    Object.freeze({"id": "icc-trop-cherry-5", "name": "ICC × Trop Cherry", "units": 5, "image": "seed-icc-trop-cherry-5.webp","demoPrice":110}),
    Object.freeze({"id": "tangieberto-trop-cherry-5", "name": "Tangieberto × Trop Cherry", "units": 5, "image": "seed-tangieberto-trop-cherry-5.webp","demoPrice":95}),
    Object.freeze({"id": "rainbow-guava-trop-cherry-5", "name": "Rainbow Guava × Trop Cherry", "units": 5, "image": "seed-rainbow-guava-trop-cherry-5.webp","demoPrice":110}),
    Object.freeze({"id": "honey-beltz-trop-cherry-5", "name": "Honey Beltz × Trop Cherry", "units": 5, "image": "seed-honey-beltz-trop-cherry-5.webp","demoPrice":105}),
    Object.freeze({"id": "hashburger-trop-cherry-5", "name": "Hashburger × Trop Cherry", "units": 5, "image": "seed-hashburger-trop-cherry-5.webp","demoPrice":115}),
    Object.freeze({"id": "mule-fuel-trop-cherry-5", "name": "Mule Fuel × Trop Cherry", "units": 5, "image": "seed-mule-fuel-trop-cherry-5.webp","demoPrice":100}),
    Object.freeze({"id": "moroccan-peach-runtz-5", "name": "Moroccan Peach × Runtz", "units": 5, "image": "seed-moroccan-peach-runtz-5.webp","demoPrice":105}),
    Object.freeze({"id": "gmo-runtz-5", "name": "GMO × Runtz", "units": 5, "image": "seed-gmo-runtz-5.webp","demoPrice":120}),
    Object.freeze({"id": "honey-banana-runtz-5", "name": "Honey Banana × Runtz", "units": 5, "image": "seed-honey-banana-runtz-5.webp","demoPrice":95}),
    Object.freeze({"id":"papaya-oz-melon-runtz-5","name":"Papaya Oz Melon × Runtz","units":5,"image":"seed-papaya-oz-melon-runtz-5.webp","demoPrice":115}),
    Object.freeze({"id":"honey-beltz-runtz-5","name":"Honey Beltz × Runtz","units":5,"image":"seed-honey-beltz-runtz-5.webp","demoPrice":105}),
    Object.freeze({"id":"madd-fruit-runtz-5","name":"Madd Fruit × Runtz","units":5,"image":"seed-madd-fruit-runtz-5.webp","demoPrice":120}),
    Object.freeze({"id":"banana-punch-runtz-5","name":"Banana Punch × Runtz","units":5,"image":"seed-banana-punch-runtz-5.webp","demoPrice":90}),
    Object.freeze({"id":"zorros-runtz-5","name":"Zorros × Runtz","units":5,"image":"seed-zorros-runtz-5.webp","demoPrice":110}),
    Object.freeze({"id":"tangieberto-runtz-5","name":"Tangieberto × Runtz","units":5,"image":"seed-tangieberto-runtz-5.webp","demoPrice":100}),
    Object.freeze({"id":"tollymon-runtz-5","name":"Tollymon × Runtz","units":5,"image":"seed-tollymon-runtz-5.webp","demoPrice":80}),
    Object.freeze({"id":"rainbow-guava-runtz-5","name":"Rainbow Guava × Runtz","units":5,"image":"seed-rainbow-guava-runtz-5.webp","demoPrice":110}),
    Object.freeze({"id":"hashburger-runtz-5","name":"Hashburger × Runtz","units":5,"image":"seed-hashburger-runtz-5.webp","demoPrice":115})
  ]);
  // Display-only grading based on supplied packaging palette, not cultivar traits.
  // Original image files remain unchanged. Values are deliberately near-neutral.
  const photoProfiles = Object.freeze({
    "moroccan-peaches-trop-cherry-5": [
      0.024,
      -1,
      1.025,
      1.008
    ],
    "gmo-trop-cherry-5": [
      0.006,
      2,
      1.018,
      1.003
    ],
    "honey-banana-trop-cherry-5": [
      0.032,
      -2,
      1.02,
      1.012
    ],
    "strawguava-trop-cherry-5": [
      0.012,
      -2,
      1.027,
      1.006
    ],
    "tollymon-trop-cherry-5": [
      0.018,
      2,
      1.025,
      1.01
    ],
    "papaya-oz-melon-trop-cherry-5": [
      0.028,
      -1,
      1.024,
      1.008
    ],
    "icc-trop-cherry-5": [
      0.004,
      -2,
      1.013,
      1.013
    ],
    "tangieberto-trop-cherry-5": [
      0.025,
      -2,
      1.025,
      1.009
    ],
    "rainbow-guava-trop-cherry-5": [
      0.008,
      1,
      1.026,
      1.007
    ],
    "honey-beltz-trop-cherry-5": [
      0.022,
      0,
      1.028,
      1.007
    ],
    "hashburger-trop-cherry-5": [
      0.035,
      -1,
      1.018,
      1.004
    ],
    "mule-fuel-trop-cherry-5": [
      0.004,
      2,
      1.016,
      1.006
    ],
    "moroccan-peach-runtz-5": [
      0.02,
      -1,
      1.024,
      1.011
    ],
    "gmo-runtz-5": [
      0.006,
      2,
      1.022,
      1.005
    ],
    "honey-banana-runtz-5": [
      0.028,
      -1,
      1.026,
      1.009
    ],
    "papaya-oz-melon-runtz-5": [
      0.024,
      1,
      1.022,
      1.01
    ],
    "honey-beltz-runtz-5": [
      0.016,
      -2,
      1.026,
      1.008
    ],
    "madd-fruit-runtz-5": [
      0.008,
      -2,
      1.028,
      1.004
    ],
    "banana-punch-runtz-5": [
      0.026,
      1,
      1.023,
      1.01
    ],
    "zorros-runtz-5": [
      0.015,
      -1,
      1.024,
      1.004
    ],
    "tangieberto-runtz-5": [
      0.022,
      -1,
      1.025,
      1.007
    ],
    "tollymon-runtz-5": [
      0.014,
      2,
      1.025,
      1.012
    ],
    "rainbow-guava-runtz-5": [
      0.008,
      2,
      1.026,
      1.006
    ],
    "hashburger-runtz-5": [
      0.026,
      0,
      1.02,
      1.006
    ]
  });
  function gradePhoto(image, entry) {
    const p = photoProfiles[entry.id];
    image.style.filter = p ? `sepia(${p[0]}) hue-rotate(${p[1]}deg) saturate(${p[2]}) brightness(${p[3]})` : '';
  }
  const labels = {
    es: {units:'Unidades', unit:'ud', visual:'Referencia visual del envase proporcionado. Información del cruce pendiente de documentación.',note:'Archivo visual · prototipo no comercial.',empty:'Aún no hay referencias para este formato.',details:'Ver ficha',close:'Cerrar',buy:'Comprar',price:'Precio ilustrativo · no es una oferta',demo:'Demostración sin pedidos ni pagos.',uncertain:'El origen del cruce específico y las características de este lote no están verificados.'},
    en: {units:'Units',unit:'pcs',visual:'Visual reference of the supplied packaging. Documentation for this cross is pending.',note:'Visual archive · non-commercial prototype.',empty:'No entries for this format yet.',details:'View details',close:'Close',buy:'Buy',price:'Illustrative price · not an offer',demo:'Demonstration without orders or payments.',uncertain:'The origin of this particular cross and the characteristics of this batch are not verified.'},
    it: {units:'Unità',unit:'pz',visual:'Riferimento visivo della confezione fornita. Documentazione dell’incrocio in attesa.',note:'Archivio visivo · prototipo non commerciale.',empty:'Nessuna referenza per questo formato.',details:'Vedi scheda',close:'Chiudi',buy:'Acquista',price:'Prezzo illustrativo · non è un’offerta',demo:'Dimostrazione senza ordini o pagamenti.',uncertain:'L’origine di questo incrocio e le caratteristiche del lotto non sono verificate.'},
    fr: {units:'Unités',unit:'u',visual:'Référence visuelle de l’emballage fourni. Documentation du croisement en attente.',note:'Archives visuelles · prototype non commercial.',empty:'Aucune référence pour ce format.',details:'Voir la fiche',close:'Fermer',buy:'Acheter',price:'Prix illustratif · pas une offre',demo:'Démonstration sans commandes ni paiements.',uncertain:'L’origine de ce croisement et les caractéristiques du lot ne sont pas vérifiées.'},
    'ar-MA': {"units":"الوحدات","unit":"وحدات","visual":"مرجع بصري للعبوة المقدّمة. لا يزال توثيق معلومات هذا التهجين قيد الانتظار.","note":"أرشيف بصري · نموذج تجريبي غير تجاري.","empty":"لا توجد مراجع لهذا العدد من الوحدات حالياً.","details":"عرض التفاصيل","close":"إغلاق","buy":"شراء","price":"سعر توضيحي · ليس عرضاً للبيع","demo":"عرض تجريبي دون طلبات أو مدفوعات.","uncertain":"لم يتم التحقق من أصل هذا التهجين المحدد أو خصائص هذه الدفعة."}
  };
  const $ = id => document.getElementById(id);
  const grid = $('seed-grid'), dialog = $('seed-dialog'), filters = $('seed-filters');
  const buttons = [...filters.querySelectorAll('[data-units]')];
  let units = 5, current = null;
  const lang = () => Object.hasOwn(labels, document.documentElement.lang) ? document.documentElement.lang : 'es';
  const money = value => HN_CURRENCY.format(value);
  const discounted = value => Math.round(value * 70) / 100;
  function node(tag, cls, content) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (content !== undefined) el.textContent = content;
    if (tag === 'h3') el.dir = 'ltr';
    return el;
  }
  function updateDialog() {
    if (!current) return;
    const t = labels[lang()];
    $('seed-dialog-title').textContent = current.name;
    $('seed-dialog-title').dir = 'ltr';
    $('seed-dialog-image').src = current.image;
    $('seed-dialog-image').alt = current.name;
    gradePhoto($('seed-dialog-image'),current);
    $('seed-dialog-units').textContent = current.units + ' ' + t.unit;
    $('seed-description').textContent = current.description?.[lang()] ?? t.visual;
    $('seed-uncertainty').textContent = t.uncertain;
    $('seed-dialog-original').textContent = current.demoPrice == null ? '' : money(current.demoPrice);
    $('seed-dialog-price').textContent = current.demoPrice == null ? '' : money(discounted(current.demoPrice));
    $('seed-dialog-price').parentElement.hidden = current.demoPrice == null;
    $('seed-price-note').textContent = t.price;
    $('seed-buy').textContent = t.buy;
    $('seed-demo-note').textContent = t.demo;
    $('seed-close').setAttribute('aria-label', t.close);
  }
  function render() {
    const t = labels[lang()];
    filters.setAttribute('aria-label', t.units);
    $('seed-note').textContent = t.note;
    buttons.forEach(button => {
      button.textContent = button.dataset.units + ' ' + t.unit;
      button.setAttribute('aria-pressed', String(Number(button.dataset.units) === units));
    });
    grid.replaceChildren();
    const visible = entries.filter(entry => entry.units === units);
    $('seed-empty').hidden = visible.length > 0;
    $('seed-empty').textContent = t.empty;
    for (const entry of visible) {
      const card = node('article','seed-card');
      const visual = node('div','seed-visual');
      const image = node('img');
      image.src = entry.image; image.alt = entry.name; image.loading = 'lazy'; image.width = 1376; image.height = 768;
      gradePhoto(image,entry);
      const motif = node('img','seed-motif');
      motif.src = 'motif-' + entry.id + '.png'; motif.alt = ''; motif.loading = 'lazy'; motif.decoding = 'async';
      motif.width = 192; motif.height = 384;
      const motifLabel = {es:'Motivos gráficos del envase (no ingredientes)',en:'Packaging artwork motifs (not ingredients)',it:'Motivi grafici della confezione (non ingredienti)',fr:'Motifs graphiques de l’emballage (pas des ingrédients)','ar-MA':'زخارف العبوة (وليست مكونات)'};
      motif.title = motifLabel[lang()];
      motif.addEventListener('error',() => motif.hidden = true,{once:true});
      visual.append(image, motif, node('span','seed-sold','SOLD OUT'));
      const copy = node('div','seed-copy');
      copy.append(node('span','seed-kicker','HAS-SEEDS / ' + entry.units + ' ' + t.unit),node('h3','',entry.name));
      const line = node('div','seed-card-bottom');
      const price = node('div','seed-card-price');
      if (entry.demoPrice != null) {
        const original = node('div','seed-original-line');
        original.append(node('del','',money(entry.demoPrice)),node('span','discount-tag','−30%'));
        price.append(original,node('strong','',money(discounted(entry.demoPrice))),node('small','',t.price));
      }
      const action = node('button','seed-details',t.details + ' ↗');
      action.type = 'button';
      action.addEventListener('click', () => {
        if (document.body.dataset.age !== 'accepted') return;
        current = entry; updateDialog(); dialog.showModal();
      });
      line.append(price,action); copy.append(line); card.append(visual,copy); grid.append(card);
    }
    if (dialog.open) updateDialog();
  }
  buttons.forEach(button => button.addEventListener('click', () => { units = Number(button.dataset.units); render(); }));
  $('seed-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { current = null; });
  document.addEventListener('age:locked', () => { if (dialog.open) dialog.close(); });
  document.addEventListener('showcase:render', event => {
    if (event.detail.section !== 'archive' && dialog.open) dialog.close();
    render();
  });
  document.addEventListener('currency:change',render);
  render();
})();

