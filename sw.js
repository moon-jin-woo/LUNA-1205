// Keep authenticated content and external requests out of the service worker cache.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate')return;
 event.respondWith(fetch(event.request).catch(()=>new Response(`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LUNA-1205</title><body style="background:#101010;color:white;text-align:center;padding:18vh 12px;font-family:sans-serif"><h2 style="color:#ffda72">LUNA-1205</h2><p>로그인과 기록 불러오기에 인터넷 연결이 필요합니다.</p><button style="padding:12px" onclick="location.reload()">다시 연결</button></body></html>`,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})))
})
