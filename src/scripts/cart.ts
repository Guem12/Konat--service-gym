// Gestion du panier « Ma commande », conservé dans le localStorage du client (100% privé, aucun serveur tiers).
const CLE = 'konate-commande';

export interface LigneCommande {
  slug: string;
  nom: string;
  prix: number;
  image?: string;
  qte: number;
}

/**
 * Lit la liste des articles du panier depuis le localStorage.
 */
export function lire(): LigneCommande[] {
  try {
    const brut = localStorage.getItem(CLE);
    if (!brut) return [];
    const parsed = JSON.parse(brut);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      slug: String(item.slug || ''),
      nom: String(item.nom || 'Équipement'),
      prix: Math.max(0, Number(item.prix) || 0),
      image: item.image ? String(item.image) : '',
      qte: Math.max(1, Math.floor(Number(item.qte) || 1))
    })).filter((item) => item.slug && item.nom);
  } catch {
    return [];
  }
}

/**
 * Enregistre la liste et notifie l'application.
 */
export function ecrire(liste: LigneCommande[]) {
  try {
    localStorage.setItem(CLE, JSON.stringify(liste));
  } catch {}
  window.dispatchEvent(new CustomEvent('commande-maj', { detail: { liste } }));
  window.dispatchEvent(new Event('commande-maj'));
}

/**
 * Ajoute un article ou incrémente sa quantité s'il existe déjà.
 */
export function ajouter({ slug, nom, prix, image, qte = 1 }: { slug: string; nom: string; prix: number | string; image?: string; qte?: number }) {
  if (!slug) return;
  const liste = lire();
  const ligne = liste.find((l) => l.slug === slug);
  const qteAjout = Math.max(1, Math.floor(Number(qte) || 1));

  if (ligne) {
    ligne.qte += qteAjout;
    if (image && !ligne.image) ligne.image = image;
  } else {
    liste.push({
      slug,
      nom: nom || 'Équipement Konaté Service',
      prix: Math.max(0, Number(prix) || 0),
      image: image || '',
      qte: qteAjout
    });
  }
  ecrire(liste);
}

/**
 * Modifie la quantité d'un article par addition ou soustraction (+1 / -1).
 */
export function changerQte(slug: string, delta: number) {
  const liste = lire()
    .map((l) => (l.slug === slug ? { ...l, qte: l.qte + delta } : l))
    .filter((l) => l.qte > 0);
  ecrire(liste);
}

/**
 * Définit explicitement la quantité d'un article.
 */
export function definirQte(slug: string, qte: number) {
  const q = Math.floor(Number(qte) || 0);
  if (q <= 0) {
    retirer(slug);
  } else {
    const liste = lire().map((l) => (l.slug === slug ? { ...l, qte: q } : l));
    ecrire(liste);
  }
}

/**
 * Supprime un article du panier.
 */
export function retirer(slug: string) {
  ecrire(lire().filter((l) => l.slug !== slug));
}

/**
 * Vide complètement le panier.
 */
export function vider() {
  ecrire([]);
}

/**
 * Compte le nombre total d'articles (somme des quantités).
 */
export const compter = (): number => lire().reduce((s, l) => s + (Number(l.qte) || 0), 0);

/**
 * Calcule le montant total en FCFA.
 */
export const total = (): number => lire().reduce((s, l) => s + (Number(l.qte) || 0) * (Number(l.prix) || 0), 0);

/**
 * Formate un nombre au format monétaire FCFA lisible.
 */
export const fmt = (n: number): string =>
  new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/[  ]/g, ' ');

// Contrôles d'ouverture / fermeture du tiroir latéral (Drawer)
export function ouvrirPanier() {
  document.getElementById('js-cart-drawer')?.classList.remove('translate-x-full');
  document.getElementById('js-cart-overlay')?.classList.remove('opacity-0', 'pointer-events-none');
  document.body.classList.add('overflow-hidden');
}

export function fermerPanier() {
  document.getElementById('js-cart-drawer')?.classList.add('translate-x-full');
  document.getElementById('js-cart-overlay')?.classList.add('opacity-0', 'pointer-events-none');
  document.body.classList.remove('overflow-hidden');
}

export function basculerPanier() {
  const drawer = document.getElementById('js-cart-drawer');
  if (drawer && drawer.classList.contains('translate-x-full')) {
    ouvrirPanier();
  } else {
    fermerPanier();
  }
}
