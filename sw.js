'use strict';
// Cache only the versioned, same-origin application shell. Never intercept other sites.
const VERSION='1.0.0-rc.2',PREFIX='curioverse-shell-'+encodeURIComponent(self.registration.scope)+'-',CACHE=PREFIX+VERSION;
const FILES=['index.html','style.css','models.js','earth-labs.js','life-labs.js','engineering-labs.js','learning.js','languages.js','backup.js','classroom.js','quiz-locales.js','app.js','pwa.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
const root=new URL(self.registration.scope);
const shell=new URL('index.html',root).href;
const urls=FILES.map(p=>new URL(p,root).href),allow=new Set(urls);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 const entry=await cache.match(shell);
 if(!entry||!(await entry.text()).includes('<meta name="curioverse-version" content="'+VERSION+'">'))throw Error('Application shell version mismatch');
 }catch(error){await caches.delete(CACHE);throw error;}})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key!==CACHE&&(key.startsWith(PREFIX)||(/^curioverse-shell-0\.[78]\.0$/.test(key)&&(await (await caches.open(key)).match(shell)))))await caches.delete(key);await self.clients.claim();})());});
self.addEventListener('message',event=>{
 if(event.data?.type==='CURIOVERSE_ACTIVATE')event.waitUntil(self.skipWaiting());
 if(event.data?.type==='CURIOVERSE_CACHE_STATUS'&&event.ports[0])event.waitUntil((async()=>{
  let ready=false;try{if(await caches.has(CACHE)){const cache=await caches.open(CACHE);ready=(await Promise.all(urls.map(url=>cache.match(url)))).every(Boolean)}}catch{}
  event.ports[0].postMessage({version:VERSION,ready});
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;const u=new URL(req.url);
 if(u.origin!==root.origin)return;
 if(req.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===new URL('index.html',root).pathname)){
  event.respondWith(caches.open(CACHE).then(async c=>(await c.match(shell))||fetch(req)));return;
 }
 if(!allow.has(u.href))return;
 event.respondWith(caches.open(CACHE).then(async c=>(await c.match(req))||fetch(req)));
});
