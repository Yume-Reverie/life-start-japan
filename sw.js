/* LifeStart Japan: app shell cached atomically, optional datasets cached separately. */
const VERSION='2.0.4';
const BUILD='cf5449253382388e';
const ROOT=new URL(self.registration.scope), PREFIX='lsj:'+ROOT.pathname+':', SHELL=PREFIX+'shell-'+VERSION+'-'+BUILD, DATA=PREFIX+'data';
const url=p=>new URL(p,ROOT).href;
const DATA_PATH=/^assets\/(?:postal|han|han-extra|han-baxter|pdf-reader|oer)\//;
const CORE_PLACEHOLDER=["index.html", "brand-meta.js", "languages/ja.html", "languages/zh-CN.html", "languages/zh-Hant.html", "languages/en.html", "languages/ko.html", "languages/vi.html", "languages/my.html",  "manifest.webmanifest", "assets/han/core.js", "assets/han/icu.js", "locale-init.js", "theme-init.js", "data.js", "details.js", "planner.js", "resources.js", "tool-data.js", "wifi.css", "wifi-data.js", "wifi.js", "waste.css", "waste.js", "waste-data.js", "tools.js", "portal.js", "project.js", "v2610-help.js", "locales.js", "i18n-content.js", "hant.js", "v263-locales.js", "multilingual.js", "beta4-guides.js", "beta4-words.js", "beta4-ui.js", "home-verses.js", "design2.js", "career.js", "career-words.js", "learning.js", "rc-audit.js", "housing.js", "release.js", "han-tools.js", "support.js", "resource-directory-data.js", "resource-directory.js", "v14-content.js", "v141.js", "v15-guides.js", "records.js", "v15.js", "v16.js", "v161.js", "v162.js", "science-data.js", "science-model.js", "science.js", "science.css", "lab-data.js", "lab-model.js", "lab.js", "lab.css", "app.js", "style.css", "design2.css", "interior.css", "release.css", "oat.css", "support.css", "resources-v13.css", "v141.css", "v15.css", "v16-legacy.css", "v16.css", "v161.css", "v162.css", "assets/life-spring.webp", "assets/pwa-512.png", "assets/washi-landscape.svg", "assets/fuji-express.svg", "assets/pwa-192.png", "assets/guide-office.svg", "assets/brand-icon.png", "assets/oat-ambient.svg", "assets/guide-health.svg", "assets/guide-card.svg", "assets/pwa-maskable.png", "assets/journey.svg", "assets/favicon.png", "assets/brand-mark.svg", "assets/guide-home.svg", "v163.js", "v163.css", "v17.js", "v17.css", "v17-data.js", "v17-ruby.js", "v17-generated.js", "v171-resources.js", "v171.css", "v172-data.js", "v172.js", "v172.css", "v18-data.js", "v18.js", "v18.css", "v19-data.js", "v19-regions.js", "v19.js", "v110-data.js", "v110.js", "v110.css", "v111.js", "v111.css", "v1120.css", "v1400.js", "v1400.css", "v1401.js", "v1401.css", "v1700.js", "v1700.css", "v1900-names.js", "surnames-index.js", "surnames.js", "v1900.js", "v1900.css", "v2000.js", "v2000.css", "v2020-services.js", "v2020.js", "v2100.js", "v2100.css", "v2300.js", "v2400-data.js", "v2400.js", "v2400.css", "topics.css", "assets/scene-care.svg", "assets/scene-day.svg", "assets/scene-route.svg", "assets/scene-study.svg", "assets/scene-tools.svg", "assets/scene-town.svg", "v2300.css", "assets/hero-frost.svg", "assets/hero-aurora.svg", "assets/hero-seiran.svg", "v2020.css", "v2500-catalog.js", "v2500.js", "v2500.css", "v2600-index.js", "v2600.js", "v2600.css", "v2700-index.js", "v2700.js", "v2800-model.js", "v2800.js", "v2800-words.js", "v2800.css", "v2800-journey.js", "v2810-model.js", "v2810-copy.js", "v2810-budget.js", "v2810.js", "v2810-kanji.js", "v2810-intro.js", "v2810.css", "interface.css", "seasons.css", "seasons.js", "aero.css", "aero.js", "bay.js", "folio.css", "folio.js", "assets/folio/district.svg", "assets/folio/atlas.svg", "assets/folio/daybook.svg","assets/folio/ridge.svg","assets/folio/wayfinder.svg", "assets/folio/abacus.svg", "assets/folio/neighborhood.svg","assets/folio/stationery.svg", "assets/folio/cities.svg", "assets/folio/seasons.webp", "assets/folio/sun-spring.webp", "assets/folio/sun-summer.webp", "assets/folio/sun-autumn.webp", "assets/folio/sun-winter.webp", "assets/folio/moon-spring.webp", "assets/folio/moon-autumn.webp", "assets/folio/aid.svg", "assets/folio/transit.svg", "assets/folio/brush.webp", "assets/folio/shops.webp", "assets/folio/paper-lakes.webp", "assets/folio/lake-seasons.svg", "assets/folio/pine-lake.webp", "assets/folio/fiber.svg","assets/folio/harbor-clock.svg","assets/folio/tally.svg", "assets/folio/port.svg", "assets/folio/arcade.svg", "assets/folio/pines.svg", "assets/editions.svg", "assets/chapters.svg", "assets/desks.svg", "assets/lake-morning.svg", "assets/journey-marks.svg", "assets/study-marks.svg", "assets/folio.svg", "assets/ledger.svg", "assets/foothills.svg", "interface.js", "v2700.css", "v2710.css"]; // generated from index.html at packaging
const CORE=CORE_PLACEHOLDER;
// On the legacy project path, honour a server redirect before serving the atomic offline shell.
// A failed/slow network must not prevent offline access. Do not mix a fresh HTML shell with stale scripts.
async function legacyNavigation(request){
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),4000);
 try {return await fetch(request,{signal:controller.signal,redirect:'manual',cache:'no-cache'});}catch{return null;}finally{clearTimeout(timer);}
}

// Limit concurrent shell requests on slow connections. Activation still requires
// every core resource; failed resources are named and never silently skipped.
async function cacheShell(){
 const cache=await caches.open(SHELL);
 async function add(paths){
  let error;
  for(let attempt=0;attempt<3;attempt++){
   try{await cache.addAll(paths.map(p=>new Request(url(p),{cache:'reload'})));return;}
   catch(e){error=e;if(attempt<2)await new Promise(resolve=>setTimeout(resolve,250*(attempt+1)));}
  }
  if(paths.length>1){for(const p of paths)await add([p]);return;}
  throw new Error('Offline shell resource failed: '+paths[0]+' ('+String(error)+')');
 }
 for(let i=0;i<CORE.length;i+=6)await add(CORE.slice(i,i+6));
}
self.addEventListener('install',e=>e.waitUntil(cacheShell()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX+'shell-')&&k!==SHELL)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;const p=u.pathname.slice(ROOT.pathname.length);if(r.mode==='navigate'&&(p===''||p==='index.html')){e.respondWith((async()=>{const net=ROOT.pathname==='/life-start-japan/'?await legacyNavigation(r):null;if(net?.type==='opaqueredirect'||(net&&net.status>=300&&net.status<400&&net.headers.has('Location')))return net;const cached=await (await caches.open(SHELL)).match(url('index.html'));return cached||net||fetch(r);})());return;}
 if(p==='version.json'||p==='offline-catalog.json'||p==='health.json'||p==='quality.json'){e.respondWith((async()=>{try{return await fetch(r,{cache:'no-cache'});}catch{return Response.error();}})());return;}
 // Only known, versioned static bundles are cached on first use. Private inputs never enter these URLs.
 const scenery=/^assets\/(?:folio\/(?:prints|glass|day|night|dawn|dusk|mist)|aero-(day|night)(-hd)?|scenery-(washi(?:-(?:spring|summer|winter))?|seiran|frost|editorial|aurora)(-hd)?)\.webp$/.test(p)&&!u.search;
 if(scenery||['v2100-poems.js','v2300-textbooks.js','v2500-verses.js','v2500-readings.js','v2600-data.js','v2700-data.js','v2820-vocabulary.js'].includes(p)&&/^\?v=[a-f0-9]{16}$/.test(u.search)){
  e.respondWith((async()=>{
   const cache=await caches.open(SHELL);
   const hit=await cache.match(r);
   if(hit&&r.cache!=='reload')return hit;
   let response;
   try{response=await fetch(r);}catch(error){if(hit)return hit;throw error;}
   if(response.ok&&!response.redirected&&(scenery?/^image\/webp/i:/javascript/i).test(response.headers.get('Content-Type')||'')){
    try{await cache.put(r,response.clone());}catch{}
   }
   return response;
  })());return;
 }
 if(DATA_PATH.test(p)&&!CORE.includes(p)){e.respondWith((async()=>{const c=await caches.open(DATA);try{const net=await fetch(r);if(net.ok){try{if(r.cache!=='reload')await c.put(r,net.clone());}catch{}return net;}return net;}catch{return await c.match(r)||Response.error();}})());return;}
 if(CORE.includes(p)){e.respondWith((async()=>{const c=await caches.open(SHELL);return await c.match(url(p))||fetch(r);})());}
});
