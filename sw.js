/* 오프라인 지원 (고칠 필요 없음)
   항상 인터넷에서 최신 내용을 먼저 받고, 인터넷이 안 될 때만 저장해 둔 화면을 보여줍니다.
   → 내용을 고쳐서 배포하면 손님 휴대폰에도 바로 반영됩니다. */
var CACHE = 'cw-guide-v19';
var CORE = [
  './', 'index.html', '4f.html', '5f.html', 'css/style.css', 'js/app.js', 'manifest.json',
  'content/settings.js', 'content/photos.js', 'content/places.js',
  'content/ko.js', 'content/zh-TW.js', 'content/zh-CN.js', 'content/en.js', 'content/ja.js', 'content/th.js',
  'photos/room-4f-01.jpg','photos/room-4f-02.jpg','photos/room-4f-03.jpg','photos/room-5f-01.jpg','photos/room-5f-02.jpg','photos/arrival-01-exit.jpg','photos/arrival-02-entrance.jpg','photos/arrival-02-street.jpg','photos/arrival-03-stairs.jpg','photos/arrival-04-door.jpg','photos/arrival-04-keypad.jpg','icons/logo.png', 'icons/icon-192.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || caches.match('index.html'); });
    })
  );
});
