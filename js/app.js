/* =========================================================
   청온백온 투숙객 안내 — 앱 동작
   ※ 이 파일은 고칠 필요가 없습니다. 문구·사진·장소는 content 폴더에서 고치세요.
   ========================================================= */
(function () {
  'use strict';

  var S = window.SETTINGS || {};
  var LANG = window.LANG || {};
  var PHOTOS = window.PHOTOS || {};
  var PLACES = window.PLACES || [];
  var LANGS = S.languages || ['en', 'zh-TW', 'zh-CN', 'ja', 'th', 'ko'];
  var HTML_LANG = { 'zh-TW': 'zh-Hant-TW', 'zh-CN': 'zh-Hans-CN', en: 'en', ja: 'ja', th: 'th', ko: 'ko' };
  var TABS = ['home', 'guide', 'market', 'contact'];
  var TAB_ICONS = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><circle cx="12" cy="14.5" r="2.2"/></svg>',
    guide: '<svg viewBox="0 0 24 24"><path d="M4 5.5c3-1.2 5.5-1 8 .8 2.5-1.8 5-2 8-.8v13c-3-1.2-5.5-1-8 .8-2.5-1.8-5-2-8-.8z"/><path d="M12 6.3v13"/></svg>',
    market: '<svg viewBox="0 0 24 24"><path d="M12 3v2.5"/><path d="M8 5.5h8l1.2 3.5c0 3.6-2.3 9-5.2 9s-5.2-5.4-5.2-9z"/><path d="M6.8 9h10.4M7.6 13h8.8"/><path d="M12 18v3"/></svg>',
    contact: '<svg viewBox="0 0 24 24"><path d="M4.5 6.5h15v9.5h-8l-4.5 3.5V16H4.5z"/><path d="M8.5 10.5h7M8.5 13h4"/></svg>'
  };

  // ---------- 상태 (휴대폰에 기억) ----------
  var store = {
    get: function (k) { try { return localStorage.getItem('cw-' + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('cw-' + k, v); } catch (e) {} }
  };
  var params = new URLSearchParams(location.search);
  var state = {
    lang: pickLang(params.get('lang') || store.get('lang')),
    mode: store.get('mode'),
    tab: 'home',
    marketFilter: 'all'
  };
  if (params.get('lang')) store.set('lang', state.lang);

  function pickLang(v) {
    if (v && LANG[v]) return v;
    var d = S.defaultLanguage || 'en';
    return LANG[d] ? d : (LANG.en ? 'en' : 'ko');
  }

  // ---------- 문구 가져오기 (없으면 영어 → 한국어 순서로 대신) ----------
  function T(path) {
    var order = [state.lang, 'en', 'ko'];
    for (var i = 0; i < order.length; i++) {
      var v = dig(LANG[order[i]], path);
      if (v !== undefined && v !== null && v !== '') return v;
    }
    return '';
  }
  function dig(obj, path) {
    if (!obj) return undefined;
    var parts = path.split('.');
    for (var i = 0; i < parts.length; i++) {
      if (obj == null) return undefined;
      obj = obj[parts[i]];
    }
    return obj;
  }
  function pickByLang(obj) {
    if (!obj || typeof obj === 'string') return obj || '';
    return obj[state.lang] || obj.en || obj.ko || '';
  }

  // ---------- 글자 다듬기 ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // {checkoutTime} 같은 자리에 settings.js 의 값을 넣고, **굵게**, 줄바꿈, [입력 필요] 형광펜 처리
  function fmt(s) {
    if (s === undefined || s === null) return '';
    var v = S.vars || {};
    var out = String(s).replace(/\{(\w+)\}/g, function (m, k) { return v[k] !== undefined ? v[k] : m; });
    out = esc(out)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>')
      .replace(/\[입력 필요[^\]]*\]/g, function (m) { return '<mark class="todo">' + m + '</mark>'; });
    return out;
  }
  function isTodo(s) { return !s || /\[입력 필요/.test(String(s)); }
  // floor: 4 / floor: 5 가 붙은 항목에는 "4F 청온" 같은 꼬리표를 붙여 줌
  function floorTag(item) {
    if (!item || typeof item !== 'object' || item.floor === undefined) return '';
    return '<span class="floor-tag">' + fmt(T('floors.' + item.floor) || item.floor + 'F') + '</span>';
  }

  // ---------- 사진 (photos 폴더에 파일이 있으면 자동으로 보여줌) ----------
  var photoCache = {};
  var EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'PNG'];
  function photo(name, cls) {
    if (!name) return '';
    if (Array.isArray(name)) {
      return '<div class="gallery">' + name.map(function (n) { return photo(n, cls); }).join('') + '</div>';
    }
    var meta = PHOTOS[name] || {};
    var shape = { '가로': 'landscape', '세로': 'portrait', '정사각': 'square' }[meta.shape] || 'landscape';
    return '<div class="photo ' + shape + ' ' + (cls || '') + '" data-photo="' + esc(name) + '">' +
      '<div class="photo-ph"><span>📷</span><b>' + esc(meta.label || name) + '</b>' +
      '<code>photos/' + esc(name) + '.jpg</code></div></div>';
  }
  function hydratePhotos(root) {
    (root || document).querySelectorAll('[data-photo]').forEach(function (el) {
      var name = el.getAttribute('data-photo');
      if (photoCache[name] === null) {el.hidden=true; return;}
      if (photoCache[name]) return show(el, photoCache[name]);
      tryExt(name, 0, function (url) {
        photoCache[name] = url; if(!url) el.hidden=true;
        if (url) document.querySelectorAll('[data-photo="' + name + '"]').forEach(function (e) { show(e, url); });
      });
    });
    function show(el, url) {
      var meta = PHOTOS[el.getAttribute('data-photo')] || {};
      el.innerHTML = '<img src="' + url + '" alt="" loading="lazy">' +
        (meta.sample ? '<span class="sample-tag">' + esc(T('ui.samplePhoto')) + '</span>' : '');
    }
  }
  function tryExt(name, i, done) {
    if (i >= EXTS.length) return done(null);
    var url = 'photos/' + name + '.' + EXTS[i];
    var img = new Image();
    img.onload = function () { done(url); };
    img.onerror = function () { tryExt(name, i + 1, done); };
    img.src = url;
  }

  // ---------- 화면 요소 ----------
  var $ = function (id) { return document.getElementById(id); };
  var startEl = $('start'), mainEl = $('main'), view = $('view');

  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.hidden = true; }, 1800);
  }
  function copy(text) {
    var done = function () { toast(T('ui.copied')); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      ta.remove();
    }
  }

  function langOptions() {
    return LANGS.filter(function (c) { return LANG[c]; }).map(function (c) {
      return '<option value="' + c + '"' + (c === state.lang ? ' selected' : '') + '>' + esc(LANG[c].langName || c) + '</option>';
    }).join('');
  }
  function setLang(code) {
    state.lang = pickLang(code);
    store.set('lang', state.lang);
    document.documentElement.lang = HTML_LANG[state.lang] || state.lang;
    render();
  }

  // =========================================================
  // 첫 화면
  // =========================================================
  function renderStart() {

    const slides=['4f-01','5f-02','4f-02','5f-01','4f-03'];
    const arrow='<svg viewBox="0 0 32 20" aria-hidden="true"><path d="M1 10h29m-8-8 8 8-8 8"/></svg>';
    function option(key,path){
      return '<button class="choice" data-mode="'+key+'"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+path+'"/></svg><span><strong>'+fmt(T('start.'+key+'.title'))+'</strong><small>'+fmt(T('start.'+key+'.desc'))+'</small></span>'+arrow+'</button>';
    }
    startEl.innerHTML='<div class="welcome"><div class="scene"><img id="cover" alt=""><div class="caption"><div><small>JONGNO &nbsp; / &nbsp; SEOUL</small><div id="suite" aria-live="polite"></div></div><button id="prev" aria-label="Previous photo">'+arrow+'</button><button id="next" aria-label="Next photo">'+arrow+'</button></div></div>'+
      '<div class="desk"><select class="lang-select" id="start-lang" aria-label="Language">'+langOptions()+'</select><div class="folio">'+
      '<img class="seal" src="icons/logo.png" alt="청온 백온 Celadon · White Seoul Hostel"><h1>Guest <i>Guide</i></h1><p>'+fmt(T('start.tagline'))+'</p>'+
      '<div class="rule" aria-label="'+esc(T('start.chooseMode'))+'">✦</div>'+
      option('before','M6 8h20v19H6zM12 8V4h8v4M11 12v11m10-11v11M9 27v2m14-2v2')+
      option('during','M23 4a12 12 0 1 0 5 17A12 12 0 0 1 23 4ZM9 8h6M12 5v6')+
      '</div></div></div>';
    let page=0;
    function slide(delta){
      page=(page+delta+slides.length)%slides.length;
      const id=slides[page];
      $('cover').src='photos/room-'+id+'.jpg';
      $('suite').textContent=id[0]==='4'?'Celadon  ·  4F':'White  ·  5F';
    }
    slide(0);
    $('prev').onclick=()=>slide(-1);
    $('next').onclick=()=>slide(1);
    let x;
    $('cover').ontouchstart=e=>x=e.touches[0].clientX;
    $('cover').ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>45)slide(Math.sign(d))};
    $('start-lang').onchange = function () { setLang(this.value); };
    startEl.querySelectorAll('[data-mode]').forEach(function (b) {
      b.onclick = function () {
        state.mode = b.getAttribute('data-mode');
        store.set('mode', state.mode);
        go(state.mode === 'during' ? 'guide' : 'home');
      };
    });
  }

  // =========================================================
  // 앱 화면 (탭)
  // =========================================================
  function renderShell() {
    $('lang-select').innerHTML = langOptions();
    $('lang-select').onchange = function () { setLang(this.value); };
    $('brand-btn').onclick = function () { location.hash = ''; showStart(); };
    $('tabbar').innerHTML = TABS.map(function (t) {
      return '<button class="tab' + (t === state.tab ? ' on' : '') + '" data-tab="' + t + '" type="button">' +
        TAB_ICONS[t] + '<span>' + esc(T('ui.tabs.' + t)) + '</span></button>';
    }).join('');
    $('tabbar').querySelectorAll('[data-tab]').forEach(function (b) {
      b.onclick = function () { go(b.getAttribute('data-tab')); };
    });
  }

  function stepsHTML(steps) {
    return '<ol class="steps">' + (steps || []).map(function (s) {
      return '<li class="step"><h3>' + fmt(s.title) + floorTag(s) + '</h3>' +
        (s.text ? '<p>' + fmt(s.text) + '</p>' : '') +
        (s.note ? '<div class="note">' + fmt(s.note) + '</div>' : '') +
        (s.secret ? '<div class="secret">🔒 <span>' + fmt(T('ui.secretNote')) + '</span></div>' : '') +
        photo(s.photo) + '</li>';
    }).join('') + '</ol>';
  }

  // ----- 1. 홈 -----
  function viewHome() {
    var h = '<div class="moon-band"><h2>' + fmt(T('home.bandTitle')) + '</h2><p>' + fmt(T('home.bandText')) + '</p></div>';
    var rooms = '<h2 class="section-title">' + fmt(T('rooms.title')) + '</h2>' +
      '<p class="section-intro">' + fmt(T('rooms.intro')) + '</p>' +
      (T('rooms.list') || []).map(function (r) {
        return '<div class="card room">' + photo(r.photos, 'room-photo') +
          '<h3>' + fmt(r.name) + '</h3>' +
          (r.facts ? '<div class="facts">' + r.facts.map(function (f) { return '<span>' + fmt(f) + '</span>'; }).join('') + '</div>' : '') +
          (r.desc ? '<p>' + fmt(r.desc) + '</p>' : '') +
          (r.highlight ? '<div class="note">' + fmt(r.highlight) + '</div>' : '') + '</div>';
      }).join('');
    var arrival = '<h2 class="section-title">' + fmt(T('home.arrivalTitle')) + '</h2>' +
      '<p class="section-intro">' + fmt(T('home.arrivalIntro')) + '</p>' +
      '<div class="card">' + stepsHTML(T('home.steps')) + '</div>';
    var weather = '<h2 class="section-title">' + fmt(T('home.weatherTitle')) + '</h2>' +
      '<div class="card" id="weather-card"><div class="weather"><span class="big">…</span></div></div>';
    var during = state.mode === 'during'
      ? '<h2 class="section-title">' + fmt(T('home.quickTitle')) + '</h2>' +
        '<div class="card"><ul class="bullets">' + (T('home.quick') || []).map(function (q) { return '<li>' + fmt(q) + '</li>'; }).join('') + '</ul></div>'
      : '';
    // 숙박 중이면 날씨·자주 찾는 안내를 먼저, 체크인 전이면 객실 소개·오시는 길을 먼저
    rooms=rooms.replace('<div class="card room">','<div class="rooms"><div class="card room">')+'</div>'; return h + (state.mode === 'during' ? weather + during + rooms + arrival : rooms + arrival + weather) + footer();
  }

  // ----- 2. 가이드 -----
  function viewGuide() {
    var sections = T('guide.sections') || [];
    return '<div class="page-head"><h1>' + fmt(T('guide.title')) + '</h1><p>' + fmt(T('guide.intro')) + '</p></div>' +
      sections.map(function (sec, i) {
        var body = '';
        if (sec.info) {
          body += '<table class="info-table">' + sec.info.map(function (r) {
            var row = Array.isArray(r) ? { label: r[0], value: r[1] } : r;
            return '<tr><th>' + fmt(row.label) + '</th><td>' + fmt(row.value) + floorTag(row) + '</td></tr>';
          }).join('') + '</table>';
        }
        if (sec.steps) body += stepsHTML(sec.steps);
        if (sec.list) {
          body += '<ul class="bullets">' + sec.list.map(function (li) {
            return '<li>' + fmt(typeof li === 'string' ? li : li.text) + floorTag(li) + '</li>';
          }).join('') + '</ul>';
        }
        if (sec.photo) body += photo(sec.photo);
        if (sec.secret) body += '<div class="secret">🔒 <span>' + fmt(T('ui.secretNote')) + '</span></div>';
        if (sec.note) body += '<div class="note">' + fmt(sec.note) + '</div>';
        return '<details class="acc"' + (i === 0 && state.mode !== 'during' ? ' open' : '') + '>' +
          '<summary><span class="ico">' + esc(sec.icon || '•') + '</span>' + fmt(sec.title) + '</summary>' +
          '<div class="acc-body">' + body + '</div></details>';
      }).join('') + footer();
  }

  // ----- 3. 주변 (광장시장·맛집·놀거리) -----
  function viewMarket() {
    var cats = T('market.categories') || {};
    var keys = Object.keys(cats);
    var filters = '<div class="filters">' + ['all'].concat(keys).map(function (k) {
      return '<button class="filter' + (state.marketFilter === k ? ' on' : '') + '" data-filter="' + k + '" type="button">' +
        esc(k === 'all' ? T('ui.all') : cats[k]) + '</button>';
    }).join('') + '</div>';
    var list = PLACES.filter(function (p) { return state.marketFilter === 'all' || p.category === state.marketFilter; });
    var cards = list.map(function (p) {
      var name = pickByLang(p.name);
      var ko = p.name && p.name.ko && state.lang !== 'ko' ? '<div class="ko-name">' + esc(p.name.ko) + '</div>' : '';
      var q = encodeURIComponent(p.mapQuery || (p.name && p.name.ko) || name);
      var g = p.googleMapUrl || 'https://www.google.com/maps/search/?api=1&query=' + q;
      var n = p.naverMapUrl || 'https://map.naver.com/p/search/' + q;
      var how = '';
      if (p.walkMinutes) how += '<span>🚶 ' + esc(T('ui.walk').replace('{n}', p.walkMinutes)) + '</span>';
      var tr = pickByLang(p.transit);
      if (tr) how += '<span>🚇 ' + fmt(tr) + '</span>';
      return '<div class="card place">' + photo(p.photo) +
        '<div><h3>' + fmt(name) + '</h3>' + ko + '<div class="meta">' + esc(cats[p.category] || '') + '</div>' +
        '<p>' + fmt(pickByLang(p.description)) + '</p></div>' +
        (how ? '<div class="how">' + how + '</div>' : '') +
        '<div class="place-links"><a class="btn-sm" href="' + esc(g) + '" target="_blank" rel="noopener">📍 ' + esc(T('ui.openGoogle')) + '</a>' +
        '<a class="btn-sm" href="' + esc(n) + '" target="_blank" rel="noopener">🧭 ' + esc(T('ui.openNaver')) + '</a></div></div>';
    }).join('');
    return '<div class="moon-band"><h2>' + fmt(T('market.title')) + '</h2><p>' + fmt(T('market.intro')) + '</p></div>' +
      filters + '<div class="places">' + (cards || '<p style="color:var(--ink-soft)">—</p>') +
      '</div><div class="note">' + fmt(T('market.tip')) + '</div>' + photoCredits() + footer();
  }

  // 무료 사진 출처 (photos.js 의 credit)
  function photoCredits() {
    var rows = PLACES.filter(function (p) { return (PHOTOS[p.photo] || {}).credit; }).map(function (p) {
      var c = PHOTOS[p.photo].credit;
      return '<li>' + esc(pickByLang(p.name)) + ': <a href="' + esc(c.source) + '" target="_blank" rel="noopener">' + esc(c.by) + '</a> · ' +
        '<a href="' + esc(c.licenseUrl) + '" target="_blank" rel="noopener">' + esc(c.license) + '</a></li>';
    }).join('');
    return rows ? '<details class="credits"><summary>' + esc(T('ui.photoCredits')) + '</summary><ul>' + rows + '</ul><p>' +
      esc(T('ui.photoCropped')) + '</p></details>' : '';
  }

  // ----- 4. 연락하기 -----
  function viewContact() {
    var c = S.contact || {};
    var btns = '';
    var lineUrl = c.lineUrl || (!isTodo(c.lineId) && c.lineId ? 'https://line.me/ti/p/~' + encodeURIComponent(c.lineId) : '');
    btns += bigBtn('line', 'L', T('contact.line'), c.lineId, lineUrl);
    btns += bigBtn('wechat', '微', T('contact.wechat'), c.wechatId, null, !isTodo(c.wechatId) ? c.wechatId : null);
    if (c.whatsapp) btns += bigBtn('whatsapp', 'W', T('contact.whatsapp'), c.whatsapp, 'https://wa.me/' + String(c.whatsapp).replace(/\D/g, ''));
    var tel = String(c.phone || '').replace(/[^\d+]/g, '');
    btns += bigBtn('phone', '☎', T('contact.phone'), c.phone, !isTodo(c.phone) && tel ? 'tel:' + tel : '');

    var addr = S.address || {};
    var e = (T('contact.emergency') || []).map(function (x) {
      return '<a href="tel:' + esc(x.number) + '"><b>' + esc(x.number) + '</b><span>' + fmt(x.label) + '</span></a>';
    }).join('');

    return '<div class="page-head"><h1>' + fmt(T('contact.title')) + '</h1><p>' + fmt(T('contact.intro')) + '</p></div>' +
      btns +
      '<p style="font-size:13.5px;color:var(--ink-soft);margin:2px 4px 0">' + fmt(T('contact.hours')) + '</p>' +
      '<h2 class="section-title">' + fmt(T('contact.qrTitle')) + '</h2>' +
      '<div class="qr-wrap"><figure>' + photo('contact-line-qr') + '<figcaption>LINE</figcaption></figure>' +
      '<figure>' + photo('contact-wechat-qr') + '<figcaption>WeChat</figcaption></figure></div>' +
      '<h2 class="section-title">' + fmt(T('contact.taxiTitle')) + '</h2>' +
      '<div class="taxi-card"><small>' + fmt(T('contact.taxiDesc')) + '</small>' +
        '<div class="ko">' + fmt(addr.ko) + '</div><small>' + fmt(addr.en) + '</small>' +
        '<button type="button" id="taxi-open">🚕 ' + fmt(T('contact.taxiOpen')) + '</button></div>' +
      '<div class="row-btns"><button class="btn-sm" type="button" id="copy-addr">📋 ' + fmt(T('contact.copyAddress')) + '</button>' +
        '<a class="btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent((S.map && S.map.query) || addr.ko || '') + '">📍 ' + esc(T('ui.openGoogle')) + '</a></div>' +
      '<h2 class="section-title">' + fmt(T('contact.emergencyTitle')) + '</h2>' +
      '<div class="emerg">' + e + '</div>' + footer();
  }
  function bigBtn(kind, icon, title, sub, href, copyText) {
    var disabled = isTodo(sub) || (!href && !copyText);
    var inner = '<span class="ico ' + kind + '">' + icon + '</span><span><strong>' + fmt(title) + '</strong><small>' +
      fmt(sub || '') + (copyText ? ' · ' + esc(T('ui.tapToCopy')) : '') + '</small></span>';
    if (copyText) return '<button type="button" class="big-btn' + (disabled ? ' disabled' : '') + '" data-copy="' + esc(copyText) + '">' + inner + '</button>';
    return '<a class="big-btn' + (disabled ? ' disabled' : '') + '" href="' + esc(href || '#') + '"' +
      (href && href.indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
  }

  function footer() {
    return '<p class="footer-note"><span class="stars">✦ ✧ ✦</span><br>' + esc(S.hostelName || '') + ' · ' + esc(S.hostelNameEn || '') + '</p>';
  }

  // ----- 택시 카드 -----
  function openTaxi() {
    var a = S.address || {};
    var el = $('taxi');
    el.innerHTML = '<div class="lead">기사님, 이 주소로 가 주세요 🙏</div>' +
      '<div class="addr">' + fmt(a.ko) + '</div>' +
      (a.landmark ? '<div class="sub">' + fmt(a.landmark) + '</div>' : '') +
      (a.building ? '<div class="bldg">' + fmt(a.building) + '</div>' : '') +
      '<button class="close" type="button" id="taxi-close">' + fmt(T('ui.close')) + '</button>';
    el.hidden = false;
    $('taxi-close').onclick = function () { el.hidden = true; };
  }

  // ----- 날씨 (Open-Meteo, 무료·키 필요 없음) -----
  function loadWeather() {
    var card = $('weather-card');
    if (!card) return;
    var m = S.map || {};
    var cacheKey = 'cw-weather';
    try {
      var c = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (c && Date.now() - c.t < 30 * 60 * 1000) return drawWeather(c.d);
    } catch (e) {}
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + (m.lat || 37.5707) + '&longitude=' + (m.lng || 127.0019) +
      '&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
      '&timezone=Asia%2FSeoul&forecast_days=2';
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      try { sessionStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
      drawWeather(d);
    }).catch(function () {
      var cc = $('weather-card');
      if (cc) cc.innerHTML = '<p style="margin:0;color:var(--ink-soft)">' + fmt(T('ui.weatherError')) + '</p>';
    });
  }
  function wcode(c) {
    if (c === 0) return ['☀️', 'clear'];
    if (c <= 2) return ['⛅', 'partly'];
    if (c === 3) return ['☁️', 'cloudy'];
    if (c === 45 || c === 48) return ['🌫️', 'fog'];
    if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ['❄️', 'snow'];
    if (c >= 95) return ['⛈️', 'storm'];
    return ['🌧️', 'rain'];
  }
  function drawWeather(d) {
    var card = $('weather-card');
    if (!card || !d || !d.current) return;
    var now = wcode(d.current.weather_code);
    var days = [0, 1].map(function (i) {
      var w = wcode(d.daily.weather_code[i]);
      return '<div class="weather-day"><b>' + esc(T(i ? 'ui.tomorrow' : 'ui.today')) + '</b>' + w[0] + ' ' +
        Math.round(d.daily.temperature_2m_min[i]) + '° / ' + Math.round(d.daily.temperature_2m_max[i]) + '°' +
        '<br><span style="font-size:12.5px;color:var(--ink-soft)">☂ ' + (d.daily.precipitation_probability_max[i] || 0) + '%</span></div>';
    }).join('');
    card.innerHTML = '<div class="weather"><span class="big">' + now[0] + '</span><div><div class="temp">' +
      Math.round(d.current.temperature_2m) + '°C</div><div class="desc">' + esc(T('ui.weatherNow')) + ' · ' +
      esc(T('ui.weather.' + now[1])) + ' · ' + esc(T('ui.weatherPlace')) + '</div></div></div>' +
      '<div class="weather-days">' + days + '</div>';
  }

  // =========================================================
  // 화면 전환
  // =========================================================
  function showStart() {
    mainEl.hidden = true;
    startEl.hidden = false;
    renderStart();
    window.scrollTo(0, 0);
  }
  function go(tab) {
    if (location.hash !== '#' + tab) location.hash = tab;
    else route();
  }
  function route() {
    var tab = location.hash.replace('#', '');
    if (TABS.indexOf(tab) < 0) return showStart();
    state.tab = tab;
    startEl.hidden = true;
    mainEl.hidden = false;
    renderMain();
    window.scrollTo(0, 0);
  }
  function renderMain() { view.dataset.page=state.tab;
    renderShell();
    view.innerHTML = { home: viewHome, guide: viewGuide, market: viewMarket, contact: viewContact }[state.tab]();
    hydratePhotos(view);
    view.querySelectorAll('.gallery').forEach(g=>{
      g.tabIndex=0;
      g.onwheel=e=>{if(e.shiftKey && e.deltaY){e.preventDefault();g.scrollLeft+=e.deltaY}};
      g.onclick=e=>{if(g.scrollLeft+g.clientWidth>=g.scrollWidth-2)g.scrollTo({left:0,behavior:'smooth'});else g.scrollBy({left:g.clientWidth*.86,behavior:'smooth'})};
    });
    if (state.tab === 'home') loadWeather();
    view.querySelectorAll('[data-filter]').forEach(function (b) {
      b.onclick = function () { state.marketFilter = b.getAttribute('data-filter'); renderMain(); };
    });
    view.querySelectorAll('[data-copy]').forEach(function (b) {
      b.onclick = function () { copy(b.getAttribute('data-copy')); };
    });
    if ($('taxi-open')) $('taxi-open').onclick = openTaxi;
    if ($('copy-addr')) $('copy-addr').onclick = function () { copy((S.address || {}).ko || ''); };
  }
  function render() {
    if (startEl.hidden) renderMain(); else renderStart();
  }

  // =========================================================
  // 내용 파일 오류 안내 (초보자용)
  // =========================================================
  function checkErrors() {
    var msgs = [];
    (window.__contentErrors || []).forEach(function (e) {
      msgs.push('⚠ <code>' + esc(e.file || '?') + '</code> 파일 ' + e.line + '번째 줄 근처에 오류가 있어요. ' +
        '쉼표(,) · 따옴표(") · 괄호가 빠졌는지 확인하세요.');
    });
    if (!window.SETTINGS) msgs.push('⚠ <code>content/settings.js</code> 를 읽지 못했어요.');
    LANGS.forEach(function (c) {
      if (!LANG[c]) msgs.push('⚠ <code>content/' + esc(c) + '.js</code> 를 읽지 못했어요. (그동안 다른 언어로 대신 보여줍니다)');
    });
    if (msgs.length) {
      var box = $('error-box');
      box.innerHTML = msgs.join('<br>') + '<br><small>※ 이 빨간 상자는 오류를 고치면 사라져요.</small>';
      box.hidden = false;
      box.onclick = function () { box.hidden = true; };
    }
  }

  // ---------- 시작 ----------
  document.documentElement.lang = HTML_LANG[state.lang] || state.lang;
  checkErrors();
  window.addEventListener('hashchange', route);
  // 이미 상황(체크인 전/숙박 중)을 골랐던 손님은 첫 화면을 건너뜀
  if (!location.hash && state.mode) {
    location.replace('#' + (state.mode === 'during' ? 'guide' : 'home'));
    route();
  } else route();

  // 홈 화면에 추가(PWA) + 오프라인 지원
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
