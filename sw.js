'use strict';
// Cache only the versioned, same-origin application shell. Never intercept other sites.
const VERSION='1.0.0-rc.4',PREFIX='curioverse-shell-'+encodeURIComponent(self.registration.scope)+'-',CACHE=PREFIX+VERSION;
const FILES=['index.html','style.css','models.js','earth-labs.js','life-labs.js','engineering-labs.js','learning.js','languages.js','backup.js','classroom.js','quiz-locales.js','app.js','pwa.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
// Generated SHA-256 manifest. See scripts/update-shell-manifest.cjs.
const DIGESTS={
  "index.html": "194cb1b69a64e7ef8924bfa39361637b09a3edab54d57ec67d4ae740632e58b6",
  "style.css": "de9c2a8b39d39b9ec809e23dec599220db4b4fb4537df207318aed0c00101713",
  "models.js": "7bcc1ce44c40974372b8e6a8b0e6cf62d5601702af924d9f2fb6e04a7548f533",
  "earth-labs.js": "9b6d85a1e7d5872b0fb87012d9ef7156040e0ccd5dcd66d03347a4f681bb7d65",
  "life-labs.js": "c4dd8090b559fe6cfe6900c2499a8303ddf5eb916a9c5bbb7d152ac7391af4da",
  "engineering-labs.js": "9caaaed682e26aaf1c6e535446d709240c974d691c5d92e5a5e23a454cc0c612",
  "learning.js": "913631c30a6d6146bc527a80a9f4f8ad45610ced57b4c0b3657f368c047bd1be",
  "languages.js": "213e7d19ccb16401282f4a6cf81b49f231677e819bde2cc4c0aa1bbe4590fe39",
  "backup.js": "111835c0d70b2811c4b3a90b3020867d5dd2177c5737ea6a17fbbd7b50deea77",
  "classroom.js": "ee313edb67c6299c2abc5daaa608f3b3bffe56035ab559a7be39714962b15963",
  "quiz-locales.js": "314e1b0bbe81729841bd87b044c3b8917a9e304dc09a19ae7156218196367417",
  "app.js": "b09d787231a565eaf40a65129df6653b16a84a592f708b8192264c313ef50b63",
  "pwa.js": "5160c7fe2cb18de49157e3dcbbdc90176ffadc229843e98a2daeb5e620291fa8",
  "manifest.webmanifest": "17b33b23ad48fd03c5cc5938fbdcb06f57ce3e726db847996db1386a7e9daad7",
  "icon.svg": "caace03db58e9e8f52d343aa8b768f0ddf38a447c9956d8f10bb01148274d6d1",
  "icon-192.png": "bb63d9fbf0df465e31f339e79229d9c7b1885cfe0e35ee36c96df82de6b826b3",
  "icon-512.png": "7f3e3d3a10107c7d7a04c03e26fbbd0845736395dcbde7e84f453878f8d43361"
};
const root=new URL(self.registration.scope);
const shell=new URL('index.html',root).href;
const urls=FILES.map(p=>new URL(p,root).href),allow=new Set(urls);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 for(const path of FILES){
  const response=await cache.match(new URL(path,root).href);
  if(!response)throw Error('Missing shell asset: '+path);
  const bytes=await response.arrayBuffer();
  const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');
  if(hash!==DIGESTS[path])throw Error('Shell asset integrity mismatch: '+path);
 }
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
