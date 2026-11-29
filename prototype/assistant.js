// Прототип окна ИИ-ассистента New Home Concept.
// Ассистент узнаёт, для кого и что подбираем, предлагает модели из каталога, собирает корзину прямо в диалоге
// и передаёт запрос менеджеру. В прототипе ответы идут по сценарию с разбором ключевых слов.
// На рабочем сайте ответы даёт нейросеть с инструментами: поиск по каталогу, корзина, заявка (PRD, раздел 6.6).
// Корзина общая с сайтом (proto.js, window.NH).
(function () {
  'use strict';
  var NH = window.NH;
  if (!NH) return;
  var P = NH.PRODUCTS, reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEY = 'nh-ai-v1';

  // ---------- Состояние диалога (в этом браузере, без имени и телефона) ----------
  var S = { open: false, step: 'who', profile: { who: '', room: '', needs: [], color: '', term: '', notes: [] }, log: [], sent: false };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.profile && saved.log) S = saved; } catch (e) {}
  function persist() { S.log = S.log.slice(-80); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  // ---------- Справочники сценария ----------
  var WHO = { client: 'Для себя', designer: 'Я дизайнер или архитектор', builder: 'Комплектую объект' };
  var ROOMS = { living: 'Гостиная', bed: 'Спальня', dining: 'Столовая', house: 'Весь дом или квартира' };
  var ROOM_FOR = { living: 'гостиной', bed: 'спальни', dining: 'столовой', house: 'дома или квартиры' };
  var NEEDS = { sofa: 'Диван', chair: 'Кресло', table: 'Столик', bed: 'Кровать', parquet: 'Паркет', massage: 'Массажное кресло' };
  var ROOM_NEEDS = { living: ['sofa', 'chair', 'table'], bed: ['bed', 'chair'], dining: ['table'], house: ['sofa', 'chair', 'bed', 'parquet'] };
  var NEED_IDS = { sofa: ['sofa', 'modular', 'sofa3'], chair: ['armchair'], table: ['table'], bed: ['bed'], parquet: ['parquet'], massage: ['massage'] };
  var COLORS = { light: 'Светлые и тёплые', natural: 'Природные: олива, терракота', dark: 'Глубокие и тёмные', any: 'Пока не знаю' };
  var COLOR_FAB = { light: ['milk', 'sand', 'powder'], natural: ['olive', 'terra'], dark: ['graphite', 'navy'], any: ['milk'] };
  var TERMS = { fast: 'Как можно скорее', soon: 'В ближайшие 2–3 месяца', calm: 'Не спешу, важнее результат' };

  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function termDays(p) { var m = /(\d+)/.exec(p.term || ''); return m ? +m[1] : 99; }

  // ---------- Разметка окна ----------
  var ICON_CHAT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-4 3.5v-3.5h0a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/></svg>';
  var ICON_BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l-1 11.5h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>';
  var launch = document.createElement('button');
  launch.type = 'button'; launch.className = 'ai-launch';
  launch.setAttribute('aria-haspopup', 'dialog'); launch.setAttribute('aria-controls', 'ai-win');
  launch.innerHTML = ICON_CHAT + '<span>Подобрать с ассистентом</span>';
  var win = document.createElement('section');
  win.id = 'ai-win'; win.className = 'ai-win'; win.hidden = true;
  win.setAttribute('role', 'dialog'); win.setAttribute('aria-label', 'Ассистент по подбору мебели');
  win.innerHTML =
    '<header class="ai-head"><img src="../brand/logo/svg/mark-brown.svg" alt="" class="ai-mark">' +
    '<div><b>Ассистент New Home</b><small>Подберёт мебель и соберёт запрос на расчёт</small></div>' +
    '<button type="button" class="ai-cartbtn" data-act="cart" aria-expanded="false">' + ICON_BAG + '<span class="ai-n"></span><span class="sr">Корзина в диалоге</span></button>' +
    '<button type="button" class="ai-x" data-act="close" aria-label="Свернуть окно">×</button></header>' +
    '<div class="ai-body"><div class="ai-log" role="log" aria-live="polite"></div>' +
    '<div class="ai-cart" hidden><div class="ai-cart-h"><b>Корзина</b><button type="button" class="ai-link" data-act="cart">Вернуться к диалогу</button></div>' +
    '<div class="ai-lines"></div><div class="ai-cart-f"></div></div></div>' +
    '<div class="ai-chips"></div>' +
    '<form class="ai-input" autocomplete="off"><label class="sr" for="ai-text">Сообщение ассистенту</label>' +
    '<input id="ai-text" placeholder="Напишите, что ищете: «светлый диван в гостиную»" maxlength="400">' +
    '<button type="submit" aria-label="Отправить"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5"/></svg></button></form>' +
    '<p class="ai-foot">Прототип: ответы по сценарию. На сайте отвечает нейросеть по каталогу, решения о цене и сроке принимает менеджер.</p>';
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
        t.setAttribute('aria-label', 'Ассистент печатает');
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
      (f ? '<span class="ai-fab"><i style="background:' + (f.hex || f.dot) + '"></i>' + esc(f.name) + (p.wood ? ', ' + NH.WOODS[0].toLowerCase() : '') + '</span>' : '') +
      '<div class="ai-card-a"><button type="button" class="ai-btn" data-act="add">В корзину</button>' +
      (p.fabric ? '<button type="button" class="ai-link" data-act="fabrics">Другая ткань</button>' : '') + '</div></div></div>';
  }
  function offer(only) {
    var pr = S.profile, ids = [];
    var needs = only && only.length ? only : pr.needs.length ? pr.needs : (ROOM_NEEDS[pr.room] || ['sofa', 'chair', 'table']);
    needs.forEach(function (n) {
      var list = (NEED_IDS[n] || []).slice();
      if (pr.term === 'fast') list.sort(function (a, b) { return termDays(P[a]) - termDays(P[b]); });
      list.slice(0, n === 'sofa' ? 2 : 1).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
    });
    ids = ids.slice(0, 5);
    var lead = (only ? 'Добавил к подбору. ' : 'Вот что подходит' + (pr.room ? ' для ' + ROOM_FOR[pr.room] : '') + '. ') +
      (pr.color && pr.color !== 'any' ? 'Ткани подобрал в гамме «' + COLORS[pr.color].toLowerCase() + '». ' : 'Ткань можно поменять у каждой модели. ') +
      (pr.term === 'fast' ? 'Сначала модели с самым коротким сроком.' : 'Размер и отделку подгоним под Ваш проект.');
    S.step = 'offer'; persist();
    say('<p>' + lead + '</p><div class="ai-cards">' + ids.map(function (id, k) { return cardHTML(id, fabFor(P[id], k)); }).join('') + '</div>');
    if (!only) say('<p>Добавляйте понравившееся в корзину: она общая с сайтом. Когда будете готовы, я передам список менеджеру, он пришлёт цену и срок по каждой позиции. Оплачивать на сайте ничего не нужно.</p>');
  }

  // ---------- Шаги сценария ----------
  var Q = {
    who: '<p>Здравствуйте! Я помогу подобрать мебель и соберу запрос на расчёт. Это займёт пару минут.</p><p>Для кого подбираем?</p>',
    room: '<p>Какое помещение обставляем?</p>',
    needs: '<p>Что нужно в первую очередь? Можно выбрать несколько.</p>',
    color: '<p>Какие оттенки Вам ближе? Под них подберу ткани.</p>',
    term: '<p>И последнее: к какому сроку нужна мебель?</p>'
  };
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
    if (pr.color) out.push('оттенки: ' + COLORS[pr.color].toLowerCase());
    if (pr.term) out.push('срок: ' + TERMS[pr.term].toLowerCase());
    return out.join(' · ');
  }

  function chip(act, val, label, on) {
    return '<button type="button" class="ai-chip" data-act="' + act + '" data-v="' + val + '"' + (on != null ? ' aria-pressed="' + !!on + '"' : '') + '>' + esc(label) + '</button>';
  }
  var picked = [];
  function renderChips() {
    var h = '';
    if (busy) { chips.innerHTML = ''; return; }
    if (S.sent) h = chip('restart', '', 'Начать новый подбор');
    else if (S.step === 'who') h = Object.keys(WHO).map(function (k) { return chip('who', k, WHO[k]); }).join('');
    else if (S.step === 'room') h = Object.keys(ROOMS).map(function (k) { return chip('room', k, ROOMS[k]); }).join('');
    else if (S.step === 'needs') {
      if (!picked.length) picked = (ROOM_NEEDS[S.profile.room] || []).slice();
      h = Object.keys(NEEDS).map(function (k) { return chip('need', k, NEEDS[k], picked.indexOf(k) >= 0); }).join('') +
        '<button type="button" class="ai-chip go" data-act="needs-done"' + (picked.length ? '' : ' disabled') + '>Готово</button>';
    }
    else if (S.step === 'color') h = Object.keys(COLORS).map(function (k) { return chip('color', k, COLORS[k]); }).join('');
    else if (S.step === 'term') h = Object.keys(TERMS).map(function (k) { return chip('term', k, TERMS[k]); }).join('');
    else if (S.step === 'offer') {
      h = (NH.store.cartCount() && !win.querySelector('.ai-lead') ? chip('lead', '', 'Отправить запрос на расчёт') : '') + chip('more', '', 'Показать другие модели') + chip('restart', '', 'Изменить запрос');
    }
    chips.innerHTML = h;
  }

  // ---------- Свободный текст: разбор ключевых слов (на сайте — нейросеть) ----------
  function parse(t) {
    var s = t.toLowerCase().replace(/ё/g, 'е'), pr = S.profile, got = [];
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
    if (/\d{2,3}\s*(см|×|x|на\s*\d)/.test(s) || /\d+\s*(м2|м²|кв)/.test(s)) { pr.notes.push(t); got.push('size'); }
    return got;
  }
  function onText(t) {
    var digits = t.replace(/\D/g, '');
    if (digits.length >= 10) {
      // телефон из чата не сохраняем: он попадёт к менеджеру только через форму с согласием
      push('me', esc(t.replace(/\d/g, '•')));
      say('<p>Спасибо! Чтобы мы могли позвонить, оставьте телефон в короткой форме: так мы получим Ваше согласие на обработку данных.</p>').then(leadForm);
      return;
    }
    me(t);
    if (/корзин/i.test(t)) { toggleCart(true); return; }
    if (/оформ|расч[её]т|заявк|менеджер|позвон|цен/i.test(t) && NH.store.cartCount()) { leadForm(); return; }
    var before = S.profile.needs.slice(), got = parse(t);
    var added = S.profile.needs.filter(function (n) { return before.indexOf(n) < 0; });
    persist();
    if (!got.length) {
      S.profile.notes.push(t); persist();
      say('<p>Записал, менеджер учтёт это в расчёте.</p>' + (S.step !== 'offer' ? Q[S.step] : '<p>Могу показать другие модели или передать список менеджеру.</p>'));
      return;
    }
    var ack = got.indexOf('size') >= 0 ? 'Размер записал, подгоним модель под него. ' : 'Понял. ';
    if (S.step === 'offer' && added.length) { offer(added); return; }
    if (S.step === 'offer') { say('<p>' + ack + 'Учту это в подборе и в запросе менеджеру.</p>'); return; }
    if (S.profile.needs.length && S.step !== 'who') { say('<p>' + ack + 'Сейчас подберу.</p>'); offer(); return; }
    if (S.step === 'who' && !S.profile.who) S.profile.who = 'client';
    say('<p>' + ack + '</p>'); next();
  }

  // ---------- Корзина внутри окна ----------
  function lineOpts(l) {
    var o = [];
    if (l.fabric) { var f = NH.fabricById(l.fabric); o.push('<i style="background:' + (f.hex || f.dot) + '"></i>' + esc(f.name)); }
    if (l.wood) o.push(esc(l.wood));
    return o.join(' · ') || NH.COUNTRY[P[l.id].c];
  }
  function renderCart() {
    var mem = NH.mem(), n = NH.store.cartCount();
    win.querySelector('.ai-n').textContent = n || '';
    launch.classList.toggle('has', !!n);
    var box = cartBox.querySelector('.ai-lines'), foot = cartBox.querySelector('.ai-cart-f');
    if (!mem.cart.length) {
      box.innerHTML = '<p class="ai-empty">Пока пусто. Скажите, что ищете, и я предложу модели.</p>'; foot.innerHTML = ''; return;
    }
    box.innerHTML = mem.cart.map(function (l, i) {
      var p = P[l.id];
      return '<div class="ai-line" data-i="' + i + '"><span class="ph" data-ph="' + l.id + '" data-fab="' + (l.fabric || '') + '"></span>' +
        '<div><b>' + esc(p.name) + '</b><span>' + lineOpts(l) + '</span></div>' +
        '<div class="ai-qty"><button type="button" data-act="minus" aria-label="Меньше">−</button><output>' + l.qty + '</output>' +
        '<button type="button" data-act="plus" aria-label="Больше">+</button></div>' +
        '<button type="button" class="ai-link" data-act="del" aria-label="Удалить ' + esc(p.name) + '">×</button></div>';
    }).join('');
    paintThumbs(box);
    foot.innerHTML = '<button type="button" class="ai-btn wide" data-act="lead">Отправить запрос: ' + n + ' ' + NH.plural(n, ['позиция', 'позиции', 'позиций']) + '</button>' +
      '<a class="ai-link" href="cart.html">Открыть корзину на сайте</a>';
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
    var el = push('bot', '<p>Оставьте имя и телефон. Менеджер пришлёт цену и срок по каждой позиции и ответит на вопросы.</p>' +
      '<form class="ai-lead" novalidate><label><span>Имя</span><input name="name" autocomplete="name"></label>' +
      '<label><span>Телефон</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel"></label>' +
      '<label class="ai-ok"><input type="checkbox" name="ok"><span>Даю <a href="consent.html" target="_blank">согласие на обработку персональных данных</a></span></label>' +
      '<p class="ai-err" role="alert"></p><button type="submit" class="ai-btn wide">Отправить менеджеру</button></form>');
    // форму не храним в истории: после перезагрузки её покажем заново
    S.log.pop(); persist(); renderChips();
    el.querySelector('input').focus();
  }
  function sendLead(form) {
    var fName = form.querySelector('[name=name]'), fPhone = form.querySelector('[name=phone]'), fOk = form.querySelector('[name=ok]');
    var name = fName.value.trim(), phone = fPhone.value.replace(/\D/g, ''), err = form.querySelector('.ai-err');
    if (!name || phone.length < 10) { err.textContent = 'Укажите ' + (!name ? 'имя' : 'телефон') + ', чтобы мы могли связаться с Вами.'; (!name ? fName : fPhone).focus(); return; }
    if (!fOk.checked) { err.textContent = 'Отметьте согласие на обработку персональных данных.'; fOk.focus(); return; }
    var mem = NH.mem(), lines = mem.cart.map(function (l) { return esc(P[l.id].name) + (l.qty > 1 ? ' × ' + l.qty : '') + ' — ' + lineOpts(l); });
    // На сайте: заявка уходит на сервер в РФ, оттуда в Telegram-чат менеджеров и на e-mail (PRD 6.3, 6.6)
    form.closest('.ai-msg').remove();
    push('me', 'Отправил имя и телефон');
    mem.cart = []; S.sent = true; cartChanged();
    say('<p>Запрос отправлен. Менеджер свяжется с Вами в течение рабочего дня.</p><div class="ai-sum"><b>Что передал менеджеру</b>' +
      (profileText() ? '<p>' + esc(profileText()) + '</p>' : '') +
      (S.profile.notes.length ? '<p>Пожелания: ' + S.profile.notes.map(esc).join('; ') + '</p>' : '') +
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
      me('Покажите другие модели');
      var shown = {}; log.querySelectorAll('.ai-card').forEach(function (c) { shown[c.getAttribute('data-id')] = 1; });
      var rest = Object.keys(P).filter(function (id) { return !shown[id]; });
      say(rest.length ? '<p>Ещё из каталога:</p><div class="ai-cards">' + rest.slice(0, 4).map(function (id, k) { return cardHTML(id, fabFor(P[id], k)); }).join('') + '</div>'
        : '<p>В прототипе это все модели. На сайте я ищу по всему каталогу: больше 2 000 моделей.</p>');
    }
    else if (act === 'restart') {
      S = { open: true, step: 'who', profile: { who: '', room: '', needs: [], color: '', term: '', notes: [] }, log: [], sent: false };
      picked = []; persist(); log.innerHTML = ''; say(Q.who);
    }
    else if (act === 'add') {
      var card = b.closest('.ai-card'), id = card.getAttribute('data-id'), p = P[id], fab = card.getAttribute('data-fab') || null;
      NH.store.add(id, fab, p.wood ? NH.WOODS[0] : null);
      S.sent = false; cartChanged();
      b.textContent = 'В корзине ✓'; b.classList.add('done');
      push('me', 'Добавил «' + esc(p.name) + '»');
      say('<p>Добавил в корзину. ' + (NH.store.cartCount() > 1 ? 'В ней уже ' + NH.store.cartCount() + ' ' + NH.plural(NH.store.cartCount(), ['позиция', 'позиции', 'позиций']) + '.' : '') +
        ' Подобрать что-то к ' + (p.cat === 'Диваны' ? 'дивану' : 'этой модели') + ' или отправим запрос?</p>');
    }
    else if (act === 'fabrics') {
      var c = b.closest('.ai-card'), pid = c.getAttribute('data-id');
      say('<p>Ткани для модели «' + esc(P[pid].name) + '». Нажмите, и я покажу её в этой ткани.</p><div class="ai-swatches">' +
        NH.FABRICS.map(function (f) { return '<button type="button" data-act="fab" data-id="' + pid + '" data-v="' + f.id + '"><i style="background:' + (f.hex || f.dot) + '"></i>' + esc(f.name) + '</button>'; }).join('') + '</div>');
    }
    else if (act === 'fab') { me(NH.fabricById(v).name); say('<div class="ai-cards">' + cardHTML(b.getAttribute('data-id'), v) + '</div>'); }
    else if (act === 'lead') { if (NH.store.cartCount()) { me('Отправить запрос на расчёт'); leadForm(); } }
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
          say('<p>Здравствуйте! Вижу, Вы смотрите «' + esc(P[pid].name) + '». Помогу подобрать к нему остальное и соберу запрос на расчёт.</p>' + Q.room);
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
