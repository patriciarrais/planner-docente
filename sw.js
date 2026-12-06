/* Planner Docente — service worker (funcionamento sem internet) */
const VERSAO='planner-1.0.0';
const NUCLEO=['./','index.html','app.js','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png'];
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
const EXTRA='planner-extra',tempo=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(VERSAO);await c.addAll(NUCLEO.map(u=>new Request(u,{cache:'reload'})));const x=await caches.open(EXTRA);await tempo(Promise.all(LIBS.map(u=>x.match(u).then(h=>h||fetch(u,{mode:'cors'}).then(r=>r.ok&&x.put(u,r))).catch(()=>{}))),8000)})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSAO&&x!==EXTRA).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/.test(u.hostname)){e.respondWith(caches.open(EXTRA).then(async c=>{const h=await c.match(r,{ignoreVary:true});const n=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>h||Response.error());return h||n}));return}
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(h=>h||fetch(r)));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)))});
