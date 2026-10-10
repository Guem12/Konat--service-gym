const site = {
  nom: "Konaté Service",
  slogan: "Le matériel de gym livré gratuitement chez vous",
  logo: "/images/logo_ks.png",
  ville: "Bamako",
  // Numéro WhatsApp en format international pour le Mali (223 + 8 chiffres)
  whatsapp: "22382445807",
  // Numéro Orange Money officiel de la boutique
  orangeMoney: "82 44 58 07",
  telephone: "+223 82 44 58 07",
  adresse: "Bamako, Banankabougou",
  horaires: "Lundi au samedi : 8h00 – 19h00",
  zoneLivraison: "Bamako et environs",
  delaiLivraison: "Livraison sous 24 à 48 h après confirmation du paiement",
  devise: "FCFA",
  url: "https://konate-service.netlify.app"
};
const categories = [
  { id: "musculation", nom: "Musculation", icone: "💪" },
  { id: "bancs", nom: "Bancs et supports", icone: "🛏️" },
  { id: "machines", nom: "Machines", icone: "⚙️" },
  { id: "cardio", nom: "Cardio", icone: "🏃" },
  { id: "poids", nom: "Poids et barres", icone: "🏋️" },
  { id: "accessoires", nom: "Accessoires", icone: "🧤" },
  { id: "textile", nom: "Textile et protection", icone: "👕" },
  { id: "nutrition", nom: "Nutrition & Compléments", icone: "🥤" }
];

export { categories as c, site as s };
