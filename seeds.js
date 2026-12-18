'use strict';
(() => {
  const entries = Object.freeze([
    Object.freeze({
      id: 'moroccan-peaches-trop-cherry-5',
      name: 'Moroccan Peaches × Trop Cherry',
      units: 5,
      image: 'seed-moroccan-peaches-trop-cherry-5-pack429.webp',
      demoPrice: 100
    }),
    Object.freeze({"id": "gmo-trop-cherry-5", "name": "GMO × Trop Cherry", "units": 5, "image": "seed-gmo-trop-cherry-5-pack429.webp", "plantImage": "plant-gmo-trop-cherry.webp","demoPrice":115}),
    Object.freeze({"id": "honey-banana-trop-cherry-5", "name": "Honey Banana × Trop Cherry", "units": 5, "image": "seed-honey-banana-trop-cherry-5-pack429.webp", "plantImage": "plant-honey-banana-trop-cherry.webp","demoPrice":95}),
    Object.freeze({"id": "strawguava-trop-cherry-5", "name": "Strawguava × Trop Cherry", "units": 5, "image": "seed-strawguava-trop-cherry-5-pack429.webp", "plantImage": "plant-strawguava-trop-cherry.webp","demoPrice":100}),
    Object.freeze({"id": "tollymon-trop-cherry-5", "name": "Tollymon × Trop Cherry", "units": 5, "image": "seed-tollymon-trop-cherry-5-pack429.webp", "plantImage": "plant-tollymon-trop-cherry.webp","demoPrice":90}),
    Object.freeze({"id": "papaya-oz-melon-trop-cherry-5", "name": "Papaya Oz Melon × Trop Cherry", "units": 5, "image": "seed-papaya-oz-melon-trop-cherry-5-pack429.webp", "plantImage": "plant-papaya-oz-melon-trop-cherry.webp","demoPrice":120}),
    Object.freeze({"id": "icc-trop-cherry-5", "name": "ICC × Trop Cherry", "units": 5, "image": "seed-icc-trop-cherry-5-pack428.webp", "plantImage": "plant-icc-trop-cherry.webp","demoPrice":110}),
    Object.freeze({"id": "tangieberto-trop-cherry-5", "name": "Tangieberto × Trop Cherry", "units": 5, "image": "seed-tangieberto-trop-cherry-5-pack428.webp", "plantImage": "plant-tangieberto-trop-cherry.webp","demoPrice":95}),
    Object.freeze({"id": "rainbow-guava-trop-cherry-5", "name": "Rainbow Guava × Trop Cherry", "units": 5, "image": "seed-rainbow-guava-trop-cherry-5-pack428.webp", "plantImage": "plant-rainbow-guava-trop-cherry.webp","demoPrice":110}),
    Object.freeze({"id": "honey-beltz-trop-cherry-5", "name": "Honey Beltz × Trop Cherry", "units": 5, "image": "seed-honey-beltz-trop-cherry-5.webp", "plantImage": "plant-honey-beltz-trop-cherry.webp","demoPrice":105}),
    Object.freeze({"id": "hashburger-trop-cherry-5", "name": "Hashburger × Trop Cherry", "units": 5, "image": "seed-hashburger-trop-cherry-5-pack429.webp", "plantImage": "plant-hashburger-trop-cherry.webp","demoPrice":115}),
    Object.freeze({"id": "mule-fuel-trop-cherry-5", "name": "Mule Fuel × Trop Cherry", "units": 5, "image": "seed-mule-fuel-trop-cherry-5-pack428.webp", "plantImage": "plant-mule-fuel-trop-cherry.webp","demoPrice":100}),
    Object.freeze({"id": "moroccan-peach-runtz-5", "name": "Moroccan Peach × Runtz", "units": 5, "image": "seed-moroccan-peach-runtz-5-pack428.webp", "plantImage": "plant-moroccan-peach-runtz.webp","demoPrice":105}),
    Object.freeze({"id": "gmo-runtz-5", "name": "GMO × Runtz", "units": 5, "image": "seed-gmo-runtz-5-pack428.webp", "plantImage": "plant-gmo-runtz.webp","demoPrice":120}),
    Object.freeze({"id": "honey-banana-runtz-5", "name": "Honey Banana × Runtz", "units": 5, "image": "seed-honey-banana-runtz-5-pack428.webp", "plantImage": "plant-honey-banana-runtz.webp","demoPrice":95}),
    Object.freeze({"id":"papaya-oz-melon-runtz-5","name":"Papaya Oz Melon × Runtz","units":5,"image":"seed-papaya-oz-melon-runtz-5-pack428.webp", "plantImage": "plant-papaya-oz-melon-runtz.webp","demoPrice":115}),
    Object.freeze({"id":"honey-beltz-runtz-5","name":"Honey Beltz × Runtz","units":5,"image":"seed-honey-beltz-runtz-5-pack428.webp", "plantImage": "plant-honey-beltz-runtz.webp","demoPrice":105}),
    Object.freeze({"id":"madd-fruit-runtz-5","name":"Madd Fruit × Runtz","units":5,"image":"seed-madd-fruit-runtz-5-pack428.webp", "plantImage": "plant-madd-fruit-runtz.webp","demoPrice":120}),
    Object.freeze({"id":"banana-punch-runtz-5","name":"Banana Punch × Runtz","units":5,"image":"seed-banana-punch-runtz-5-pack429.webp", "plantImage": "plant-banana-punch-runtz.webp","demoPrice":90}),
    Object.freeze({"id":"zorros-runtz-5","name":"Zorros × Runtz","units":5,"image":"seed-zorros-runtz-5-pack428.webp", "plantImage": "plant-zorros-runtz.webp","demoPrice":110}),
    Object.freeze({"id":"tangieberto-runtz-5","name":"Tangieberto × Runtz","units":5,"image":"seed-tangieberto-runtz-5-pack428.webp", "plantImage": "plant-tangieberto-runtz.webp","demoPrice":100}),
    Object.freeze({"id":"tollymon-runtz-5","name":"Tollymon × Runtz","units":5,"image":"seed-tollymon-runtz-5-pack428.webp","plantImage":"plant-tollymon-runtz.webp","demoPrice":80}),
    Object.freeze({"id":"rainbow-guava-runtz-5","name":"Rainbow Guava × Runtz","units":5,"image":"seed-rainbow-guava-runtz-5-pack428.webp","plantImage":"plant-rainbow-guava-runtz.webp","demoPrice":110}),
    Object.freeze({"id":"hashburger-runtz-5","name":"Hashburger × Runtz","units":5,"image":"seed-hashburger-runtz-5-pack429.webp", "plantImage": "plant-hashburger-runtz.webp","demoPrice":115})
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
  // Tasting notes are editorial profiles, not batch assays. Flavors can overlap.
  const visual = [
  [
    [
      "peach",
      "cherry",
      "citrus"
    ],
    [
      "fruit",
      "bright"
    ],
    "Melocotón maduro y cereza ácida, con un giro de cáscara cítrica."
  ],
  [
    [
      "garlic",
      "fuel",
      "cherry"
    ],
    [
      "bold",
      "fruit"
    ],
    "Ajo y combustible, con la acidez de la cereza como contraste."
  ],
  [
    [
      "banana",
      "tropical",
      "cherry"
    ],
    [
      "fruit",
      "sweet"
    ],
    "Plátano maduro y fruta dulce, con un toque de cereza."
  ],
  [
    [
      "strawberry",
      "guava",
      "cherry"
    ],
    [
      "fruit"
    ],
    "Fresa y guayaba al frente, con un toque de cereza ácida."
  ],
  [
    [
      "banana",
      "tropical",
      "citrus"
    ],
    [
      "fruit",
      "sweet",
      "bright"
    ],
    "Plátano de caramelo y fruta tropical, con un contrapunto cítrico."
  ],
  [
    [
      "papaya",
      "melon",
      "cherry"
    ],
    [
      "fruit",
      "sweet"
    ],
    "Papaya y melón maduros, redondeados por un toque de cereza ácida."
  ],
  [
    [
      "cream",
      "vanilla",
      "cherry"
    ],
    [
      "sweet",
      "fruit"
    ],
    "Crema y vainilla con un contraste de cereza ácida."
  ],
  [
    [
      "mandarin",
      "lime",
      "cherry"
    ],
    [
      "bright",
      "fruit"
    ],
    "Mandarina y lima, con cereza ácida de fondo."
  ],
  [
    [
      "tropical",
      "candy",
      "citrus"
    ],
    [
      "fruit",
      "sweet",
      "bright"
    ],
    "Fruta tropical y caramelo, con un contraste de cáscara cítrica."
  ],
  [
    [
      "tropical",
      "banana",
      "cherry"
    ],
    [
      "fruit",
      "sweet"
    ],
    "Fruta tropical y plátano cremoso, con un toque ácido de cereza."
  ],
  [
    [
      "cherry",
      "bloodOrange",
      "fuel"
    ],
    [
      "fruit",
      "bright",
      "bold"
    ],
    "Cereza ácida y naranja sanguina sobre un fondo de gas y hachís."
  ],
  [
    [
      "fuel",
      "earth",
      "cherry"
    ],
    [
      "bold",
      "fruit"
    ],
    "Combustible y tierra, con un contraste de cereza."
  ],
  [
    [
      "peach",
      "citrus",
      "candy"
    ],
    [
      "fruit",
      "bright",
      "sweet"
    ],
    "Melocotón maduro, cáscara cítrica y caramelo ácido."
  ],
  [
    [
      "fuel",
      "garlic",
      "tropical"
    ],
    [
      "bold",
      "fruit"
    ],
    "Combustible y ajo, con un fondo de fruta dulce."
  ],
  [
    [
      "banana",
      "honey",
      "cream"
    ],
    [
      "fruit",
      "sweet"
    ],
    "Plátano cremoso, miel y un dulzor de caramelo."
  ],
  [
    [
      "papaya",
      "melon",
      "candy"
    ],
    [
      "fruit",
      "sweet"
    ],
    "Papaya y melón jugoso con un remate de caramelo de fruta."
  ],
  [
    [
      "banana",
      "tropical",
      "candy"
    ],
    [
      "fruit",
      "sweet"
    ],
    "Plátano cremoso y fruta tropical con un toque de caramelo."
  ],
  [
    [
      "tropical",
      "candy",
      "fuel"
    ],
    [
      "fruit",
      "sweet",
      "bold"
    ],
    "Fruta madura y caramelo, con un fondo de gas."
  ],
  [
    [
      "banana",
      "candy",
      "citrus"
    ],
    [
      "fruit",
      "sweet",
      "bright"
    ],
    "Plátano y caramelo, con un posible toque cítrico."
  ],
  [
    [
      "candy",
      "tropical"
    ],
    [
      "sweet",
      "fruit"
    ],
    "Caramelo frutal, con una nota de fruta tropical."
  ],
  [
    [
      "mandarin",
      "lime",
      "candy"
    ],
    [
      "bright",
      "fruit",
      "sweet"
    ],
    "Mandarina y lima con un remate de caramelo."
  ],
  [
    [
      "banana",
      "tropical",
      "candy"
    ],
    [
      "fruit",
      "sweet"
    ],
    "Caramelo de plátano y fruta tropical."
  ],
  [
    [
      "tropical",
      "candy",
      "guava"
    ],
    [
      "fruit",
      "sweet"
    ],
    "Fruta tropical y caramelo, con la guayaba como posible matiz."
  ],
  [
    [
      "earth",
      "fuel",
      "candy"
    ],
    [
      "bold",
      "sweet"
    ],
    "Tierra y gas con un dulzor de caramelo de fondo."
  ]
];
  const noteText = {"lime":["Lima","Lime","Lime","Citron vert","ليمون أخضر"],"bloodOrange":["Naranja sanguina","Blood orange","Arancia rossa","Orange sanguine","برتقال دموي"],"peach":["Melocotón","Peach","Pesca","Pêche","خوخ"],"cherry":["Cereza","Cherry","Ciliegia","Cerise","كرز"],"citrus":["Cítricos","Citrus","Agrumi","Agrumes","حمضيات"],"garlic":["Ajo","Garlic","Aglio","Ail","ثوم"],"earth":["Tierra","Earth","Terra","Terre","تراب"],"banana":["Plátano","Banana","Banana","Banane","موز"],"honey":["Miel","Honey","Miele","Miel","عسل"],"strawberry":["Fresa","Strawberry","Fragola","Fraise","فراولة"],"guava":["Guayaba","Guava","Guava","Goyave","جوافة"],"lemon":["Limón","Lemon","Limone","Citron","ليمون"],"candy":["Caramelo","Candy","Caramella","Bonbon","حلوى"],"papaya":["Papaya","Papaya","Papaya","Papaye","بابايا"],"melon":["Melón","Melon","Melone","Melon","شمام"],"vanilla":["Vainilla","Vanilla","Vaniglia","Vanille","فانيليا"],"cream":["Crema","Cream","Crema","Crème","قشدة"],"mandarin":["Mandarina","Mandarin","Mandarino","Mandarine","يوسفي"],"tropical":["Fruta tropical","Tropical fruit","Frutta tropicale","Fruits tropicaux","فاكهة استوائية"],"spice":["Especias","Spice","Spezie","Épices","توابل"],"fuel":["Combustible","Fuel","Carburante","Carburant","وقود"],"berries":["Frutos del bosque","Berries","Frutti di bosco","Fruits des bois","توت بري"]};
  const translations = {"es":["Explora las colecciones por línea parental y descubre las notas de cada cruce.","Colecciones","Sabores","Todas","Líneas índicas","Líneas sativas","Otros híbridos","Todos los perfiles","Frutal","Cítrico","Dulce","Terroso","Del plátano dulce a la cereza ácida y la naranja sanguina, con fondos de tierra y gas.","La línea Trop Cherry recorre cereza, cítricos y fruta tropical.","Runtz reúne cruces de caramelo, fruta y especias.","Ver ficha","Cerrar","Anterior","Siguiente","No hay fichas con esta combinación.","Perfil aromático","Melocotón de Moroccan Peaches (Purple City Genetics) con la línea Trop Cherry de Relentless Genetics: Tropicana Cookies × Cherry Cookies F3."],"en":["Explore collections by parent line and discover the notes of each cross.","Collections","Flavors","All","Indica lines","Sativa lines","Other hybrids","All profiles","Fruity","Citrus","Sweet","Earthy","Sweet banana, tart cherry and blood orange, with earthy and gassy undertones.","The Trop Cherry line ranges from cherry and citrus to tropical fruit.","Runtz brings together candy, fruit and spice profiles.","View details","Close","Previous","Next","No entries match this combination.","Aromatic profile","Moroccan Peaches (Purple City Genetics) meets the Trop Cherry line by Relentless Genetics: Tropicana Cookies × Cherry Cookies F3."],"it":["Esplora le collezioni per linea parentale e scopri le note di ogni incrocio.","Collezioni","Sapori","Tutte","Linee indica","Linee sativa","Altri ibridi","Tutti i profili","Fruttato","Agrumato","Dolce","Terroso","Banana dolce, ciliegia acidula e arancia rossa, con note terrose e di gas.","La linea Trop Cherry spazia dalla ciliegia agli agrumi fino alla frutta tropicale.","Runtz riunisce profili di caramella, frutta e spezie.","Vedi scheda","Chiudi","Precedente","Successivo","Nessuna scheda per questa combinazione.","Profilo aromatico","Moroccan Peaches (Purple City Genetics) incontra la linea Trop Cherry di Relentless Genetics: Tropicana Cookies × Cherry Cookies F3."],"fr":["Explorez les collections par lignée parentale et découvrez les notes de chaque croisement.","Collections","Saveurs","Toutes","Lignées indica","Lignées sativa","Autres hybrides","Tous les profils","Fruité","Agrumes","Sucré","Terreux","Banane douce, cerise acidulée et orange sanguine, sur un fond terreux et de carburant.","La lignée Trop Cherry passe de la cerise aux agrumes et aux fruits tropicaux.","Runtz rassemble des profils de bonbon, de fruits et d’épices.","Voir la fiche","Fermer","Précédent","Suivant","Aucune fiche pour cette combinaison.","Profil aromatique","Moroccan Peaches (Purple City Genetics) rencontre la lignée Trop Cherry de Relentless Genetics : Tropicana Cookies × Cherry Cookies F3."],"ar-MA":["استكشف المجموعات حسب السلالة الأم وتعرّف على نكهات كل تهجين.","المجموعات","النكهات","الكل","سلالات إنديكا","سلالات ساتيفا","هجن أخرى","كل النكهات","فاكهي","حمضي","حلو","ترابي","من الموز الحلو إلى الكرز الحامض والبرتقال الدموي، مع نغمات ترابية ووقودية.","تمتد سلالة Trop Cherry من الكرز والحمضيات إلى الفاكهة الاستوائية.","تجمع Runtz بين نغمات الحلوى والفاكهة والتوابل.","عرض التفاصيل","إغلاق","السابق","التالي","لا توجد نتائج لهذه المجموعة.","الطابع العطري","تلتقي Moroccan Peaches من Purple City Genetics بسلالة Trop Cherry من Relentless Genetics: Tropicana Cookies × Cherry Cookies F3."]};

  const keyNames = ['intro','collections','flavors','all','indica','sativa','hybrid','allFlavors','fruit','bright','sweet','bold','indicaCopy','sativaCopy','hybridCopy','details','close','prev','next','empty','aroma','moroccan'];
  const labels = Object.fromEntries(Object.entries(translations).map(([locale,values]) => [locale,Object.fromEntries(keyNames.map((key,i) => [key,values[i]]))]));
  const locales = Object.keys(labels);
  const familyKeys = ['indica','sativa','hybrid'];
  const flavorKeys = ['fruit','bright','sweet','bold'];
  const unitsText = {es:'ud',en:'pcs',it:'pz',fr:'u','ar-MA':'وحدات'};
  const editorial = Object.fromEntries(entries.map((entry,i) => [entry.id,visual[i]]));
  const familyOf = entry => /^(banana-punch|hashburger)/.test(entry.id) ? 'indica' : entry.name.endsWith('Trop Cherry') ? 'sativa' : 'hybrid';
  const premiumIds = new Set([...entries].sort((a,b) => b.demoPrice - a.demoPrice || a.name.localeCompare(b.name,'en')).slice(0,Math.round(entries.length * .4)).map(entry => entry.id));
  const $ = id => document.getElementById(id);
  const grid = $('seed-grid'), dialog = $('seed-dialog');
  let chosenFamily = 'all', chosenFlavor = 'allFlavors', current = null, origin = null;
  let renderedLang;
  const lang = () => Object.hasOwn(labels, document.documentElement.lang) ? document.documentElement.lang : 'es';
  const label = () => labels[lang()];
  const note = key => noteText[key][locales.indexOf(lang())];
  const discounted = value => Math.round(value * 70) / 100;
  const seedUnitPrice = entry => discounted(entry.demoPrice) / entry.units;
  const seedTotal = (entry, quantity) => HN_CURRENCY.formatQuantity(seedUnitPrice(entry),quantity);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function node(tag, cls, content) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (content !== undefined) el.textContent = content;
    return el;
  }
  function fillNotes(target, entry) {
    target.replaceChildren(...editorial[entry.id][0].map(key => node('span','seed-note-chip',note(key))));
  }
  function profile(entry) {
    if (lang() === 'es') return editorial[entry.id][2];
    const [a,b,c] = editorial[entry.id][0].map(key => note(key).toLocaleLowerCase(lang()));
    if (!c) return ({
      en: () => `${note(editorial[entry.id][0][0])}, with a note of ${b}.`,
      it: () => `Note di ${a} e ${b}.`,
      fr: () => `Notes de ${a} et de ${b}.`,
      'ar-MA': () => `نفحات من ${a} و${b}.`
    })[lang()]();
    return ({
      en: () => `${note(editorial[entry.id][0][0])} up front, with notes of ${b} and a hint of ${c} on the finish.`,
      it: () => `Note di ${a} in apertura, con ${b} e un finale di ${c}.`,
      fr: () => `Une ouverture sur ${a}, suivie de notes de ${b} et d’une pointe de ${c} en finale.`,
      'ar-MA': () => `يبرز طابع ${a} أولاً، مع نغمات ${b} ولمسة أخيرة من ${c}.`
    })[lang()]();
  }
  const sheetLabels = {
    es: ['Parentales','Colección','Formato','Formatos disponibles','semillas'],
    en: ['Parent strains','Collection','Format','Available formats','seeds'],
    it: ['Varietà parentali','Collezione','Formato','Formati disponibili','semi'],
    fr: ['Variétés parentes','Collection','Format','Formats disponibles','graines'],
    'ar-MA': ['السلالات الأم','المجموعة','العبوة','العبوات المتاحة','بذور']
  };
  const priceLabels = {
    es:['Precio','/ semilla'], en:['Price','/ seed'], it:['Prezzo','/ seme'],
    fr:['Prix','/ graine'], 'ar-MA':['السعر','/ للبذرة']
  };
  // Set plantImage on an entry when its own photograph is available.
  const stockPlant = 'seed-plant-illustration.webp';
  const galleryLabels = {
    es:['Producto','Imagen ilustrativa','Planta','Ver planta','Ver producto','Planta de cannabis genérica'],
    en:['Product','Illustrative image','Plant','See plant','See product','Generic cannabis plant'],
    it:['Prodotto','Immagine illustrativa','Pianta','Vedi pianta','Vedi prodotto','Pianta di cannabis generica'],
    fr:['Produit','Image d’illustration','Plante','Voir la plante','Voir le produit','Plant de cannabis générique'],
    'ar-MA':['المنتج','صورة توضيحية','النبتة','عرض النبتة','عرض المنتج','نبتة قنب عامة']
  };
  let showingPlant = false;
  function renderGallery() {
    if (!current) return;
    const [product, example, plant, toPlant, toProduct, stockAlt] = galleryLabels[lang()];
    const art = $('seed-dialog-image');
    const source = showingPlant ? (current.plantImage || stockPlant) : current.image;
    if (art.getAttribute('src') !== source) art.src = source;
    art.alt = showingPlant ? (current.plantImage ? plant + ': ' + current.name : stockAlt) : current.name;
    if (showingPlant) art.style.removeProperty('filter');
    else gradePhoto(art,current);
    $('seed-sheet-premium').hidden = showingPlant || !premiumIds.has(current.id);
    $('seed-photo-count').textContent = packNumber(showingPlant ? 2 : 1) + ' / ' + packNumber(2);
    $('seed-photo-caption').textContent = showingPlant ? (current.plantImage ? plant : example) : product;
    $('seed-photo-action').textContent = showingPlant ? toProduct : toPlant;
    const rtl = document.documentElement.dir === 'rtl';
    $('seed-photo-arrow').textContent = showingPlant === rtl ? '→' : '←';
  }
  const parentsOf = entry => entry.name.split(' × ');
  const packSizes = [3,5,10,20];
  let selectedPack = 5;
  const packNumber = size => new Intl.NumberFormat(lang()).format(size);
  const packUnit = size => lang() === 'ar-MA' && size === 20 ? 'بذرة' : sheetLabels[lang()][4];
  function selectPack(size) {
    selectedPack = size;
    $('seed-dialog-units').textContent = packNumber(size) + ' ' + packUnit(size);
    $('seed-price-total').textContent = seedTotal(current,size);
    for (const button of $('seed-format-options').children) {
      button.setAttribute('aria-pressed',String(Number(button.dataset.units) === size));
    }
  }
  function renderPackOptions(title) {
    $('seed-formats-title').textContent = title;
    const target = $('seed-format-options');
    const focused = target.contains(document.activeElement) ? document.activeElement.dataset.units : null;
    target.replaceChildren(...packSizes.map(size => {
      const button = node('button','seed-format-card');
      button.type = 'button';
      button.dataset.units = String(size);
      button.append(node('span','seed-format-number',packNumber(size)),node('span','seed-format-unit',packUnit(size)));
      button.addEventListener('click', () => selectPack(size));
      return button;
    }));
    selectPack(selectedPack);
    if (focused) target.querySelector('[data-units="' + focused + '"]')?.focus({preventScroll:true});
  }
  const crown = window.HN_CHAMPIONS;
  const crownText = () => crown.copy[lang()];
  const crownSeal = 'premium-corona.svg?v=734';
  const crownArtwork = entry => entry.image + '?v=734';
  const crownVial = entry => 'url("corona-vial-' + entry.slug + '.webp?v=739")';
  const crownNotes = (target,entry) => {
    target.replaceChildren(...entry.notes.map(key => node('span','seed-note-chip',crown.notes[key][locales.indexOf(lang())])));
  };
  // Reference prices are defined in EUR for the five-seed pack.
  const crownListPrice = entry => entry.award?.[0] === 1 ? 140 : entry.award ? 130 : 120;
  function crownPrice(entry) {
    const reference = crownListPrice(entry);
    const total = HN_CURRENCY.formatQuantity(discounted(reference) / entry.units, entry.units);
    const price = node('div','seed-card-price crown-pack-price');
    const info = node('div','crown-pack-meta');
    const referenceLabel = {es:'Precio de referencia',en:'Reference price',it:'Prezzo di riferimento',fr:'Prix de référence','ar-MA':'السعر المرجعي'}[lang()];
    const old = node('del','crown-reference',HN_CURRENCY.format(reference));
    old.setAttribute('aria-label',referenceLabel + ': ' + old.textContent);
    old.title = referenceLabel;
    info.append(old, node('span','discount-tag','−30%'));
    price.append(info,node('strong','',total),node('span','crown-card-caption',packNumber(entry.units) + ' ' + packUnit(entry.units)));
    return price;
  }
  const flavorTitleColors = {
    peach:'#ffac88', smoothie:'#ffc079', banana:'#ebce73', orange:'#f8a86d',
    lemon:'#ece18a', grape:'#d7afe5', cherry:'#ef9ba8', strawberry:'#f5a3ad',
    chocolate:'#dbaf8d', cookies:'#e9c28f', 'bubble gum':'#e7a5c2',
    guava:'#eda891', papaya:'#f8b17f', melon:'#d1d598'
  };
  function renderFlavorTitle(title,name) {
    const key = name.toLowerCase();
    const re = key === 'orange nerds smoothie' ? /\b(smoothie)\b/i :
      key === 'chocolate grape' ? /\b(grape)\b/i :
      /\b(bubble gum|peach|banana|orange|lemon|grape|cherry|strawberry|chocolate|cookies|guava|papaya|melon)\b/i;
    const match = re.exec(name);
    if (!match) { title.textContent = name; return; }
    const accent = node('span','seed-ficha-flavor',match[0]);
    accent.style.setProperty('--seed-flavor-title',flavorTitleColors[match[0].toLowerCase()]);
    title.replaceChildren(name.slice(0,match.index),accent,name.slice(match.index+match[0].length));
  }
  function crownModal() {
    const t = crownText();
    dialog.dataset.family = 'corona';
    dialog.style.setProperty('--crown-accent',current.accent);
    dialog.style.setProperty('--crown-vial',crownVial(current));
    $('seed-sheet-brand').textContent = 'HAS-SEEDS / ' + t[0];
    $('seed-sheet-index').textContent = String(crown.entries.indexOf(current)+1).padStart(2,'0')+' / '+crown.entries.length;
    const title = $('seed-dialog-title');
    renderFlavorTitle(title,current.name);
    title.dir = 'ltr';
    const art = $('seed-dialog-image');
    art.src = crownArtwork(current);
    art.alt = current.name;
    art.style.removeProperty('filter');
    const seal = $('seed-sheet-premium');
    seal.src = crownSeal; seal.alt = t[6]; seal.hidden = false;
    $('seed-photo-count').textContent = '';
    $('seed-photo-caption').textContent = t[19];
    $('seed-photo-switch').hidden = true;
    const story = $('crown-story'), source = $('crown-profile-source');
    story.hidden = false;
    $('crown-sheet-price').replaceChildren(crownPrice(current));
    $('crown-profile-title').textContent = t[3];
    crownNotes($('crown-profile-notes'), current);
    const history = $('crown-history-text');
    history.textContent = current.story;
    history.lang = 'es'; history.dir = 'ltr';
    history.hidden = false;
    source.hidden = !current.source || current.award?.[6] === current.source;
    source.href = current.source || '#';
    source.textContent = t[5];
    const panel = $('crown-award');
    panel.hidden = !current.award;
    panel.replaceChildren();
    if (current.award) {
      const [place,event,location,year,category,entrant,href] = current.award;
      const heading = node('h3','crown-award-kicker',t[4]); heading.id = 'crown-award-title';
      const text = node('strong','crown-award-event',event);
      const where = node('p','crown-award-location',location + ' · ' + year);
      const rank = new Intl.NumberFormat(lang()).format(place);
      const details = node('p','crown-award-result', (lang() === 'es' ? rank + '.º ' + t[9] : ['fr','it'].includes(lang()) ? rank+'ᵉ '+t[9] : lang() === 'en' ? rank + ({1:'st',2:'nd',3:'rd'}[place] || 'th') + ' ' + t[9] : t[9]+' '+rank) + ' · ' + t[10+crown.categories.indexOf(category)]);
      const credit = node('p','crown-award-credit',entrant);
      const link = node('a','crown-source',t[5]); link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer';
      panel.append(heading,text,where,details,credit,link);
    }
    $('seed-close').setAttribute('aria-label', label().close);
  }
  function updateDialog() {
    if (!current) return;
    if (current.crown) { crownModal(); return; }
    $('seed-sheet-brand').textContent = 'HAS-SEEDS';
    $('seed-photo-switch').hidden = false;
    $('crown-story').hidden = true;
    $('crown-award').hidden = true;
    dialog.style.removeProperty('--crown-accent');
    dialog.style.removeProperty('--crown-vial');
    const seal = $('seed-sheet-premium');
    seal.src = 'hn-premium.webp'; seal.alt = 'Premium';
    const t = label();
    const [parent, family, format, formats] = sheetLabels[lang()];
    dialog.dataset.family = familyOf(current);
    const title = $('seed-dialog-title');
    renderFlavorTitle(title,current.name);
    title.dir = 'ltr';
    $('seed-sheet-index').textContent = String(entries.indexOf(current) + 1).padStart(2,'0') + ' / ' + entries.length;
    renderGallery();
    $('seed-parent-label').textContent = parent;
    const cross = $('seed-sheet-parents');
    cross.dir = 'ltr';
    const [first,second] = parentsOf(current);
    const join = node('span','seed-parent-cross','×');
    cross.replaceChildren(node('span','seed-parent',first),join,node('span','seed-parent',second));
    $('seed-family-label').textContent = family;
    $('seed-sheet-family').textContent = t[familyOf(current)];
    $('seed-format-label').textContent = format;
    $('seed-aroma-title').textContent = t.aroma;
    $('seed-description').textContent = profile(current);
    fillNotes($('seed-dialog-notes'),current);
    const lineage = $('seed-lineage');
    lineage.hidden = current.id !== 'moroccan-peaches-trop-cherry-5';
    lineage.textContent = lineage.hidden ? '' : t.moroccan;
    const [priceLabel,per] = priceLabels[lang()];
    $('seed-price-label').textContent = priceLabel;
    $('seed-price-unit').textContent = HN_CURRENCY.formatQuantity(seedUnitPrice(current),1,{unit:true}) + ' ' + per;
    renderPackOptions(formats);
    $('seed-close').setAttribute('aria-label', t.close);
  }
  function createCrownCard(entry) {
    const t = crownText();
    const card = node('article','seed-card crown-card'); card.dataset.id = entry.id;
    card.style.setProperty('--crown-accent', entry.accent);
    const art = node('div','seed-visual crown-visual');
    art.style.setProperty('--crown-vial',crownVial(entry));
    const img = node('img','seed-pack'); img.src = crownArtwork(entry); img.alt = entry.name;
    img.loading = 'lazy'; img.decoding = 'async'; img.width = 1672; img.height = 941;
    const seal = node('img','seed-premium crown-seal'); seal.src = crownSeal; seal.alt = t[6]; seal.width = 240; seal.height = 240;
    art.append(img,seal);
    const info = node('div','seed-copy'), title = node('h4','',entry.name), chips = node('div','seed-notes');
    title.dir = 'ltr'; crownNotes(chips,entry);
    const bottom = node('div','seed-card-bottom');
    const context = node('span','crown-card-caption',entry.award ? t[4] + ' · ' + entry.award[3] : t[8]);
    const button = node('button','seed-details',t[2]);
    const ns = 'http://www.w3.org/2000/svg';
    const arrow = document.createElementNS(ns,'svg'), path = document.createElementNS(ns,'path');
    arrow.setAttribute('viewBox','0 0 16 16'); arrow.setAttribute('aria-hidden','true');
    path.setAttribute('d','M4 12l8-8M6 4h6v6'); arrow.append(path); button.append(arrow);
    button.type = 'button'; button.setAttribute('aria-label',t[2] + ': ' + entry.name);
    button.addEventListener('click', () => {
      if (document.body.dataset.age !== 'accepted') return;
      origin = button; current = entry; showingPlant = false; updateDialog(); dialog.showModal(); dialog.scrollTop = 0;
    });
    bottom.append(crownPrice(entry),button);
    info.append(node('span','seed-kicker',t[0]),title,chips,context,bottom);
    card.append(art,info);
    return card;
  }
  function createCard(entry) {
    const t = label();
    const card = node('article','seed-card');
    card.dataset.id = entry.id;
    const art = node('div','seed-visual');
    const im = node('img','seed-pack');
    im.src = entry.image; im.alt = entry.name; im.loading = 'lazy'; im.decoding = 'async'; im.width = 1376; im.height = 768;
    gradePhoto(im,entry);
    art.append(im);
    if (premiumIds.has(entry.id)) {
      const seal = node('img','seed-premium');
      seal.src = 'hn-premium.webp'; seal.alt = 'Premium'; seal.width = 420; seal.height = 420;
      art.append(seal);
    }
    const copy = node('div','seed-copy');
    const title = node('h4','',entry.name);
    title.dir = 'ltr';
    const chips = node('div','seed-notes');
    fillNotes(chips,entry);
    const line = node('div','seed-card-bottom');
    const price = node('div','seed-card-price');
    const original = node('div','seed-original-line');
    original.append(node('del','',HN_CURRENCY.formatQuantity(entry.demoPrice / entry.units,entry.units)),node('span','discount-tag','−30%'));
    price.append(original,node('strong','',seedTotal(entry,entry.units)));
    const action = node('button','seed-details',t.details);
    const svgNS = 'http://www.w3.org/2000/svg';
    const actionIcon = document.createElementNS(svgNS,'svg');
    actionIcon.setAttribute('viewBox','0 0 16 16');
    actionIcon.setAttribute('aria-hidden','true');
    actionIcon.setAttribute('focusable','false');
    const iconPath = document.createElementNS(svgNS,'path');
    iconPath.setAttribute('d','M4 12l8-8M6 4h6v6');
    actionIcon.append(iconPath);
    action.append(actionIcon);
    action.type = 'button';
    action.setAttribute('aria-label', t.details + ': ' + entry.name);
    action.addEventListener('click', () => {
      if (document.body.dataset.age !== 'accepted') return;
      origin = action;
      current = entry; showingPlant = false; selectedPack = entry.units; updateDialog(); dialog.showModal(); dialog.scrollTop = 0;
    });
    line.append(price,action);
    copy.append(node('span','seed-kicker',(entry.name.endsWith('Trop Cherry') ? 'TROP CHERRY' : 'RUNTZ') + ' / ' + entry.units + ' ' + unitsText[lang()]),title,chips,line);
    card.append(art,copy);
    return card;
  }
  function makeCarousel(family, records) {
    const t = label();
    const row = node('section','seed-collection');
    row.dataset.family = family;
    const header = node('div','seed-collection-header');
    const isCrown = family === 'corona';
    const title = node('h3','',isCrown ? crownText()[0] : t[family]);
    title.id = 'title-' + family;
    row.setAttribute('aria-labelledby',title.id);
    const info = node('div','seed-collection-copy');
    const ordinal = String(familyKeys.indexOf(family) + 1).padStart(2,'0');
    info.append(node('span','seed-index',isCrown ? 'HAS-SEEDS / 2026–2027' : ordinal + ' / ' + String(records.length).padStart(2,'0')),title,node('p','',isCrown ? crownText()[1] : t[family + 'Copy']));
    const arrows = node('div','seed-arrows');
    const rtl = document.documentElement.dir === 'rtl';
    const prev = node('button','',rtl ? '→' : '←'), next = node('button','',rtl ? '←' : '→');
    const rail = node('div','seed-rail');
    rail.id = 'rail-' + family;
    rail.tabIndex = 0;
    rail.setAttribute('role','group');
    rail.setAttribute('aria-labelledby', title.id);
    [prev,next].forEach((el,i) => {el.type='button'; el.setAttribute('aria-label',i ? t.next : t.prev); el.setAttribute('aria-controls',rail.id);});
    records.forEach(entry => rail.append(isCrown ? createCrownCard(entry) : createCard(entry)));
    const step = () => rail.firstElementChild.getBoundingClientRect().width + (parseFloat(getComputedStyle(rail).columnGap) || 0);
    const move = direction => rail.scrollBy({left:step() * direction * (rtl ? -1 : 1),behavior:reducedMotion.matches ? 'instant' : 'smooth'});
    const sync = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const pos = Math.abs(rail.scrollLeft);
      prev.disabled = pos < 2; next.disabled = max-pos < 2;
      if (max < 2) rail.tabIndex = -1;
      else rail.tabIndex = 0;
    };
    prev.addEventListener('click',() => move(-1));
    next.addEventListener('click',() => move(1));
    rail.addEventListener('keydown',e => {
      if (e.target !== rail || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      move((e.key === 'ArrowRight' ? 1 : -1) * (rtl ? -1 : 1));
    });
    rail.addEventListener('scroll',sync,{passive:true});
    const observer = new ResizeObserver(sync);
    observer.observe(rail);
    observers.push(observer);
    requestAnimationFrame(sync);
    arrows.append(prev,next); header.append(info,arrows); row.append(header,rail);
    return row;
  }
  const lookup = $('seed-search'), clearLookup = $('seed-search-clear'), matchCount = $('seed-search-count');
  const searchCopy = {
    es:['Buscar por variedad o parental','Buscar variedad','Borrar búsqueda','resultados','Ninguna variedad coincide. Prueba otro nombre o cambia los filtros.'],
    en:['Search by variety or parent','Search varieties','Clear search','results','No matching varieties. Try another name or change the filters.'],
    it:['Cerca per varietà o parentale','Cerca varietà','Cancella ricerca','risultati','Nessuna varietà corrispondente. Prova un altro nome o modifica i filtri.'],
    fr:['Rechercher une variété ou un parent','Rechercher une variété','Effacer la recherche','résultats','Aucune variété ne correspond. Essaie un autre nom ou modifie les filtres.'],
    'ar-MA':['البحث باسم الصنف أو الصنف الأبوي','البحث عن صنف','مسح البحث','نتائج','لا توجد أصناف مطابقة. جرّب اسماً آخر أو غيّر الفلاتر.']
  };
  const searchKey = value => value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const namesById = new Map(entries.map(entry => [entry.id, searchKey(entry.name)]));
  let searchTimer;
  function resetLookup() {
    lookup.value = '';
    lookup.focus({preventScroll:true});
    clearTimeout(searchTimer);
    render(null,true);
  }
  lookup.addEventListener('input', () => {
    clearLookup.hidden = !lookup.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => render(null,true),110);
  });
  lookup.addEventListener('keydown', event => {
    if (event.key === 'Escape' && lookup.value) {
      event.preventDefault();
      resetLookup();
    }
  });
  clearLookup.addEventListener('click',resetLookup);
  $('crown-jump').addEventListener('click', () => {
    chosenFamily = 'all'; chosenFlavor = 'allFlavors'; lookup.value = '';
    clearTimeout(searchTimer);
    render(null,true);
    const heading = $('title-corona');
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'start',behavior:reducedMotion.matches ? 'instant' : 'smooth'});
  });


  let observers = [];
  function render(refocus, fromLookup = false) {
    const t = label();
    const positions = Object.fromEntries([...grid.querySelectorAll('.seed-rail')].map(rail => [rail.id,rail.scrollLeft]));
    const [searchLabel,placeholder,clearLabel,countLabel,noMatch] = searchCopy[lang()];
    $('seed-search-label').textContent = searchLabel;
    lookup.placeholder = placeholder;
    $('crown-jump').firstChild.textContent = crownText()[0] + ' ';
    clearLookup.setAttribute('aria-label',clearLabel);
    clearLookup.hidden = !lookup.value;
    const query = searchKey(lookup.value);
    const tokens = query ? query.split(' ') : [];
    $('seed-note').textContent = t.intro;
    const group = (id,name,keys,value,onChange) => {
      const target = $(id);
      $(id + '-title').textContent = t[name];
      target.replaceChildren(...keys.map(key => {
        const button = node('button','',t[key]);
        button.type = 'button';
        button.dataset.key = key;
        button.setAttribute('aria-pressed',String(key === value));
        button.addEventListener('click',() => {
          if (key === value) return;
          onChange(key);
          render({id,key});
          document.querySelector('main').scrollTo({top:0,behavior:'instant'});
        });
        return button;
      }));
    };
    group('seed-families','collections',['all',...familyKeys],chosenFamily,key => chosenFamily = key);
    group('seed-flavors','flavors',['allFlavors',...flavorKeys],chosenFlavor,key => chosenFlavor = key);
    observers.forEach(ob => ob.disconnect()); observers = [];
    const families = chosenFamily === 'all' ? familyKeys : [chosenFamily];
    const sets = families.map(family => [family, entries.filter(entry => familyOf(entry) === family && tokens.every(token => namesById.get(entry.id).includes(token)) && (chosenFlavor === 'allFlavors' || editorial[entry.id][1].includes(chosenFlavor)))]).filter(([,records]) => records.length);
    if (chosenFamily === 'all' && chosenFlavor === 'allFlavors') {
      const records = crown.entries.filter(entry => {
        const name = searchKey(entry.name + ' ' + (crown.aliases[entry.slug] || ''));
        return tokens.every(token => name.includes(token));
      });
      if (records.length) sets.push(['corona',records]);
    }
    grid.replaceChildren(...sets.map(([family,records]) => makeCarousel(family,records)));
    if (!refocus && !fromLookup && renderedLang === lang()) for (const rail of grid.querySelectorAll('.seed-rail')) rail.scrollLeft = positions[rail.id] ?? 0;
    renderedLang = lang();
    $('seed-empty').hidden = sets.length > 0;
    $('seed-empty').textContent = query ? noMatch : t.empty;
    const total = sets.reduce((sum,[,records]) => sum + records.length,0);
    const singular = {es:'resultado',en:'result',it:'risultato',fr:'résultat','ar-MA':'نتيجة'};
    matchCount.textContent = query && total ? new Intl.NumberFormat(lang()).format(total) + ' ' + (total === 1 ? singular[lang()] : countLabel) : '';
    if (dialog.open) updateDialog();
    if (refocus) $(refocus.id).querySelector('[data-key="' + refocus.key + '"]')?.focus({preventScroll:true});
  }
  $('seed-photo-switch').addEventListener('click', () => {
    showingPlant = !showingPlant;
    renderGallery();
  });
  $('seed-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    const fallback = current && grid.querySelector('[data-id="' + current.id + '"] button');
    if (origin && origin.isConnected) origin.focus({preventScroll:true});
    else if (fallback) fallback.focus({preventScroll:true});
    current = origin = null;
  });
  document.addEventListener('age:locked', () => { if (dialog.open) dialog.close(); });
  document.addEventListener('showcase:render', event => {
    const isArchive = event.detail.section === 'archive';
    if (!isArchive && dialog.open) dialog.close();
    if (renderedLang !== lang()) render();
  });
  document.addEventListener('currency:change',() => render());
  render();
})();

