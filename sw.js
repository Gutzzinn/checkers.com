/* Service worker só para as notificações de mensagens do checkers.com (não guarda nada em cache). */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const d=e.notification.data||{};
  e.waitUntil((async()=>{
    const all=await self.clients.matchAll({type:"window",includeUncontrolled:true});
    let c=all.find(x=>"focus"in x);
    if(c){await c.focus()}else if(self.clients.openWindow){c=await self.clients.openWindow("./")}
    if(c&&d.u)c.postMessage({abrirChat:d.u,ap:d.ap});
  })());
});