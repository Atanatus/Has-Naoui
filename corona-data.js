/* Each distinction belongs to the product and entrant named in its source. */
window.HN_CHAMPIONS = (() => {
  const sources = {
    garlotti:'https://www.phinestcannabis.com/garlotti',
    rs11:'https://cannabiscult.co/success/connoisseur_flower_pack_tournament_finals',
    white:'https://www.feelingfrosty.com/awards',
    moroccan:'https://farmerscupofficial.com/farmers-cup-420-edition-2024/',
    donny:'https://cannabiscup.com/winners/events/2023-new-mexico-high-times-cannabis-cup-winners',
    mac:'https://hightimes.com/news/the-winners-of-the-cannabis-cup-northern-california-peoples-choice-edition-2021/',
    bubble:'https://www.royalqueenseeds.com/feminized-cannabis-seeds/182-bubblegum-xl.html',
    orange:'https://high95.com/finalists/',
    grape:'https://www.leafly.com/news/strains-products/emerald-cup-2024-winners-list',
    la:'https://dnagenetics.com/about/',
    spritzer:'https://www.oregongrowerscup.com/winners/',
    log:'https://www.theerrlcup.com/errl-cup-results-spring-2023/'
  };
  const notes = {
    garlic:['Ajo','Garlic','Aglio','Ail','ثوم'], gas:['Combustible','Fuel','Carburante','Carburant','وقود'],
    spice:['Especias','Spice','Spezie','Épices','توابل'], orange:['Naranja','Orange','Arancia','Orange','برتقال'],
    lime:['Lima','Lime','Lime','Citron vert','ليمون أخضر'], cream:['Crema','Cream','Crema','Crème','قشدة'],
    candy:['Caramelo','Candy','Caramella','Bonbon','حلوى'], peach:['Melocotón','Peach','Pesca','Pêche','خوخ'],
    earth:['Tierra','Earth','Terra','Terre','تراب'], lemon:['Limón','Lemon','Limone','Citron','ليمون'],
    floral:['Flores','Floral','Fiori','Floral','أزهار'], gum:['Chicle','Bubblegum','Gomma da masticare','Chewing-gum','علكة'],
    grape:['Uva','Grape','Uva','Raisin','عنب'], cocoa:['Cacao','Cocoa','Cacao','Cacao','كاكاو'],
    pine:['Pino','Pine','Pino','Pin','صنوبر'], mandarin:['Mandarina','Mandarin','Mandarino','Mandarine','يوسفي'],
    wood:['Madera','Wood','Legno','Bois','خشب'], vanilla:['Vainilla','Vanilla','Vaniglia','Vanille','فانيليا'],
    citrus:['Cítricos','Citrus','Agrumi','Agrumes','حمضيات'], herbs:['Hierbas','Herbal','Erbe','Herbes','أعشاب'],
    fruit:['Fruta madura','Ripe fruit','Frutta matura','Fruits mûrs','فاكهة ناضجة'], berries:['Frutos rojos','Berries','Frutti rossi','Fruits rouges','توت']
  };
  // Award order: place, event, location, year, localized category, entrant, source.
  const entries = [
    ['garlotti','Garlotti','#a5d77f','garlic','garlic gas spice','Phinest describe un aroma de ajo y combustible, con un carácter más punzante que dulce.',sources.garlotti],
    ['white-the-fuck','White the Fuck','#d9e7f2','ice','','Blanco glacial y plata oscura: la escarcha del monograma contrasta con el negro satinado de la lata.'],
    ['rs-11','RS 11','#d564f0','rainbow','lime orange gas','También conocida como Rainbow Sherbert #11. THC Design describe lima, naranja y combustible, y asocia su selección con una sensación calmada.','https://thcdesign.com/strains/rs11/',[1,'Connoisseur Flower Tournament Finals','Missouri',2025,'flower','Local Cannabis',sources.rs11]],
    ['white-runtz','White Runtz','#e5bcf0','crystal','candy berries','La imagen mezcla escarcha plateada y tonos de caramelo. Su palmarés incluye un extracto presentado por Feeling Frosty y Cosmic & Peak Organics.',null,[1,'The Emerald Cup','Santa Rosa, California',2022,'resin','Feeling Frosty · Cosmic & Peak Organics',sources.white]],
    ['orange-nerds-smoothie','Orange Nerds Smoothie','#ff8d48','smoothie','','Naranja brillante y confitería ácida como inspiración de diseño. La paleta lleva esa idea al envase con un tono de mandarina y burbujas de confitería.'],
    ['moroccan-peach','Moroccan Peach','#ffa784','peach','peach citrus','La referencia del palmarés aparece como Moroccan Peaches. El premio de Farmers Cup reconoce el cartucho de Hashish con ese nombre, no un cruce posterior ni estas semillas.',null,[1,'Farmers Cup · 420 Edition','California',2024,'vape','Hashish · Moroccan Peaches',sources.moroccan]],
    ['donny-burger','Donny Burger','#b7cc68','burger','garlic gas earth','El diseño toma su lado más sabroso: ajo, tierra y un fondo de combustible. En Nuevo México, la muestra de Enchanted Botanicals subió al podio de flor índica.',null,[3,'High Times Cannabis Cup','Nuevo México',2023,'indica','Enchanted Botanicals',sources.donny]],
    ['miracle-alien-cookies','Miracle Alien Cookies','#ac8bf4','orbit','cream citrus spice','Conocida como MAC. El acabado de azúcar glas y la órbita del envase aluden a su aspecto escarchado y a su nombre.','https://www.breakwateratc.com/mac',[1,'High Times Cannabis Cup','Norte de California',2021,'hybrid','Sovereign',sources.mac]],
    ['bubble-gum-xl','Bubble Gum XL','#ee89b0','bubble','gum candy floral','Royal Queen Seeds describe un perfil dulce de chicle. Su historia remite a la familia Bubble Gum; no trasladamos los premios de la variedad original a la versión XL.',sources.bubble],
    ['orange-runtz','Orange Runtz','#ff8a36','orange','orange candy','La naranja y el caramelo inspiran el empaque. High 95 registra una muestra de concentrado de Mint House bajo este nombre.',null,[6,'High 95','Maine',2024,'concentrate','Mint House',sources.orange]],
    ['grape-gas','Grape Gas','#b979f4','grape','grape gas','Uva oscura y combustible como contraste. Moon Valley Cannabis ganó con una presentación de flor sin infusión en la Emerald Cup.',null,[1,'The Emerald Cup','Oakland, California',2024,'preroll','Moon Valley Cannabis',sources.grape]],
    ['chocolate-cake','Chocolate Cake','#ce916e','cake','cocoa vanilla','El diseño evoca capas de cacao y vainilla. El cobre y el marrón tostado dan al envase un acabado de pastelería oscura.'],
    ['la-confidential','L.A. Confidential','#579cc1','skyline','pine earth spice','DNA Genetics recoge su tercer puesto en la categoría índica de la High Times Cannabis Cup de 2004: una pieza de la primera etapa del banco.',sources.la,[3,'High Times Cannabis Cup','Ámsterdam',2004,'indica','DNA Genetics',sources.la]],
    ['24k-gold','24K Gold','#f4be56','gold','mandarin earth gas','Kosher Tangie es otro nombre para el cruce Kosher Kush × Tangie. El envase toma de ahí su contraste de mandarina y metal cálido.','https://weedmaps.com/brands/flora-farms/products/flora-farms-flora-farms-24k-gold-kosher-tangie-tier-1-3-5g',[2,'Santa Cruz Cup','Santa Cruz, California',2016,'outdoor','Crockett Family Farms · Kosher Tangie','https://weedmaps.com/brands/flora-farms/products/flora-farms-flora-farms-24k-gold-kosher-tangie-tier-1-3-5g']],
    ['confidential-tahoe','Confidential Tahoe','#72bfb0','mountain','','Lago, roca y líneas de bosque marcan el diseño. El motivo de montaña y bosque la diferencia de la edición L.A. Confidential.'],
    ['lemon-spritzer','Lemon Spritzer','#d8e764','lemon','lemon citrus','El envase interpreta el nombre con piel de limón y burbujas. Lemon Spritzer tiene su propia ficha: no hereda los premios de Spritzer.'],
    ['spritzer','Spritzer','#94d5ac','spritz','citrus grape','El envase refleja un contraste fresco entre cítricos y uva. La muestra de Cannassentials figura en el archivo oficial de Oregon Growers Cup.',null,[1,'Oregon Growers Cup','Oregón',2023,'greenhouse','Cannassentials',sources.spritzer]],
    ['log-cabin','Log Cabin','#cf9b64','forest','wood pine','El diseño evoca madera y pino. En Arizona, el Errl Cup de primavera de 2023 registra como participante una flor de Sublime con ese nombre; la inscripción no equivale a un podio.',sources.log],
    ['chocolate-grape','Chocolate Grape','#ba82c6','choc-grape','cocoa grape','Cacao y uva tinta como dirección de arte. El granate y el violeta enmarcan un racimo con una onza de chocolate.']
  ].map(([slug,name,accent,motif,profile,story,source,award])=>({id:'crown-'+slug,slug,name,accent,motif,notes:profile.split(' ').filter(Boolean),story,source,award,units:5,crown:true,image:'corona-'+slug+'.svg'}));
  const copy = {
    es:['Selección Corona','Colección premium 2026–2027','Ver ficha','Perfil e inspiración','Palmarés','Ver fuente','Premium con corona','Inspiración visual','Selección de archivo','puesto','Flor','Flor híbrida','Flor índica','Resina viva','Cartucho sin disolventes','Concentrados','Pre-roll sin infusión','Híbrida de exterior','Invernadero','Edición editorial · 5 semillas'],
    en:['Crown Selection','Premium collection 2026–2027','View details','Profile and artwork','Awards','View source','Crowned Premium','Artwork inspiration','Archive selection','place','Flower','Hybrid flower','Indica flower','Live resin','Solventless cartridge','Concentrates','Non-infused pre-roll','Outdoor hybrid','Greenhouse','Editorial edition · 5 seeds'],
    it:['Selezione Corona','Collezione premium 2026–2027','Vedi scheda','Profilo e ispirazione','Premi','Vedi fonte','Premium con corona','Ispirazione visiva','Selezione d’archivio','posto','Fiore','Fiore ibrido','Fiore indica','Resina viva','Cartuccia senza solventi','Concentrati','Pre-roll non infuso','Ibrido outdoor','Serra','Edizione editoriale · 5 semi'],
    fr:['Sélection Couronne','Collection premium 2026–2027','Voir la fiche','Profil et inspiration','Palmarès','Voir la source','Premium Couronne','Inspiration visuelle','Sélection d’archives','place','Fleur','Fleur hybride','Fleur indica','Résine fraîche','Cartouche sans solvant','Concentrés','Préroulé non infusé','Hybride extérieur','Serre','Édition éditoriale · 5 graines'],
    'ar-MA':['تشكيلة التاج','التشكيلة المميزة ٢٠٢٦–٢٠٢٧','عرض التفاصيل','الطابع والإلهام','الجوائز','عرض المصدر','تشكيلة التاج المميزة','الإلهام البصري','مختارات الأرشيف','المركز','زهرة','زهرة هجينة','زهرة إنديكا','راتنج طازج','خرطوشة بلا مذيبات','مستخلصات','لفافة غير مدعّمة','هجين خارجي','دفيئة','إصدار تحريري · ٥ بذور']
  };
  const categories=['flower','hybrid','indica','resin','vape','concentrate','preroll','outdoor','greenhouse'];
  const aliases={'rs-11':'rs11 rainbow sherbert 11','miracle-alien-cookies':'mac','moroccan-peach':'moroccan peaches','24k-gold':'kosher tangie 24k'};
  return {entries,notes,copy,categories,aliases};
})();
