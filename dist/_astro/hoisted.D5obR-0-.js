import{s as r}from"./store.DSCyzA9U.js";import"./AdminLayout.astro_astro_type_script_index_0_lang.CF4xMmR6.js";function n(){const e=document.getElementById("js-clients-table"),s=document.getElementById("js-client-search").value.toLowerCase().trim(),o=r.getCustomers().filter(t=>!s||t.nom.toLowerCase().includes(s)||t.telephone.includes(s)||t.quartier.toLowerCase().includes(s));e.innerHTML=o.map(t=>`
        <tr class="hover:bg-slate-100/70 dark:hover:bg-slate-800/40 transition">
          <td class="p-3.5 font-bold text-slate-900 dark:text-white text-sm">${t.nom}</td>
          <td class="p-3.5 font-mono text-lime-600 dark:text-lime-400 font-semibold">📞 ${t.telephone}</td>
          <td class="p-3.5"><span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">${t.quartier}</span> <span class="text-slate-400 text-[11px]">${t.pointRepere?`(${t.pointRepere})`:""}</span></td>
          <td class="p-3.5 text-right font-mono font-bold text-slate-900 dark:text-white text-sm">${t.totalAchats.toLocaleString("fr-FR")} FCFA</td>
          <td class="p-3.5 text-center text-slate-400 font-mono">${new Date(t.createdAt).toLocaleDateString("fr-FR")}</td>
        </tr>
      `).join("")}document.getElementById("js-client-search")?.addEventListener("input",n);const a=new URLSearchParams(window.location.search).get("q");if(a){const e=document.getElementById("js-client-search");e&&(e.value=a,n())}else n();document.addEventListener("admin:data-changed",n);
