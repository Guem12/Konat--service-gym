import{s as c}from"./store.CGvF8Xf7.js";import{g as $}from"./pdf.CDfrGqd-.js";import"./AdminLayout.astro_astro_type_script_index_0_lang.C_m78XQr.js";function d(){const l=c.getDeliveries(),u=(e,n=!0)=>{const t=document.getElementById("js-toast-liv");t&&(t.textContent=e,t.style.backgroundColor=n?"#10b981":"#ef4444",t.style.color=n?"#0f172a":"#fff",t.style.opacity="1",clearTimeout(t._t),t._t=setTimeout(()=>t.style.opacity="0",2800))},v=document.getElementById("col-a-preparer"),m=document.getElementById("col-en-cours"),p=document.getElementById("col-livree"),x=document.getElementById("col-echec");v.innerHTML="",m.innerHTML="",p.innerHTML="",x.innerHTML="";let f=0,b=0,g=0,y=0;l.forEach(e=>{const n=`
          <div class="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-2 hover:border-slate-300 dark:hover:border-slate-700 transition shadow">
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs font-bold text-lime-400">${e.numeroFacture}</span>
              <span class="text-[10px] text-slate-400">${e.dateSouhaitee}</span>
            </div>

            <div>
              <div class="text-xs font-bold text-slate-900 dark:text-white">${e.nomClient}</div>
              <div class="text-[11px] text-slate-600 dark:text-slate-300">📞 ${e.telephoneClient}</div>
              <div class="text-[11px] text-slate-400 mt-1">📍 <b>${e.quartier}</b> - ${e.adresse}</div>
              ${e.pointRepere?`<div class="text-[10px] text-slate-500 italic">Repère: ${e.pointRepere}</div>`:""}
            </div>

            <div class="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] space-y-1">
              <div class="flex items-center justify-between">
                <span class="text-slate-400">Livreur:</span>
                <b class="text-slate-700 dark:text-slate-200">${e.livreur}</b>
                <button data-id="${e.id}" class="js-assign-livreur text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition cursor-pointer" title="Affecter un livreur">✏️</button>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-slate-400">Créneau:</span>
                <span class="text-slate-300 font-mono">${e.creneau}</span>
              </div>
            </div>

            <div class="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-1 text-[11px]">
              <button data-id="${e.id}" class="js-btn-print-bon px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold">
                📄 Bon PDF
              </button>
              
              <select data-id="${e.id}" class="js-change-status bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded px-1.5 py-1 text-slate-900 dark:text-white font-semibold text-[10px]">
                <option value="a_preparer" ${e.statut==="a_preparer"?"selected":""}>À préparer</option>
                <option value="en_cours" ${e.statut==="en_cours"?"selected":""}>En cours</option>
                <option value="livree" ${e.statut==="livree"?"selected":""}>Livrée</option>
                <option value="echec" ${e.statut==="echec"?"selected":""}>Échec</option>
              </select>
            </div>
          </div>
        `;e.statut==="a_preparer"?(v.innerHTML+=n,f++):e.statut==="en_cours"?(m.innerHTML+=n,b++):e.statut==="livree"?(p.innerHTML+=n,g++):(x.innerHTML+=n,y++)}),document.getElementById("cnt-a-preparer").textContent=String(f),document.getElementById("cnt-en-cours").textContent=String(b),document.getElementById("cnt-livree").textContent=String(g),document.getElementById("cnt-echec").textContent=String(y);const L=(e,n,t)=>new Promise(r=>{const s=document.getElementById("js-saisie-modal"),a=document.getElementById("js-saisie-champ");document.getElementById("js-saisie-titre").textContent=e,document.getElementById("js-saisie-sous-titre").textContent=n,a.value=t,s.classList.remove("hidden"),a.focus();const o=i=>{s.classList.add("hidden"),document.getElementById("js-saisie-ok").removeEventListener("click",E),document.getElementById("js-saisie-annuler").removeEventListener("click",k),a.removeEventListener("keydown",h),r(i)},E=()=>o(a.value),k=()=>o(null),h=i=>{i.key==="Enter"&&(i.preventDefault(),o(a.value)),i.key==="Escape"&&o(null)};document.getElementById("js-saisie-ok").addEventListener("click",E),document.getElementById("js-saisie-annuler").addEventListener("click",k),a.addEventListener("keydown",h),s.addEventListener("click",i=>{i.target===s&&o(null)},{once:!0})});document.querySelectorAll(".js-assign-livreur").forEach(e=>{e.addEventListener("click",async n=>{n.stopPropagation();const t=n.currentTarget.dataset.id,r=l.find(a=>a.id===t);if(!r)return;const s=await L("Affecter un livreur",`Livraison ${r.numeroFacture}`,r.livreur==="À attribuer"?"":r.livreur);if(s!==null){if(!s.trim()){u("Le nom du livreur ne peut pas être vide.",!1);return}c.updateDelivery(t,{livreur:s.trim()}),u(`Livreur « ${s.trim()} » affecté à la livraison ${r.numeroFacture}.`)}})}),document.querySelectorAll(".js-btn-print-bon").forEach(e=>{e.addEventListener("click",n=>{const t=n.currentTarget.dataset.id,r=l.find(s=>s.id===t);r&&$(r)})}),document.querySelectorAll(".js-change-status").forEach(e=>{e.addEventListener("change",n=>{const t=n.currentTarget,r=t.dataset.id,s=t.value;c.updateDelivery(r,{statut:s}),d()})})}d();document.addEventListener("admin:data-changed",d);
