const PREFIX='gymcards-v';
const CACHE=PREFIX+'3.0.69';
const ASSETS=["./", "./standardwerte.json?v=3.0.69", "./anleitung.js?v=3.0.69", "./app.js?v=3.0.69", "./apple-touch-icon-gymcards.png", "./apple-touch-icon-v17.png", "./apple-touch-icon-v18.png", "./gymcards-home-192.png", "./gymcards-home-512.png", "./i18n.js?v=3.0.69", "./icon-192.png", "./icon-512.png", "./icon-pink.png", "./index.html", "./manifest.webmanifest", "./muscle-icon.png", "./storage.js?v=3.0.69", "./v2.css?v=3.0.69", "./muscle-icon.png?v=1.8", "./icon-192.png?v=1.9", "./icon-512.png?v=1.9", "./base.css?v=3.0.69", "./clip.html?v=3.0.69", "./clips.js?v=3.0.69", "./guide.html?v=3.0.69", "./guide.css?v=3.0.69", "./guide.js?v=3.0.69", "./icons.js?v=3.0.69"];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    // Keep HTML and its versioned script together, even during a deployment.
    if(req.mode==='navigate' && (url.pathname===new URL(self.registration.scope).pathname||url.pathname===new URL('index.html',self.registration.scope).pathname)){
      return (await cache.match('./index.html')) || fetch(req,{cache:'no-cache'});
    }
    const hit=await cache.match(req);if(hit)return hit;
    return fetch(req);
  })());
});
