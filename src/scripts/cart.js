// ==========================================================================
// GESTION DU PANIER « MA COMMANDE » (LOCALSTORAGE + ÉVÉNEMENTS RÉACTIFS)
// ==========================================================================

const CLE = 'konate-commande';

export function lire() {
  try {
    return JSON.parse(localStorage.getItem(CLE)) || [];
  } catch {
    return [];
  }
}

export function ecrire(liste) {
  try {
    localStorage.setItem(CLE, JSON.stringify(liste));
  } catch {}
  window.dispatchEvent(new CustomEvent('commande-maj', { detail: { liste } }));
}

export function ajouter({ slug, nom, prix, image }) {
  const liste = lire();
  const ligne = liste.find((l) => l.slug === slug);
  if (ligne) {
    ligne.qte += 1;
    if (image && !ligne.image) ligne.image = image;
  } else {
    liste.push({
      slug,
      nom,
      prix: Number(prix),
      qte: 1,
      image: image || ''
    });
  }
  ecrire(liste);
}

export function changerQte(slug, delta) {
  const liste = lire()
    .map((l) => (l.slug === slug ? { ...l, qte: l.qte + delta } : l))
    .filter((l) => l.qte > 0);
  ecrire(liste);
}

export function retirer(slug) {
  ecrire(lire().filter((l) => l.slug !== slug));
}

export function vider() {
  ecrire([]);
}

export const compter = () => lire().reduce((s, l) => s + l.qte, 0);

export const total = () => lire().reduce((s, l) => s + l.qte * l.prix, 0);

export const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n).replace(/[  ]/g, ' ');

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
