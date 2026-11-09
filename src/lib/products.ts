import { categories } from '../config';
import rawProducts from '../data/products.json';

export type Produit = {
  id?: string;
  slug: string;
  nom: string;
  categorie: string;
  prix: number;
  prixBarre?: number;
  disponibilite: 'en-stock' | 'sur-commande' | 'epuise';
  vedette?: boolean;
  populaire?: boolean;
  description: string;
  caracteristiques?: string[];
  images: string[];
  garantieMois?: number;
};

export const produits: Produit[] = (rawProducts as any[])
  .map((p) => {
    let dispo: 'en-stock' | 'sur-commande' | 'epuise' = 'en-stock';
    const s = String(p.stock || p.disponibilite || '').toLowerCase();
    if (s === 'epuise' || s === 'rupture' || s === 'out_of_stock') {
      dispo = 'epuise';
    } else if (s === 'sur_commande' || s === 'sur-commande' || s === 'preorder') {
      dispo = 'sur-commande';
    }

    return {
      id: p.id || `prod-${p.slug}`,
      slug: p.slug,
      nom: p.nom,
      categorie: p.categorie,
      prix: Number(p.prix),
      prixBarre: p.prixBarre ? Number(p.prixBarre) : undefined,
      disponibilite: dispo,
      vedette: Boolean(p.vedette ?? p.populaire ?? false),
      populaire: Boolean(p.populaire ?? p.vedette ?? false),
      description: p.description || '',
      caracteristiques: Array.isArray(p.caracteristiques) ? p.caracteristiques : [],
      images: Array.isArray(p.images) && p.images.length ? p.images : ['/images/placeholder.svg'],
      garantieMois: p.garantieMois ? Number(p.garantieMois) : 12,
    } as Produit;
  })
  .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));

export const nomCategorie = (id: string) => categories.find((c) => c.id === id)?.nom ?? id;

export const formatPrix = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/[  ]/g, ' ') + ' FCFA';

export const libelleDispo = {
  'en-stock': 'En stock',
  'sur-commande': 'Sur commande',
  epuise: 'Épuisé',
} as const;
