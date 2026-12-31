/* 쉽게 여행 하자 — PWA 서비스 워커 · v3.12.0 (캐시 없이 네트워크 그대로, 홈 화면 추가용) */
const ET_CACHE_VERSION = "easy-trip-v3.12.0";
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){
  e.waitUntil((async function(){
    try{
      const keys = await caches.keys();
      await Promise.all(keys.filter(function(k){ return k !== ET_CACHE_VERSION; }).map(function(k){ return caches.delete(k); }));
    }catch(err){}
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", function(){ /* pass-through */ });
