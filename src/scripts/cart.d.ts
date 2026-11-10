// Type declarations for cart.js module used in Layout.astro
// This file resolves TypeScript errors where the exported members are not
// discovered from the plain JavaScript file.

export function lire(): any[];
export function ecrire(liste: any[]): void;
export function ajouter(item: { slug: string; nom: string; prix: number; image?: string }): void;
export function changerQte(slug: string, delta: number): void;
export function retirer(slug: string): void;
export function vider(): void;
export const compter: () => number;
export const total: () => number;
export const fmt: (n: number) => string;
export function ouvrirPanier(): void;
export function fermerPanier(): void;
export function basculerPanier(): void;

