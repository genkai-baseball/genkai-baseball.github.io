/* 限界突破ベースボールの PWA（2026-12-01）：開いた時はまず新しい版を取りに行き、電波がない時だけ前に読んだ版で動く */
const CACHE="genkai-v455";
self.addEventListener("install",e=>{self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url),same=u.origin===self.location.origin,cdn=/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);if(!same&&!cdn)return;
  /* ページ本体は、開くたびに新しい版がないか確かめる（変わっていなければ前の物が使われる。GitHub Pages は10分使い回す決まりで、公開しても古い版が出ていた 2026-12-22） */
  const q=same&&(r.mode==="navigate"||r.destination==="document")?new Request(r.url,{cache:"no-cache",credentials:"same-origin",redirect:r.redirect}):r;
  e.respondWith(fetch(q).then(res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp)).catch(()=>{});}return res;}).catch(()=>caches.match(r).then(m=>m||caches.match("./"))));});
