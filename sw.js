/* Keeps a copy of the page in this browser, so it opens even when the terminal line isn't running. It only ever keeps the files listed here. */
const BOX="brain-dump-1",FILES=["/","/app.webmanifest","/icon.png"];
const ours=async(path,r)=>r.ok&&(path!=="/"||(await r.clone().text()).includes("<title>Brain dump"));
self.addEventListener("install",e=>e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=="GET"||!FILES.includes(u.pathname))return;
  e.respondWith((async()=>{
    const box=await caches.open(BOX);
    try{const r=await fetch(e.request);if(await ours(u.pathname,r)){await box.put(u.pathname,r.clone());return r}}catch{}
    return await box.match(u.pathname)||Response.error()})())});
