/**
 * prix-live — sur les pages publiques (accueil, catalogue), remplace le prix et
 * la disponibilité gelés au build par les valeurs réelles de l'API catalogue
 * (catalogue modifié depuis l'admin → visible immédiatement par tous).
 *
 * Stratégie non destructive : on ne modifie le DOM QUE si la valeur serveur
 * diffère de celle du build ; sinon la page rendue reste inchangée (SEO intact).
 */
const URL_API = '/api/catalogue';
const CACHE_SESSION = 'konate_catalogue_live';

type ProduitLive = { slug: string; prix: number; disponibilite: string };

function appliquer(produits: ProduitLive[]) {
  const parSlug = new Map(produits.map((p) => [p.slug, p]));
  for (const marqueur of document.querySelectorAll<HTMLElement>('.js-prix-live[data-slug]')) {
    const prod = parSlug.get(marqueur.dataset.slug || '');
    if (!prod) continue;
    const carte = marqueur.closest('article');
    if (!carte) continue;

    // Prix différent du build → on remplace le montant affiché.
    if (String(prod.prix) !== String(marqueur.dataset.prixBuild)) {
      for (const elPrix of carte.querySelectorAll('p.font-mono')) {
        const texte = elPrix.textContent || '';
        if (/\d/.test(texte) && texte.includes('FCFA')) {
          elPrix.textContent = new Intl.NumberFormat('fr-FR').format(prod.prix) + ' FCFA';
        }
      }
      for (const btn of carte.querySelectorAll('.js-ajouter')) {
        (btn as HTMLElement).dataset.prix = String(prod.prix);
      }
    }

    // Si le produit passe à épuisé depuis l'admin → masquer la carte côté client vitrine.
    if (prod.disponibilite === 'epuise') {
      carte.dataset.dispo = 'epuise';
      carte.classList.add('hidden');
      continue;
    } else {
      carte.dataset.dispo = prod.disponibilite;
    }

    // Disponibilité différente du build → on met à jour le badge.
    if (prod.disponibilite && prod.disponibilite !== marqueur.dataset.dispoBuild) {
      const badges = carte.querySelectorAll('span.rounded-full');
      const badge = badges[badges.length - 1];
      if (badge) {
        const libelles: Record<string, string> = {
          'en-stock': 'En stock',
          'sur-commande': 'Sur commande',
          epuise: 'Épuisé'
        };
        badge.textContent = libelles[prod.disponibilite] || badge.textContent || '';
        const classes: Record<string, string> = {
          'en-stock': 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30',
          'sur-commande': 'bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-500/30',
          epuise: 'bg-red-500/20 text-red-700 dark:text-red-400 border border-red-500/30'
        };
        const cls = classes[prod.disponibilite];
        if (cls) badge.className = `rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase ${cls}`;
      }
    }
  }
}

async function rafraichir() {
  try {
    // Cache de session (30 s) pour ne pas marteler l'API à chaque navigation.
    const cache = sessionStorage.getItem(CACHE_SESSION);
    if (cache) {
      const { at, produits } = JSON.parse(cache);
      if (Date.now() - at < 30000) {
        if (produits?.length) appliquer(produits);
        return;
      }
    }
    const reponse = await fetch(URL_API);
    if (!reponse.ok) return;
    const contenu = await reponse.json();
    const produits: ProduitLive[] = (contenu?.products || []).map((p: { slug: string; prix?: number; prixVente?: number; disponibilite: string }) => ({
      slug: p.slug, prix: Number(p.prixVente ?? p.prix ?? 0), disponibilite: p.disponibilite
    }));
    sessionStorage.setItem(CACHE_SESSION, JSON.stringify({ at: Date.now(), produits }));
    appliquer(produits);
  } catch {
    /* hors ligne / API indisponible : la page du build reste affichée */
  }
}

if (document.querySelector('.js-prix-live')) void rafraichir();

export {};
