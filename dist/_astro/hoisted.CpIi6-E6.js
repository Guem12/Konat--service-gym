import{s as o}from"./store.DSCyzA9U.js";import{g}from"./pdf.DeAkt4bz.js";import"./AdminLayout.astro_astro_type_script_index_0_lang.CF4xMmR6.js";function i(){const a=o.getDeliveries(),l=document.getElementById("col-a-preparer"),c=document.getElementById("col-en-cours"),d=document.getElementById("col-livree"),u=document.getElementById("col-echec");l.innerHTML="",c.innerHTML="",d.innerHTML="",u.innerHTML="";let p=0,v=0,x=0,b=0;a.forEach(e=>{const t=`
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
        `;e.statut==="a_preparer"?(l.innerHTML+=t,p++):e.statut==="en_cours"?(c.innerHTML+=t,v++):e.statut==="livree"?(d.innerHTML+=t,x++):(u.innerHTML+=t,b++)}),document.getElementById("cnt-a-preparer").textContent=String(p),document.getElementById("cnt-en-cours").textContent=String(v),document.getElementById("cnt-livree").textContent=String(x),document.getElementById("cnt-echec").textContent=String(b),document.querySelectorAll(".js-assign-livreur").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();const s=t.currentTarget.dataset.id,r=a.find(m=>m.id===s);if(!r)return;const n=prompt(`Affecter un livreur à la livraison ${r.numeroFacture} :`,r.livreur==="À attribuer"?"":r.livreur);if(n!==null){if(!n.trim()){alert("Le nom du livreur ne peut pas être vide.");return}o.updateDelivery(s,{livreur:n.trim()})}})}),document.querySelectorAll(".js-btn-print-bon").forEach(e=>{e.addEventListener("click",t=>{const s=t.currentTarget.dataset.id,r=a.find(n=>n.id===s);r&&g(r)})}),document.querySelectorAll(".js-change-status").forEach(e=>{e.addEventListener("change",t=>{const s=t.currentTarget,r=s.dataset.id,n=s.value;o.updateDelivery(r,{statut:n}),i()})})}i();document.addEventListener("admin:data-changed",i);
