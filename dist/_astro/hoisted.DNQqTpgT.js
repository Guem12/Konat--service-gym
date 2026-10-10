import{s as l}from"./store.DCtMpbjU.js";import{e as n}from"./AdminLayout.astro_astro_type_script_index_0_lang.DFFQVJOI.js";function a(){const e=document.getElementById("js-clients-table"),s=document.getElementById("js-client-search").value.toLowerCase().trim(),r=l.getCustomers().filter(t=>!s||t.nom.toLowerCase().includes(s)||t.telephone.includes(s)||t.quartier.toLowerCase().includes(s));e.innerHTML=r.map(t=>`
        <tr class="hover:bg-slate-100/70 dark:hover:bg-slate-800/40 transition">
          <td class="p-3.5 font-bold text-slate-900 dark:text-white text-sm">${n(t.nom)}</td>
          <td class="p-3.5 font-mono text-lime-600 dark:text-lime-400 font-semibold">${n(t.telephone)}</td>
          <td class="p-3.5"><span class="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">${n(t.quartier)}</span> <span class="text-slate-400 text-[11px]">${t.pointRepere?`(${n(t.pointRepere)})`:""}</span></td>
          <td class="p-3.5 text-right font-mono font-bold text-slate-900 dark:text-white text-sm">${t.totalAchats.toLocaleString("fr-FR")} FCFA</td>
          <td class="p-3.5 text-center text-slate-400 font-mono">${new Date(t.createdAt).toLocaleDateString("fr-FR")}</td>
        </tr>
      `).join("")}document.getElementById("js-client-search")?.addEventListener("input",a);const o=new URLSearchParams(window.location.search).get("q");if(o){const e=document.getElementById("js-client-search");e&&(e.value=o,a())}else a();document.addEventListener("admin:data-changed",a);
