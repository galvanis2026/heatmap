// 설치 앱용 최소 서비스워커 — 파일을 저장해 두지 않음.
// (12/17) 화면(html)은 브라우저 임시 저장(최대 10분)도 건너뛰고 늘 최신으로 받음 (레이더 qty-calc/sw.js와 같음)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode === 'navigate') { e.respondWith(fetch(r, { cache: 'no-store' }).catch(() => fetch(r))); return; }
  e.respondWith(fetch(r));
});
