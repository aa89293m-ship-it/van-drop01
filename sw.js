const V='kayan-pwa-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
const OFF='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KAYAN - offline</title><style>html,body{margin:0;height:100%;background:#0a0a0a;color:#f4f1e8;font:700 15px/1.5 system-ui,sans-serif;display:grid;place-items:center;text-align:center}strong{color:#c6ff1a;letter-spacing:.3em;display:block;margin-bottom:14px;font-size:20px}</style><div><strong>KAYAN</strong>مفيش نت دلوقتي.<br>افتح الموقع تاني لما الاتصال يرجع.</div>';
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);for(const u of SHELL){try{await c.add(new Request(u,{cache:'reload'}))}catch(err){}}await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith((async()=>{try{const n=await fetch(r);if(n&&n.ok){const c=await caches.open(V);c.put('./index.html',n.clone())}return n}catch(err){const c=await caches.open(V);return (await c.match('./index.html'))||(await c.match('./'))||new Response(OFF,{status:200,headers:{'Content-Type':'text/html; charset=utf-8'}})}})());
    return;
  }
  if(/products\.json$/.test(u.pathname)){
    e.respondWith((async()=>{try{return await fetch(r)}catch(err){return (await caches.match(r))||new Response('{}',{headers:{'Content-Type':'application/json'}})}})());
    return;
  }
  e.respondWith((async()=>{const c=await caches.open(V);const hit=await c.match(r);const net=fetch(r).then(n=>{if(n&&n.ok)c.put(r,n.clone());return n}).catch(()=>null);return hit||(await net)||Response.error()})());
});
