const CACHE_NAME='lich-an-vui-v49';
const urls=['./','./index.html','./personal.js','./personal.css','./phuc.webp','./loc.webp','./tai.webp','./trio.webp','./gold.webp','./ship.webp','./en-phuc.webp','./en-loc.webp','./en-tai.webp','./en-trio.webp','./en-gold.webp','./animals.webp','./proverbs.js','./manifest.json','./chia-se.jpg','./icon.jpeg','./icon-192.jpeg','./icon-maskable.jpeg'];
const assets=new Set(urls.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('message',event=>{
 if(event.data?.type==='SKIP_WAITING')event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith('lich-an-vui-')&&k!==CACHE_NAME).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);u.search='';u.hash='';
 if(r.method!=='GET'||!assets.has(u.href))return;
 event.respondWith(caches.match(u.href,{cacheName:CACHE_NAME}).then(hit=>hit||fetch(r)).catch(()=>fetch(r)));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil((async()=>{
  const win=(await self.clients.matchAll({type:'window'})).find(w=>w.url.startsWith(self.registration.scope));
  if(!win)return self.clients.openWindow('./?reminders=1');
  await win.focus();win.postMessage('reminders32');
 })());
});
