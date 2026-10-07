import{s as d}from"./store.DSCyzA9U.js";import"./AdminLayout.astro_astro_type_script_index_0_lang.CF4xMmR6.js";function e(){const s=document.getElementById("js-audit-table"),a=d.getAuditLogs();s.innerHTML=a.map(t=>`
        <tr class="hover:bg-slate-100/70 dark:hover:bg-slate-800/40 font-mono">
          <td class="p-3.5 text-slate-400">${new Date(t.date).toLocaleString("fr-FR")}</td>
          <td class="p-3.5"><span class="px-2 py-0.5 rounded bg-lime-400/10 text-lime-600 dark:text-lime-400 font-bold border border-lime-400/20 text-[10px]">${t.action}</span></td>
          <td class="p-3.5 text-slate-900 dark:text-white font-sans font-medium">${t.details}</td>
          <td class="p-3.5 text-slate-600 dark:text-slate-300 font-semibold">${t.utilisateur}</td>
        </tr>
      `).join("")}e();document.addEventListener("admin:data-changed",e);
