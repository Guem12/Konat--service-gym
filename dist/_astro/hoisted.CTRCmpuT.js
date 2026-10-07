import{s as f}from"./store.DSCyzA9U.js";import{a as I,p as L}from"./pdf.DeAkt4bz.js";import"./AdminLayout.astro_astro_type_script_index_0_lang.CF4xMmR6.js";let l=[],x="especes",h="all";function j(){k(),$(),v()}function k(){const r=document.getElementById("js-pos-grid"),e=document.getElementById("js-search-input").value.toLowerCase().trim(),a=f.getProducts().filter(o=>{const s=h==="all"||o.categorieId===h,d=!e||o.nom.toLowerCase().includes(e)||o.variants.some(m=>m.sku.toLowerCase().includes(e)||m.codeBarres.includes(e));return s&&d});if(a.length===0){r.innerHTML='<div class="col-span-full p-8 text-center text-xs text-slate-400">Aucun produit trouvé.</div>';return}r.innerHTML=a.map(o=>{const s=o.variants[0],d=s.stock>0;return`
          <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-col justify-between hover:border-lime-500/60 dark:hover:border-lime-400/50 transition group">
            <div>
              <div class="flex items-center justify-between text-[11px] mb-1">
                <span class="font-mono text-slate-400">${s.sku}</span>
                <span class="font-bold px-1.5 py-0.5 rounded ${d?"bg-emerald-500/10 text-emerald-400":"bg-red-500/10 text-red-400"}">
                  Stock: ${s.stock}
                </span>
              </div>
              <div class="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-lime-600 dark:group-hover:text-lime-400 transition line-clamp-2">${o.nom}</div>
              <div class="text-[11px] text-slate-400 mt-0.5">${s.nom}</div>
            </div>

            <div class="mt-3 flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <div class="text-xs font-black text-lime-600 dark:text-lime-400 font-mono">${s.prixVente.toLocaleString("fr-FR")} FCFA</div>
              <button 
                data-var-id="${s.id}" 
                data-prod-nom="${o.nom}"
                data-var-nom="${s.nom}"
                data-prix-vente="${s.prixVente}"
                data-prix-achat="${s.prixAchat}"
                data-stock="${s.stock}"
                class="js-btn-add-item ${d?"bg-lime-400 text-slate-950 hover:bg-lime-300":"bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed"} font-extrabold text-xs px-2.5 py-1.5 rounded-lg transition"
                ${d?"":"disabled"}
              >
                + Ajout
              </button>
            </div>
          </div>
        `}).join(""),r.querySelectorAll(".js-btn-add-item").forEach(o=>{o.addEventListener("click",s=>{const d=s.currentTarget,m=d.dataset.varId,p=d.dataset.prodNom,u=d.dataset.varNom,g=Number(d.dataset.prixVente),y=Number(d.dataset.prixAchat),c=Number(d.dataset.stock),b=l.find(t=>t.variantId===m);b?b.quantite<c?b.quantite++:alert(`Impossible d'ajouter plus que le stock disponible (${c}).`):l.push({variantId:m,produitNom:p,variantNom:u,prixVente:g,prixAchat:y,quantite:1}),v()})})}function $(){const r=document.getElementById("js-customer-select"),e=f.getCustomers();r.innerHTML=`
        <option value="">Client Comptoir Anonyme</option>
        ${e.map(n=>`<option value="${n.id}">${n.nom} (${n.telephone} - ${n.quartier})</option>`).join("")}
      `}function v(){const r=document.getElementById("js-pos-cart-list");l.length===0?r.innerHTML=`<div class="p-6 text-center text-xs text-slate-500 italic">Le panier est vide. Cliquez sur un article pour l'ajouter.</div>`:r.innerHTML=l.map((e,n)=>`
          <div class="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs">
            <div class="flex-1 pr-2">
              <div class="font-bold text-slate-900 dark:text-white">${e.produitNom}</div>
              <div class="text-[11px] text-slate-400">${e.variantNom} • ${e.prixVente.toLocaleString("fr-FR")} FCFA</div>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex items-center bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg">
                <button data-index="${n}" class="js-qty-minus px-2 py-0.5 text-slate-600 dark:text-slate-300 font-bold hover:text-slate-900 dark:hover:text-white">-</button>
                <span class="px-2 font-mono font-bold text-lime-400">${e.quantite}</span>
                <button data-index="${n}" class="js-qty-plus px-2 py-0.5 text-slate-600 dark:text-slate-300 font-bold hover:text-slate-900 dark:hover:text-white">+</button>
              </div>
              <div class="font-mono font-bold text-slate-900 dark:text-white w-20 text-right">${(e.prixVente*e.quantite).toLocaleString("fr-FR")}</div>
              <button data-index="${n}" class="js-remove-item text-red-400 hover:text-red-300 text-xs px-1">✕</button>
            </div>
          </div>
        `).join(""),r.querySelectorAll(".js-qty-minus").forEach(e=>{e.addEventListener("click",n=>{const a=Number(n.currentTarget.dataset.index);l[a].quantite>1?l[a].quantite--:l.splice(a,1),v()})}),r.querySelectorAll(".js-qty-plus").forEach(e=>{e.addEventListener("click",n=>{const a=Number(n.currentTarget.dataset.index);l[a].quantite++,v()})}),r.querySelectorAll(".js-remove-item").forEach(e=>{e.addEventListener("click",n=>{const a=Number(n.currentTarget.dataset.index);l.splice(a,1),v()})}),E()}function E(){const r=l.reduce((a,o)=>a+o.prixVente*o.quantite,0),e=Number(document.getElementById("js-remise-input").value)||0,n=Math.max(0,r-e);document.getElementById("js-cart-subtotal").textContent=r.toLocaleString("fr-FR")+" FCFA",document.getElementById("js-cart-total").textContent=n.toLocaleString("fr-FR")+" FCFA"}document.getElementById("js-cat-select")?.addEventListener("change",r=>{h=r.currentTarget.value,k()});document.getElementById("js-search-input")?.addEventListener("input",k);document.getElementById("js-remise-input")?.addEventListener("input",E);document.getElementById("js-btn-toggle-client")?.addEventListener("click",()=>{document.getElementById("js-new-client-form")?.classList.toggle("hidden")});document.getElementById("js-btn-clear-cart")?.addEventListener("click",()=>{l=[],v()});document.querySelectorAll(".js-pay-mode-btn").forEach(r=>{r.addEventListener("click",e=>{document.querySelectorAll(".js-pay-mode-btn").forEach(a=>{a.classList.remove("bg-lime-400","text-slate-950","border-lime-400"),a.classList.add("bg-slate-100","dark:bg-slate-800","text-slate-700","dark:text-slate-300","border-slate-200","dark:border-slate-700")});const n=e.currentTarget;n.classList.remove("bg-slate-100","dark:bg-slate-800","text-slate-700","dark:text-slate-300","border-slate-200","dark:border-slate-700"),n.classList.add("bg-lime-400","text-slate-950","border-lime-400"),x=n.dataset.pay,document.getElementById("js-om-fields")?.classList.toggle("hidden",x!=="orange_money"),document.getElementById("js-acompte-fields")?.classList.toggle("hidden",x!=="acompte")})});document.getElementById("js-btn-checkout")?.addEventListener("click",()=>{if(l.length===0){alert("Le panier est vide!");return}const r=document.getElementById("js-order-canal").value,e=document.getElementById("js-order-mode").value,n=document.getElementById("js-customer-select");let a="Client Comptoir",o="";if(n.value){const t=f.getCustomers().find(i=>i.id===n.value);t&&(a=t.nom,o=t.telephone)}else{const t=document.getElementById("js-client-nom").value.trim(),i=document.getElementById("js-client-tel").value.trim();t&&(a=t),i&&(o=i)}const s=l.reduce((t,i)=>t+i.prixVente*i.quantite,0),d=Number(document.getElementById("js-remise-input").value)||0,m=0,p=Math.max(0,s-d);let u=p,g;if(x==="orange_money"){const t=document.getElementById("js-om-ref").value.trim();if(!t){alert("Veuillez saisir la référence de transaction Orange Money.");return}g=t}else if(x==="acompte"){const t=Number(document.getElementById("js-acompte-amount").value)||0;if(t<=0){alert("Veuillez saisir le montant de l'acompte encaissé.");return}u=t}const y=l.map((t,i)=>({id:`item-${Date.now()}-${i}`,orderId:"",variantId:t.variantId,produitNom:t.produitNom,variantNom:t.variantNom,quantite:t.quantite,prixVente:t.prixVente,prixAchat:t.prixAchat})),c=f.createOrder({nomClient:a,telephoneClient:o,canal:r,mode:e,remise:d,tva:m,sousTotal:s,total:p,montantPaye:u,soldeDu:Math.max(0,p-u),statut:p-u===0?"payee":"partiellement_payee",items:y,payments:[{id:`pay-${Date.now()}`,orderId:"",mode:x==="orange_money"?"orange_money":"especes",montant:u,date:new Date().toISOString(),referenceOm:g,confirme:!0}]});if(!c.success||!c.order){alert(`Erreur de validation: ${c.error}`);return}confirm("Vente enregistrée avec succès! Cliquez sur OK pour imprimer la Facture PDF ou Annuler pour le Ticket Thermique.")?I(c.order):L(c.order),l=[],["js-client-nom","js-client-tel","js-client-quartier"].forEach(t=>{const i=document.getElementById(t);i&&(i.value="")}),document.getElementById("js-new-client-form")?.classList.add("hidden"),j()});j();document.addEventListener("admin:data-changed",j);
