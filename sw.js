const V='sonhos-v4',SHELL=['./','index.html','app.js?v=4','firebase.js','config.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>skipWaiting())));
// só apaga versões antigas deste app: outros apps do mesmo endereço têm os próprios caches
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sonhos-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 e.respondWith((u.origin===location.origin?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(s=>{if(s.ok||s.type==='opaque'){const c=s.clone();caches.open(V).then(x=>x.put(r,c))}return s}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
