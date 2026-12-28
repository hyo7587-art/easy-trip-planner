/* 쉽게 여행 하자 — PWA 서비스 워커 (캐시 없이 네트워크 그대로, 홈 화면 추가용) */
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(){ /* pass-through */ });
