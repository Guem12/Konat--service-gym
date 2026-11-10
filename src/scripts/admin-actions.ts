// src/scripts/admin-actions.ts
// Module centralisant les actions dynamiques de l'interface d'administration.
// Ce fichier est importé dans les pages admin (ex. depenses.astro) via un <script type="module">.

import { ouvrirPanier, fermerPanier } from "./cart.js";

/**
 * Envoie une dépense au serveur via l'API `/api/admin/depense`.
 * @param depense Objet contenant les champs de la dépense.
 */
export async function ajouterDepense(depense: Record<string, any>) {
  const res = await fetch("/api/admin/depense", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(depense),
  });
  if (!res.ok) throw new Error("Erreur lors de l'ajout de la dépense");
  return await res.json(); // renvoie la liste mise à jour
}

/**
 * Met à jour la liste affichée des dépenses dans le tableau admin.
 * Cette fonction est appelée après `ajouterDepense`.
 */
export async function rafraichirDepenses() {
  const tbody = document.getElementById("js-depenses-body");
  if (!tbody) return;
  const resp = await fetch("/api/admin/depense"); // GET renvoie le tableau complet
  const depenses = await resp.json();
  tbody.innerHTML = "";
  depenses.forEach((d: any) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="p-3.5">${d.libelle ?? ""}</td>
      <td class="p-3.5">${d.fournisseur ?? ""}</td>
      <td class="p-3.5">${d.categorie ?? ""}</td>
      <td class="p-3.5 text-right">${Number(d.montant).toLocaleString('fr-FR')} FCFA</td>
      <td class="p-3.5 text-center">${d.date ?? ""}</td>
      <td class="p-3.5 text-center">
        <button data-id="${d.id}" class="js-suppr-dep text-red-600 hover:underline">Suppr.</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

/**
 * Ouvre ou ferme le drawer du panier (utilisé dans le catalogue).
 */
export function toggleDrawer(open?: boolean) {
  if (open === true) ouvrirPanier();
  else if (open === false) fermerPanier();
  else {
    // bascule simple : si le drawer est déjà ouvert, on le ferme, sinon on l'ouvre
    const drawer = document.getElementById("js-cart-drawer");
    if (drawer && drawer.classList.contains("hidden")) ouvrirPanier();
    else fermerPanier();
  }
}

// Exporter tout pour qu'un import * fonctionne
export const adminActions = { ajouterDepense, rafraichirDepenses, toggleDrawer };

