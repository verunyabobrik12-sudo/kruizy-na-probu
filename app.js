/* Мини-круиз v21 — карта-плеер маршрутов, талон, часы на борту, подбор, форма. */
(function () {
  'use strict';
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- данные маршрутов (расписание PAC, проверено 20.11.2026) ---------- */
  var SEA = { port: 'День в море', country: 'Средиземное море', img: 'img2/deck.jpg',
    text: 'Целый день в открытом море: бассейны, джакузи, шоу и ничего не нужно планировать. Именно этот день лучше всего показывает, ваш ли это отдых.' };
  var ROUTES = [
    {
      ship: 'MSC Splendida', trip: '17–22 апреля 2027', visa: 'Испания', fly: 'Из Варшавы или Вильнюса',
      visaWhy: 'Круиз рассчитан на туристов с визой. Если её нет, по запросу оформим визовую поддержку — испанскую.',
      form: 0,
      days: [
        { d: '18.04', w: 'вс', key: 'rome', port: 'Чивитавеккья (Рим)', country: 'Италия', dep: '19:00', img: 'img2/rome.jpg',
          text: 'Ночь накануне вы уже провели в отеле, а сегодня — посадка на лайнер в порту Рима. Отплытие в 19:00, первый ужин уже в море.' },
        { d: '19.04', w: 'пн', sea: true },
        { d: '20.04', w: 'вт', key: 'corfu', port: 'о. Корфу', country: 'Греция', arr: '08:00', dep: '18:00', img: 'img2/corfu.jpg',
          text: 'Венецианский Старый город из списка ЮНЕСКО, крепости над морем и пляжи с бирюзовой водой. Десять часов — хватит и на город, и на купание.' },
        { d: '21.04', w: 'ср', key: 'bari', port: 'Бари', country: 'Италия', arr: '07:00', dep: '14:00', img: 'img2/bari.jpg',
          text: 'Утро в столице Апулии: базилика Святителя Николая и белые улочки старого города, где хозяйки лепят пасту прямо у дверей.' },
        { d: '22.04', w: 'чт', key: 'trieste', port: 'Триест', country: 'Италия', arr: '08:00', img: 'img2/trieste-2.jpg',
          text: 'Финиш в Триесте — австрийские дворцы у итальянского моря. Завтрак на лайнере, сход на берег и трансфер в аэропорт.' }
      ],
      path: [[11.79, 42.09, 0], [11.4, 41.5], [12.4, 40.4], [14.4, 38.95, 1], [15.62, 38.22], [16.4, 37.75], [17.6, 38.6], [19.1, 39.25], [19.92, 39.62, 2], [19.5, 40.3], [18.8, 40.95], [17.7, 41.3], [16.87, 41.13, 3], [16.9, 41.6], [15.4, 43.0], [13.85, 44.5], [13.55, 45.35], [13.77, 45.65, 4]]
    },
    {
      ship: 'MSC Magnifica', trip: '19–24 октября 2027', visa: 'Испания', fly: 'Из Варшавы или Вильнюса',
      visaWhy: 'Круиз рассчитан на туристов с визой. Если её нет, по запросу оформим визовую поддержку — испанскую.',
      form: 1,
      days: [
        { d: '20.10', w: 'ср', key: 'genoa', port: 'Генуя', country: 'Италия', dep: '17:00', img: 'img2/genoa.jpg',
          text: 'Посадка в Генуе — городе Колумба и одного из крупнейших портов Средиземноморья. Разноцветные дома на холмах и первое отплытие на закате.' },
        { d: '21.10', w: 'чт', key: 'marseille', port: 'Марсель', country: 'Франция', arr: '09:00', dep: '18:00', img: 'img2/marseille-2.jpg',
          text: 'Старый порт, собор Нотр-Дам-де-ла-Гард на холме и буйабес в ресторанчиках у воды. Девять часов во Франции.' },
        { d: '22.10', w: 'пт', key: 'tarragona', port: 'Таррагона', country: 'Испания', arr: '08:00', dep: '18:00', img: 'img2/tarragona-2.jpg',
          text: 'Римский амфитеатр прямо у моря и средневековый центр на холме. До Барселоны отсюда около полутора часов — можно успеть и туда.' },
        { d: '23.10', w: 'сб', sea: true },
        { d: '24.10', w: 'вс', key: 'genoa', port: 'Генуя', country: 'Италия', arr: '08:00', img: 'img2/genoa-2.jpg',
          text: 'Возвращаемся в Геную. Завтрак на борту, сход на берег и трансфер в аэропорт.' }
      ],
      path: [[8.92, 44.41, 0], [8.5, 43.95], [7.3, 43.5], [6.1, 42.98], [5.36, 43.3, 1], [4.6, 42.9], [3.75, 42.2], [3.35, 41.75], [2.3, 41.18], [1.25, 41.11, 2], [2.4, 40.75], [4.6, 41.35, 3], [6.9, 42.55], [7.9, 43.45], [8.92, 44.41, 4]]
    },
    {
      ship: 'MSC Sinfonia', trip: '5–10 апреля 2027', visa: 'Испания', fly: 'Из Варшавы или Вильнюса',
      visaWhy: 'Круиз рассчитан на туристов с визой. Если её нет, по запросу оформим визовую поддержку — испанскую.',
      form: 2,
      days: [
        { d: '06.04', w: 'вт', key: 'genoa', port: 'Генуя', country: 'Италия', dep: '20:00', img: 'img2/genoa.jpg',
          text: 'Ночь накануне вы уже провели в отеле, а сегодня — посадка в Генуе, родном городе Колумба. Отплытие в 20:00: первый ужин уже в море.' },
        { d: '07.04', w: 'ср', key: 'livorno', port: 'Ливорно', country: 'Италия', arr: '07:00', dep: '20:00', img: 'img2/livorno-2.jpg',
          text: 'Тринадцать часов в Тоскане. Пиза с Падающей башней — около 20 минут на поезде, Флоренция — примерно полтора часа. Или остаться в Ливорно: каналы квартала Венеция и закат на террасе Масканьи.' },
        { d: '08.04', w: 'чт', key: 'rome', port: 'Чивитавеккья (Рим)', country: 'Италия', arr: '07:00', dep: '19:00', img: 'img2/rome-stpeter.jpg',
          text: 'Двенадцать часов у ворот Рима: до столицы около полутора часов на поезде. Хватит, чтобы увидеть Колизей и фонтан Треви и вернуться на лайнер к отплытию.' },
        { d: '09.04', w: 'пт', sea: true },
        { d: '10.04', w: 'сб', key: 'valencia', port: 'Валенсия', country: 'Испания', arr: '07:00', img: 'img2/valencia.jpg',
          text: 'Финиш в Валенсии — городе апельсинов и паэльи. Завтрак на лайнере, сход на берег и трансфер в аэропорт.' }
      ],
      path: [[8.92, 44.41, 0], [9.7, 43.95], [10.3, 43.55, 1], [11.2, 42.7], [11.79, 42.09, 2], [10.9, 41.5], [9.4, 41.25], [7.6, 40.9, 3], [4.5, 40.2], [2.0, 40.0], [0.6, 39.7], [-0.32, 39.45, 4]]
    }
  ];
  ROUTES.forEach(function (r) { r.days.forEach(function (d) { if (d.sea) { for (var k in SEA) d[k] = SEA[k]; } }); });
  var LABELS = { rome: 'Рим', corfu: 'Корфу', bari: 'Бари', trieste: 'Триест', genoa: 'Генуя', marseille: 'Марсель', tarragona: 'Таррагона', livorno: 'Ливорно', valencia: 'Валенсия' };
  var LABEL_POS = { rome: [10, -10, 'start'], corfu: [12, 18, 'start'], bari: [10, -10, 'start'], trieste: [12, 5, 'start'], genoa: [0, -14, 'middle'], marseille: [-4, -14, 'middle'], tarragona: [10, 22, 'start'], livorno: [12, 6, 'start'], valencia: [12, 4, 'start'] };

  /* ---------- шапка ---------- */
  var top = $('#top');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- первый экран: смена фото, талон ---------- */
  var heroImgs = $$('.hero-bg img'), hi = 0;
  if (!RM && heroImgs.length > 1) setInterval(function () {
    heroImgs[hi].classList.remove('on'); hi = (hi + 1) % heroImgs.length; heroImgs[hi].classList.add('on');
  }, 6500);
  $$('.pass-list li').forEach(function (li, i) { setTimeout(function () { li.classList.add('in'); }, RM ? 0 : 900 + i * 380); });

  /* ---------- появление и счётчики ---------- */
  function countUp(el) {
    var to = +el.dataset.count, pre = el.dataset.pre || '', t0 = null, dur = 1400;
    if (RM) return;
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(to * e); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]', e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.rv').forEach(function (el, i) { el.style.transitionDelay = (el.parentElement.classList.contains('stats') || el.parentElement.classList.contains('acc') ? (i % 6) * 90 : 0) + 'ms'; io.observe(el); });

  /* ---------- карта ---------- */
  var M = window.MAP, NS = 'http://www.w3.org/2000/svg';
  function P(lon, lat) { return [(lon - M.lon0) * M.c * M.k, (M.lat1 - lat) * M.k]; }
  function el(tag, at, parent) { var n = document.createElementNS(NS, tag); for (var a in at) n.setAttribute(a, at[a]); if (parent) parent.appendChild(n); return n; }
  function smooth(pts) { // Катмулл-Ром → кривые Безье
    var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += 'C' + c1.map(function (v) { return v.toFixed(1); }).join(' ') + ' ' + c2.map(function (v) { return v.toFixed(1); }).join(' ') + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d;
  }
  var svg = $('#map');
  svg.setAttribute('viewBox', '0 0 ' + M.w + ' ' + M.h);
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  el('path', { d: M.land, class: 'land' }, svg);
  [['СРЕДИЗЕМНОЕ МОРЕ', 400, 330], ['ЭГЕЙСКОЕ', 808, 300], ['АДРИАТИКА', 543, 120]].forEach(function (s) { var t = el('text', { x: s[1], y: s[2], class: 'sea-label', 'text-anchor': 'middle' }, svg); t.textContent = s[0]; });
  var gAll = el('g', {}, svg), gRoute = el('g', {}, svg), gPorts = el('g', {}, svg);
  ROUTES.forEach(function (r) {
    r.pts = r.path.map(function (p) { return P(p[0], p[1]); });
    r.d = smooth(r.pts);
    el('path', { d: r.d, class: 'route-all' }, gAll);
    // длина до каждой точки дня
    var tmp = el('path', { d: '' }, svg);
    r.at = [];
    r.path.forEach(function (p, i) { if (p[2] === undefined) return; tmp.setAttribute('d', smooth(r.pts.slice(0, i + 1)) ); r.at[p[2]] = i === 0 ? 0 : tmp.getTotalLength(); });
    svg.removeChild(tmp);
  });
  var portEls = {};
  Object.keys(M.ports).forEach(function (k) {
    var c = M.ports[k], g = el('g', { class: 'port', transform: 'translate(' + c[0] + ' ' + c[1] + ')' }, gPorts);
    el('circle', { class: 'halo', r: 6 }, g); el('circle', { class: 'pt', r: 6 }, g);
    var lp = LABEL_POS[k], t = el('text', { x: lp[0], y: lp[1], 'text-anchor': lp[2] }, g); t.textContent = LABELS[k];
    portEls[k] = g;
  });
  var routePath = el('path', { class: 'route' }, gRoute);
  var ship = el('g', { class: 'ship' }, svg);
  el('circle', { r: 15 }, ship);
  el('path', { d: 'M-8 2l2 5h12l2-5zM-5 2v-5h10v5zM-2 -3v-3h4v3z' }, ship);

  var cur = 0, day = 0, len = 0, shipAt = 0, anim = null, playing = false, playTimer = null;
  var daysBox = $('#days'), dayCard = $('#dayCard'), img1 = $('#dayImg'), img2 = $('#dayImg2'), photo = $('.day-photo');

  function placeShip(L) { var p = routePath.getPointAtLength(L); ship.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')'); shipAt = L; }
  function moveShip(to, ms, done) {
    cancelAnimationFrame(anim);
    var from = shipAt, t0 = null;
    if (RM || ms === 0) { placeShip(to); if (done) done(); return; }
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      placeShip(from + (to - from) * e); if (p < 1) anim = requestAnimationFrame(step); else if (done) done(); }
    anim = requestAnimationFrame(step);
  }
  // фото дня: плавная подмена через второй слой, без гонок при быстрых кликах
  var swapT = null, photoSeq = 0;
  ROUTES.forEach(function (r) { r.days.forEach(function (d) { var im = new Image(); im.src = d.img; }); });
  function setPhoto(src, alt) {
    var seq = ++photoSeq;
    clearTimeout(swapT); photo.classList.remove('swap');
    var pre = new Image();
    pre.onload = pre.onerror = function () {
      if (seq !== photoSeq) return;
      img2.src = src; img2.alt = alt;
      photo.classList.add('swap');
      swapT = setTimeout(function () {
        if (seq !== photoSeq) return;
        img1.src = src; img1.alt = alt;
        var done = function () { if (seq === photoSeq) photo.classList.remove('swap'); };
        if (img1.decode) img1.decode().then(done, done); else done();
      }, RM ? 0 : 750);
    };
    pre.src = src;
  }
  var userTouched = false;
  function timeHtml(d) {
    var s = '';
    if (d.sea) return '<span><svg><use href="#i-clock"/></svg>Весь день на борту</span>';
    s += '<span><svg><use href="#i-clock"/></svg>Прибытие <b>' + (d.arr || '—') + '</b></span>';
    s += '<span><svg><use href="#i-clock"/></svg>Отправление <b>' + (d.dep || '—') + '</b></span>';
    return s;
  }
  function showDay(i, opts) {
    opts = opts || {};
    var r = ROUTES[cur], d = r.days[i]; day = i;
    $$('button', daysBox).forEach(function (b, k) { b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
    Object.keys(portEls).forEach(function (k) { portEls[k].classList.toggle('on', !d.sea && k === d.key); });
    dayCard.classList.add('fade');
    setPhoto(d.img, d.port);
    setTimeout(function () {
      $('#dayN').textContent = 'День ' + (i + 1) + ' · ' + d.w + ', ' + d.d + '.2027';
      $('#dayPort').textContent = d.port;
      $('#dayCountry').textContent = d.country;
      $('#dayTime').innerHTML = timeHtml(d);
      $('#dayText').textContent = d.text;
      dayCard.classList.remove('fade');
    }, RM ? 0 : 260);
    if (!opts.noMove) moveShip(r.at[i], opts.ms === undefined ? 1300 : opts.ms);
  }
  function renderFacts(r) {
    $('#rtFacts').innerHTML =
      '<div class="fact"><small>Вылет</small><b>' + r.fly + '</b></div>' +
      '<div class="fact"><small>Поездка с ночью в отеле</small><b>' + r.trip + '</b></div>' +
      '<div class="fact"><small>Виза нужна?</small><b>Визовая поддержка по запросу: ' + r.visa + '</b></div>' +
      '<a class="fact cta" href="#form" data-pick="' + r.form + '">Хочу этот маршрут <svg><use href="#i-arrow"/></svg></a>';
    $('[data-pick]', $('#rtFacts')).addEventListener('click', function () { $('#fRoute').selectedIndex = r.form; });
  }
  function selectRoute(n, opts) {
    stop();
    cur = n; var r = ROUTES[n];
    $$('.rt-tab').forEach(function (b, k) { b.setAttribute('aria-selected', k === n ? 'true' : 'false'); });
    routePath.setAttribute('d', r.d);
    len = routePath.getTotalLength();
    routePath.style.transition = 'none';
    routePath.style.strokeDasharray = len; routePath.style.strokeDashoffset = RM ? 0 : len;
    routePath.getBoundingClientRect();
    routePath.style.transition = 'stroke-dashoffset 1.8s cubic-bezier(.22,1,.36,1)';
    routePath.style.strokeDashoffset = 0;
    var used = {}; r.days.forEach(function (d) { if (!d.sea) used[d.key] = 1; });
    Object.keys(portEls).forEach(function (k) { portEls[k].classList.toggle('dim', !used[k]); });
    daysBox.innerHTML = r.days.map(function (d, i) { return '<button type="button" role="tab" aria-selected="false">' + (i + 1) + '<small>' + d.d + '</small></button>'; }).join('');
    $$('button', daysBox).forEach(function (b, i) { b.addEventListener('click', function () { stop(); showDay(i); }); });
    $('#mapShip').textContent = r.ship;
    zoomTo(r);
    placeShip(0);
    showDay(0, { ms: 0 });
    renderFacts(r);
    setVisa(n);
  }
  // приближаем карту к маршруту (плавно меняем viewBox)
  var vb = [0, 0, M.w, M.h], vbAnim = null;
  function zoomTo(r) {
    var xs = r.pts.map(function (p) { return p[0]; }), ys = r.pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var pad = 80, ratio = (svg.clientWidth && svg.clientHeight) ? svg.clientWidth / svg.clientHeight : M.w / M.h, w = x1 - x0 + pad * 2, h = y1 - y0 + pad * 2;
    if (w / h < ratio) w = h * ratio; else h = w / ratio;
    if (w < 480) { w = 480; h = w / ratio; }
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    var to = [cx - w / 2, cy - h / 2, w, h];
    var from = vb.slice(), t0 = null;
    cancelAnimationFrame(vbAnim);
    function step(t) { if (!t0) t0 = t; var p = RM ? 1 : Math.min(1, (t - t0) / 1100), e = 1 - Math.pow(1 - p, 3);
      vb = from.map(function (v, i) { return v + (to[i] - v) * e; });
      svg.setAttribute('viewBox', vb.map(function (v) { return v.toFixed(1); }).join(' '));
      if (p < 1) vbAnim = requestAnimationFrame(step); }
    vbAnim = requestAnimationFrame(step);
  }
  function stop() { playing = false; clearTimeout(playTimer); $('#play').classList.remove('on'); $('#play span').textContent = 'Плыть'; }
  function next() {
    if (!playing) return;
    if (day >= ROUTES[cur].days.length - 1) { stop(); return; }
    var i = day + 1;
    showDay(i, { ms: 2200 });
    playTimer = setTimeout(next, 4200);
  }
  $('#play').addEventListener('click', function () {
    if (playing) { stop(); return; }
    playing = true; this.classList.add('on'); $('#play span').textContent = 'Пауза';
    if (day >= ROUTES[cur].days.length - 1) { placeShip(0); showDay(0, { ms: 0 }); playTimer = setTimeout(next, 1500); }
    else next();
  });
  $$('.rt-tab').forEach(function (b) { b.addEventListener('click', function () { userTouched = true; selectRoute(+b.dataset.r); }); });
  daysBox.addEventListener('click', function () { userTouched = true; });
  window.addEventListener('resize', function () { zoomTo(ROUTES[cur]); });
  $$('[data-go]').forEach(function (a) { a.addEventListener('click', function () { selectRoute(+a.dataset.go); }); });

  // автозапуск, когда карта появилась на экране
  var mapSeen = false;
  new IntersectionObserver(function (es, o) {
    es.forEach(function (e) { if (e.isIntersecting && !mapSeen) { mapSeen = true; o.disconnect(); if (!RM) setTimeout(function () { if (!playing && !userTouched && day === 0) $('#play').click(); }, 1200); } });
  }, { threshold: .5 }).observe($('.map-card'));

  /* ---------- виза по маршруту ---------- */
  function setVisa(n) {
    var r = ROUTES[n], nm = $('#visaName');
    $$('.visa-switch button').forEach(function (b, k) { b.classList.toggle('on', k === n); });
    if (nm.textContent === r.visa) { $('#visaWhy').textContent = r.visaWhy; return; }
    nm.classList.add('flip');
    setTimeout(function () { nm.textContent = r.visa; $('#visaWhy').textContent = r.visaWhy; nm.classList.remove('flip'); }, 250);
  }
  $$('.visa-switch button').forEach(function (b) { b.addEventListener('click', function () { setVisa(+b.dataset.v); }); });

  /* ---------- сутки на борту ---------- */
  var OB = [
    ['08:00', 'Завтрак: сладкое и не только', 'Шведский стол открыт с раннего утра: блины и вафли с ягодами, яйца, выпечка, свежие фрукты. Вода, чай и кофе в буфете уже в цене, никуда не нужно спешить.', 'img2/day-breakfast.jpg', 'center center'],
    ['11:00', 'Бассейн и джакузи', 'Шезлонги на верхней палубе, бассейны и джакузи, всё входит в круиз. Полотенца выдают на борту.', 'img2/day-pool.jpg', 'center 45%'],
    ['13:00', 'Обед: свежая пицца и не только', 'В буфете и ресторанах найдётся всё на любой вкус: паста, салаты, горячее и свежая пицца из печи. Обед входит в цену.', 'img2/day-lunch.jpg', 'center 80%'],
    ['16:00', 'Спортзал с видом на море', 'Тренажёры Technogym и панорамные окна. Зал бесплатный, а если хочется отдыха, есть спа-центр за доплату.', 'img2/day-gym.jpg', 'center center'],
    ['19:00', 'Закат с палубы', 'Самое красивое время на лайнере: море вокруг, город уже за кормой. Потом ужин в основном ресторане с обслуживанием.', 'img2/day-sunset.jpg', 'center 4%'],
    ['21:00', 'Шоу в театре', 'Каждый вечер новая программа: музыка, танцы, акробатика. Вход свободный, всё уже в цене круиза.', 'img2/day-show.jpg', 'center center'],
    ['23:00', 'Бары, музыка и новые друзья', 'Вечер на лайнере только начинается: коктейли, живая музыка, весёлая компания. А пока вы отдыхаете, лайнер сам идёт к следующему порту.', 'img2/day-night2.jpg', 'center 35%']
  ];
  var obR = $('#obRange'), obImg = $('#obImg'), clock = $('.clock'), obT = null;
  OB.forEach(function (o) { var im = new Image(); im.src = o[3]; });
  function setOb(i) {
    var o = OB[i];
    obR.style.setProperty('--p', (i / (OB.length - 1) * 100) + '%');
    clock.classList.add('fade'); obImg.classList.add('out');
    clearTimeout(obT);
    obT = setTimeout(function () {
      $('#obTime').textContent = o[0]; $('#obTitle').textContent = o[1]; $('#obText').textContent = o[2];
      obImg.src = o[3]; obImg.alt = o[1]; obImg.style.objectPosition = o[4];
      clock.classList.remove('fade'); obImg.classList.remove('out');
    }, RM ? 0 : 220);
  }
  obR.addEventListener('input', function () { setOb(+obR.value); stopObAuto(); });
  // часы идут сами, пока человек не тронет ползунок
  var obAuto = null;
  function stopObAuto() { clearInterval(obAuto); obAuto = null; }
  new IntersectionObserver(function (es, o) {
    es.forEach(function (e) { if (e.isIntersecting && !RM) { o.disconnect(); obAuto = setInterval(function () { var v = (+obR.value + 1) % OB.length; obR.value = v; setOb(v); }, 3200); } });
  }, { threshold: .5 }).observe(clock);
  setOb(0);

  /* ---------- подбор маршрута ---------- */
  var Q = [
    { q: 'Какая погода ближе всего вашему отпуску?', a: [['Весна: всё цветёт, ещё свежо, мало туристов', [2, 0, 2]], ['Бархатный сезон: море тёплое, закаты длинные', [0, 3, 0]], ['Мне важнее маршрут, чем погода', [0, 0, 0]]] },
    { q: 'Что хочется увидеть больше всего?', a: [['Острова и греческое море', [3, 0, 0]], ['Города, музеи, история', [1, 1, 3]], ['Побольше разных стран за один раз', [0, 3, 1]]] },
    { q: 'Ваш идеальный день в порту?', a: [['Пляж и купание', [2, 0, 1]], ['Гулять по старому городу и пробовать местную еду', [1, 2, 1]], ['Главные места мира: Колизей, Пизанская башня', [0, 0, 3]]] },
    { q: 'Что для вас важнее в дороге?', a: [['Чтобы всё было просто, без лишних пересадок', [2, 2, 0]], ['Готова съездить подальше ради главных достопримечательностей', [0, 0, 3]], ['Чтобы из порта можно было съездить в большой город', [1, 2, 1]]] },
    { q: 'Что вы хотели бы привезти домой?', a: [['Фото Колизея и Пизанской башни', [0, 0, 3]], ['Впечатления сразу о нескольких странах', [0, 3, 0]], ['Историю про Рим, Корфу и итальянский юг', [3, 0, 1]]] }
  ];
  var RES = [
    ['img2/corfu-2.jpg', 'Рим → Корфу → Бари → Триест', 'Весенний маршрут на MSC Splendida, 18–22 апреля 2027: греческий остров с бирюзовым морем и две Италии — южная и австрийская.'],
    ['img2/marseille.jpg', 'Генуя → Марсель → Таррагона', 'Три страны за одну поездку на MSC Magnifica, октябрь 2027: Италия, Франция и Испания, плюс целый день в море.'],
    ['img2/valencia.jpg', 'Генуя → Ливорно → Рим → Валенсия', 'Маршрут на MSC Sinfonia, 6–10 апреля 2027: Пиза рядом с Ливорно, Рим из Чивитавеккьи, день в море и финиш в испанской Валенсии.']
  ];
  var score, qi, stage = $('#qStage'), bar = $('#qBar');
  function qStart() { score = [0, 0, 0]; qi = 0; qRender(); }
  function qRender() {
    bar.style.width = (qi / Q.length * 100) + '%';
    if (qi >= Q.length) return qResult();
    var q = Q[qi];
    stage.innerHTML = '<div class="q-step"><h3>' + (qi + 1) + ' из ' + Q.length + '. ' + q.q + '</h3><div class="q-opts">' +
      q.a.map(function (a, i) { return '<button type="button" data-i="' + i + '"><i>' + 'АБВ'[i] + '</i>' + a[0] + '</button>'; }).join('') + '</div></div>';
    $$('button', stage).forEach(function (b) { b.addEventListener('click', function () { var s = q.a[+b.dataset.i][1]; score = score.map(function (v, k) { return v + s[k]; }); qi++; qRender(); }); });
  }
  function qResult() {
    var best = score.indexOf(Math.max.apply(null, score)), r = RES[best];
    stage.innerHTML = '<div class="q-step"><div class="q-res"><img src="' + r[0] + '" alt=""><div><small>Ваш первый круиз</small><h3>' + r[1] + '</h3><p>' + r[2] + '</p>' +
      '<a class="btn btn-sm" href="#routes" data-show="' + best + '">Посмотреть по дням <svg><use href="#i-arrow"/></svg></a></div></div><button class="q-again" type="button">Пройти ещё раз</button></div>';
    $('[data-show]', stage).addEventListener('click', function () { selectRoute(best); $('#fRoute').selectedIndex = best; });
    $('.q-again', stage).addEventListener('click', qStart);
  }
  qStart();

  /* ---------- форма: собираем заявку в сообщение ---------- */
  var form = $('#leadForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    ['name', 'phone'].forEach(function (n) { var f = form.elements[n], bad = n === 'phone' ? f.value.replace(/\D/g, '').length < 9 : !f.value.trim(); f.classList.toggle('err', bad); if (bad) ok = false; });
    if (!ok) return;
    var txt = 'Здравствуйте! Хочу мини-круиз.\nМаршрут: ' + form.elements.route.value + '\nЧеловек: ' + form.elements.people.value + '\nШенген: ' + form.elements.visa.value + '\nИмя: ' + form.elements.name.value.trim() + '\nТелефон: ' + form.elements.phone.value.trim();
    var note = $('#formNote');
    var done = function () { note.className = 'form-note ok'; note.innerHTML = 'Заявка скопирована. Открываем Telegram — вставьте сообщение и отправьте. Или позвоните: <a href="tel:+375447884422">+375 44 788-44-22</a>'; window.open('https://t.me/+375447884422', '_blank', 'noopener'); };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, done); else done();
  });
  $$('input', form).forEach(function (i) { i.addEventListener('input', function () { i.classList.remove('err'); }); });

  /* ---------- активный пункт меню ---------- */
  var navLinks = $$('.nav a');
  var navIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['routes', 'ships', 'price', 'onboard', 'faq'].forEach(function (id) { var s = document.getElementById(id); if (s) navIO.observe(s); });

  /* ---------- лайнеры: вкладки и окно просмотра ---------- */
  var shipTabs = $$('.ship-tab'), shipCards = $$('.ship-card');
  shipTabs.forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.dataset.s;
      shipTabs.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      shipCards.forEach(function (c) { var on = c.dataset.s === n; c.hidden = !on; c.classList.toggle('on', on); });
    });
  });
  var dlg = $('#mdlg');
  if (dlg) {
    var df = $('iframe', dlg), imgBox = $('.mdlg-img', dlg), bigImg = $('img', imgBox);
    $$('[data-media]').forEach(function (b) {
      b.addEventListener('click', function () {
        var isImg = b.dataset.media === 'img';
        // YouTube не показывает плеер на странице, открытой как файл (ошибка 153): открываем ролик на youtube.com
        var yt = /youtube(-nocookie)?\.com\/embed\/([\w-]{11})/.exec(b.dataset.src);
        if (yt && location.protocol === 'file:') { window.open('https://www.youtube.com/watch?v=' + yt[2], '_blank', 'noopener'); return; }
        if (!dlg.showModal) { window.open(b.dataset.src.replace('youtube-nocookie.com/embed/', 'youtube.com/embed/'), '_blank', 'noopener'); return; }
        dlg.classList.toggle('is-img', isImg);
        imgBox.hidden = !isImg; df.hidden = isImg;
        if (isImg) { bigImg.src = b.dataset.src; bigImg.alt = b.dataset.title; imgBox.scrollTop = 0; }
        else { df.title = b.dataset.title; df.src = b.dataset.src; }
        dlg.showModal();
      });
    });
    dlg.addEventListener('close', function () { df.src = 'about:blank'; bigImg.removeAttribute('src'); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('mdlg-x')) dlg.close(); });
  }

  /* ---------- программа дня и меню ---------- */
  $$('.sx-tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.dataset.sx;
      $$('.sx-tabs button').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      $$('.sx-panel').forEach(function (p) { var on = p.dataset.panel === n; p.hidden = !on; p.classList.toggle('on', on); });
    });
  });

  /* ---------- карта офиса: подгружается сама, когда блок почти виден ---------- */
  var mapBtn = $('#mapOpen');
  if (mapBtn) {
    var mapLoaded = false;
    var loadMap = function () {
      if (mapLoaded) return; mapLoaded = true;
      var f = document.createElement('iframe');
      f.src = 'https://yandex.by/map-widget/v1/?z=16&ol=biz&oid=170623949287';
      f.title = '«НеобхоДима Тревел» на Яндекс Картах: офис';
      f.allowFullscreen = true;
      mapBtn.parentNode.replaceChild(f, mapBtn);
    };
    mapBtn.addEventListener('click', loadMap); // запасной вариант, если автозагрузка не сработала
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es, o) {
        es.forEach(function (e) { if (e.isIntersecting) { o.disconnect(); loadMap(); } });
      }, { rootMargin: '400px 0px' }).observe($('#officeMap'));
    } else { loadMap(); }
  }

  selectRoute(0);
})();
