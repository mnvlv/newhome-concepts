// Прототип New Home Concept: общие данные, шапка и подвал, избранное и корзина (в браузере), перекраска ткани по маске.
(function () {
  'use strict';
  // Язык страницы: русские страницы лежат в prototype/, английские копии — в prototype/en/ с <html lang="en">
  var EN = document.documentElement.lang === 'en';
  var LANG = EN ? 'en' : 'ru';
  // Английские страницы на уровень глубже: пути к картинкам, логотипу и маскам получают префикс
  var UP = EN ? '../' : '';
  var IMG = UP + '../assets/img/';
  var LOGO = UP + '../brand/logo/svg/';
  var MARK = LOGO + 'mark-brown.svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.documentElement.classList.add('js');
  // Текст на языке страницы из пары { ru, en }; строки и числа возвращаются как есть
  function loc(v) { return v && typeof v === 'object' && 'ru' in v ? v[LANG] : v; }

  // ---------- Тексты интерфейса ----------
  var T = {
    ru: {
      menus: [
        { t: 'Разработка проекта', h: 'От планировки до готового дома', ord: true, items: [
          ['Планировка', 'Замер и решение по зонам'], ['Дизайн-проект', 'Стиль, материалы, спецификация'],
          ['Подбор мебели и материалов', 'Мебель, полы, свет, текстиль'], ['Образцы и расчёт', 'Цена и срок до оплаты'],
          ['Производство', 'Контроль по эталону'], ['Доставка и сборка', 'Принимаем вместе с Вами']],
          fig: ['materials-plan.jpg', 'Можно прийти на любой этап или доверить весь путь.', 'Обсудить проект', 'index.html#contact'] },
        { t: 'Подбор мебели', h: 'Подбор мебели', items: [
          ['Мебель на заказ', 'Размер, ткань и отделка под проект'], ['Капсула для гостиной', 'Первая собственная коллекция', 'index.html#capsule'],
          ['Подберём по фото', 'Пришлите фото, найдём или сделаем'], ['Ткани и отделки', 'Образцы в руках до оплаты']],
          fig: ['sofa-arch.jpg', 'Диван из капсулы: ткань и оттенок дерева выбираются под Ваш дом.', 'Смотреть диван', 'product.html?id=sofa'] },
        { t: 'Каталог мебели', h: 'Каталог мебели', catalog: true, items: [],
          fig: ['armchair.jpg', 'Больше 2 000 моделей из Китая, России и Европы.', 'Весь каталог', 'index.html#catalog'] },
        { t: 'Дизайнерам и архитекторам', h: 'Дизайнерам и архитекторам', items: [
          ['Условия партнёрства', 'Как работаем с бюро'], ['Образцы материалов', 'Ткани, дерево и камень'],
          ['Спецификация и расчёт', 'На языке проекта'], ['Ведение до объекта', 'Срок, приёмка, рекламации']],
          fig: ['materials.jpg', 'Отдельные условия для дизайнеров и архитекторов.', 'Стать партнёром', 'index.html#contact'] }
      ],
      all: 'Весь каталог',
      contacts: 'Контакты',
      city: 'Москва, карта 2ГИС',
      cityBurger: 'Контакты и карта 2ГИС',
      home: 'New Home Concept, на главную',
      fav: 'Избранное',
      cart: 'Корзина',
      cta: 'Обсудить проект',
      burger: 'Меню',
      lang: 'Язык сайта',
      switchTo: 'Switch to English',
      tagline: 'Мебель на заказ и комплектация интерьеров. С 2002 года.',
      fCatalog: 'Каталог',
      capsule: 'Капсула для гостиной',
      company: 'Компания',
      about: 'О компании',
      faq: 'Вопросы и ответы',
      partners: 'Дизайнерам и архитекторам',
      geo: 'Производство и доставка',
      projects: 'Проекты',
      legal: 'ООО «Новый Дом», с 2002 года',
      privacy: 'Политика конфиденциальности',
      consent: 'Согласие на обработку персональных данных',
      cookies: 'Политика cookie',
      cookieSettings: 'Настройки cookie',
      metaFabric: 'Ткань на выбор',
      metaWood: 'Массив',
      hide: 'Скрыть',
      favAdd: 'В избранное: ',
      favOn: 'Добавлено в избранное.',
      favOff: 'Убрано из избранного',
      open: 'Открыть',
      added: 'Добавлено в корзину',
      request: 'Оформить запрос',
      toCart: 'В корзину',
      inCart: 'В корзине',
      newIn: 'Новое в каталоге',
      discuss: 'Обсудить',
      close: 'Закрыть',
      files: 'Файлов: ',
      missName: 'имя',
      missPhone: 'телефон',
      missJoin: ' и ',
      miss: function (what) { return 'Укажите ' + what + ', чтобы мы могли связаться с Вами.'; },
      noConsent: 'Отметьте согласие на обработку персональных данных.',
      made: function (country) { return 'Производство: ' + country + '.'; },
      asPhoto: ', как на фото',
      maskOn: 'Перекраска по маске обивки.',
      showSample: 'Показать образец рядом с фото',
      sampleOn: 'Фото в исходной ткани, выбранный образец справа внизу.',
      recolor: 'Перекрасить фото',
      noMask: 'Для этой модели маски нет: показываем фото и образец выбранной ткани рядом.',
      photoMain: 'Основное фото',
      photoInterior: 'Фото в интерьере',
      interiorAlt: 'Интерьер с мебелью коллекции',
      inFav: 'В избранном',
      toFav: 'В избранное',
      less: 'Меньше',
      more: 'Больше',
      remove: 'Удалить',
      unfav: 'Убрать',
      cartEmpty: 'Корзина пуста',
      cartEmptyText: 'Добавьте модели из каталога. Мы пришлём расчёт с ценой и сроком, оплачивать на сайте ничего не нужно.',
      favEmpty: 'В избранном пусто',
      favEmptyText: 'Отмечайте модели сердечком в каталоге. Список сохранится в этом браузере, регистрация не нужна.',
      toCatalog: 'Перейти в каталог',
      items: ['позиция', 'позиции', 'позиций'],
      openCart: 'Открыть корзину',
      copied: 'Ссылка на список скопирована',
      linkPrompt: 'Ссылка на список',
      cookieLabel: 'Согласие на cookie',
      cookieText: 'Мы используем cookie. Необходимые нужны, чтобы работали корзина и избранное. Аналитические помогают понять, что улучшить на сайте. Подробнее в <a href="cookies.html">политике cookie</a>.',
      now: 'Сейчас: ',
      nowAll: 'разрешены все cookie',
      nowMin: 'только необходимые',
      accept: 'Принять',
      onlyNeeded: 'Только необходимые'
    },
    en: {
      menus: [
        { t: 'Interior projects', h: 'From floor plan to finished home', ord: true, items: [
          ['Floor plan', 'Measurements and zoning'], ['Interior design', 'Style, materials, specification'],
          ['Furniture and materials', 'Furniture, floors, lighting, textiles'], ['Samples and quote', 'Price and lead time before you pay'],
          ['Production', 'Checked against the approved sample'], ['Delivery and assembly', 'We sign it off together with you']],
          fig: ['materials-plan.jpg', 'Join at any stage or trust us with the whole journey.', 'Discuss a project', 'index.html#contact'] },
        { t: 'Furniture selection', h: 'Furniture selection', items: [
          ['Made-to-order furniture', 'Size, fabric and finish to suit the project'], ['Living room capsule', 'Our first in-house collection', 'index.html#capsule'],
          ['Find it from a photo', 'Send a photo and we will find or make it'], ['Fabrics and finishes', 'Samples in your hands before you pay']],
          fig: ['sofa-arch.jpg', 'A sofa from the capsule: fabric and wood tone are chosen to suit your home.', 'View the sofa', 'product.html?id=sofa'] },
        { t: 'Furniture catalogue', h: 'Furniture catalogue', catalog: true, items: [],
          fig: ['armchair.jpg', 'More than 2,000 models from China, Russia and Europe.', 'Full catalogue', 'index.html#catalog'] },
        { t: 'For designers and architects', h: 'For designers and architects', items: [
          ['Partnership terms', 'How we work with studios'], ['Material samples', 'Fabric, wood and stone'],
          ['Specification and quote', 'In the language of your project'], ['Support through to handover', 'Lead times, acceptance, claims']],
          fig: ['materials.jpg', 'Dedicated terms for designers and architects.', 'Become a partner', 'index.html#contact'] }
      ],
      all: 'Full catalogue',
      contacts: 'Contacts',
      city: 'Moscow, 2GIS map',
      cityBurger: 'Contacts and 2GIS map',
      home: 'New Home Concept, home page',
      fav: 'Favourites',
      cart: 'Basket',
      cta: 'Discuss a project',
      burger: 'Menu',
      lang: 'Site language',
      switchTo: 'Перейти на русский',
      tagline: 'Made-to-order furniture and interior fit-out. Since 2002.',
      fCatalog: 'Catalogue',
      capsule: 'Living room capsule',
      company: 'Company',
      about: 'About us',
      faq: 'Questions and answers',
      partners: 'For designers and architects',
      geo: 'Production and delivery',
      projects: 'Projects',
      legal: 'Novy Dom LLC, since 2002',
      privacy: 'Privacy policy',
      consent: 'Consent to personal data processing',
      cookies: 'Cookie policy',
      cookieSettings: 'Cookie settings',
      metaFabric: 'Choice of fabric',
      metaWood: 'Solid wood',
      hide: 'Hide',
      favAdd: 'Add to favourites: ',
      favOn: 'Added to favourites.',
      favOff: 'Removed from favourites',
      open: 'Open',
      added: 'Added to your basket',
      request: 'Request a quote',
      toCart: 'Add to basket',
      inCart: 'In basket',
      newIn: 'New in the catalogue',
      discuss: 'Discuss',
      close: 'Close',
      files: 'Files: ',
      missName: 'your name',
      missPhone: 'your phone number',
      missJoin: ' and ',
      miss: function (what) { return 'Please enter ' + what + ' so that we can get in touch with you.'; },
      noConsent: 'Please tick the box to consent to the processing of personal data.',
      made: function (country) { return 'Made in ' + country + '.'; },
      asPhoto: ', as in the photo',
      maskOn: 'Recoloured using the upholstery mask.',
      showSample: 'Show the sample next to the photo',
      sampleOn: 'Photo in the original fabric, the selected sample is in the bottom right corner.',
      recolor: 'Recolour the photo',
      noMask: 'There is no mask for this model, so we show the photo with the selected fabric sample next to it.',
      photoMain: 'Main photo',
      photoInterior: 'Photo in an interior',
      interiorAlt: 'Interior with furniture from the collection',
      inFav: 'In favourites',
      toFav: 'Add to favourites',
      less: 'Decrease quantity',
      more: 'Increase quantity',
      remove: 'Remove',
      unfav: 'Remove',
      cartEmpty: 'Your basket is empty',
      cartEmptyText: 'Add pieces from the catalogue. We will send you a quote with the price and lead time; there is nothing to pay on the site.',
      favEmpty: 'You have no favourites yet',
      favEmptyText: 'Mark pieces with the heart in the catalogue. The list is saved in this browser, no registration needed.',
      toCatalog: 'Go to the catalogue',
      items: ['item', 'items'],
      openCart: 'Open basket',
      copied: 'Link to the list copied',
      linkPrompt: 'Link to the list',
      cookieLabel: 'Cookie consent',
      cookieText: 'We use cookies. Essential cookies keep the basket and favourites working. Analytics cookies help us understand what to improve on the site. Read more in our <a href="cookies.html">cookie policy</a>.',
      now: 'Current setting: ',
      nowAll: 'all cookies allowed',
      nowMin: 'essential cookies only',
      accept: 'Accept',
      onlyNeeded: 'Essential only'
    }
  };
  var t = T[LANG];

  // ---------- Данные (в рабочем сайте приходят из Payload) ----------
  var FABRICS = [
    { id: 'milk', name: { ru: 'Букле молочный', en: 'Bouclé, milk' }, hex: null, dot: '#EAE3D6' },
    { id: 'sand', name: { ru: 'Букле песочный', en: 'Bouclé, sand' }, hex: '#C9AE8C' },
    { id: 'powder', name: { ru: 'Букле пудровый', en: 'Bouclé, powder pink' }, hex: '#CFA597' },
    { id: 'olive', name: { ru: 'Велюр оливковый', en: 'Velour, olive' }, hex: '#6B6D48' },
    { id: 'terra', name: { ru: 'Велюр терракотовый', en: 'Velour, terracotta' }, hex: '#995233' },
    { id: 'graphite', name: { ru: 'Шенилл графитовый', en: 'Chenille, graphite' }, hex: '#4A4744' },
    { id: 'navy', name: { ru: 'Шерсть «синяя ночь»', en: 'Wool, midnight blue' }, hex: '#2D3646' }
  ];
  FABRICS.forEach(function (f) { f.name = loc(f.name); });
  // Отделки дерева. В корзине (localStorage) хранится языконезависимый ключ (walnut, oak, ash),
  // поэтому корзина общая для обоих языков; на экран название выводится через woodName().
  // Старые позиции с русским названием («Орех») распознаются и при загрузке переводятся в ключ.
  var WOOD_LIST = [
    { key: 'walnut', ru: 'Орех', en: 'Walnut' },
    { key: 'oak', ru: 'Дуб натуральный', en: 'Natural oak' },
    { key: 'ash', ru: 'Ясень тонированный', en: 'Tinted ash' }
  ];
  var WOOD_KEYS = WOOD_LIST.map(function (w) { return w.key; });
  var WOODS = WOOD_LIST.map(function (w) { return w[LANG]; }); // подписи на языке страницы
  function woodEntry(v) { for (var i = 0; i < WOOD_LIST.length; i++) { var w = WOOD_LIST[i]; if (w.key === v || w.ru === v || w.en === v) return w; } return null; }
  function woodKey(v) { var w = woodEntry(v); return w ? w.key : v; }    // значение для хранения: ключ или подпись на любом языке → ключ
  function woodName(v) { var w = woodEntry(v); return w ? w[LANG] : v; } // подпись на экране
  // Участок ткани для образцов: светлое букле с фото кресла
  var TEXTURE = { photo: IMG + 'armchair.jpg', rect: [0.148, 0.549, 0.108, 0.108] };

  // Категории каталога: ключ в адресе (?cat=sofas) не зависит от языка, подпись — из словаря
  var CATS = {
    sofas: { ru: 'Диваны', en: 'Sofas' },
    armchairs: { ru: 'Кресла', en: 'Armchairs' },
    beds: { ru: 'Кровати', en: 'Beds' },
    'dining-sets': { ru: 'Столовые группы', en: 'Dining sets' },
    tables: { ru: 'Столики', en: 'Tables' },
    'massage-chairs': { ru: 'Массажные кресла', en: 'Massage chairs' },
    parquet: { ru: 'Паркет и доска', en: 'Parquet and boards' }
  };
  var CAT_ORDER = ['sofas', 'armchairs', 'beds', 'dining-sets', 'tables', 'massage-chairs', 'parquet'];
  // Ключ категории по значению из адреса: ключ, русская или английская подпись (старые ссылки ?cat=Диваны тоже работают)
  function catKey(v) {
    if (!v) return null;
    if (CATS.hasOwnProperty(v)) return v;
    var s = String(v).trim().toLowerCase();
    for (var k in CATS) if (CATS.hasOwnProperty(k) && (CATS[k].ru.toLowerCase() === s || CATS[k].en.toLowerCase() === s || k === s)) return k;
    return null;
  }
  function catLabel(k) { return CATS[k] ? CATS[k][LANG] : ''; }

  var PRODUCTS = {
    armchair: { name: { ru: 'Кресло с глубокой посадкой', en: 'Deep-seat armchair' }, catKey: 'armchairs', c: 'cn', photo: 'armchair.jpg', mask: UP + 'img/armchair-mask.png',
      fabric: true, wood: true, size: { ru: '96 × 88 × 74 см', en: '96 × 88 × 74 cm' }, term: { ru: '45–60 дней', en: '45–60 days' },
      base: { ru: 'Цоколь из массива', en: 'Solid wood plinth' },
      alt: { ru: 'Кресло в светлом букле на ореховом цоколе', en: 'Armchair in light bouclé on a walnut plinth' } },
    sofa: { name: { ru: 'Диван с округлыми формами', en: 'Sofa with rounded lines' }, catKey: 'sofas', c: 'eu', photo: 'sofa-arch.jpg', mask: UP + 'img/sofa-arch-mask.png',
      fabric: true, wood: true, size: { ru: '260 × 105 × 72 см', en: '260 × 105 × 72 cm' }, term: { ru: '60–75 дней', en: '60–75 days' },
      base: { ru: 'Цоколь из массива', en: 'Solid wood plinth' },
      alt: { ru: 'Диван в букле с округлыми подлокотниками у арки', en: 'Bouclé sofa with rounded arms by an arch' } },
    sofa3: { name: { ru: 'Диван трёхместный', en: 'Three-seater sofa' }, catKey: 'sofas', c: 'cn', photo: 'living-room.jpg', mask: UP + 'img/living-room-mask.png', fabric: true, wood: true,
      size: { ru: '280 × 100 × 70 см', en: '280 × 100 × 70 cm' }, term: { ru: '45–60 дней', en: '45–60 days' },
      base: { ru: 'Цоколь из массива', en: 'Solid wood plinth' }, alt: { ru: 'Трёхместный диван в букле', en: 'Three-seater bouclé sofa' } },
    table: { name: { ru: 'Столик на двух опорах', en: 'Two-pedestal table' }, catKey: 'tables', c: 'ru', photo: 'pedestal-table.jpg', wood: true,
      size: { ru: '120 × 60 × 40 см', en: '120 × 60 × 40 cm' }, term: { ru: '30–40 дней', en: '30–40 days' },
      alt: { ru: 'Столик из ореха на двух опорах', en: 'Walnut table on two pedestals' } },
    massage: { name: { ru: 'Массажное кресло', en: 'Massage chair' }, catKey: 'massage-chairs', c: 'cn', photo: null,
      size: { ru: 'по модели', en: 'depends on model' }, term: { ru: '30–45 дней', en: '30–45 days' },
      note: { ru: 'Фото добавим из каталога фабрики', en: 'Photos to follow from the manufacturer’s catalogue' } },
    parquet: { name: { ru: 'Паркет из ореха', en: 'Walnut parquet' }, catKey: 'parquet', c: 'ru', photo: 'materials.jpg',
      size: { ru: 'планка 500 × 90 × 15 мм', en: 'plank 500 × 90 × 15 mm' }, term: { ru: '20–30 дней', en: '20–30 days' },
      note: { ru: 'Собственное производство', en: 'Our own production' }, alt: { ru: 'Образцы паркета и материалов', en: 'Parquet and material samples' } },
    bed: { name: { ru: 'Кровать с мягким изголовьем', en: 'Bed with upholstered headboard' }, catKey: 'beds', c: 'cn', photo: null, fabric: true,
      size: { ru: '180 × 200 см', en: '180 × 200 cm' }, term: { ru: '45–60 дней', en: '45–60 days' },
      note: { ru: 'Фото добавим из каталога фабрики', en: 'Photos to follow from the manufacturer’s catalogue' } },
    modular: { name: { ru: 'Модульный диван', en: 'Modular sofa' }, catKey: 'sofas', c: 'eu', photo: 'fabric-corner.jpg', mask: UP + 'img/fabric-corner-mask.png', fabric: true, wood: true,
      size: { ru: 'модули от 90 см', en: 'modules from 90 cm' }, term: { ru: '60–75 дней', en: '60–75 days' },
      alt: { ru: 'Деталь обивки модульного дивана', en: 'Upholstery detail of the modular sofa' } }
  };
  // Поля товаров — на языке страницы; cat — подпись категории (её же читает ассистент), catKey — ключ для фильтра
  Object.keys(PRODUCTS).forEach(function (id) {
    var p = PRODUCTS[id];
    Object.keys(p).forEach(function (k) { p[k] = loc(p[k]); });
    p.cat = catLabel(p.catKey);
  });
  var COUNTRY = loc({
    ru: { cn: 'Китай', ru: 'Россия', by: 'Беларусь', eu: 'Европа' },
    en: { cn: 'China', ru: 'Russia', by: 'Belarus', eu: 'Europe' }
  });
  function fabricById(id) { for (var i = 0; i < FABRICS.length; i++) if (FABRICS[i].id === id) return FABRICS[i]; return FABRICS[0]; }
  function metaOf(p) {
    var parts = [];
    if (p.fabric) parts.push(t.metaFabric); else if (p.wood) parts.push(t.metaWood); else if (p.note) parts.push(p.note);
    parts.push(COUNTRY[p.c]);
    return parts.join(', ');
  }

  // ---------- Хранилище: избранное и корзина живут в браузере ----------
  var KEY = 'nh-proto-v1', mem = { fav: [], cart: [] };
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.fav && s.cart) mem = s; } catch (e) {}
    mem.cart.forEach(function (l) { if (l.wood) l.wood = woodKey(l.wood); }); // старые позиции: «Орех» → walnut
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} paintCounts(true); }
  load();
  var store = {
    isFav: function (id) { return mem.fav.indexOf(id) >= 0; },
    toggleFav: function (id) { var i = mem.fav.indexOf(id); if (i >= 0) mem.fav.splice(i, 1); else mem.fav.push(id); save(); return i < 0; },
    add: function (id, fabric, wood) {
      wood = wood ? woodKey(wood) : wood; // подпись на любом языке приводим к хранимому значению
      var line = mem.cart.filter(function (l) { return l.id === id && l.fabric === fabric && l.wood === wood; })[0];
      if (line) line.qty++; else mem.cart.push({ id: id, fabric: fabric || null, wood: wood || null, qty: 1 });
      save();
    },
    cartCount: function () { return mem.cart.reduce(function (s, l) { return s + l.qty; }, 0); }
  };

  // ---------- Значки ----------
  var ICON = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l-1 11.5h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>'
  };

  // ---------- Шапка ----------
  // Пункт меню: [название, подпись, ссылка]. Без ссылки пункт ведёт к форме заявки.
  // Категории каталога открывают каталог с фильтром (бывшая полоса категорий под шапкой).
  var MENU = t.menus.map(function (m) {
    var items = m.catalog
      ? [[t.all, '', 'index.html#catalog']].concat(CAT_ORDER.map(function (k) { return [catLabel(k), '', 'index.html?cat=' + k + '#catalog']; }))
      : m.items;
    return { t: m.t, h: m.h, ord: m.ord, fig: m.fig, items: items };
  });
  function menuHref(m, it) { return it[2] || 'index.html#contact'; }

  // ---------- Переключатель языка RU | EN ----------
  // Русская страница ведёт на en/<тот же файл>, английская — на ../<тот же файл>.
  // Адрес и якорь берём в момент нажатия: так сохраняются выбранный товар, фильтр каталога и вкладка корзины.
  function langHref() {
    var file = location.pathname.split('/').pop() || 'index.html';
    return (EN ? '../' : 'en/') + file + location.search + location.hash;
  }
  function langHTML(cls) {
    var other = EN ? 'ru' : 'en';
    var on = '<span class="lang-on" aria-current="true">' + LANG.toUpperCase() + '</span>';
    var a = '<a href="' + langHref() + '" hreflang="' + other + '" lang="' + other + '" title="' + t.switchTo + '" aria-label="' + t.switchTo + '">' + other.toUpperCase() + '</a>';
    return '<span class="lang' + (cls ? ' ' + cls : '') + '" role="group" aria-label="' + t.lang + '">' + (EN ? a + on : on + a) + '</span>';
  }
  ['pointerdown', 'focusin', 'click'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      var a = e.target && e.target.closest && e.target.closest('.lang a');
      if (a) a.href = langHref();
    }, true);
  });
  window.addEventListener('hashchange', function () { document.querySelectorAll('.lang a').forEach(function (a) { a.href = langHref(); }); });

  function headerHTML(page) {
    var menu = MENU.map(function (m, i) {
      var list = m.items.map(function (it) {
        var href = menuHref(m, it);
        return '<li><a href="' + href + '"><strong>' + it[0] + '</strong>' + (it[1] ? '<span>' + it[1] + '</span>' : '') + '</a></li>';
      }).join('');
      var tag = m.ord ? 'ol' : 'ul';
      return '<li><button type="button" aria-expanded="false" aria-controls="mega-' + i + '"><span>' + m.t + '</span></button>' +
        '<div class="mega" id="mega-' + i + '"><div class="wrap"><div><h2>' + m.h + '</h2><' + tag + '>' + list + '</' + tag + '></div>' +
        '<figure><img src="' + IMG + m.fig[0] + '" alt="" loading="lazy"><figcaption>' + m.fig[1] + ' <a href="' + m.fig[3] + '">' + m.fig[2] + '</a></figcaption></figure></div></div></li>';
    }).join('');
    var burger = MENU.map(function (m) {
      return '<details><summary>' + m.t + '</summary>' + m.items.map(function (it) {
        return '<a href="' + menuHref(m, it) + '">' + it[0] + '</a>';
      }).join('') + '</details>';
    }).join('');
    return '<div class="util"><div class="wrap">' +
      '<a class="hide-md" href="tel:+70000000000">+7 (000) 000-00-00</a>' +
      '<a href="mailto:info@newhome.example">info@newhome.example</a>' +
      '<a href="index.html#contact">' + t.contacts + '</a>' +
      '<a class="hide-md" href="https://2gis.ru/moscow" target="_blank" rel="noopener">' + t.city + '</a>' + langHTML() + '</div></div>' +
      '<div class="wrap bar">' +
      '<a class="logo" href="index.html" aria-label="' + t.home + '"><img src="' + LOGO + 'logo-horizontal-brown.svg" alt="New Home Concept"></a>' +
      '<ul class="menu" role="list">' + menu + '</ul>' +
      '<div class="tools">' +
      '<a class="tool" href="cart.html#fav">' + ICON.heart + '<span class="lbl">' + t.fav + '</span><span class="count" data-count="fav" hidden></span></a>' +
      '<a class="tool" href="cart.html">' + ICON.bag + '<span class="lbl">' + t.cart + '</span><span class="count" data-count="cart" hidden></span></a>' +
      '<a class="link-cta cta" href="index.html#contact">' + t.cta + '</a>' +
      '<details class="burger"><summary>' + t.burger + '</summary><div class="panel">' + burger +
      '<a href="cart.html#fav">' + t.fav + '</a><a href="cart.html">' + t.cart + '</a><a href="index.html#contact">' + t.cta + '</a>' +
      '<a href="tel:+70000000000">+7 (000) 000-00-00</a><a href="mailto:info@newhome.example">info@newhome.example</a>' +
      '<a href="https://2gis.ru/moscow" target="_blank" rel="noopener">' + t.cityBurger + '</a>' + langHTML('lang-panel') + '</div></details>' +
      '</div></div>';
  }
  function footerHTML() {
    var cats = CAT_ORDER.slice(0, 4).map(function (k) { return '<a href="index.html?cat=' + k + '#catalog">' + catLabel(k) + '</a>'; }).join('');
    return '<div class="wrap"><div class="cols">' +
      '<div><img src="' + LOGO + 'logo-horizontal-cream.svg" alt="New Home Concept"><p style="color:var(--soft);font-size:14px;margin-top:16px;max-width:30ch">' + t.tagline + '</p></div>' +
      '<div><strong>' + t.fCatalog + '</strong>' + cats + '<a href="index.html#capsule">' + t.capsule + '</a></div>' +
      '<div><strong>' + t.company + '</strong><a href="about.html">' + t.about + '</a><a href="faq.html">' + t.faq + '</a><a href="index.html#partners">' + t.partners + '</a><a href="index.html#geo">' + t.geo + '</a><a href="index.html#contact">' + t.projects + '</a></div>' +
      '<div><strong>' + t.contacts + '</strong><a href="tel:+70000000000">+7 (000) 000-00-00</a><a href="mailto:info@newhome.example">info@newhome.example</a><a href="#">Telegram</a><a href="#">WhatsApp</a><a href="https://2gis.ru/moscow" target="_blank" rel="noopener">' + t.city + '</a></div>' +
      '</div><div class="legal"><span>' + t.legal + '</span>' +
      '<span><a href="privacy.html">' + t.privacy + '</a> · <a href="consent.html">' + t.consent + '</a> · <a href="cookies.html">' + t.cookies + '</a> · <button type="button" class="cookie-open">' + t.cookieSettings + '</button></span></div></div>';
  }

  var page = document.body.getAttribute('data-page');
  var hdr = document.querySelector('[data-header]');
  if (hdr) { hdr.outerHTML = '<header class="header">' + headerHTML(page) + '</header>'; }
  var ftr = document.querySelector('[data-footer]');
  if (ftr) { ftr.outerHTML = '<footer class="footer dark">' + footerHTML() + '</footer>'; }

  function paintCounts(bump) {
    [['fav', mem.fav.length], ['cart', store.cartCount()]].forEach(function (pair) {
      document.querySelectorAll('[data-count="' + pair[0] + '"]').forEach(function (el) {
        var was = el.textContent;
        el.textContent = pair[1];
        el.hidden = !pair[1];
        if (bump && was !== String(pair[1]) && pair[1] && !reduce) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
      });
    });
  }
  paintCounts(false);

  // Плашку прототипа можно скрыть, чтобы она не закрывала страницу
  var note = document.querySelector('.proto-note');
  if (note) {
    var hide = document.createElement('button');
    hide.type = 'button'; hide.className = 'note-x'; hide.textContent = t.hide;
    hide.addEventListener('click', function () { note.remove(); });
    note.appendChild(hide);
  }

  // Выпадающее меню: открывается по наведению и по нажатию, закрывается по Esc и кликом мимо
  var openLi = null, hoverT = 0;
  function setOpen(li) {
    if (openLi && openLi !== li) { openLi.classList.remove('open'); openLi.querySelector('button').setAttribute('aria-expanded', 'false'); }
    openLi = li;
    if (li) { li.classList.add('open'); li.querySelector('button').setAttribute('aria-expanded', 'true'); }
  }
  document.querySelectorAll('.menu > li').forEach(function (li) {
    var btn = li.querySelector('button');
    btn.addEventListener('click', function () { setOpen(openLi === li ? null : li); });
    if (finePointer) {
      li.addEventListener('mouseenter', function () { clearTimeout(hoverT); hoverT = setTimeout(function () { setOpen(li); }, openLi ? 0 : 120); });
      li.addEventListener('mouseleave', function () { clearTimeout(hoverT); hoverT = setTimeout(function () { if (openLi === li) setOpen(null); }, 220); });
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openLi) { var b = openLi.querySelector('button'); setOpen(null); b.focus(); }
  });
  document.addEventListener('click', function (e) { if (openLi && !openLi.contains(e.target)) setOpen(null); });

  // ---------- Всплывающее уведомление ----------
  var toastEl = null, toastT = 0;
  function toast(html) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.innerHTML = html;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }

  // ---------- Перекраска ткани по маске ----------
  // Фото и маска одного размера. Маска: белое — обивка, чёрное — всё остальное.
  // Цвет переносится в линейном пространстве: средняя яркость обивки становится цветом ткани, фактура сохраняется.
  var LIN = new Float32Array(256);
  for (var i = 0; i < 256; i++) { var c = i / 255; LIN[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function toSRGB(v) { v = v <= 0 ? 0 : v >= 1 ? 1 : v; return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055); }
  function hexLin(hex) { var n = parseInt(hex.slice(1), 16); return [LIN[n >> 16 & 255], LIN[n >> 8 & 255], LIN[n & 255]]; }
  function loadImg(src) {
    return new Promise(function (res, rej) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej; im.src = src; });
  }
  var prepCache = {};
  function prepare(photo, mask, rect) {
    var key = photo + '|' + (mask || '') + '|' + (rect || '');
    if (prepCache[key]) return prepCache[key];
    prepCache[key] = Promise.all([loadImg(photo), mask ? loadImg(mask) : null]).then(function (r) {
      // rect — доли размера фото, маска растягивается под фото: так всё работает при любом разрешении файлов
      var im = r[0], W = im.naturalWidth, H = im.naturalHeight, sx = 0, sy = 0, w = W, h = H;
      if (rect) { sx = Math.round(rect[0] * W); sy = Math.round(rect[1] * H); w = Math.round(rect[2] * W); h = Math.round(rect[3] * H); }
      var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      var ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(im, sx, sy, w, h, 0, 0, w, h);
      var base = ctx.getImageData(0, 0, w, h); // на file:// бросит ошибку — тогда работает запасной вариант
      var alpha = new Float32Array(w * h);
      if (r[1]) {
        var mx = r[1].naturalWidth / W, my = r[1].naturalHeight / H;
        ctx.clearRect(0, 0, w, h); ctx.drawImage(r[1], sx * mx, sy * my, w * mx, h * my, 0, 0, w, h);
        var md = ctx.getImageData(0, 0, w, h).data;
        for (var k = 0; k < alpha.length; k++) alpha[k] = md[k * 4] / 255;
      } else alpha.fill(1);
      var d = base.data, lum = new Float32Array(w * h), sum = 0, wsum = 0;
      for (var p = 0; p < lum.length; p++) {
        var L = 0.2126 * LIN[d[p * 4]] + 0.7152 * LIN[d[p * 4 + 1]] + 0.0722 * LIN[d[p * 4 + 2]];
        lum[p] = L; sum += L * alpha[p]; wsum += alpha[p];
      }
      return { w: w, h: h, base: base, alpha: alpha, lum: lum, mean: sum / Math.max(wsum, 1) };
    });
    return prepCache[key];
  }
  function paint(prep, hex, canvas) {
    canvas.width = prep.w; canvas.height = prep.h;
    var ctx = canvas.getContext('2d');
    if (!hex) { ctx.putImageData(prep.base, 0, 0); return; }
    var out = ctx.createImageData(prep.w, prep.h), o = out.data, d = prep.base.data, t = hexLin(hex), m = prep.mean;
    for (var p = 0; p < prep.lum.length; p++) {
      var a = prep.alpha[p], j = p * 4;
      if (a < 0.004) { o[j] = d[j]; o[j + 1] = d[j + 1]; o[j + 2] = d[j + 2]; o[j + 3] = 255; continue; }
      var k = prep.lum[p] / m;
      o[j] = d[j] * (1 - a) + toSRGB(t[0] * k) * a;
      o[j + 1] = d[j + 1] * (1 - a) + toSRGB(t[1] * k) * a;
      o[j + 2] = d[j + 2] * (1 - a) + toSRGB(t[2] * k) * a;
      o[j + 3] = 255;
    }
    ctx.putImageData(out, 0, 0);
  }
  // Образец ткани: участок фактуры, перекрашенный в цвет ткани
  function swatch(canvas, fab) {
    return prepare(TEXTURE.photo, null, TEXTURE.rect).then(function (prep) { paint(prep, fab.hex, canvas); })
      .catch(function () { canvas.replaceWith(Object.assign(document.createElement('span'), { style: 'position:absolute;inset:0;background:' + (fab.hex || fab.dot) })); });
  }
  // Миниатюра товара в выбранной ткани (корзина, избранное)
  function thumb(holder, p, fabId) {
    var fab = fabricById(fabId);
    if (!p.photo) { holder.classList.add('empty'); holder.innerHTML = '<img src="' + MARK + '" alt="">'; return; }
    if (!p.mask || !fab.hex) { holder.innerHTML = '<img src="' + IMG + p.photo + '" alt="">'; return; }
    var cv = document.createElement('canvas'); holder.appendChild(cv);
    prepare(IMG + p.photo, p.mask).then(function (prep) { paint(prep, fab.hex, cv); })
      .catch(function () { holder.innerHTML = '<img src="' + IMG + p.photo + '" alt="">'; });
  }

  // ---------- Карточки каталога ----------
  function cardHTML(id) {
    var p = PRODUCTS[id], href = 'product.html?id=' + id;
    var ph = p.photo ? '<img src="' + IMG + p.photo + '" alt="' + (p.alt || p.name) + '" loading="lazy">' : '<img src="' + MARK + '" alt="" loading="lazy">';
    var dots = p.fabric ? '<span class="dots" aria-hidden="true">' + FABRICS.slice(0, 4).map(function (f) { return '<i style="background:' + (f.hex || f.dot) + '"></i>'; }).join('') + '</span>' : '';
    return '<article class="good" data-id="' + id + '" data-c="' + p.c + '">' +
      '<div class="ph' + (p.photo ? '' : ' empty') + '">' + ph + '<a href="' + href + '" tabindex="-1" aria-hidden="true"></a>' + dots +
      '<button class="fav" type="button" aria-pressed="false" aria-label="' + t.favAdd + p.name + '">' + ICON.heart + '</button></div>' +
      '<h3><a href="' + href + '">' + p.name + '</a></h3><p class="meta">' + metaOf(p) + '</p>' +
      '<button class="add" type="button">' + t.toCart + '</button></article>';
  }
  function wireCards(root) {
    root.querySelectorAll('.good').forEach(function (card) {
      var id = card.getAttribute('data-id'), p = PRODUCTS[id], fav = card.querySelector('.fav'), add = card.querySelector('.add');
      fav.setAttribute('aria-pressed', store.isFav(id));
      fav.addEventListener('click', function () {
        var on = store.toggleFav(id);
        fav.setAttribute('aria-pressed', on);
        toast(on ? t.favOn + ' <a href="cart.html#fav">' + t.open + '</a>' : t.favOff);
      });
      add.addEventListener('click', function () {
        store.add(id, p.fabric ? 'milk' : null, p.wood ? WOOD_KEYS[0] : null);
        add.textContent = t.inCart; add.classList.add('done');
        toast(t.added + '. <a href="cart.html">' + t.request + '</a>');
      });
    });
  }
  var goods = document.querySelector('[data-goods]');
  if (goods) {
    goods.innerHTML = goods.getAttribute('data-goods').split(',').map(cardHTML).join('');
    wireCards(goods);
  }
  // Фильтр по стране: карточки плавно переезжают на новые места
  // Категория приходит из меню шапки или плиток (?cat=sofas#catalog). Ключ не зависит от языка;
  // старые ссылки с подписью (?cat=Диваны, ?cat=Sofas) тоже распознаются.
  var filters = document.querySelector('.filters');
  var it_animate = typeof Element.prototype.animate === 'function';
  var catParam = new URLSearchParams(location.search).get('cat');
  var catState = { c: 'all', cat: catKey(catParam) };
  var catOn = document.querySelector('.cat-on'), catEmpty = document.querySelector('.cat-empty'), catH = document.getElementById('new-h');
  var catH0 = catH ? catH.textContent : t.newIn; // заголовок каталога без фильтра — как в разметке страницы
  function applyCatalog(animate) {
    var items = Array.prototype.slice.call(goods.children), before = new Map();
    items.forEach(function (it) { if (!it.hidden) before.set(it, it.getBoundingClientRect()); });
    items.forEach(function (it) {
      var p = PRODUCTS[it.getAttribute('data-id')];
      it.hidden = (catState.c !== 'all' && p.c !== catState.c) || (catState.cat && p.catKey !== catState.cat);
    });
    if (catH) catH.textContent = catState.cat ? catLabel(catState.cat) : (catH0 || t.newIn);
    if (catOn) catOn.hidden = !catState.cat;
    if (catEmpty) catEmpty.hidden = items.some(function (it) { return !it.hidden; });
    if (!animate || reduce || !it_animate) return;
    animateGoods(items, before);
  }
  function setCat(cat) {
    cat = catKey(cat);
    catState.cat = cat;
    var url = location.pathname + (cat ? '?cat=' + cat : '') + '#catalog';
    history.replaceState(null, '', url);
    applyCatalog(true);
  }
  if (goods) {
    // На главной ссылки на категории не перезагружают страницу, а сразу фильтруют каталог
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]'); if (!a) return;
      var u = new URL(a.getAttribute('href'), location.href);
      var norm = function (p) { return p.replace(/index\.html$/, ''); };
      if (norm(u.pathname) !== norm(location.pathname) || u.hash !== '#catalog') return;
      e.preventDefault();
      if (a.closest('.menu > li')) { clearTimeout(hoverT); setOpen(null); }
      var burger = a.closest('details.burger'); if (burger) burger.open = false;
      setCat(u.searchParams.get('cat'));
      var cat = document.getElementById('catalog');
      if (window.nhScrollTo && !reduce) window.nhScrollTo(cat); else cat.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    });
    var reset = document.querySelector('[data-cat-reset]');
    if (reset) reset.addEventListener('click', function () { setCat(null); });
    if (catState.cat) {
      // Старое значение (?cat=Диваны) заменяем ключом, чтобы переключатель языка и ссылки несли один формат
      if (catParam !== catState.cat) {
        var q = new URLSearchParams(location.search); q.set('cat', catState.cat);
        history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash);
        document.querySelectorAll('.lang a').forEach(function (a) { a.href = langHref(); });
      }
      applyCatalog(false);
    }
  }
  if (filters && goods) filters.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    filters.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    catState.c = b.getAttribute('data-f');
    applyCatalog(true);
  });
  function animateGoods(items, before) {
    items.forEach(function (it, k) {
      if (it.hidden) return;
      var now = it.getBoundingClientRect(), was = before.get(it);
      if (was) it.animate([{ transform: 'translate(' + (was.left - now.left) + 'px,' + (was.top - now.top) + 'px)' }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)' });
      else it.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 80 + k * 40, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  }

  // ---------- Рамки проёма у фото (из варианта C): вырастают, когда фото доходит до экрана ----------
  var portals = document.querySelectorAll('.portal');
  var motionOn = !/[?&](static|motion=(0|off))\b/.test(location.search) && !reduce;
  if (portals.length && motionOn && 'IntersectionObserver' in window) {
    var pObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('p-in'); pObs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -18% 0px' });
    portals.forEach(function (p) { p.classList.add('p-watch'); pObs.observe(p); });
  }

  // ---------- «Производим и привозим» (из варианта A): страны въезжают с разных сторон и встают лесенкой ----------
  var geo = document.querySelector('.geo .countries');
  if (geo && motionOn) {
    var gSpans = geo.querySelectorAll('span'), gFrom = [-1, 1, -1], gTick = 0;
    var gUpdate = function () {
      gTick = 0;
      var r = geo.getBoundingClientRect(), vh = window.innerHeight;
      gSpans.forEach(function (s, i) {
        var t = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75) - i * 0.12)), e = 1 - Math.pow(1 - t, 3);
        s.style.transform = 'translate3d(' + (gFrom[i] * (1 - e) * 38).toFixed(2) + 'vw,0,0)';
        s.style.opacity = (0.1 + 0.9 * e).toFixed(3);
      });
    };
    gSpans.forEach(function (s) { s.style.willChange = 'transform'; });
    window.addEventListener('scroll', function () { if (!gTick) gTick = requestAnimationFrame(gUpdate); }, { passive: true });
    window.addEventListener('resize', gUpdate);
    gUpdate();
  }

  // ---------- «От одного кресла до нового дома»: превью за курсором, по нажатию крупно ----------
  var dirs = document.querySelectorAll('.dirs button');
  if (dirs.length) {
    var lb = document.createElement('div');
    lb.className = 'lb'; lb.hidden = true;
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-labelledby', 'lb-t');
    lb.innerHTML = '<div class="lb-scrim"></div><div class="lb-box"><img alt=""><div class="lb-txt"><h3 id="lb-t"></h3><p></p><a class="link-cta" href="#contact">' + t.discuss + '</a></div>' +
      '<button class="lb-close" type="button">' + t.close + '</button></div>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img'), lbH = lb.querySelector('h3'), lbP = lb.querySelector('p'), lbA = lb.querySelector('a'), lbOpener = null;
    var closeLb = function () { lb.hidden = true; document.documentElement.style.overflow = ''; if (lbOpener) lbOpener.focus(); };
    lb.querySelector('.lb-close').addEventListener('click', closeLb);
    lb.querySelector('.lb-scrim').addEventListener('click', closeLb);
    lbA.addEventListener('click', closeLb);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

    var flt = null, tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    if (finePointer) {
      flt = document.createElement('div'); flt.className = 'float'; flt.setAttribute('aria-hidden', 'true');
      document.body.appendChild(flt);
    }
    var loop = function () {
      var vx = tx - x;
      x += (tx - x) * (reduce ? 1 : 0.15); y += (ty - y) * (reduce ? 1 : 0.15);
      flt.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + (reduce ? 0 : Math.max(-6, Math.min(6, vx * 0.05))).toFixed(2) + 'deg)';
      raf = (Math.abs(tx - x) + Math.abs(ty - y) > 0.3 || flt.classList.contains('show')) ? requestAnimationFrame(loop) : 0;
    };
    dirs.forEach(function (b) {
      var im = b.querySelector('img');
      b.addEventListener('click', function () {
        lbOpener = b;
        lbImg.src = im.currentSrc || im.src; lbImg.alt = im.getAttribute('data-alt') || '';
        lbH.textContent = b.querySelector('h3').textContent;
        lbP.textContent = b.querySelector('p').textContent;
        lbA.textContent = b.getAttribute('data-cta') || t.discuss;
        lbA.href = b.getAttribute('data-href') || '#contact';
        lb.hidden = false; document.documentElement.style.overflow = 'hidden';
        if (flt) flt.classList.remove('show');
        if (!reduce && it_animate) {
          var from = im.getBoundingClientRect(), to = lbImg.getBoundingClientRect();
          lbImg.animate([{ transform: 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px) scale(' + (from.width / to.width) + ',' + (from.height / to.height) + ')', transformOrigin: '0 0' },
            { transform: 'none', transformOrigin: '0 0' }], { duration: 650, easing: 'cubic-bezier(.65,0,.2,1)' });
          lb.querySelector('.lb-scrim').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 });
          lb.querySelector('.lb-txt').animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 250, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        }
        lb.querySelector('.lb-close').focus();
      });
      if (!flt) return;
      b.addEventListener('mouseenter', function (e) {
        if (!flt.classList.contains('show')) { x = tx = e.clientX + 30; y = ty = e.clientY - 105; }
        var url = im.currentSrc || im.src;
        if (flt.getAttribute('data-src') !== url) {
          flt.setAttribute('data-src', url);
          var n = new Image(); n.src = url; n.alt = ''; flt.appendChild(n);
          if (flt.children.length > 1 && !reduce && it_animate) {
            n.animate([{ clipPath: 'inset(0 0 0 100%)', transform: 'scale(1.12)' }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)' })
              .onfinish = function () { while (flt.children.length > 1 && flt.firstChild !== n) flt.removeChild(flt.firstChild); };
          } else while (flt.children.length > 1) flt.removeChild(flt.firstChild);
        }
        flt.classList.add('show');
        if (!raf) raf = requestAnimationFrame(loop);
      });
      b.addEventListener('mousemove', function (e) { tx = e.clientX + 30; ty = e.clientY - 105; });
      b.addEventListener('mouseleave', function () { flt.classList.remove('show'); });
    });
  }

  // ---------- Формы: обязательны только имя и телефон ----------
  document.querySelectorAll('form.form').forEach(function (form) {
    var attach = form.querySelector('.attach'), file = form.querySelector('input[type=file]'), fname = form.querySelector('.attach-name');
    if (attach && file) {
      attach.addEventListener('click', function () { file.click(); });
      file.addEventListener('change', function () {
        var n = file.files.length;
        fname.textContent = n ? (n === 1 ? file.files[0].name : t.files + n) : '';
      });
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = form.querySelector('.form-err'), name = form.querySelector('[name=name]'), phone = form.querySelector('[name=phone]'), ok = form.querySelector('[name=consent]');
      var miss = [];
      if (!name.value.trim()) miss.push(t.missName);
      if (phone.value.replace(/\D/g, '').length < 10) miss.push(t.missPhone);
      if (miss.length || (ok && !ok.checked)) {
        err.textContent = miss.length ? t.miss(miss.join(t.missJoin)) : t.noConsent;
        (miss.length ? (miss[0] === t.missName ? name : phone) : ok).focus();
        return;
      }
      err.textContent = '';
      if (form.hasAttribute('data-cart')) { mem.cart = []; save(); }
      form.classList.add('sent');
      var done = form.querySelector('.form-done');
      done.setAttribute('tabindex', '-1'); done.focus();
    });
  });

  // «Я ...»: выбранный вариант встаёт сразу после «Я», остальные плавно сдвигаются.
  // Порядок меняем только визуально (CSS order), поэтому фокус и стрелки на клавиатуре не сбиваются.
  document.querySelectorAll('.who').forEach(function (fs) {
    var labels = [].slice.call(fs.querySelectorAll('label'));
    function place(animate) {
      var before = labels.map(function (l) { return l.getBoundingClientRect(); });
      labels.forEach(function (l) { l.classList.toggle('on', l.querySelector('input').checked); });
      if (!animate || reduce || !labels[0].animate) return;
      labels.forEach(function (l, i) {
        var r = l.getBoundingClientRect(), dx = before[i].left - r.left, dy = before[i].top - r.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        l.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }],
          { duration: 480, easing: 'cubic-bezier(.65,0,.35,1)' });
      });
    }
    fs.addEventListener('change', function () { place(true); });
    var form = fs.closest('form');
    if (form) form.addEventListener('reset', function () { setTimeout(function () { place(false); }); });
    place(false);
  });

  // ---------- Карточка товара ----------
  if (page === 'product') (function () {
    var params = new URLSearchParams(location.search);
    var id = PRODUCTS[params.get('id')] ? params.get('id') : 'armchair', p = PRODUCTS[id];
    var state = { fabric: p.fabric ? (fabricById(params.get('fabric')).id) : null, wood: p.wood ? WOOD_KEYS[0] : null, mode: p.mask ? 'mask' : 'sample' };
    document.title = p.name + ' — New Home Concept';
    var $ = function (s) { return document.querySelector(s); };
    $('#p-name').textContent = p.name;
    $('#p-cat').textContent = p.cat; $('#p-cat').href = 'index.html?cat=' + p.catKey + '#catalog';
    $('#p-crumb').textContent = p.name;
    $('#p-meta').textContent = (p.note ? p.note + '. ' : '') + t.made(COUNTRY[p.c]);
    $('#p-size').textContent = p.size; $('#p-term').textContent = p.term; $('#p-country').textContent = COUNTRY[p.c];
    if (!p.base) $('#p-base-row').remove(); else $('#p-base').textContent = p.base;

    var stage = $('.stage'), main = $('#p-canvas'), prev = $('#p-prev'), overlay = $('.stage .overlay'), sample = $('.stage .sample');
    var vizNote = $('#p-viz'), modeNote = $('#p-mode'), fabLabel = $('#p-fab-name'), canvasOK = true;

    if (!p.photo) {
      stage.innerHTML = '<img src="' + MARK + '" alt="" style="object-fit:contain;padding:30%;opacity:.35">';
      main = null;
    }

    function setMaskFallback(hex) {
      // Без canvas (например, страница открыта с диска): цветной слой в режиме «умножение» по той же маске
      overlay.style.background = hex || 'transparent';
      overlay.style.webkitMaskImage = overlay.style.maskImage = 'url(' + p.mask + ')';
      overlay.style.webkitMaskMode = overlay.style.maskMode = 'luminance';
      overlay.style.maskSize = overlay.style.webkitMaskSize = '100% 100%';
      overlay.style.opacity = hex ? '1' : '0';
    }
    function render(animate) {
      var fab = state.fabric ? fabricById(state.fabric) : null;
      if (fabLabel) fabLabel.textContent = fab ? fab.name : '';
      if (sample) {
        var showSample = !!fab && (state.mode === 'sample');
        sample.hidden = !showSample;
        if (showSample) { var sc = sample.querySelector('canvas'); swatch(sc, fab); sample.querySelector('span').textContent = fab.name; }
      }
      if (vizNote) vizNote.hidden = !(fab && fab.hex && state.mode === 'mask');
      if (!main) return;
      var hex = state.mode === 'mask' && fab ? fab.hex : null;
      if (!canvasOK) { setMaskFallback(hex); return; }
      prepare(IMG + p.photo, state.mode === 'mask' ? p.mask : null).then(function (prep) {
        if (animate && !reduce && it_animate && main.width) {
          prev.width = main.width; prev.height = main.height;
          prev.getContext('2d').drawImage(main, 0, 0);
          prev.style.visibility = 'visible';
          prev.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], { duration: 700, easing: 'cubic-bezier(.65,0,.2,1)' })
            .onfinish = function () { prev.style.visibility = 'hidden'; };
        }
        paint(prep, hex, main);
      }).catch(function () {
        canvasOK = false;
        main.replaceWith(Object.assign(document.createElement('img'), { src: IMG + p.photo, alt: p.alt || p.name }));
        main = document.createElement('canvas');
        setMaskFallback(hex);
      });
    }

    // Ткани
    var fabBox = $('#p-fabrics');
    if (p.fabric) {
      FABRICS.forEach(function (f) {
        var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('aria-label', f.name + (f.hex ? '' : t.asPhoto)); b.title = f.name;
        b.setAttribute('aria-pressed', f.id === state.fabric);
        var cv = document.createElement('canvas'); b.appendChild(cv); swatch(cv, f);
        b.addEventListener('click', function () {
          if (state.fabric === f.id) return;
          state.fabric = f.id;
          fabBox.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          render(true);
        });
        fabBox.appendChild(b);
      });
    } else $('#p-fabric-opt').remove();
    // Режим: перекраска по маске или образец рядом с фото
    if (p.fabric && p.mask) {
      modeNote.innerHTML = t.maskOn + ' <a href="#" data-mode>' + t.showSample + '</a>';
      modeNote.addEventListener('click', function (e) {
        if (!e.target.hasAttribute('data-mode')) return;
        e.preventDefault();
        state.mode = state.mode === 'mask' ? 'sample' : 'mask';
        modeNote.innerHTML = state.mode === 'mask' ? t.maskOn + ' <a href="#" data-mode>' + t.showSample + '</a>'
          : t.sampleOn + ' <a href="#" data-mode>' + t.recolor + '</a>';
        render(true);
      });
    } else if (p.fabric) {
      modeNote.textContent = t.noMask;
    } else modeNote.remove();
    // Дерево
    var woodBox = $('#p-woods');
    if (p.wood) {
      WOOD_KEYS.forEach(function (w) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = woodName(w); b.setAttribute('aria-pressed', w === state.wood);
        b.addEventListener('click', function () { state.wood = w; woodBox.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
        woodBox.appendChild(b);
      });
    } else $('#p-wood-opt').remove();

    // Галерея: второе фото — интерьер (для прототипа)
    var thumbs = $('#p-thumbs');
    if (p.photo) {
      [p.photo, 'interior-arches.jpg'].forEach(function (src, i) {
        var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', i ? t.photoInterior : t.photoMain);
        b.setAttribute('aria-current', i === 0);
        b.innerHTML = '<img src="' + IMG + src + '" alt="">';
        b.addEventListener('click', function () {
          thumbs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-current', x === b); });
          var alt = stage.querySelector('.alt-img');
          if (i === 0) { if (alt) alt.remove(); return; }
          if (!alt) { alt = document.createElement('img'); alt.className = 'alt-img'; alt.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2'; stage.appendChild(alt); }
          alt.src = IMG + src; alt.alt = t.interiorAlt;
        });
        thumbs.appendChild(b);
      });
    }

    var favBtn = $('#p-fav');
    favBtn.setAttribute('aria-pressed', store.isFav(id));
    favBtn.querySelector('span').textContent = store.isFav(id) ? t.inFav : t.toFav;
    favBtn.addEventListener('click', function () {
      var on = store.toggleFav(id);
      favBtn.setAttribute('aria-pressed', on);
      favBtn.querySelector('span').textContent = on ? t.inFav : t.toFav;
    });
    $('#p-add').addEventListener('click', function () {
      store.add(id, state.fabric, state.wood);
      var fab = state.fabric ? fabricById(state.fabric).name.toLowerCase() : '';
      toast(t.added + (fab ? ': ' + fab : '') + '. <a href="cart.html">' + t.request + '</a>');
    });
    render(false);
  })();

  // ---------- Корзина и избранное ----------
  if (page === 'cart') (function () {
    var params = new URLSearchParams(location.search);
    var shared = params.get('fav') ? params.get('fav').split(',').filter(function (k) { return PRODUCTS[k]; }) : null;
    var tabCart = document.querySelector('[data-tab=cart]'), tabFav = document.querySelector('[data-tab=fav]');
    var paneCart = document.getElementById('pane-cart'), paneFav = document.getElementById('pane-fav');
    function show() {
      var fav = location.hash === '#fav' || !!shared;
      paneCart.hidden = fav; paneFav.hidden = !fav;
      tabCart.setAttribute('aria-current', fav ? 'false' : 'page');
      tabFav.setAttribute('aria-current', fav ? 'page' : 'false');
      document.querySelector('[data-n=cart]').textContent = store.cartCount() || '';
      document.querySelector('[data-n=fav]').textContent = mem.fav.length || '';
      if (!fav) renderCart(); else renderFav();
    }
    window.addEventListener('hashchange', show);
    document.addEventListener('nh:cart', show); // корзину изменил ассистент

    function lineHTML(p, l) {
      var fab = l.fabric ? fabricById(l.fabric) : null, opts = [];
      if (fab) opts.push('<i style="background:' + (fab.hex || fab.dot) + '"></i>' + fab.name);
      if (l.wood) opts.push(woodName(l.wood));
      return '<div class="ph"></div><div><h3><a href="product.html?id=' + l.id + (l.fabric ? '&fabric=' + l.fabric : '') + '">' + p.name + '</a></h3>' +
        '<p class="opts">' + (opts.join(' · ') || COUNTRY[p.c]) + '</p></div>';
    }
    function renderCart() {
      var box = document.getElementById('lines'), side = document.getElementById('cart-side');
      document.querySelector('[data-n=cart]').textContent = store.cartCount() || '';
      if (!mem.cart.length) {
        box.innerHTML = '<div class="empty-state"><h2 class="h2">' + t.cartEmpty + '</h2><p>' + t.cartEmptyText + '</p><a class="btn" href="index.html#catalog">' + t.toCatalog + '</a></div>';
        side.hidden = true; return;
      }
      side.hidden = false;
      box.innerHTML = '';
      mem.cart.forEach(function (l, idx) {
        var p = PRODUCTS[l.id], row = document.createElement('div');
        row.className = 'line';
        row.innerHTML = lineHTML(p, l) + '<div class="ctl"><div class="qty"><button type="button" aria-label="' + t.less + '">−</button><output>' + l.qty + '</output><button type="button" aria-label="' + t.more + '">+</button></div>' +
          '<button class="linkbtn" type="button">' + t.remove + '</button></div>';
        thumb(row.querySelector('.ph'), p, l.fabric);
        var q = row.querySelectorAll('.qty button');
        q[0].addEventListener('click', function () { if (l.qty > 1) { l.qty--; save(); renderCart(); } });
        q[1].addEventListener('click', function () { l.qty++; save(); renderCart(); });
        row.querySelector('.linkbtn').addEventListener('click', function () { mem.cart.splice(idx, 1); save(); renderCart(); });
        box.appendChild(row);
      });
      document.getElementById('cart-sum').textContent = store.cartCount() + ' ' + plural(store.cartCount(), t.items);
    }
    function renderFav() {
      var list = shared || mem.fav, box = document.getElementById('fav-lines'), side = document.getElementById('fav-side');
      document.querySelector('[data-n=fav]').textContent = mem.fav.length || '';
      document.getElementById('fav-shared').hidden = !shared;
      document.getElementById('fav-keep').hidden = !shared;
      document.getElementById('fav-copy').hidden = !!shared;
      if (!list.length) {
        box.innerHTML = '<div class="empty-state"><h2 class="h2">' + t.favEmpty + '</h2><p>' + t.favEmptyText + '</p><a class="btn" href="index.html#catalog">' + t.toCatalog + '</a></div>';
        side.hidden = true; return;
      }
      side.hidden = false;
      box.innerHTML = '';
      list.forEach(function (id) {
        var p = PRODUCTS[id], row = document.createElement('div');
        row.className = 'line';
        row.innerHTML = lineHTML(p, { id: id }) + '<div class="ctl"><button class="btn ghost" type="button" data-add>' + ICON.bag + t.toCart + '</button>' +
          (shared ? '' : '<button class="linkbtn" type="button" data-del>' + t.unfav + '</button>') + '</div>';
        thumb(row.querySelector('.ph'), p, null);
        row.querySelector('[data-add]').addEventListener('click', function () {
          store.add(id, p.fabric ? 'milk' : null, p.wood ? WOOD_KEYS[0] : null);
          toast(t.added + '. <a href="cart.html">' + t.openCart + '</a>');
        });
        var del = row.querySelector('[data-del]');
        if (del) del.addEventListener('click', function () { store.toggleFav(id); renderFav(); });
        box.appendChild(row);
      });
    }
    document.getElementById('fav-copy').addEventListener('click', function () {
      var url = location.origin + location.pathname + '?fav=' + mem.fav.join(',') + '#fav';
      var done = function () { toast(t.copied); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { prompt(t.linkPrompt, url); });
      else prompt(t.linkPrompt, url);
    });
    document.getElementById('fav-tocart').addEventListener('click', function () {
      (shared || mem.fav).forEach(function (id) { var p = PRODUCTS[id]; store.add(id, p.fabric ? 'milk' : null, p.wood ? WOOD_KEYS[0] : null); });
      location.href = 'cart.html';
    });
    document.getElementById('fav-keep').addEventListener('click', function () {
      shared.forEach(function (id) { if (!store.isFav(id)) store.toggleFav(id); });
      location.href = 'cart.html#fav';
    });
    show();
  })();

  // Окно согласия на cookie. Выбор хранится год, счётчик аналитики подключается только после «Принять»
  var CK = 'nh-cookie-v1';
  function cookieChoice() {
    try { var c = JSON.parse(localStorage.getItem(CK)); if (c && Date.now() - c.at < 365 * 864e5) return c; } catch (e) {}
    return null;
  }
  function loadAnalytics() {
    // На боевом сайте здесь подключается Яндекс Метрика. При отказе после согласия её cookie (_ym_*) удаляются.
    document.documentElement.setAttribute('data-analytics', 'on');
  }
  function cookieBar() {
    var old = document.querySelector('.cookie');
    if (old) return old;
    var c = cookieChoice();
    var bar = document.createElement('section');
    bar.className = 'cookie';
    bar.setAttribute('aria-label', t.cookieLabel);
    bar.innerHTML = '<p>' + t.cookieText + '</p>' +
      (c ? '<p class="cookie-now">' + t.now + (c.analytics ? t.nowAll : t.nowMin) + '.</p>' : '') +
      '<div class="cookie-act"><button type="button" class="btn" data-ck="all">' + t.accept + '</button>' +
      '<button type="button" class="cookie-min" data-ck="min">' + t.onlyNeeded + '</button></div>';
    document.body.appendChild(bar);
    document.body.classList.add('has-cookie');
    void bar.offsetWidth; // фиксируем начальное положение, чтобы окно плавно выехало
    bar.classList.add('in');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ck]');
      if (!b) return;
      var all = b.getAttribute('data-ck') === 'all';
      try { localStorage.setItem(CK, JSON.stringify({ analytics: all, at: Date.now() })); } catch (err) {}
      if (all) loadAnalytics(); else document.documentElement.removeAttribute('data-analytics');
      bar.remove();
      document.body.classList.remove('has-cookie');
    });
    return bar;
  }
  var ck = cookieChoice();
  if (ck) { if (ck.analytics) loadAnalytics(); } else cookieBar();
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.cookie-open')) return;
    cookieBar().querySelector('[data-ck]').focus();
  });

  // Общий доступ для окна ассистента (assistant.js): те же товары, ткани, корзина и миниатюры
  // На английских страницах названия, размеры, сроки, страны, ткани и отделки уже английские.
  // Порода дерева в позиции корзины — ключ из WOOD_KEYS (walnut, oak, ash); подпись — NH.woodName(ключ).
  window.NH = { EN: EN, LANG: LANG, PRODUCTS: PRODUCTS, FABRICS: FABRICS, WOODS: WOODS, WOOD_KEYS: WOOD_KEYS, woodName: woodName, woodKey: woodKey,
    COUNTRY: COUNTRY, CATS: CAT_ORDER.map(function (k) { return { key: k, name: catLabel(k) }; }), catKey: catKey,
    store: store, thumb: thumb, toast: toast, fabricById: fabricById, plural: plural, mem: function () { return mem; }, save: save };

  // Форма слова по числу: три формы — русские правила (позиция, позиции, позиций), две — английские (item, items)
  function plural(n, f) {
    if (f.length === 2) return f[n === 1 ? 0 : 1];
    var a = n % 10, b = n % 100; return f[a === 1 && b !== 11 ? 0 : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? 1 : 2];
  }
})();
