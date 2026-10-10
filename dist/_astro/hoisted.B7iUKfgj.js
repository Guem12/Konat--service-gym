import{s as x}from"./store.DCtMpbjU.js";import{e as I,i}from"./AdminLayout.astro_astro_type_script_index_0_lang.DFFQVJOI.js";function m(e){return e.toLocaleString("fr-FR")+" FCFA"}function f(e,d,l=900){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.textContent=m(d);return}const n=performance.now();function o(t){const a=Math.min(1,(t-n)/l),u=1-Math.pow(1-a,3);e.textContent=m(Math.round(d*u)),a<1&&requestAnimationFrame(o)}requestAnimationFrame(o)}function w(){const e=x.getReportMetrics();f(document.getElementById("kpi-ca-mois"),e.caMois),document.getElementById("kpi-ca-semaine").textContent=m(e.caSemaine),f(document.getElementById("kpi-marge-nette"),e.margeNetteMois),f(document.getElementById("kpi-valeur-stock"),e.valeurStock),document.getElementById("kpi-articles-alerte").textContent=`${e.nbArticlesAlerte} article(s)`,f(document.getElementById("kpi-soldes-dus"),e.soldesAcomptesDus);const d=e.ventesParCanal.comptoir+e.ventesParCanal.whatsapp||1,l=Math.round(e.ventesParCanal.comptoir/d*100);document.getElementById("bar-canal-comptoir").style.width=`${l}%`,document.getElementById("bar-canal-whatsapp").style.width=`${100-l}%`,document.getElementById("val-canal-comptoir").textContent=m(e.ventesParCanal.comptoir),document.getElementById("val-canal-whatsapp").textContent=m(e.ventesParCanal.whatsapp);const r=e.ventesParMode.orangeMoney+e.ventesParMode.especes||1,n=Math.round(e.ventesParMode.orangeMoney/r*100);document.getElementById("bar-pay-om").style.width=`${n}%`,document.getElementById("bar-pay-especes").style.width=`${100-n}%`,document.getElementById("val-pay-om").textContent=m(e.ventesParMode.orangeMoney),document.getElementById("val-pay-especes").textContent=m(e.ventesParMode.especes);const o=document.getElementById("top-produits-list");if(e.topProduits.length===0)o.innerHTML='<div class="text-xs text-slate-400 p-4 text-center">Aucune vente enregistrée pour le moment.</div>';else{const t=Math.max(...e.topProduits.map(a=>a.ca))||1;o.innerHTML=e.topProduits.map((a,u)=>`
          <div class="p-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-7 h-7 shrink-0 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-extrabold flex items-center justify-center text-xs border border-emerald-500/20">#${u+1}</div>
                <div class="min-w-0">
                  <div class="text-sm font-bold text-slate-900 dark:text-white truncate">${I(a.nom)}</div>
                  <div class="text-xs text-slate-500 dark:text-slate-400">${a.quantite} unité(s) vendue(s)</div>
                </div>
              </div>
              <div class="text-sm font-black text-emerald-600 dark:text-emerald-400 font-mono shrink-0 ml-3">${m(a.ca)}</div>
            </div>
            <div class="mt-2 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full" style="width: ${Math.max(6,Math.round(a.ca/t*100))}%"></div>
            </div>
          </div>`).join("")}F(),j()}function F(){const e=document.getElementById("js-sparkline"),d=document.getElementById("sparkline-days");if(!e||!d)return;const l=x.getOrders().filter(s=>["payee","partiellement_payee"].includes(s.statut)),r=[],n=[];for(let s=13;s>=0;s--){const c=new Date;c.setDate(c.getDate()-s);const M=c.toISOString().split("T")[0];r.push(c.toLocaleDateString("fr-FR",{day:"2-digit",month:"2-digit"})),n.push(l.filter(y=>(y.payments||[]).some(k=>k.date.split("T")[0]===M)).reduce((y,k)=>y+(k.payments||[]).filter(b=>b.date.split("T")[0]===M).reduce((b,B)=>b+B.montant,0),0))}const o=560,t=180,a=10,u=Math.max(...n,1),T=(o-2*a)/(n.length-1),p=n.map((s,c)=>[a+c*T,t-a-s/u*(t-2*a-20)]),$=p.map((s,c)=>`${c===0?"M":"L"}${s[0].toFixed(1)},${s[1].toFixed(1)}`).join(" "),A=`${$} L${p[p.length-1][0].toFixed(1)},${t-a} L${p[0][0].toFixed(1)},${t-a} Z`,g=document.documentElement.classList.contains("dark"),v=g?"#34d399":"#10b981",L=g?"#1f2937":"#e2e8f0",S=g?"#94a3b8":"#64748b";let E="";for(let s=1;s<=3;s++){const c=a+(t-2*a-20)/3*s;E+=`<line x1="${a}" y1="${c.toFixed(1)}" x2="${o-a}" y2="${c.toFixed(1)}" stroke="${L}" stroke-width="1" stroke-dasharray="4 4"/>`}const N=p.map((s,c)=>n[c]>0?`<circle cx="${s[0].toFixed(1)}" cy="${s[1].toFixed(1)}" r="3.5" fill="${v}"/>`:"").join(""),h=n.indexOf(u),P=n[h]>0?`<text x="${Math.min(o-80,Math.max(60,p[h][0]))}" y="${Math.max(18,p[h][1]-10)}" fill="${S}" font-size="11" font-weight="700" text-anchor="middle">${u.toLocaleString("fr-FR")} F</text>`:"";e.innerHTML=`
        <defs><linearGradient id="sparkfill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${v}" stop-opacity="0.28"/><stop offset="100%" stop-color="${v}" stop-opacity="0"/>
        </linearGradient></defs>
        ${E}
        <path d="${A}" fill="url(#sparkfill)"/>
        <path d="${$}" fill="none" stroke="${v}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${N}${P}`,d.innerHTML=r.map(s=>`<span>${s}</span>`).join("")}function j(){const e=document.getElementById("js-activity-feed");if(!e)return;const d=x.getAuditLogs().slice(0,6);if(d.length===0){e.innerHTML='<div class="text-xs text-slate-400 text-center py-4">Aucune activité enregistrée.</div>';return}const l={CONNEXION_SUCCES:i("lock"),VALIDATION_VENTE:i("receipt"),CREATION_VENTE:i("cart"),PAIEMENT_ENREGISTRE:i("card"),MAJ_LIVRAISON:i("truck"),ANNULATION_VENTE:i("refresh"),MISE_A_JOUR_PROFIL:i("user"),SECURITE_PIN:i("key"),SECURITE_MDP:i("key"),AUTHENTIFICATION:i("lock"),IMPORT_DONNEES:i("download"),RESET_DONNEES:i("warn")},r=new Intl.RelativeTimeFormat("fr",{numeric:"auto"});e.innerHTML=d.map(n=>{const o=Math.round((Date.now()-new Date(n.date).getTime())/6e4),t=o<60?r.format(-o,"minute"):o<1440?r.format(-Math.round(o/60),"hour"):r.format(-Math.round(o/1440),"day");return`
        <div class="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
          <span class="w-8 h-8 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-slate-400">${l[n.action]||i("list")}</span>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-slate-900 dark:text-white truncate">${n.details}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${t} • ${n.utilisateur}</div>
          </div>
        </div>`}).join("")}function C(){const e=document.getElementById("js-ventes-jour-list"),d=document.getElementById("js-ventes-jour-nb"),l=document.getElementById("js-ventes-jour-total");if(!e||!d||!l)return;const r=new Date().toISOString().split("T")[0],n=x.getOrders().filter(t=>(t.date||"").split("T")[0]===r&&t.statut!=="annulee"),o=n.reduce((t,a)=>t+a.total,0);if(d.textContent=`${n.length} ${n.length>1?"ventes":"vente"}`,l.textContent=m(o),n.length===0){e.innerHTML=`<div class="text-xs text-slate-400 text-center py-6 flex flex-col items-center gap-2">
          ${i("cart","w-8 h-8 text-slate-300 dark:text-slate-600")}
          Aucune vente enregistrée aujourd'hui — les ventes du POS apparaîtront ici en temps réel.
        </div>`;return}e.innerHTML=n.slice().reverse().map(t=>`
        <div class="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl">
          <span class="w-9 h-9 shrink-0 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-slate-400">${i("receipt","w-4 h-4")}</span>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-slate-900 dark:text-white truncate">${t.numeroFacture} — ${t.nomClient?I(t.nomClient):"Client comptoir"}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400">${new Date(t.date).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})} • ${t.canal==="whatsapp"?"WhatsApp":"Comptoir"}${t.mode==="livraison"?" • Livraison":""}</div>
          </div>
          <span class="text-xs font-black font-mono text-slate-900 dark:text-white shrink-0">${m(t.total)}</span>
          <span class="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-bold border ${t.statut==="payee"?"bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20":"bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"}">${t.statut==="payee"?"Payée":"Acompte"}</span>
        </div>`).join("")}w();C();document.addEventListener("admin:data-changed",()=>{w(),C()});document.getElementById("js-export-pdf")?.addEventListener("click",()=>{window.print()});document.getElementById("js-export-csv")?.addEventListener("click",()=>{const e=x.getReportMetrics(),d=`data:text/csv;charset=utf-8,Indicateur,Valeur (FCFA)
CA Mois,${e.caMois}
Marge Nette,${e.margeNetteMois}
Valeur Stock,${e.valeurStock}
Soldes Acomptes Dus,${e.soldesAcomptesDus}
Ventes Orange Money,${e.ventesParMode.orangeMoney}
Ventes Espèces,${e.ventesParMode.especes}
`,l=encodeURI(d),r=document.createElement("a");r.setAttribute("href",l),r.setAttribute("download",`rapport_konate_service_${new Date().toISOString().split("T")[0]}.csv`),document.body.appendChild(r),r.click(),document.body.removeChild(r)});
