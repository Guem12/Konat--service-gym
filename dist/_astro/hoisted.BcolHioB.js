import{s as n}from"./store.DCtMpbjU.js";import"./AdminLayout.astro_astro_type_script_index_0_lang.DFFQVJOI.js";const S=document.getElementById("js-save-profil"),b=document.getElementById("toast-profil"),y=o=>document.getElementById(o),u=o=>document.getElementById(o).value.trim();function m(o,t=!0){b.textContent=o,b.style.backgroundColor=t?"#10b981":"#ef4444",b.style.color=t?"#0f172a":"#ffffff",b.style.opacity="1",clearTimeout(b._t),b._t=setTimeout(()=>{b.style.opacity="0"},3200)}const c=n.getAdminProfile(),L=[["prof-nom",c.nom],["prof-role",c.role],["prof-email",c.email],["prof-tel",c.telephone],["prof-boutique-nom",c.boutiqueNom],["prof-om",c.orangeMoney],["prof-adresse",c.adresse],["prof-horaires",c.horaires]];for(const[o,t]of L){const r=document.getElementById(o);r&&t&&(r.value=t)}const E=o=>{const r=o.split(/\s+/).filter(Boolean).slice(0,2).map(l=>l[0]?.toUpperCase()||"").join("")||"KS",e=document.querySelector("h1");e&&(e.textContent=o);const s=document.querySelector(".bg-gradient-to-br.from-emerald-400");s&&(s.textContent=r)};E(c.nom);S.addEventListener("click",async()=>{const o=u("prof-nom"),t=u("prof-email");if(!o){m("❌ Le nom & prénom du gérant sont obligatoires.",!1);return}if(!t||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(t)){m("❌ Adresse email administrateur invalide.",!1);return}const r=y("prof-pwd").value;if(r&&!(r.length>=8)){m("❌ Le mot de passe administrateur doit contenir au moins 8 caractères.",!1);return}const e=n.getAdminProfile().email.trim().toLowerCase(),s=t.trim().toLowerCase()!==e;if(s){const l=await M();if(l===null){m(" Modification annulée.");return}if(!(await fetch("/api/admin/login",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({email:e,password:l})})).ok){m("❌ Mot de passe incorrect — email non modifié.",!1);return}}n.saveAdminProfile({nom:o,role:u("prof-role"),email:t,telephone:u("prof-tel"),boutiqueNom:u("prof-boutique-nom"),orangeMoney:u("prof-om"),adresse:u("prof-adresse"),horaires:u("prof-horaires")}),r&&n.setAdminPassword(r),document.dispatchEvent(new CustomEvent("admin:data-changed")),E(o),y("prof-pwd").value="",m(s?"✅ Paramètres enregistrés. Nouvelle adresse admin active.":"✅ Paramètres administrateur enregistrés avec succès !")});const $=[{id:"dashboard",label:"📊 Tableau de Bord"},{id:"pos",label:"🛒 Point de Vente (POS)"},{id:"stock",label:"📦 Stocks & Catalogue"},{id:"livraisons",label:"🚚 Livraisons & Kanban"},{id:"clients",label:"👥 Clients"},{id:"retours",label:"🔄 Retours & Impayés"},{id:"audit",label:"🛡️ Journal d'Audit"}],w=["sauvegarde","depenses","profil"];function k(){const o=document.getElementById("js-emp-list"),t=document.getElementById("js-emp-empty"),r=n.getEmployees();if(o.innerHTML="",r.length===0){t.classList.remove("hidden");return}t.classList.add("hidden");for(const e of r){const s=document.createElement("div");s.className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-indigo-400/50 transition";const l=e.nom.split(/\s+/).slice(0,2).map(v=>v[0]?.toUpperCase()||"").join("")||"EM",d=e.actif?"bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20":"bg-red-500/10 text-red-500 border border-red-500/20";s.innerHTML=`
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-black text-xs flex items-center justify-center shadow">${l}</div>
            <div class="min-w-0">
              <p class="text-xs font-black text-slate-900 dark:text-white truncate">${e.nom}</p>
              <p class="text-[10px] text-slate-500 dark:text-slate-400 truncate">${e.email}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${d}">${e.actif?"Actif":"Suspendu"}</span>
            <button data-emp-edit="${e.id}" title="Modifier" class="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer">
              <svg class="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536M9 13l6.5-6.5a2 2 0 012.828 2.828L11.828 15.828a4 4 0 01-1.414.94l-3.414.854.854-3.414A4 4 0 019 13z"/></svg>
            </button>
            <button data-emp-toggle="${e.id}" data-emp-actif="${e.actif}" title="${e.actif?"Suspendre":"Activer"}" class="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 transition cursor-pointer">
              <svg class="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${e.actif?"M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636":"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"}"/></svg>
            </button>
            <button data-emp-delete="${e.id}" title="Supprimer" class="p-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 hover:bg-red-100 dark:hover:bg-red-900/40 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition cursor-pointer">
              <svg class="w-3.5 h-3.5 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>`,o.appendChild(s)}o.querySelectorAll("[data-emp-edit]").forEach(e=>{e.addEventListener("click",()=>j(e.dataset.empEdit))}),o.querySelectorAll("[data-emp-toggle]").forEach(e=>{e.addEventListener("click",()=>{const s=e.dataset.empToggle,l=e.dataset.empActif==="true";n.updateEmployee(s,{actif:!l}),document.dispatchEvent(new CustomEvent("admin:data-changed")),k(),m(`${l?"⛔ Compte suspendu":"✅ Compte activé"}`)})}),o.querySelectorAll("[data-emp-delete]").forEach(e=>{e.addEventListener("click",()=>{const s=e.dataset.empDelete,l=n.getEmployees().find(d=>d.id===s);l&&confirm(`Supprimer le compte de « ${l.nom} » ? Cette action est irréversible.`)&&(n.deleteEmployee(s),document.dispatchEvent(new CustomEvent("admin:data-changed")),k(),m(`🗑️ Compte de « ${l.nom} » supprimé.`))})})}document.getElementById("js-emp-add-btn").addEventListener("click",()=>j(null));function j(o){const t=o?n.getEmployees().find(a=>a.id===o):null,r=new Set(t?.restrictions??w),e=document.createElement("div");e.className="fixed inset-0 z-[110] bg-slate-950/70 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto";const s=$.map(a=>`
        <label class="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition cursor-pointer">
          <input type="checkbox" data-perm="${a.id}" ${r.has(a.id)?"":"checked"} class="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-slate-700" />
          <span class="text-xs font-bold text-slate-800 dark:text-slate-200">${a.label}</span>
        </label>`).join("");e.innerHTML=`
        <div class="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5 my-8 animate-fade-up">
          <div class="flex items-center justify-between">
            <p class="text-sm font-black text-slate-900 dark:text-white">${t?"✏️ Modifier l'employé":"➕ Nouvel employé"}</p>
            <button id="js-emp-modal-close" type="button" class="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 transition cursor-pointer">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M6 6l12 12M18 6L6 18"/></svg>
            </button>
          </div>

          <div class="grid grid-cols-1 gap-3 text-xs">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Nom & Prénom</label>
              <input id="js-emp-modal-nom" type="text" value="${t?.nom??""}" placeholder="ex: Moussa Diarra"
                class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500 transition" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Email de connexion</label>
              <input id="js-emp-modal-email" type="email" value="${t?.email??""}" placeholder="employe@konate-service.ml"
                class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500 transition" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Mot de passe ${t?"(laisser vide = inchangé)":""}</label>
              <input id="js-emp-modal-pwd" type="password" placeholder="••••••••" autocomplete="new-password"
                class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-indigo-500 transition" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 mb-1.5">Statut du compte</label>
              <select id="js-emp-modal-statut" class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-slate-900 dark:text-white font-bold focus:outline-none focus:border-indigo-500 transition cursor-pointer">
                <option value="actif" ${t?.actif??!0?"selected":""}>✅ Actif — Connexion autorisée</option>
                <option value="suspendu" ${t?.actif===!1?"selected":""}>⛔ Suspendu — Accès bloqué</option>
              </select>
            </div>
          </div>

          <div class="space-y-3">
            <p class="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Modules autorisés</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${s}</div>
            <div class="flex items-center gap-3 p-3 rounded-2xl bg-slate-100/70 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 opacity-60 cursor-not-allowed">
              <input type="checkbox" disabled checked class="w-4 h-4 rounded text-slate-400" />
              <span class="text-xs font-bold text-slate-500 dark:text-slate-400">🔒 Profil, Sauvegarde & Dépenses — Réservé Propriétaire</span>
            </div>
          </div>

          <p id="js-emp-modal-err" class="hidden text-xs text-red-500 font-bold"></p>

          <div class="flex gap-3">
            <button id="js-emp-modal-cancel" type="button" class="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-black transition cursor-pointer">Annuler</button>
            <button id="js-emp-modal-save" type="button" class="flex-1 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-black transition cursor-pointer">
              ${t?"Enregistrer les changements":"Créer l'employé"}
            </button>
          </div>
        </div>`,document.body.appendChild(e);const l=e.querySelector("#js-emp-modal-err"),d=a=>{l.textContent=a,l.classList.remove("hidden")},v=()=>e.remove();e.querySelector("#js-emp-modal-close").addEventListener("click",v),e.querySelector("#js-emp-modal-cancel").addEventListener("click",v),e.addEventListener("click",a=>{a.target===e&&v()}),e.querySelector("#js-emp-modal-save").addEventListener("click",async()=>{const a=(e.querySelector("#js-emp-modal-nom").value??"").trim(),f=(e.querySelector("#js-emp-modal-email").value??"").trim(),p=e.querySelector("#js-emp-modal-pwd").value??"",g=(e.querySelector("#js-emp-modal-statut").value??"actif")==="actif";if(!a){d("❌ Le nom est obligatoire.");return}if(!f||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f)){d("❌ Email invalide.");return}if(!t&&!p){d("❌ Le mot de passe est obligatoire pour un nouvel employé.");return}if(p&&!(p.length>=6)){d("❌ Mot de passe trop court (6 caractères minimum).");return}if(n.getEmployees().filter(i=>i.id!==(t?.id??"")).some(i=>i.email.toLowerCase()===f.toLowerCase())){d("❌ Cet email est déjà utilisé par un autre employé.");return}const x=[...w];if(e.querySelectorAll("[data-perm]").forEach(i=>{!i.checked&&i.dataset.perm&&x.push(i.dataset.perm)}),t)n.updateEmployee(t.id,{nom:a,email:f,actif:g,restrictions:x}),p&&n.setEmployeePassword(t.id,p);else{const i=n.addEmployee({nom:a,email:f,actif:g,restrictions:x});p&&n.setEmployeePassword(i.id,p)}try{const i=n.getEmployees(),C={};for(const h of i)C[h.id]=n.getEmployeePasswordById(h.id);await fetch("/api/admin/employees",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"upsert",employee:t?{id:t.id,nom:a,email:f,actif:g,restrictions:x}:{nom:a,email:f,actif:g,restrictions:x},password:p||void 0})})}catch{}document.dispatchEvent(new CustomEvent("admin:data-changed")),v(),k(),m(t?`✅ Compte de « ${a} » mis à jour.`:`✅ Employé « ${a} » créé avec succès !`)})}k();function M(){return new Promise(o=>{const t=document.createElement("div");t.className="fixed inset-0 z-[90] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4",t.innerHTML=`
          <div class="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4 animate-fade-up">
            <div class="flex items-start gap-3">
              <span class="w-9 h-9 shrink-0 rounded-xl bg-amber-500/10 border border-amber-500/20 inline-flex items-center justify-center text-amber-600 dark:text-amber-400">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
              </span>
              <div>
                <p class="text-sm font-black text-slate-900 dark:text-white">Confirmer votre identité</p>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">Vous modifiez l'adresse email de connexion admin. Saisissez votre mot de passe actuel.</p>
              </div>
            </div>
            <input id="js-email-confirm-pwd" type="password" placeholder="Mot de passe actuel" autocomplete="current-password" class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white font-medium focus:outline-none focus:border-emerald-500 transition" />
            <div class="flex gap-3">
              <button id="js-email-confirm-cancel" type="button" class="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-black transition cursor-pointer">Annuler</button>
              <button id="js-email-confirm-ok" type="button" class="flex-1 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer">Valider</button>
            </div>
          </div>`,document.body.appendChild(t);const r=t.querySelector("#js-email-confirm-pwd");r.focus();const e=s=>{t.remove(),o(s)};t.querySelector("#js-email-confirm-ok").addEventListener("click",()=>e(r.value)),r.addEventListener("keydown",s=>{s.key==="Enter"&&e(r.value)}),t.querySelector("#js-email-confirm-cancel").addEventListener("click",()=>e(null)),t.addEventListener("click",s=>{s.target===t&&e(null)})})}
