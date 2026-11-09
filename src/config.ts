// ============================================================
//  CONFIGURATION DU SITE : source unique de vérité de la boutique.
//  Les coordonnées, numéros et l'URL de production se changent ici.
// ============================================================

export const SITE_URL = (
  typeof process !== 'undefined' && process.env?.SITE_URL
    ? process.env.SITE_URL
    : 'https://konat-service-gym-aedg-theta.vercel.app'
).replace(/\/+$/, '');

export const site = {
  nom: 'Konaté Service',
  slogan: 'Le matériel de gym livré gratuitement chez vous',
  logo: '/images/logo_ks.png',
  ville: 'Bamako',
  quartier: 'Banankabougou',
  gerant: {
    nom: 'Aliou Konaté',
    role: 'Fondateur & Gérant Principal',
    photo: '/images/logo_ks.png',
    bio: 'Notre priorité est de vous proposer du matériel fiable avec un service local de livraison, de montage et de suivi.'
  },
  // Numéro WhatsApp en format international pour le Mali (223 + 8 chiffres)
  whatsapp: '22382445807',
  // Numéro Orange Money officiel de la boutique
  orangeMoney: '82 44 58 07',
  telephone: '+223 82 44 58 07',
  adresse: 'Bamako, Banankabougou',
  horaires: 'Lun-Sam 08:00-20:00 | Dim 08:00-12:00',
  horairesDetail: [
    { jour: 'Lundi',    ouverture: '08:00', fermeture: '20:00' },
    { jour: 'Mardi',    ouverture: '08:00', fermeture: '20:00' },
    { jour: 'Mercredi', ouverture: '08:00', fermeture: '20:00' },
    { jour: 'Jeudi',    ouverture: '08:00', fermeture: '20:00' },
    { jour: 'Vendredi', ouverture: '08:00', fermeture: '20:00' },
    { jour: 'Samedi',   ouverture: '08:00', fermeture: '20:00' },
    { jour: 'Dimanche', ouverture: '08:00', fermeture: '12:00' },
  ],
  zoneLivraison: 'Bamako, Koulikoro et les principales régions du Mali',
  delaiLivraison: 'Livraison sous 24 à 48 h après confirmation du paiement',
  lienCarte: '',
  devise: 'FCFA',
  url: SITE_URL,
};

// Catégories complètes pour une boutique de salle de gym.
// SOURCE UNIQUE partagée par la vitrine (accueil, catalogue) ET l'admin
// (stock, POS) : ajouter une catégorie ici suffit à la faire apparaître partout.
export const categories = [
  { id: 'musculation', nom: 'Musculation', icone: '💪' },
  { id: 'bancs', nom: 'Bancs et supports', icone: '🛏️' },
  { id: 'machines', nom: 'Machines', icone: '⚙️' },
  { id: 'cardio', nom: 'Cardio', icone: '🏃' },
  { id: 'poids', nom: 'Poids et barres', icone: '🏋️' },
  { id: 'accessoires', nom: 'Accessoires', icone: '🧤' },
  { id: 'textile', nom: 'Textile et protection', icone: '👕' },
  { id: 'nutrition', nom: 'Nutrition & Compléments', icone: '🥤' },
];
