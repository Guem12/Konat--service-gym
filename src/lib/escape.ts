// Échappement HTML centralisé — toutes les données saisies par l'utilisateur
// (nom client, libellé dépense, motif de stock, notes…) passent par cette
// fonction avant toute injection innerHTML, afin de neutraliser le XSS stocké.
export function esc(value: string): string {
  return String(value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string
  ));
}
