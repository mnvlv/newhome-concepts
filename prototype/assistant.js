// Прототип окна ИИ-ассистента New Home Concept.
// Ассистент узнаёт, для кого и что подбираем, предлагает модели из каталога, собирает корзину прямо в диалоге
// и передаёт запрос менеджеру. В прототипе ответы идут по сценарию с разбором ключевых слов.
// На рабочем сайте ответы даёт нейросеть с инструментами: поиск по каталогу, корзина, заявка (PRD, раздел 6.6).
// Корзина общая с сайтом (proto.js, window.NH).
// Два языка: русские страницы в design/prototype/, английские в design/prototype/en/ (<html lang="en">).
// Тексты в таблице TEXT; английские формулировки совпадают с рабочим сайтом (site/src/components/assistant/engine.ts).
(function () {
  'use strict';
  var NH = window.NH;
  if (!NH) return;
  var P = NH.PRODUCTS, reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EN = document.documentElement.lang === 'en';
  // английские страницы лежат на уровень глубже: пути к ресурсам считаем с поправкой
  var UP = EN ? '../' : '';
  // отдельная история для английской версии, чтобы русский диалог не всплывал на английской странице
  var KEY = EN ? 'nh-ai-v1-en' : 'nh-ai-v1';

  // ---------- Тексты ----------
  var TEXT = {
    ru: {
      WHO: { client: 'Для себя', designer: 'Я дизайнер или архитектор', builder: 'Комплектую объект' },
      ROOMS: { living: 'Гостиная', bed: 'Спальня', dining: 'Столовая', house: 'Весь дом или квартира' },
      ROOM_FOR: { living: 'гостиной', bed: 'спальни', dining: 'столовой', house: 'дома или квартиры' },
      NEEDS: { sofa: 'Диван', chair: 'Кресло', table: 'Столик', bed: 'Кровать', parquet: 'Паркет', massage: 'Массажное кресло' },
      COLORS: { light: 'Светлые и тёплые', natural: 'Природные: олива, терракота', dark: 'Глубокие и тёмные', any: 'Пока не знаю' },
      TERMS: { fast: 'Как можно скорее', soon: 'В ближайшие 2–3 месяца', calm: 'Не спешу, важнее результат' },
      Q: {
        who: '<p>Здравствуйте! Я помогу подобрать мебель и соберу запрос на расчёт. Это займёт пару минут.</p><p>Для кого подбираем?</p>',
        room: '<p>Какое помещение обставляем?</p>',
        needs: '<p>Что нужно в первую очередь? Можно выбрать несколько.</p>',
        color: '<p>Какие оттенки Вам ближе? Под них подберу ткани.</p>',
        term: '<p>И последнее: к какому сроку нужна мебель?</p>'
      },
      launch: 'Подобрать с ассистентом',
      winLabel: 'Ассистент по подбору мебели',
      title: 'Ассистент New Home',
      subtitle: 'Подберёт мебель и соберёт запрос на расчёт',
      cartSr: 'Корзина в диалоге',
      close: 'Свернуть окно',
      cart: 'Корзина',
      backToChat: 'Вернуться к диалогу',
      inputLabel: 'Сообщение ассистенту',
      placeholder: 'Напишите, что ищете: «светлый диван в гостиную»',
      send: 'Отправить',
      foot: 'Прототип: ответы по сценарию. На сайте отвечает нейросеть по каталогу, решения о цене и сроке принимает менеджер.',
      typing: 'Ассистент печатает',
      addToCart: 'В корзину',
      otherFabric: 'Другая ткань',
      addedToOffer: 'Добавил к подбору. ',
      hereFits: function (roomFor) { return 'Вот что подходит' + (roomFor ? ' для ' + roomFor : '') + '. '; },
      fabricsIn: function (c) { return 'Ткани подобрал в гамме «' + c + '». '; },
      fabricAny: 'Ткань можно поменять у каждой модели. ',
      fastFirst: 'Сначала модели с самым коротким сроком.',
      fitProject: 'Размер и отделку подгоним под Ваш проект.',
      offerHint: '<p>Добавляйте понравившееся в корзину: она общая с сайтом. Когда будете готовы, я передам список менеджеру, он пришлёт цену и срок по каждой позиции. Оплачивать на сайте ничего не нужно.</p>',
      shades: 'оттенки: ',
      term: 'срок: ',
      restart: 'Начать новый подбор',
      done: 'Готово',
      sendRequest: 'Отправить запрос на расчёт',
      more: 'Показать другие модели',
      change: 'Изменить запрос',
      phoneInChat: '<p>Спасибо! Чтобы мы могли позвонить, оставьте телефон в короткой форме: так мы получим Ваше согласие на обработку данных.</p>',
      noted: '<p>Записал, менеджер учтёт это в расчёте.</p>',
      offerMore: '<p>Могу показать другие модели или передать список менеджеру.</p>',
      sizeAck: 'Размер записал, подгоним модель под него. ',
      ack: 'Понял. ',
      willConsider: 'Учту это в подборе и в запросе менеджеру.',
      picking: 'Сейчас подберу.',
      empty: 'Пока пусто. Скажите, что ищете, и я предложу модели.',
      less: 'Меньше',
      moreQty: 'Больше',
      remove: 'Удалить ',
      sendN: 'Отправить запрос: ',
      items: function (n) { return NH.plural(n, ['позиция', 'позиции', 'позиций']); },
      openCart: 'Открыть корзину на сайте',
      leadIntro: '<p>Оставьте имя и телефон. Менеджер пришлёт цену и срок по каждой позиции и ответит на вопросы.</p>',
      name: 'Имя',
      phone: 'Телефон',
      consent: function (href) { return 'Даю <a href="' + href + '" target="_blank">согласие на обработку персональных данных</a>'; },
      sendManager: 'Отправить менеджеру',
      errMissing: function (noName) { return 'Укажите ' + (noName ? 'имя' : 'телефон') + ', чтобы мы могли связаться с Вами.'; },
      errConsent: 'Отметьте согласие на обработку персональных данных.',
      sentMe: 'Отправил имя и телефон',
      sentDone: '<p>Запрос отправлен. Менеджер свяжется с Вами в течение рабочего дня.</p>',
      sumTitle: 'Что передал менеджеру',
      wishes: 'Пожелания: ',
      showMore: 'Покажите другие модели',
      moreFrom: '<p>Ещё из каталога:</p>',
      allShown: '<p>В прототипе это все модели. На сайте я ищу по всему каталогу: больше 2 000 моделей.</p>',
      inCart: 'В корзине ✓',
      addedMe: function (name) { return 'Добавил «' + name + '»'; },
      addedBot: function (n, sofa) {
        return '<p>Добавил в корзину. ' + (n > 1 ? 'В ней уже ' + n + ' ' + NH.plural(n, ['позиция', 'позиции', 'позиций']) + '.' : '') +
          ' Подобрать что-то к ' + (sofa ? 'дивану' : 'этой модели') + ' или отправим запрос?</p>';
      },
      fabricsFor: function (name) { return '<p>Ткани для модели «' + name + '». Нажмите, и я покажу её в этой ткани.</p>'; },
      greetProduct: function (name) { return '<p>Здравствуйте! Вижу, Вы смотрите «' + name + '». Помогу подобрать к нему остальное и соберу запрос на расчёт.</p>'; }
    },
    en: {
      WHO: { client: 'For myself', designer: 'I am a designer or architect', builder: 'I am furnishing a project' },
      ROOMS: { living: 'Living room', bed: 'Bedroom', dining: 'Dining room', house: 'The whole house or flat' },
      ROOM_FOR: { living: 'the living room', bed: 'the bedroom', dining: 'the dining room', house: 'the house or flat' },
      NEEDS: { sofa: 'Sofa', chair: 'Armchair', table: 'Table', bed: 'Bed', parquet: 'Parquet', massage: 'Massage chair' },
      COLORS: { light: 'Light and warm', natural: 'Natural (olive, terracotta)', dark: 'Deep and dark', any: 'Not sure yet' },
      TERMS: { fast: 'As soon as possible', soon: 'Within the next 2–3 months', calm: 'No rush, the result matters most' },
      Q: {
        who: '<p>Hello. I can help you choose furniture and prepare a request for a quote. It will only take a couple of minutes.</p><p>Who are we choosing for?</p>',
        room: '<p>Which room are we furnishing?</p>',
        needs: '<p>What do you need first? You can choose several.</p>',
        color: '<p>Which shades do you prefer? I will pick fabrics to match.</p>',
        term: '<p>And finally: when do you need the furniture?</p>'
      },
      launch: 'Choose with our assistant',
      winLabel: 'Furniture selection assistant',
      title: 'New Home assistant',
      subtitle: 'Helps you choose furniture and prepares a quote request',
      cartSr: 'Basket in the chat',
      close: 'Minimise window',
      cart: 'Basket',
      backToChat: 'Back to the chat',
      inputLabel: 'Message to the assistant',
      placeholder: 'Tell me what you are looking for: ‘a light sofa for the living room’',
      send: 'Send',
      foot: 'Prototype: scripted replies. On the live site a neural network answers from the catalogue; prices and lead times are decided by a manager.',
      typing: 'The assistant is typing',
      addToCart: 'Add to basket',
      otherFabric: 'Another fabric',
      addedToOffer: 'I have added these to your selection. ',
      hereFits: function (roomFor) { return 'Here is what would suit' + (roomFor ? ' ' + roomFor : ' you') + '. '; },
      fabricsIn: function (c) { return 'I have chosen fabrics in the ‘' + c + '’ palette. '; },
      fabricAny: 'The fabric can be changed on every model. ',
      fastFirst: 'Models with the shortest lead time come first.',
      fitProject: 'We will adapt the size and finish to your project.',
      offerHint: '<p>Add the pieces you like to your basket: it is shared with the site. When you are ready, I will pass the list to a manager, who will send you the price and lead time for each item. There is nothing to pay on the site.</p>',
      shades: 'shades: ',
      term: 'timing: ',
      restart: 'Start a new selection',
      done: 'Done',
      sendRequest: 'Request a quote',
      more: 'Show other models',
      change: 'Change my request',
      phoneInChat: '<p>Thank you. So that we can call you, please leave your phone number in the short form: this is how we receive your consent to the processing of your data.</p>',
      noted: '<p>Noted. The manager will take this into account in the quote.</p>',
      offerMore: '<p>I can show you other models or pass the list to a manager.</p>',
      sizeAck: 'I have noted the size; we will adapt the model to it. ',
      ack: 'Understood. ',
      willConsider: 'I will take this into account in the selection and in the request to the manager.',
      picking: 'Let me find some options.',
      empty: 'Nothing here yet. Tell me what you are looking for and I will suggest some models.',
      less: 'Fewer',
      moreQty: 'More',
      remove: 'Remove ',
      sendN: 'Request a quote: ',
      items: function (n) { return n === 1 ? 'item' : 'items'; },
      openCart: 'Open the basket on the site',
      leadIntro: '<p>Please leave your name and phone number. A manager will send you the price and lead time for each item and answer any questions.</p>',
      name: 'Name',
      phone: 'Phone',
      consent: function (href) { return 'I give my <a href="' + href + '" target="_blank">consent to the processing of personal data</a>'; },
      sendManager: 'Send to the manager',
      errMissing: function (noName) { return 'Please enter your ' + (noName ? 'name' : 'phone number') + ' so that we can contact you.'; },
      errConsent: 'Please tick the box to consent to the processing of personal data.',
      sentMe: 'I have sent my name and phone number',
      sentDone: '<p>Your request has been sent. A manager will contact you within one working day.</p>',
      sumTitle: 'What I passed to the manager',
      wishes: 'Notes: ',
      showMore: 'Please show me other models',
      moreFrom: '<p>More from the catalogue:</p>',
      allShown: '<p>These are all the models in the prototype. On the live site I search the whole catalogue: more than 2,000 models.</p>',
      inCart: 'In the basket ✓',
      addedMe: function (name) { return 'Added ‘' + name + '’'; },
      addedBot: function (n, sofa) {
        return '<p>Added to your basket.' + (n > 1 ? ' It now holds ' + n + ' ' + (n === 1 ? 'item' : 'items') + '.' : '') +
          ' Shall I find something to go with ' + (sofa ? 'the sofa' : 'this piece') + ', or shall we send the request?</p>';
      },
      fabricsFor: function (name) { return '<p>Fabrics for ‘' + name + '’. Choose one and I will show the model in it.</p>'; },
      greetProduct: function (name) { return '<p>Hello. I see you are looking at ‘' + name + '’. I can help you choose pieces to go with it and prepare a request for a quote.</p>'; }
    }
  };
  var T = TEXT[EN ? 'en' : 'ru'];

  // ---------- Состояние диалога (в этом браузере, без имени и телефона) ----------
  var S = { open: false, step: 'who', profile: { who: '', room: '', needs: [], color: '', term: '', notes: [] }, log: [], sent: false };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.profile && saved.log) S = saved; } catch (e) {}
  function persist() { S.log = S.log.slice(-80); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- Справочники сценария (ключи не зависят от языка) ----------
  var WHO = T.WHO, ROOMS = T.ROOMS, ROOM_FOR = T.ROOM_FOR, NEEDS = T.NEEDS, COLORS = T.COLORS, TERMS = T.TERMS;
  var ROOM_NEEDS = { living: ['sofa', 'chair', 'table'], bed: ['bed', 'chair'], dining: ['table'], house: ['sofa', 'chair', 'bed', 'parquet'] };
  // потребность → id товаров из proto.js (не названия и не категории: они переводятся)
  var NEED_IDS = { sofa: ['sofa', 'modular', 'sofa3'], chair: ['armchair'], table: ['table'], bed: ['bed'], parquet: ['parquet'], massage: ['massage'] };
  var COLOR_FAB = { light: ['milk', 'sand', 'powder'], natural: ['olive', 'terra'], dark: ['graphite', 'navy'], any: ['milk'] };

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function termDays(p) { var m = /(\d+)/.exec(p.term || ''); return m ? +m[1] : 99; }
  function isSofa(id) { return NEED_IDS.sofa.indexOf(id) >= 0; }

  // ---------- Разметка окна ----------
  var ICON_CHAT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-4 3.5v-3.5h0a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/></svg>';
  var ICON_BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l-1 11.5h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>';
  var launch = document.createElement('button');
  launch.type = 'button'; launch.className = 'ai-launch';
  launch.setAttribute('aria-haspopup', 'dialog'); launch.setAttribute('aria-controls', 'ai-win');
  launch.innerHTML = ICON_CHAT + '<span>' + esc(T.launch) + '</span>';
  var win = document.createElement('section');
  win.id = 'ai-win'; win.className = 'ai-win'; win.hidden = true;
  win.setAttribute('role', 'dialog'); win.setAttribute('aria-label', T.winLabel);
  win.innerHTML =
    '<header class="ai-head"><img src="' + UP + '../brand/logo/svg/mark-brown.svg" alt="" class="ai-mark">' +
    '<div><b>' + esc(T.title) + '</b><small>' + esc(T.subtitle) + '</small></div>' +
    '<button type="button" class="ai-cartbtn" data-act="cart" aria-expanded="false">' + ICON_BAG + '<span class="ai-n"></span><span class="sr">' + esc(T.cartSr) + '</span></button>' +
    '<button type="button" class="ai-x" data-act="close" aria-label="' + esc(T.close) + '">×</button></header>' +
    '<div class="ai-body"><div class="ai-log" role="log" aria-live="polite"></div>' +
    '<div class="ai-cart" hidden><div class="ai-cart-h"><b>' + esc(T.cart) + '</b><button type="button" class="ai-link" data-act="cart">' + esc(T.backToChat) + '</button></div>' +
    '<div class="ai-lines"></div><div class="ai-cart-f"></div></div></div>' +
    '<div class="ai-chips"></div>' +
    '<form class="ai-input" autocomplete="off"><label class="sr" for="ai-text">' + esc(T.inputLabel) + '</label>' +
    '<input id="ai-text" placeholder="' + esc(T.placeholder) + '" maxlength="400">' +
    '<button type="submit" aria-label="' + esc(T.send) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5"/></svg></button></form>' +
    '<p class="ai-foot">' + esc(T.foot) + '</p>';
  document.body.appendChild(launch);
  document.body.appendChild(win);
  var log = win.querySelector('.ai-log'), chips = win.querySelector('.ai-chips'), input = win.querySelector('#ai-text');
  var cartBox = win.querySelector('.ai-cart'), cartBtn = win.querySelector('.ai-cartbtn');

  // ---------- Сообщения ----------
  var queue = Promise.resolve(), busy = 0;
  function push(who, html) {
    S.log.push({ w: who, h: html }); persist();
    var el = document.createElement('div');
    el.className = 'ai-msg ' + who; el.innerHTML = html;
    log.appendChild(el); paintThumbs(el); scrollDown();
    return el;
  }
  function say(html) {
    busy++; renderChips();
    queue = queue.then(function () {
      return new Promise(function (res) {
        var t = document.createElement('div'); t.className = 'ai-msg bot typing'; t.innerHTML = '<i></i><i></i><i></i>';
        t.setAttribute('aria-label', T.typing);
        log.appendChild(t); scrollDown();
        setTimeout(function () { t.remove(); push('bot', html); res(); }, reduce ? 150 : Math.min(1300, 450 + html.length * 2));
      });
    }).then(function () { busy--; renderChips(); });
    return queue;
  }
  function me(text) { push('me', esc(text)); }
  function scrollDown() { log.scrollTop = log.scrollHeight; }
  function paintThumbs(root) {
    root.querySelectorAll('[data-ph]:not(.done)').forEach(function (h) {
      h.classList.add('done');
      var p = P[h.getAttribute('data-ph')];
      if (p) NH.thumb(h, p, h.getAttribute('data-fab') || null);
    });
  }

  // ---------- Карточки товаров в диалоге ----------
  function fabFor(p, k) {
    if (!p.fabric) return null;
    var list = COLOR_FAB[S.profile.color] || COLOR_FAB.any;
    return list[k % list.length];
  }
  function cardHTML(id, fab) {
    var p = P[id], f = fab ? NH.fabricById(fab) : null;
    var meta = [p.size, p.term, NH.COUNTRY[p.c]].filter(Boolean).map(esc).join(' · ');
    return '<div class="ai-card" data-id="' + id + '" data-fab="' + (fab || '') + '">' +
      '<a class="ph" href="product.html?id=' + id + (fab ? '&fabric=' + fab : '') + '" data-ph="' + id + '" data-fab="' + (fab || '') + '" aria-label="' + esc(p.name) + '"></a>' +
      '<div class="ai-card-b"><b>' + esc(p.name) + '</b><span>' + meta + '</span>' +
      (f ? '<span class="ai-fab"><i style="background:' + (f.hex || f.dot) + '"></i>' + esc(f.name) + (p.wood ? ', ' + esc(NH.WOODS[0].toLowerCase()) : '') + '</span>' : '') +
      '<div class="ai-card-a"><button type="button" class="ai-btn" data-act="add">' + esc(T.addToCart) + '</button>' +
      (p.fabric ? '<button type="button" class="ai-link" data-act="fabrics">' + esc(T.otherFabric) + '</button>' : '') + '</div></div></div>';
  }
  function offer(only) {
    var pr = S.profile, ids = [];
    var needs = only && only.length ? only : pr.needs.length ? pr.needs : (ROOM_NEEDS[pr.room] || ['sofa', 'chair', 'table']);
    needs.forEach(function (n) {
      var list = (NEED_IDS[n] || []).filter(function (id) { return P[id]; });
      if (pr.term === 'fast') list.sort(function (a, b) { return termDays(P[a]) - termDays(P[b]); });
      list.slice(0, n === 'sofa' ? 2 : 1).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    });
    ids = ids.slice(0, 5);
    var lead = (only ? T.addedToOffer : T.hereFits(pr.room ? ROOM_FOR[pr.room] : '')) +
      (pr.color && pr.color !== 'any' ? T.fabricsIn(COLORS[pr.color].toLowerCase()) : T.fabricAny) +
      (pr.term === 'fast' ? T.fastFirst : T.fitProject);
    S.step = 'offer'; persist();
    say('<p>' + lead + '</p><div class="ai-cards">' + ids.map(function (id, k) { return cardHTML(id, fabFor(P[id], k)); }).join('') + '</div>');
    if (!only) say(T.offerHint);
  }

  // ---------- Шаги сценария ----------
  var Q = T.Q;
  var ORDER = ['who', 'room', 'needs', 'color', 'term'];
  function next() {
    var i = ORDER.indexOf(S.step);
    // пропускаем вопросы, на которые клиент уже ответил текстом
    for (var k = i + 1; k < ORDER.length; k++) {
      var st = ORDER[k], pr = S.profile;
      if ((st === 'room' && pr.room) || (st === 'needs' && pr.needs.length) || (st === 'color' && pr.color) || (st === 'term' && pr.term)) continue;
      S.step = st; persist(); say(Q[st]); return;
    }
    offer();
  }
  function profileText() {
    var pr = S.profile, out = [];
    if (pr.who) out.push(WHO[pr.who]);
    if (pr.room) out.push(ROOMS[pr.room]);
    if (pr.needs.length) out.push(pr.needs.map(function (n) { return NEEDS[n]; }).join(', '));
    if (pr.color) out.push(T.shades + COLORS[pr.color].toLowerCase());
    if (pr.term) out.push(T.term + TERMS[pr.term].toLowerCase());
    return out.join(' · ');
  }

  function chip(act, val, label, on) {
    return '<button type="button" class="ai-chip" data-act="' + act + '" data-v="' + val + '"' + (on != null ? ' aria-pressed="' + !!on + '"' : '') + '>' + esc(label) + '</button>';
  }
  var picked = [];
  function renderChips() {
    var h = '';
    if (busy) { chips.innerHTML = ''; return; }
    if (S.sent) h = chip('restart', '', T.restart);
    else if (S.step === 'who') h = Object.keys(WHO).map(function (k) { return chip('who', k, WHO[k]); }).join('');
    else if (S.step === 'room') h = Object.keys(ROOMS).map(function (k) { return chip('room', k, ROOMS[k]); }).join('');
    else if (S.step === 'needs') {
      if (!picked.length) picked = (ROOM_NEEDS[S.profile.room] || []).slice();
      h = Object.keys(NEEDS).map(function (k) { return chip('need', k, NEEDS[k], picked.indexOf(k) >= 0); }).join('') +
        '<button type="button" class="ai-chip go" data-act="needs-done"' + (picked.length ? '' : ' disabled') + '>' + esc(T.done) + '</button>';
    }
    else if (S.step === 'color') h = Object.keys(COLORS).map(function (k) { return chip('color', k, COLORS[k]); }).join('');
    else if (S.step === 'term') h = Object.keys(TERMS).map(function (k) { return chip('term', k, TERMS[k]); }).join('');
    else if (S.step === 'offer') {
      h = (NH.store.cartCount() && !win.querySelector('.ai-lead') ? chip('lead', '', T.sendRequest) : '') + chip('more', '', T.more) + chip('restart', '', T.change);
    }
    chips.innerHTML = h;
  }

  // ---------- Свободный текст: разбор ключевых слов (на сайте — нейросеть) ----------
  // Русские правила работают на обоих языках (кириллица не пересекается с латиницей),
  // английские — только на английских страницах, чтобы поведение русской версии не менялось.
  function parseRu(s, pr, got) {
    if (/дизайнер|архитект|бюро|студи/.test(s)) { pr.who = 'designer'; got.push('who'); }
    // помещение запоминаем первое названное; \b в JS не работает с кириллицей, поэтому границы слов заданы явно
    var room = /гостин|(^|[^а-я])зал([^а-я]|$|а|е)/.test(s) ? 'living' : /спальн/.test(s) ? 'bed' : /столов|кухн/.test(s) ? 'dining'
      : /весь дом|квартир|коттедж|дом целиком/.test(s) ? 'house' : '';
    if (room && !pr.room) { pr.room = room; got.push('room'); }
    var n = [];
    if (/диван/.test(s)) n.push('sofa');
    if (/массаж/.test(s)) n.push('massage'); else if (/кресл/.test(s)) n.push('chair');
    if (/стол/.test(s)) n.push('table');
    if (/кроват/.test(s)) n.push('bed');
    if (/паркет|(^|[^а-я])пол([^а-я]|$|ы|а)|доск/.test(s)) n.push('parquet');
    if (n.length) { n.forEach(function (x) { if (pr.needs.indexOf(x) < 0) pr.needs.push(x); }); got.push('needs'); }
    if (/светл|беж|молоч|бел|песоч|пудр/.test(s)) { pr.color = 'light'; got.push('color'); }
    else if (/олив|зелен|терракот|рыж|природ/.test(s)) { pr.color = 'natural'; got.push('color'); }
    else if (/темн|граф|сер|син/.test(s)) { pr.color = 'dark'; got.push('color'); }
    if (/срочн|быстр|скорее|к новому году|через месяц/.test(s)) { pr.term = 'fast'; got.push('term'); }
    if (/\d{2,3}\s*(см|×|x|на\s*\d)/.test(s) || /\d+\s*(м2|м²|кв)/.test(s)) got.push('size');
  }
  function parseEn(s, pr, got) {
    if (got.indexOf('who') < 0 && /designer|architect|decorator|design (studio|bureau|practice|firm)|bureau/.test(s)) { pr.who = 'designer'; got.push('who'); }
    var room = /living|\blounge\b|sitting room|drawing room|reception room|\bhall\b/.test(s) ? 'living' : /bedroom|master suite/.test(s) ? 'bed'
      : /dining|kitchen/.test(s) ? 'dining'
      : /(whole|entire) (flat|house|home|apartment|place)|\b(flat|apartment|cottage|villa|townhouse|penthouse)s?\b/.test(s) ? 'house' : '';
    if (room && !pr.room) { pr.room = room; got.push('room'); }
    var n = [];
    if (/sofa|couch|settee|chesterfield|sectional/.test(s)) n.push('sofa');
    if (/massage/.test(s)) n.push('massage'); else if (/armchair|\bchairs?\b|recliner|lounger|wingback/.test(s)) n.push('chair');
    if (/\btables?\b|\bdesks?\b|dining set/.test(s)) n.push('table');
    if (/\bbeds?\b|bedstead|headboard/.test(s)) n.push('bed');
    if (/parquet|flooring|\bfloors?\b|floorboards?|hardwood|herringbone|chevron/.test(s)) n.push('parquet');
    if (n.length) { n.forEach(function (x) { if (pr.needs.indexOf(x) < 0) pr.needs.push(x); }); if (got.indexOf('needs') < 0) got.push('needs'); }
    if (got.indexOf('color') < 0) {
      if (/\blight\b|lighter|pale|warm|beige|cream|ivory|milk|white|\bsand|powder|blush|neutral/.test(s)) { pr.color = 'light'; got.push('color'); }
      else if (/natural|olive|green|\bsage\b|terracotta|\brust|ginger|ochre|earth/.test(s)) { pr.color = 'natural'; got.push('color'); }
      else if (/dark|deep (shade|tone|colou?r)|graphite|charcoal|gr[ae]y|navy|blue|black/.test(s)) { pr.color = 'dark'; got.push('color'); }
    }
    if (got.indexOf('term') < 0) {
      // «не спешу» проверяем раньше «срочно»: в нём тоже есть rush и hurry
      if (/\bno (rush|hurry)|not in (a|any) (rush|hurry)|in no (rush|hurry)|take (my|our) time|no deadline|not urgent|no urgency/.test(s)) { pr.term = 'calm'; got.push('term'); }
      else if (/urgent|asap|as soon as|quick|\bfast\b|hurry|rush|\bsoon\b|by (christmas|new year)|within (a|one) month|in a month|next month/.test(s)) { pr.term = 'fast'; got.push('term'); }
      else if (/(2|3|two|three)\s*(-|–|to|or)\s*(3|4|three|four) months|couple of months|next few months/.test(s)) { pr.term = 'soon'; got.push('term'); }
    }
    if (got.indexOf('size') < 0 && (/\d{2,4}\s*(cm|mm|×|x|by\s*\d)/.test(s) || /\d+\s*(m2|m²|sq|square)/.test(s))) got.push('size');
  }
  function parse(t) {
    var s = t.toLowerCase().replace(/ё/g, 'е'), pr = S.profile, got = [];
    parseRu(s, pr, got);
    if (EN) parseEn(s, pr, got);
    if (got.indexOf('size') >= 0) pr.notes.push(t);
    return got;
  }
  var RE_CART = EN ? /корзин|\b(basket|cart)\b/i : /корзин/i;
  var RE_LEAD = EN ? /оформ|расч[её]т|заявк|менеджер|позвон|цен|quote|price|pricing|\bcost|estimate|manager|call (me|back)|ring me|checkout|place (an |the )?order|send (the |my )?request/i
    : /оформ|расч[её]т|заявк|менеджер|позвон|цен/i;
  function onText(t) {
    var digits = t.replace(/\D/g, '');
    if (digits.length >= 10) {
      // телефон из чата не сохраняем: он попадёт к менеджеру только через форму с согласием
      push('me', esc(t.replace(/\d/g, '•')));
      say(T.phoneInChat).then(leadForm);
      return;
    }
    me(t);
    if (RE_CART.test(t)) { toggleCart(true); return; }
    if (RE_LEAD.test(t) && NH.store.cartCount()) { leadForm(); return; }
    var before = S.profile.needs.slice(), got = parse(t);
    var added = S.profile.needs.filter(function (n) { return before.indexOf(n) < 0; });
    persist();
    if (!got.length) {
      S.profile.notes.push(t); persist();
      say(T.noted + (S.step !== 'offer' ? Q[S.step] : T.offerMore));
      return;
    }
    var ack = got.indexOf('size') >= 0 ? T.sizeAck : T.ack;
    if (S.step === 'offer' && added.length) { offer(added); return; }
    if (S.step === 'offer') { say('<p>' + ack + T.willConsider + '</p>'); return; }
    if (S.profile.needs.length && S.step !== 'who') { say('<p>' + ack + T.picking + '</p>'); offer(); return; }
    if (S.step === 'who' && !S.profile.who) S.profile.who = 'client';
    say('<p>' + ack + '</p>'); next();
  }

  // ---------- Корзина внутри окна ----------
  function lineOpts(l) {
    var o = [];
    if (l.fabric) { var f = NH.fabricById(l.fabric); o.push('<i style="background:' + (f.hex || f.dot) + '"></i>' + esc(f.name)); }
    if (l.wood) o.push(esc(NH.woodName(l.wood)));
    return o.join(' · ') || esc(NH.COUNTRY[P[l.id].c]);
  }
  function renderCart() {
    var mem = NH.mem(), n = NH.store.cartCount();
    win.querySelector('.ai-n').textContent = n || '';
    launch.classList.toggle('has', !!n);
    var box = cartBox.querySelector('.ai-lines'), foot = cartBox.querySelector('.ai-cart-f');
    if (!mem.cart.length) {
      box.innerHTML = '<p class="ai-empty">' + esc(T.empty) + '</p>'; foot.innerHTML = ''; return;
    }
    box.innerHTML = mem.cart.map(function (l, i) {
      var p = P[l.id];
      return '<div class="ai-line" data-i="' + i + '"><span class="ph" data-ph="' + l.id + '" data-fab="' + (l.fabric || '') + '"></span>' +
        '<div><b>' + esc(p.name) + '</b><span>' + lineOpts(l) + '</span></div>' +
        '<div class="ai-qty"><button type="button" data-act="minus" aria-label="' + esc(T.less) + '">−</button><output>' + l.qty + '</output>' +
        '<button type="button" data-act="plus" aria-label="' + esc(T.moreQty) + '">+</button></div>' +
        '<button type="button" class="ai-link" data-act="del" aria-label="' + esc(T.remove + p.name) + '">×</button></div>';
    }).join('');
    paintThumbs(box);
    foot.innerHTML = '<button type="button" class="ai-btn wide" data-act="lead">' + esc(T.sendN + n + ' ' + T.items(n)) + '</button>' +
      '<a class="ai-link" href="cart.html">' + esc(T.openCart) + '</a>';
  }
  function cartChanged() { NH.save(); renderCart(); renderChips(); document.dispatchEvent(new Event('nh:cart')); }
  function toggleCart(on) {
    var open = on == null ? cartBox.hidden : on;
    cartBox.hidden = !open; cartBtn.setAttribute('aria-expanded', open);
    if (open) renderCart();
  }

  // ---------- Запрос менеджеру: имя и телефон только через форму с согласием ----------
  function leadForm() {
    if (win.querySelector('.ai-lead:not(.sent)')) { win.querySelector('.ai-lead input').focus(); return; }
    toggleCart(false);
    var el = push('bot', T.leadIntro +
      '<form class="ai-lead" novalidate><label><span>' + esc(T.name) + '</span><input name="name" autocomplete="name"></label>' +
      '<label><span>' + esc(T.phone) + '</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel"></label>' +
      '<label class="ai-ok"><input type="checkbox" name="ok"><span>' + T.consent('consent.html') + '</span></label>' +
      '<p class="ai-err" role="alert"></p><button type="submit" class="ai-btn wide">' + esc(T.sendManager) + '</button></form>');
    // форму не храним в истории: после перезагрузки её покажем заново
    S.log.pop(); persist(); renderChips();
    el.querySelector('input').focus();
  }
  function sendLead(form) {
    var fName = form.querySelector('[name=name]'), fPhone = form.querySelector('[name=phone]'), fOk = form.querySelector('[name=ok]');
    var name = fName.value.trim(), phone = fPhone.value.replace(/\D/g, ''), err = form.querySelector('.ai-err');
    if (!name || phone.length < 10) { err.textContent = T.errMissing(!name); (!name ? fName : fPhone).focus(); return; }
    if (!fOk.checked) { err.textContent = T.errConsent; fOk.focus(); return; }
    var mem = NH.mem(), lines = mem.cart.map(function (l) { return esc(P[l.id].name) + (l.qty > 1 ? ' × ' + l.qty : '') + ' — ' + lineOpts(l); });
    // На сайте: заявка уходит на сервер в РФ, оттуда в Telegram-чат менеджеров и на e-mail (PRD 6.3, 6.6)
    form.closest('.ai-msg').remove();
    push('me', esc(T.sentMe));
    mem.cart = []; S.sent = true; cartChanged();
    say(T.sentDone + '<div class="ai-sum"><b>' + esc(T.sumTitle) + '</b>' +
      (profileText() ? '<p>' + esc(profileText()) + '</p>' : '') +
      (S.profile.notes.length ? '<p>' + esc(T.wishes) + S.profile.notes.map(esc).join('; ') + '</p>' : '') +
      '<ul>' + lines.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>');
  }

  // ---------- События ----------
  win.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    var act = b.getAttribute('data-act'), v = b.getAttribute('data-v'), pr = S.profile;
    if (act === 'close') { setOpen(false); return; }
    if (act === 'cart') { toggleCart(); return; }
    if (busy && /^(who|room|need|needs-done|color|term|more)$/.test(act)) return;
    if (act === 'who') { pr.who = v; me(WHO[v]); next(); }
    else if (act === 'room') { pr.room = v; picked = []; me(ROOMS[v]); next(); }
    else if (act === 'need') { var i = picked.indexOf(v); if (i >= 0) picked.splice(i, 1); else picked.push(v); renderChips(); }
    else if (act === 'needs-done') { pr.needs = picked.slice(); me(pr.needs.map(function (n) { return NEEDS[n]; }).join(', ')); next(); }
    else if (act === 'color') { pr.color = v; me(COLORS[v]); next(); }
    else if (act === 'term') { pr.term = v; me(TERMS[v]); next(); }
    else if (act === 'more') {
      me(T.showMore);
      var shown = {}; log.querySelectorAll('.ai-card').forEach(function (c) { shown[c.getAttribute('data-id')] = 1; });
      var rest = Object.keys(P).filter(function (id) { return !shown[id]; });
      say(rest.length ? T.moreFrom + '<div class="ai-cards">' + rest.slice(0, 4).map(function (id, k) { return cardHTML(id, fabFor(P[id], k)); }).join('') + '</div>'
        : T.allShown);
    }
    else if (act === 'restart') {
      S = { open: true, step: 'who', profile: { who: '', room: '', needs: [], color: '', term: '', notes: [] }, log: [], sent: false };
      picked = []; persist(); log.innerHTML = ''; say(Q.who);
    }
    else if (act === 'add') {
      var card = b.closest('.ai-card'), id = card.getAttribute('data-id'), p = P[id], fab = card.getAttribute('data-fab') || null;
      NH.store.add(id, fab, p.wood ? NH.WOOD_KEYS[0] : null);
      S.sent = false; cartChanged();
      b.textContent = T.inCart; b.classList.add('done');
      push('me', esc(T.addedMe(p.name)));
      say(T.addedBot(NH.store.cartCount(), isSofa(id)));
    }
    else if (act === 'fabrics') {
      var c = b.closest('.ai-card'), pid = c.getAttribute('data-id');
      say(T.fabricsFor(esc(P[pid].name)) + '<div class="ai-swatches">' +
        NH.FABRICS.map(function (f) { return '<button type="button" data-act="fab" data-id="' + pid + '" data-v="' + f.id + '"><i style="background:' + (f.hex || f.dot) + '"></i>' + esc(f.name) + '</button>'; }).join('') + '</div>');
    }
    else if (act === 'fab') { me(NH.fabricById(v).name); say('<div class="ai-cards">' + cardHTML(b.getAttribute('data-id'), v) + '</div>'); }
    else if (act === 'lead') { if (NH.store.cartCount()) { me(T.sendRequest); leadForm(); } }
    else if (act === 'plus' || act === 'minus' || act === 'del') {
      var mem = NH.mem(), idx = +b.closest('.ai-line').getAttribute('data-i'), l = mem.cart[idx];
      if (act === 'plus') l.qty++;
      else if (act === 'minus') { if (l.qty > 1) l.qty--; }
      else mem.cart.splice(idx, 1);
      cartChanged();
    }
  });
  win.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.classList.contains('ai-lead')) { sendLead(e.target); return; }
    var t = input.value.trim(); if (!t || busy) return;
    input.value = ''; onText(t);
  });

  var opener = null;
  function setOpen(on) {
    S.open = on; persist();
    win.hidden = !on; launch.hidden = on;
    launch.setAttribute('aria-expanded', on);
    document.body.classList.toggle('ai-on', on);
    if (on) {
      if (!S.log.length) {
        // на карточке товара ассистент начинает с того, что смотрит клиент
        var pid = new URLSearchParams(location.search).get('id');
        if (document.body.getAttribute('data-page') === 'product' && P[pid]) {
          S.step = 'room';
          say(T.greetProduct(esc(P[pid].name)) + Q.room);
        } else say(Q.who);
      }
      renderCart(); setTimeout(function () { input.focus(); }, 50);
    } else if (opener) opener.focus();
  }
  launch.addEventListener('click', function () { opener = launch; setOpen(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !win.hidden) setOpen(false); });
  // корзину поменяли на странице сайта
  document.addEventListener('click', function (e) { if (e.target.closest('.good .add, #p-add, .lines, #fav-tocart')) setTimeout(renderCart, 0); });

  // Восстанавливаем диалог после перехода по страницам
  S.log.forEach(function (m) { var el = document.createElement('div'); el.className = 'ai-msg ' + m.w; el.innerHTML = m.h; log.appendChild(el); });
  paintThumbs(log);
  renderChips(); renderCart();
  // на телефоне окно во весь экран, поэтому после перехода по страницам само не открывается
  if ((S.open && innerWidth > 600) || /[?&]ai\b/.test(location.search)) setOpen(true);
  scrollDown();
})();
