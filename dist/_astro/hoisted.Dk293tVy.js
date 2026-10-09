import{c as g,r as h,l as u,v as b,f as r,t as m}from"./hoisted.lNbIL6W3.js";const x=document.documentElement.dataset.wa,f=document.getElementById("lignes"),k=document.getElementById("contenu"),y=document.getElementById("vide"),L=document.getElementById("total"),$=document.getElementById("subtotal"),c=document.getElementById("nom-client"),v=document.getElementById("quartier"),p=document.getElementById("repere"),E=document.getElementById("envoyer"),w=t=>t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function B(){const e=u().map(a=>`• ${a.nom} × ${a.qte} – ${r(a.prix*a.qte)} FCFA`).join(`
`),n=c.value.trim(),o=v.value.trim(),l=p.value.trim();let s="";return n&&(s+=`
Client : ${n}`),o&&(s+=`
Quartier de livraison : ${o}`),l&&(s+=`
Point de repère : ${l}`),`Bonjour Konaté Service, je souhaite commander le matériel de gym suivant :

${e}

Total : ${r(m())} FCFA (Livraison gratuite à Bamako)${s}`}function d(){const t=u();y.classList.toggle("hidden",t.length>0),k.classList.toggle("hidden",t.length===0),f.innerHTML=t.map(e=>`
        <li class="flex items-center justify-between gap-3 p-4">
          <div class="min-w-0 flex-1">
            <p class="font-bold text-slate-900 dark:text-white text-sm">${w(e.nom)}</p>
            <p class="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">${r(e.prix)} FCFA</p>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg">
              <button type="button" data-act="moins" data-slug="${e.slug}" aria-label="Moins" class="h-8 w-8 text-slate-600 dark:text-slate-300 font-bold hover:text-slate-900 dark:hover:text-white">-</button>
              <span class="w-6 text-center font-bold text-emerald-600 dark:text-lime-400 font-mono text-sm">${e.qte}</span>
              <button type="button" data-act="plus" data-slug="${e.slug}" aria-label="Plus" class="h-8 w-8 text-slate-600 dark:text-slate-300 font-bold hover:text-slate-900 dark:hover:text-white">+</button>
            </div>
            <span class="font-mono font-bold text-slate-900 dark:text-white text-sm w-24 text-right">${r(e.prix*e.qte)}</span>
            <button type="button" data-act="retirer" data-slug="${e.slug}" aria-label="Retirer" class="ml-1 text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 text-xs px-1">✕</button>
          </div>
        </li>`).join(""),$.textContent=r(m())+" FCFA",L.textContent=r(m())+" FCFA",E.href=`https://wa.me/${x}?text=${encodeURIComponent(B())}`}f.addEventListener("click",t=>{const e=t.target.closest("button");if(!e)return;const n=e.dataset.slug;e.dataset.act==="plus"?g(n,1):e.dataset.act==="moins"?g(n,-1):h(n)});document.getElementById("vider").addEventListener("click",()=>{const t=document.getElementById("js-confirm-vider");t.classList.remove("hidden");const e=document.getElementById("js-confirm-vider-ok"),n=document.getElementById("js-confirm-vider-non"),o=i=>{t.classList.add("hidden"),e.removeEventListener("click",l),n.removeEventListener("click",s),document.removeEventListener("keydown",a),i&&b()},l=()=>o(!0),s=()=>o(!1),a=i=>{i.key==="Escape"&&o(!1)};e.addEventListener("click",l),n.addEventListener("click",s),document.addEventListener("keydown",a),t.addEventListener("click",i=>{i.target===t&&o(!1)},{once:!0})});c.addEventListener("input",d);v.addEventListener("input",d);p.addEventListener("input",d);window.addEventListener("commande-maj",d);d();E.addEventListener("click",()=>{const t=u();!t.length||!c.value.trim()||fetch("/api/commande",{method:"POST",headers:{"content-type":"application/json"},keepalive:!0,body:JSON.stringify({nom:c.value.trim(),telephone:"",quartier:v.value.trim(),repere:p.value.trim(),items:t.map(e=>({slug:e.slug,nom:e.nom,prix:e.prix,qte:e.qte}))})}).catch(()=>{})});
