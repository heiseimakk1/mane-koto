// まねして！小鳥ちゃん：オフラインでも開けるようにする（ページは毎回新しいものを優先、音や画像は一度読んだら保存）
const C='mane-koto-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./img/logo_top.png','./img/logo_bot.png','./img/icon192.png']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  if(u.origin!==location.origin&&!/cdn|jsdelivr|unpkg|cdnjs/.test(u.host))return;
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});
