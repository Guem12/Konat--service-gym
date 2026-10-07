import{c,r as x,v as f,l as m,f as a,t as r}from"./hoisted.bE_6Q6sb.js";const b=document.documentElement.dataset.wa,u=document.getElementById("lignes"),h=document.getElementById("contenu"),E=document.getElementById("vide"),$=document.getElementById("total"),y=document.getElementById("subtotal"),g=document.getElementById("nom-client"),p=document.getElementById("quartier"),v=document.getElementById("repere"),k=document.getElementById("envoyer"),w=e=>e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function B(){const t=m().map(l=>`• ${l.nom} × ${l.qte} – ${a(l.prix*l.qte)} FCFA`).join(`
`),n=g.value.trim(),d=p.value.trim(),i=v.value.trim();let s="";return n&&(s+=`
Client : ${n}`),d&&(s+=`
Quartier de livraison : ${d}`),i&&(s+=`
Point de repère : ${i}`),`Bonjour Konaté Service, je souhaite commander le matériel de gym suivant :

${t}

Total : ${a(r())} FCFA (Livraison gratuite à Bamako)${s}`}function o(){const e=m();E.classList.toggle("hidden",e.length>0),h.classList.toggle("hidden",e.length===0),u.innerHTML=e.map(t=>`
        <li class="flex items-center justify-between gap-3 p-4">
          <div class="min-w-0 flex-1">
            <p class="font-bold text-slate-900 dark:text-white text-sm">${w(t.nom)}</p>
            <p class="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">${a(t.prix)} FCFA</p>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg">
              <button type="button" data-act="moins" data-slug="${t.slug}" aria-label="Moins" class="h-8 w-8 text-slate-600 dark:text-slate-300 font-bold hover:text-slate-900 dark:hover:text-white">-</button>
              <span class="w-6 text-center font-bold text-emerald-600 dark:text-lime-400 font-mono text-sm">${t.qte}</span>
              <button type="button" data-act="plus" data-slug="${t.slug}" aria-label="Plus" class="h-8 w-8 text-slate-600 dark:text-slate-300 font-bold hover:text-slate-900 dark:hover:text-white">+</button>
            </div>
            <span class="font-mono font-bold text-slate-900 dark:text-white text-sm w-24 text-right">${a(t.prix*t.qte)}</span>
            <button type="button" data-act="retirer" data-slug="${t.slug}" aria-label="Retirer" class="ml-1 text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 text-xs px-1">✕</button>
          </div>
        </li>`).join(""),y.textContent=a(r())+" FCFA",$.textContent=a(r())+" FCFA",k.href=`https://wa.me/${b}?text=${encodeURIComponent(B())}`}u.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const n=t.dataset.slug;t.dataset.act==="plus"?c(n,1):t.dataset.act==="moins"?c(n,-1):x(n)});document.getElementById("vider").addEventListener("click",()=>{confirm("Voulez-vous vider votre panier de commande ?")&&f()});g.addEventListener("input",o);p.addEventListener("input",o);v.addEventListener("input",o);window.addEventListener("commande-maj",o);o();
