/* Fabriqué par application/outils/construire_iphone.py : ne pas modifier à la main. */
const V='parcours-tpe-30d1919f8577',POLICES='parcours-tpe-polices';
const LISTE=["./", "donnees/bc1/ch1.json", "donnees/bc1/ch2.json", "donnees/bc1/ch3.json", "donnees/bc1/ch4.json", "donnees/bc1/ch5.json", "donnees/bc1/ch6.json", "donnees/bc1/ch7.json", "donnees/bc1/ch8.json", "donnees/bc1/ch9.json", "donnees/bc1/cours.json", "donnees/bc1/evaluation.json", "donnees/bc1/intro.json", "donnees/bc2/ch1.json", "donnees/bc2/ch2.json", "donnees/bc2/ch3.json", "donnees/bc2/ch4.json", "donnees/bc2/ch5.json", "donnees/bc2/ch6.json", "donnees/bc2/ch7.json", "donnees/bc2/ch8.json", "donnees/bc2/cours.json", "donnees/bc2/evaluation.json", "donnees/bc2/intro.json", "donnees/bc3/ch1.json", "donnees/bc3/ch2.json", "donnees/bc3/ch3.json", "donnees/bc3/ch4.json", "donnees/bc3/ch5.json", "donnees/bc3/ch6.json", "donnees/bc3/ch7.json", "donnees/bc3/cours.json", "donnees/bc3/evaluation.json", "donnees/bc3/intro.json", "donnees/bc4/ch1.json", "donnees/bc4/ch2.json", "donnees/bc4/ch3.json", "donnees/bc4/ch4.json", "donnees/bc4/ch5.json", "donnees/bc4/ch6.json", "donnees/bc4/ch7.json", "donnees/bc4/ch8.json", "donnees/bc4/cours.json", "donnees/bc4/evaluation.json", "donnees/bc4/intro.json", "donnees/bc5/ch1.json", "donnees/bc5/ch2.json", "donnees/bc5/ch3.json", "donnees/bc5/ch4.json", "donnees/bc5/ch5.json", "donnees/bc5/cours.json", "donnees/bc5/evaluation.json", "donnees/bc5/intro.json", "donnees/catalogue.json", "donnees/f1/ch1.json", "donnees/f1/ch2.json", "donnees/f1/ch3.json", "donnees/f1/ch4.json", "donnees/f1/ch5.json", "donnees/f1/ch6.json", "donnees/f1/cours.json", "donnees/f1/evaluation.json", "donnees/f1/intro.json", "donnees/mt/ch1.json", "donnees/mt/ch2.json", "donnees/mt/ch3.json", "donnees/mt/ch4.json", "donnees/mt/ch5.json", "donnees/mt/ch6.json", "donnees/mt/cours.json", "donnees/mt/evaluation.json", "donnees/mt/intro.json", "fichiers/bc3/Modele-financier-Fournil-des-Halles-BC3.xlsx", "fichiers/bc4/Calendrier-editorial-CRM-Fournil-BC4.xlsx", "fichiers/bc4/Gabarit-pitch-deck-commercial-BC4.pptx", "fichiers/bc5/Classeur-pilotage-RSE-Fournil-BC5.xlsx", "fichiers/bc5/Gabarit-bilan-RSE-une-page-BC5.docx", "fichiers/f1/Classeur-positionnement-prix-F1.xlsx", "fichiers/f1/Modele-fiche-offre-F1.docx", "fichiers/mt/Classeur-suivi-projet-MT.xlsx", "fichiers/mt/Diaporama-soutenance-MT.pptx", "fichiers/mt/Modele-Executive-Summary-MT.docx", "icones/icone-180.png", "icones/icone-192.png", "icones/icone-512-masque.png", "icones/icone-512.png", "manifest.webmanifest"];
const CSS="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;800&display=swap";
/* polices : enregistrées si possible, une seule fois et 10 secondes au plus (sinon, police du téléphone) :
   un serveur de polices muet ne doit jamais bloquer l'installation des cours */
async function polices(){const a=new AbortController(),t=setTimeout(()=>a.abort(),10000),o={mode:'cors',signal:a.signal};
 try{const c=await caches.open(POLICES);if(await c.match(CSS))return;const r=await fetch(CSS,o);if(!r.ok)return;
 const x=await r.clone().text(),u=[...new Set([...x.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))];
 await c.addAll(u.map(y=>new Request(y,o)));await c.put(CSS,r)}catch(e){}finally{clearTimeout(t)}}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);
 await c.addAll(LISTE.map(u=>new Request(u,{cache:'reload'})));await polices()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('parcours-tpe-')&&k!==V&&k!==POLICES)await caches.delete(k);
 await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='activer')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.open(POLICES).then(c=>c.match(r.url,{ignoreVary:true})).then(m=>m||fetch(r)));return}
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);
  const m=r.mode==='navigate'&&(u.pathname.endsWith('/')||u.pathname.endsWith('/index.html'))?await c.match('./'):await c.match(r,{ignoreSearch:true});
  return m||fetch(r)})())});
