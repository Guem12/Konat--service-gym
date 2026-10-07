import { categories } from '../config';

export type Produit = {
  slug: string;
  nom: string;
  categorie: string;
  prix: number;
  disponibilite: 'en-stock' | 'sur-commande' | 'epuise';
  vedette?: boolean;
  description: string;
  caracteristiques?: string[];
  images: string[];
};

const fichiers = import.meta.glob('../products/*.json', { eager: true }) as Record<string, { default: Omit<Produit, 'slug'> }>;

export const produits: Produit[] = Object.entries(fichiers)
  .map(([chemin, mod]) => {
    const slug = chemin.split('/').pop()!.replace('.json', '');
    return { slug, ...mod.default } as Produit;
  })
  .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));

export const nomCategorie = (id: string) => categories.find((c) => c.id === id)?.nom ?? id;

export const formatPrix = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/ | /g, ' ') + ' FCFA';

export const libelleDispo = {
  'en-stock': 'En stock',
  'sur-commande': 'Sur commande',
  epuise: 'Épuisé',
} as const;
