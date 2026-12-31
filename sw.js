// TARPONIX app v4.5 service worker
const CACHE='tarponix-app-v45ae';
const CORE=['index.html','app.html'];
const ASSETS=['./','index.html','app.html','manifest.json','icons/icon-192.png','icons/icon-512.png','icons/maskable-192.png','icons/maskable-512.png'];
const KNOWN=new Set(['','index.html','app.html','manifest.json','icon-192.png','icon-512.png','maskable-192.png','maskable-512.png']);
// Query string (?v=3.5&t=...) shoho alada alada cache entry joma hobe na:
// cache key sobsomoy query chara normalized path.
function cacheKey(url){
  const u=new URL(url);
  let p=u.pathname;
  if(p.endsWith('/'))p+='index.html';
  else if(p.endsWith('/app'))p+='.html';
  return u.origin+p;
}
self.addEventListener('install',e=>{
  // Index + app cache na hole skipWaiting hobe na: purano service
  // worker-i cholte thakbe, offline app noshto hobe na. Core cache
  // fail hole install reject hobe, porer visit e abar try hobe.
  e.waitUntil(caches.open(CACHE).then(async c=>{
    await Promise.all(CORE.map(a=>c.add(a)));
    await Promise.allSettled(ASSETS.filter(a=>!CORE.includes(a)).map(a=>c.add(a)));
    await self.skipWaiting();
  }));
});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  // Notun cache e index+app thaklei purano cache muchbe; na thakle
  // purano cache fallback hisebe theke jabe.
  const c=await caches.open(CACHE);
  const core=await Promise.all(CORE.map(a=>c.match(a,{ignoreSearch:true})));
  if(core.every(Boolean)){
    const ks=await caches.keys();
    await Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('tarponix-app-')).map(k=>caches.delete(k)));
  }
  await clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  const base=u.pathname.split('/').pop();
  if(base==='version.json'||base.endsWith('.apk')||base.endsWith('.exe'))return;
  const known=KNOWN.has(base)||u.pathname.endsWith('/app');
  const key=cacheKey(e.request.url);
  // Cache put waitUntil diye: page bondho hoye geleo put sesh hobe.
  let putDone;
  const putPromise=new Promise(res=>{putDone=res;});
  e.waitUntil(putPromise);
  e.respondWith(fetch(e.request).then(r=>{
    // Navigation e server error (404/500) dile cache er page tai dao,
    // faka error page na. Cache na thakle server response-i jabe.
    if(e.request.mode==='navigate'&&r&&!r.ok){
      putDone();
      return caches.match(key,{ignoreSearch:true}).then(cached=>cached||r);
    }
    if(r&&r.ok&&known){
      const copy=r.clone();
      caches.open(CACHE).then(c=>c.put(key,copy)).catch(()=>{}).then(putDone,putDone);
    }else putDone();
    return r;
  }).catch(()=>{
    putDone();
    // HTML fallback shudhu page navigation er jonno; asset/API fail hole
    // HTML diye deya hobe na. caches.match sob cache e khuje, tai
    // purano cache fallback-o kaj korbe.
    if(e.request.mode==='navigate'){
      return caches.match(key,{ignoreSearch:true})
        .then(r=>r||new Response('Offline',{status:503,headers:{'Content-Type':'text/plain'}}));
    }
    if(known)return caches.match(key,{ignoreSearch:true}).then(r=>r||new Response('',{status:504}));
    return new Response('',{status:504});
  }));
});
