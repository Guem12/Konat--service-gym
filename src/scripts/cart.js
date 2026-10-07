// Gestion de la liste « Ma commande », conservée dans le navigateur du client (aucun serveur).
const CLE = 'konate-commande';

export function lire() {
  try { return JSON.parse(localStorage.getItem(CLE)) || []; } catch { return []; }
}
export function ecrire(liste) {
  try { localStorage.setItem(CLE, JSON.stringify(liste)); } catch {}
  window.dispatchEvent(new Event('commande-maj'));
}
export function ajouter({ slug, nom, prix }) {
  const liste = lire();
  const ligne = liste.find((l) => l.slug === slug);
  if (ligne) ligne.qte += 1; else liste.push({ slug, nom, prix: Number(prix), qte: 1 });
  ecrire(liste);
}
export function changerQte(slug, delta) {
  const liste = lire()
    .map((l) => (l.slug === slug ? { ...l, qte: l.qte + delta } : l))
    .filter((l) => l.qte > 0);
  ecrire(liste);
}
export function retirer(slug) { ecrire(lire().filter((l) => l.slug !== slug)); }
export function vider() { ecrire([]); }
export const compter = () => lire().reduce((s, l) => s + l.qte, 0);
export const total = () => lire().reduce((s, l) => s + l.qte * l.prix, 0);
export const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n).replace(/[  ]/g, ' ');
