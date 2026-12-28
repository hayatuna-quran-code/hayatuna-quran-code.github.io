const VERSI='hayatuna-82b6f63d-2',OCR='hayatuna-ocr-1',ASAS=["./", "manifest.webmanifest", "font/amiri-arabic-700-normal.woff2", "font/readex-pro-latin-400-normal.woff2", "font/readex-pro-latin-500-normal.woff2", "font/readex-pro-latin-700-normal.woff2", "ikon/ikon-192.png", "ikon/ikon-512.png", "ikon/ikon-64.png", "ikon/ikon-apple.png", "ikon/ikon-penuh-512.png", "img/lampu2.webp", "img/latar2.webp", "img/mushaf.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSI).then(c=>c.addAll(ASAS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hayatuna-')&&x!==VERSI&&x!==OCR).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 // Aplikasi lain pada alamat yang sama (contohnya /lughati-t1/) tidak diurus di sini.
 const akar=new URL(self.registration.scope).pathname,laluan=u.pathname.slice(akar.length);
 if(!u.pathname.startsWith(akar)||!/^(index\.html|manifest\.webmanifest|sw\.js|(font|ikon|img|ocr)\/.*)?$/.test(laluan))return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(VERSI).then(c=>c.put('./',y)))}return x}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok){const z=y.clone();e.waitUntil(caches.open(u.pathname.includes('/ocr/')?OCR:VERSI).then(c=>c.put(r,z)))}return y})))});
