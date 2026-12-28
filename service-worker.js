const CACHE_NAME="academia-classica-v139";
const PREFIX="academia-classica-v";
const SCOPE=new URL(self.registration.scope);
const APP_SHELL=[
  "./index.html","./manifest.webmanifest","./version.json",
  "./icon-192.png","./icon-512.png","./icon-maskable-512.png",
  "./eletrica/index.html",
  "./latim/index.html",
  "./mecanica/index.html",
  "./marcenaria/index.html",
  "./metrologia/index.html",
  "./desenho/index.html",
  "./financas/index.html",
  "./catequese/index.html",
  "./artes/index.html",
  "./filosofia/index.html",
  "./retorica/index.html",
  "./logica/index.html",
  "./geografia/index.html",
  "./historia/index.html",
  "./ciencias/index.html",
  "./portugues/index.html",
  "./matematica/index.html"
];
const SHELL_PATHS=new Set(APP_SHELL.map(p=>new URL(p,SCOPE).pathname));
function canonicalPath(url){
  let path=url.pathname;
  if(path.endsWith("/"))path+="index.html";
  return SHELL_PATHS.has(path)?new URL(path,SCOPE.origin).href:null;
}
self.addEventListener("install",event=>{
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)));
});
self.addEventListener("activate",event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE_NAME).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener("fetch",event=>{
  const req=event.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
  const key=canonicalPath(url);
  if(!key)return;
  const networkFirst=req.mode==="navigate" || url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/") || url.pathname.endsWith("/version.json");
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    const fetchAndSave=async()=>{
      const response=await fetch(req,networkFirst?{cache:"no-store"}:undefined);
      if(response.ok)await cache.put(key,response.clone()).catch(()=>{});
      return response;
    };
    if(networkFirst){
      try{return await fetchAndSave();}
      catch(err){const cached=await cache.match(key);if(cached)return cached;throw err;}
    }
    return (await cache.match(key))||fetchAndSave();
  })());
});
