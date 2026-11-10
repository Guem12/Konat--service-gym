/**
 * prix-live.ts — Synchronisation temps réel du catalogue sur le site public.
 *
 * Rend le site public 100% dynamique dès que l'administrateur modifie, ajoute
 * ou supprime un produit dans « Gestion des Stocks & Catalogue » :
 *  1. Lecture immédiate (0 ms) de `localStorage.getItem('konate_products_v2')`.
 *  2. Synchronisation réseau en tâche de fond avec `/api/catalogue`.
 *  3. Écoute réactive des événements `storage` (multi-onglets) et `admin:data-changed`.
 *  4. Mise à jour instantanée des cartes (titre, prix, image, badges, WhatsApp, panier).
 *  5. Injection automatique des nouveaux produits créés et masquage des produits supprimés.
 *  6. Mise à jour des fiches individuelles `/produits/[slug]`.
 */

const STORAGE_KEY_PRODUCTS = 'konate_products_v2';
const URL_API = '/api/admin/catalogue';
const NUMERO_WA = '22382445807';

export type ProduitLive = {
  id: string;
  slug: string;
  nom: string;
  categorie: string;
  prix: number;
  stock: number;
  disponibilite: 'en-stock' | 'sur-commande' | 'epuise';
  photo: string;
  description: string;
};

function fmtPrix(n: number): string {
  return new Intl.NumberFormat('fr-FR').format(n).replace(/[  ]/g, ' ') + ' FCFA';
}

function normaliserProduit(p: any): ProduitLive | null {
  if (!p || typeof p !== 'object') return null;
  const slug = String(p.slug || '').trim();
  const nom = String(p.nom || '').trim();
  if (!slug && !nom) return null;

  const finalSlug = slug || nom.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const v0 = Array.isArray(p.variants) && p.variants[0] ? p.variants[0] : null;

  const prix = Number(v0?.prixVente ?? p.prixVente ?? p.prix ?? 0);
  const stock = Number(v0?.stock ?? (p.disponibilite === 'epuise' ? 0 : 10));

  let dispo: 'en-stock' | 'sur-commande' | 'epuise' = 'en-stock';
  const rawDispo = String(p.disponibilite || '').toLowerCase();
  if (rawDispo === 'epuise' || rawDispo === 'rupture' || stock <= 0) {
    dispo = 'epuise';
  } else if (rawDispo === 'sur-commande' || rawDispo === 'sur_commande') {
    dispo = 'sur-commande';
  }

  const photo = String(p.photo || p.images?.[0] || '/images/placeholder.svg');
  const cat = String(p.categorieId || p.categorie || 'musculation');
  const desc = String(p.description || nom);

  return {
    id: String(p.id || finalSlug),
    slug: finalSlug,
    nom,
    categorie: cat,
    prix,
    stock,
    disponibilite: dispo,
    photo,
    description: desc,
  };
}

function creerCarteHTML(p: ProduitLive): HTMLElement {
  const art = document.createElement('article');
  art.className = 'ks-product-card product-card group';
  art.dataset.cat = p.categorie;
  art.dataset.nom = p.nom.toLowerCase();
  art.dataset.prix = String(p.prix);
  art.dataset.dispo = p.disponibilite;
  art.dataset.slug = p.slug;
  art.dataset.populaire = '0';

  const urlProduit = `${window.location.origin}/produits/${p.slug}/`;
  const estEpuise = p.disponibilite === 'epuise';

  const badgeHtml = estEpuise
    ? `<span class="ks-badge ks-badge-out"><span class="ks-badge-dot"></span>Épuisé</span>`
    : `<span class="ks-badge ks-badge-stock"><span class="ks-badge-dot"></span>En stock</span>`;

  const waMsg = estEpuise
    ? `Bonjour Konaté Service Gym, quand ${p.nom} sera-t-il de nouveau disponible ? Lien : ${urlProduit}`
    : `Bonjour Konaté Service Gym, je souhaite commander : ${p.nom} – ${fmtPrix(p.prix)}. Lien : ${urlProduit}`;

  const waBtnHtml = estEpuise
    ? `<a href="https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener" class="ks-btn ks-btn-secondary w-full text-center text-xs py-2.5 !border-[#EF4444]/40 hover:!bg-[#EF4444]/10 hover:!text-[#F87171]">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.56 0 8.26 3.7 8.27 8.26 0 4.56-3.71 8.27-8.27 8.27-1.46 0-2.88-.38-4.13-1.11l-.3-.18-3.08.81.82-3-.19-.31a8.21 8.21 0 0 1-1.26-4.48c0-4.56 3.7-8.26 8.27-8.26m4.77 11.23c-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.17.26-.68.85-.83 1.02-.15.17-.31.19-.57.06-.26-.13-1.1-.41-2.1-1.3-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.43.09-.17.04-.33-.02-.46-.06-.13-.59-1.42-.81-1.94-.21-.52-.43-.45-.59-.46h-.5c-.17 0-.46.06-.7.33-.24.26-.92.9-.92 2.19 0 1.29.94 2.53 1.07 2.71.13.17 1.85 2.82 4.48 3.96.63.27 1.12.44 1.5.56.63.2 1.21.17 1.66.1.51-.08 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.18-.5-.31"></path></svg>
        <span>Demander réapprovisionnement WhatsApp</span>
      </a>`
    : `<a href="https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(waMsg)}" target="_blank" rel="noopener" class="ks-btn ks-btn-whatsapp w-full text-center">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.56 0 8.26 3.7 8.27 8.26 0 4.56-3.71 8.27-8.27 8.27-1.46 0-2.88-.38-4.13-1.11l-.3-.18-3.08.81.82-3-.19-.31a8.21 8.21 0 0 1-1.26-4.48c0-4.56 3.7-8.26 8.27-8.26m4.77 11.23c-.26-.13-1.54-.76-1.78-.85-.24-.09-.41-.13-.59.13-.17.26-.68.85-.83 1.02-.15.17-.31.19-.57.06-.26-.13-1.1-.41-2.1-1.3-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.31.39-.46.13-.15.17-.26.26-.43.09-.17.04-.33-.02-.46-.06-.13-.59-1.42-.81-1.94-.21-.52-.43-.45-.59-.46h-.5c-.17 0-.46.06-.7.33-.24.26-.92.9-.92 2.19 0 1.29.94 2.53 1.07 2.71.13.17 1.85 2.82 4.48 3.96.63.27 1.12.44 1.5.56.63.2 1.21.17 1.66.1.51-.08 1.54-.63 1.76-1.24.22-.61.22-1.13.15-1.24-.06-.11-.24-.18-.5-.31"></path></svg>
        <span>Commander sur WhatsApp</span>
      </a>
      <button type="button" class="js-ajouter ks-btn ks-btn-secondary w-full text-center font-bold" data-slug="${p.slug}" data-nom="${p.nom}" data-prix="${p.prix}" data-image="${p.photo}">
        <svg class="w-4 h-4 text-[#FF7A1A]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path d="M12 4v16m8-8H4"/></svg>
        <span>Ajouter à ma commande</span>
      </button>`;

  art.innerHTML = `
    <a href="/produits/${p.slug}/" class="ks-product-media block aspect-[4/3] relative overflow-hidden bg-[#0B1220] rounded-xl border border-white/5">
      <div class="ks-product-badges">
        ${badgeHtml}
        <span class="ks-badge ks-badge-delivery">Livraison 0 FCFA</span>
      </div>
      <img src="${p.photo}" alt="${p.nom}" width="800" height="600" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/images/placeholder.svg'" class="w-full h-full object-cover p-1 transition-transform duration-300 group-hover:scale-105" />
    </a>
    <div class="mt-4 flex-1 flex flex-col justify-between">
      <div>
        <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#FF7A1A]">${p.categorie}</span>
        <h3 class="font-display font-extrabold text-base text-[#F5F7FA] mt-1 group-hover:text-[#FF7A1A] transition line-clamp-1">
          <a href="/produits/${p.slug}/">${p.nom}</a>
        </h3>
        <p class="text-xs text-[#94A3B8] mt-1 line-clamp-2 leading-relaxed">${p.description}</p>
      </div>
      <div class="pt-3 mt-3 border-t border-[#1F2A40] flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] uppercase font-semibold text-[#64748B] block leading-none">Tarif Bamako</span>
          <p class="font-display font-black text-lg text-[#FF7A1A] font-mono tracking-tight mt-0.5">${fmtPrix(p.prix)}</p>
        </div>
        <span class="text-xs font-black text-[#FFB020] bg-[#FFB020]/15 border border-[#FFB020]/35 px-2.5 py-1 rounded-lg tracking-wide whitespace-nowrap shadow-sm">
          Livraison 0 FCFA
        </span>
      </div>
      <div class="grid gap-2 mt-4">
        ${waBtnHtml}
      </div>
    </div>
  `;

  return art;
}

function appliquer(produits: ProduitLive[]) {
  if (!produits || !produits.length) return;
  const map = new Map(produits.map((p) => [p.slug, p]));

  // ─── 1. Mise à jour des cartes produits (Accueil & Catalogue) ───
  const cartes = Array.from(document.querySelectorAll<HTMLElement>('.product-card, .ks-product-card'));
  cartes.forEach((carte) => {
    // Ne pas cibler les sous-éléments si imbriqués
    if (carte.parentElement?.closest('.product-card, .ks-product-card')) return;

    const slug =
      carte.dataset.slug ||
      carte.querySelector<HTMLAnchorElement>('a[href*="/produits/"]')?.getAttribute('href')?.split('/produits/')[1]?.replace(/\/$/, '') ||
      carte.querySelector<HTMLElement>('[data-slug]')?.dataset.slug;

    if (!slug) return;

    // Produit supprimé de l'admin → masquer immédiatement
    if (!map.has(slug)) {
      carte.classList.add('hidden');
      carte.dataset.deleted = 'true';
      return;
    }

    const p = map.get(slug)!;
    carte.dataset.deleted = 'false';
    carte.dataset.prix = String(p.prix);
    carte.dataset.dispo = p.disponibilite;
    carte.dataset.nom = p.nom.toLowerCase();
    carte.dataset.cat = p.categorie;
    carte.dataset.slug = p.slug;

    // A. Prix affiché
    const elPrix = carte.querySelector<HTMLElement>('.font-mono, p.font-mono');
    if (elPrix) {
      elPrix.textContent = fmtPrix(p.prix);
    }

    // B. Nom du produit
    const linkTitre = carte.querySelector<HTMLAnchorElement>('h3 a, h4 a');
    if (linkTitre && linkTitre.textContent !== p.nom) {
      linkTitre.textContent = p.nom;
    }

    // C. Image principale si personnalisée
    const img = carte.querySelector<HTMLImageElement>('img');
    if (img && p.photo && !img.src.includes(p.photo) && !p.photo.includes('placeholder')) {
      img.src = p.photo;
      img.alt = p.nom;
    }

    // D. Badges de disponibilité
    const badges = carte.querySelector<HTMLElement>('.ks-product-badges');
    if (badges) {
      const badgeStock = badges.querySelector<HTMLElement>('.ks-badge-stock, .ks-badge-out');
      if (p.disponibilite === 'epuise') {
        if (badgeStock) {
          badgeStock.className = 'ks-badge ks-badge-out';
          badgeStock.innerHTML = '<span class="ks-badge-dot"></span>Épuisé';
        }
      } else {
        if (badgeStock) {
          badgeStock.className = 'ks-badge ks-badge-stock';
          badgeStock.innerHTML = '<span class="ks-badge-dot"></span>En stock';
        }
      }
    } else {
      // Ancien style badges (span.rounded-full)
      const oldBadge = carte.querySelector<HTMLElement>('span.rounded-full');
      if (oldBadge) {
        if (p.disponibilite === 'epuise') {
          oldBadge.textContent = 'Épuisé';
          oldBadge.className = 'rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase bg-red-500/20 text-red-700 dark:text-red-400 border border-red-500/30';
        } else {
          oldBadge.textContent = 'En stock';
          oldBadge.className = 'rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30';
        }
      }
    }

    // E. Lien WhatsApp
    const waBtn = carte.querySelector<HTMLAnchorElement>('a[href*="wa.me"]');
    const urlProduit = `${window.location.origin}/produits/${p.slug}/`;
    if (waBtn) {
      if (p.disponibilite === 'epuise') {
        const msg = `Bonjour Konaté Service Gym, quand ${p.nom} sera-t-il de nouveau disponible ? Lien : ${urlProduit}`;
        waBtn.href = `https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(msg)}`;
        const span = waBtn.querySelector('span');
        if (span) span.textContent = 'Demander réapprovisionnement WhatsApp';
        waBtn.className = 'ks-btn ks-btn-secondary w-full text-center text-xs py-2.5 !border-[#EF4444]/40 hover:!bg-[#EF4444]/10 hover:!text-[#F87171]';
      } else {
        const msg = `Bonjour Konaté Service Gym, je souhaite commander : ${p.nom} – ${fmtPrix(p.prix)}. Lien : ${urlProduit}`;
        waBtn.href = `https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(msg)}`;
        const span = waBtn.querySelector('span');
        if (span) span.textContent = 'Commander sur WhatsApp';
        waBtn.className = 'ks-btn ks-btn-whatsapp w-full text-center';
      }
    }

    // F. Bouton « Ajouter à ma commande »
    const btnAjout = carte.querySelector<HTMLElement>('.js-ajouter');
    if (btnAjout) {
      if (p.disponibilite === 'epuise') {
        btnAjout.classList.add('hidden');
      } else {
        btnAjout.classList.remove('hidden');
        btnAjout.dataset.prix = String(p.prix);
        btnAjout.dataset.nom = p.nom;
        btnAjout.dataset.image = p.photo;
        btnAjout.dataset.slug = p.slug;
      }
    }
  });

  // ─── 2. Injection des nouveaux produits créés sur la page Catalogue ───
  const grille = document.getElementById('grille');
  if (grille) {
    const existingSlugs = new Set(
      Array.from(grille.querySelectorAll<HTMLElement>('.product-card, .ks-product-card'))
        .map((c) => c.dataset.slug || c.querySelector<HTMLAnchorElement>('a[href*="/produits/"]')?.getAttribute('href')?.split('/produits/')[1]?.replace(/\/$/, ''))
        .filter(Boolean)
    );

    let nouveauxAjoutes = false;
    for (const p of produits) {
      if (!existingSlugs.has(p.slug)) {
        const card = creerCarteHTML(p);
        grille.appendChild(card);
        existingSlugs.add(p.slug);
        nouveauxAjoutes = true;
      }
    }

    // Réapplication automatique des filtres et du tri du catalogue
    if (typeof (window as any).__reappliquerFiltresCatalogue === 'function') {
      (window as any).__reappliquerFiltresCatalogue();
    } else {
      document.dispatchEvent(new CustomEvent('catalogue:mis-a-jour'));
    }
  }

  // ─── 3. Mise à jour de la fiche produit individuelle (/produits/[slug]) ───
  const matchFiche = window.location.pathname.match(/\/produits\/([^/]+)/);
  if (matchFiche && matchFiche[1]) {
    const slugFiche = matchFiche[1];
    const p = map.get(slugFiche);
    if (p) {
      // Titre
      const h1 = document.querySelector('h1');
      if (h1) h1.textContent = p.nom;

      // Prix
      const prixEls = document.querySelectorAll<HTMLElement>('span.font-mono, p.font-mono');
      prixEls.forEach((el) => {
        if (el.textContent && el.textContent.includes('FCFA')) {
          el.textContent = fmtPrix(p.prix);
        }
      });

      // Badge
      const badge = document.querySelector<HTMLElement>('span.rounded-full.uppercase');
      if (badge) {
        if (p.disponibilite === 'epuise') {
          badge.textContent = 'Épuisé';
          badge.className = 'absolute top-5 right-5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide bg-red-500/20 text-red-700 dark:text-red-400 border border-red-500/30';
        } else {
          badge.textContent = 'En stock';
          badge.className = 'absolute top-5 right-5 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30';
        }
      }

      // Liens WhatsApp
      const urlFiche = window.location.href;
      document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"]').forEach((wa) => {
        if (p.disponibilite === 'epuise') {
          const msg = `Bonjour Konaté Service Gym, quand ${p.nom} sera-t-il de nouveau disponible ? Lien : ${urlFiche}`;
          wa.href = `https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(msg)}`;
          const t = wa.querySelector('span') || wa;
          if (t.textContent?.includes('WhatsApp')) t.textContent = '💬 Me prévenir du retour';
        } else {
          const msg = `Bonjour Konaté Service Gym, je souhaite commander : ${p.nom} – ${fmtPrix(p.prix)}. Lien : ${urlFiche}`;
          wa.href = `https://wa.me/${NUMERO_WA}?text=${encodeURIComponent(msg)}`;
        }
      });

      // Bouton Ajouter à ma liste
      document.querySelectorAll<HTMLElement>('.js-ajouter').forEach((btn) => {
        btn.dataset.prix = String(p.prix);
        btn.dataset.nom = p.nom;
        btn.dataset.slug = p.slug;
        btn.dataset.image = p.photo;
      });
    }
  }
}

function recupererProduitsLocaux(): ProduitLive[] | null {
  try {
    const brut = localStorage.getItem(STORAGE_KEY_PRODUCTS);
    if (!brut) return null;
    const liste = JSON.parse(brut);
    if (!Array.isArray(liste) || !liste.length) return null;
    return liste.map(normaliserProduit).filter(Boolean) as ProduitLive[];
  } catch {
    return null;
  }
}

async function synchroniserServeur() {
  try {
    const reponse = await fetch(URL_API);
    if (!reponse.ok) return;
    const json = await reponse.json();
    const liste = json?.products;
    if (Array.isArray(liste) && liste.length) {
      const normalises = liste.map(normaliserProduit).filter(Boolean) as ProduitLive[];
      // Si le localStorage est vide (ex: visiteur standard), on l'initialise
      if (!localStorage.getItem(STORAGE_KEY_PRODUCTS)) {
        try {
          localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(liste));
        } catch {}
      }
      appliquer(normalises);
    }
  } catch {
    /* Hors ligne ou API indisponible : le localStorage ou le build statique prend le relais */
  }
}

function initialiser() {
  // 1. Priorité 1 : application instantanée depuis le localStorage (0 ms)
  const locaux = recupererProduitsLocaux();
  if (locaux) {
    appliquer(locaux);
  }

  // 2. Priorité 2 : synchronisation réseau avec le serveur
  void synchroniserServeur();
}

// Lancement au chargement du DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialiser);
} else {
  initialiser();
}

// Réactivité multi-onglets : si l'admin modifie le stock dans un autre onglet
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY_PRODUCTS) {
    const locaux = recupererProduitsLocaux();
    if (locaux) appliquer(locaux);
  }
});

// Écoute de l'événement direct si même page ou iframe
document.addEventListener('admin:data-changed', () => {
  const locaux = recupererProduitsLocaux();
  if (locaux) appliquer(locaux);
});
