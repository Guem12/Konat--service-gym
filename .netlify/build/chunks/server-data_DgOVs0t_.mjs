import { getStore } from '@netlify/blobs';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { s as site } from './config_DOi6Gzq3.mjs';

const DEFAULT_PRODUCTS = [
  {
    "id": "prod-1",
    "slug": "banc-plat",
    "nom": "Banc de musculation plat",
    "marque": "GymPro",
    "categorieId": "bancs",
    "prixVente": 45e3,
    "prixAchat": 29250,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 12,
    "photo": "/images/banc-plat.jpg",
    "images": [
      "/images/banc-plat.jpg"
    ],
    "description": "Banc plat robuste pour le développé couché, les haltères et les exercices au sol.",
    "caracteristiques": [
      "Structure acier renforcé",
      "Assise rembourrée antidérapante",
      "Charge max : 300 kg"
    ],
    "variants": [
      {
        "id": "var-1-1",
        "productId": "prod-1",
        "nom": "Standard",
        "sku": "BANCPLAT-PRO",
        "codeBarres": "6001002001",
        "prixAchat": 29250,
        "prixVente": 45e3,
        "stock": 17,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-2",
    "slug": "banc-reglable",
    "nom": "Banc de musculation réglable",
    "marque": "KonatéFit",
    "categorieId": "bancs",
    "prixVente": 85e3,
    "prixAchat": 55250,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 12,
    "photo": "/images/banc-reglable.jpg",
    "images": [
      "/images/banc-reglable.jpg"
    ],
    "description": "Banc réglable en plusieurs positions (plat, incliné, dossier droit), solide et stable.",
    "caracteristiques": [
      "Charge maximale : 200 kg",
      "Dossier réglable en 5 positions",
      "Garantie : 1 an"
    ],
    "variants": [
      {
        "id": "var-2-1",
        "productId": "prod-2",
        "nom": "Standard",
        "sku": "BANCREGL-PRO",
        "codeBarres": "6001002002",
        "prixAchat": 55250,
        "prixVente": 85e3,
        "stock": 22,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-3",
    "slug": "barre-ez-curl",
    "nom": "Barre EZ de curl",
    "marque": "GymPro",
    "categorieId": "poids",
    "prixVente": 35e3,
    "prixAchat": 22750,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 6,
    "photo": "/images/barre-ez-curl.jpg",
    "images": [
      "/images/barre-ez-curl.jpg"
    ],
    "description": "Barre coudée pour les curls biceps et les extensions triceps, plus confortable pour les poignets qu'une barre droite.",
    "caracteristiques": [
      "Longueur : environ 120 cm",
      "Compatible disques à trou de 30 mm",
      "Poignées moletées antidérapantes"
    ],
    "variants": [
      {
        "id": "var-3-1",
        "productId": "prod-3",
        "nom": "Standard",
        "sku": "BARREEZC-PRO",
        "codeBarres": "6001002003",
        "prixAchat": 22750,
        "prixVente": 35e3,
        "stock": 27,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-4",
    "slug": "barre-olympique",
    "nom": "Barre olympique 20 kg",
    "marque": "KonatéFit",
    "categorieId": "poids",
    "prixVente": 55e3,
    "prixAchat": 35750,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 6,
    "photo": "/images/barre-olympique.jpg",
    "images": [
      "/images/barre-olympique.jpg"
    ],
    "description": "Barre olympique droite en acier chromé, idéale pour le développé couché, le squat et le soulevé de terre.",
    "caracteristiques": [
      "Longueur : 220 cm",
      "Diamètre de l'axe : 50 mm",
      "Charge max : 300 kg",
      "Garantie : 1 an"
    ],
    "variants": [
      {
        "id": "var-4-1",
        "productId": "prod-4",
        "nom": "Standard",
        "sku": "BARREOLY-PRO",
        "codeBarres": "6001002004",
        "prixAchat": 35750,
        "prixVente": 55e3,
        "stock": 14,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-5",
    "slug": "barre-traction",
    "nom": "Barre de traction murale",
    "marque": "GymPro",
    "categorieId": "poids",
    "prixVente": 18e3,
    "prixAchat": 11700,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 6,
    "photo": "/images/barre-traction.jpg",
    "images": [
      "/images/barre-traction.jpg"
    ],
    "description": "Barre de traction à fixer sur encadrement de porte, idéale pour les tractions et les dips à domicile.",
    "caracteristiques": [
      "Charge max : 120 kg",
      "Longueur réglable : 60–90 cm",
      "Poignées mousse antidérapantes",
      "Sans perçage"
    ],
    "variants": [
      {
        "id": "var-5-1",
        "productId": "prod-5",
        "nom": "Standard",
        "sku": "BARRETRA-PRO",
        "codeBarres": "6001002005",
        "prixAchat": 11700,
        "prixVente": 18e3,
        "stock": 19,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-6",
    "slug": "bcaa",
    "nom": "BCAA 300 g",
    "marque": "KonatéFit",
    "categorieId": "nutrition",
    "prixVente": 18e3,
    "prixAchat": 11700,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 3,
    "photo": "/images/bcaa.jpg",
    "images": [
      "/images/bcaa.jpg"
    ],
    "description": "Acides aminés ramifiés à boire pendant ou après l'entraînement pour soutenir la récupération.",
    "caracteristiques": [
      "Contenance : 300 g",
      "Format poudre à diluer",
      "À utiliser avec un shaker"
    ],
    "variants": [
      {
        "id": "var-6-1",
        "productId": "prod-6",
        "nom": "Standard",
        "sku": "BCAA-PRO",
        "codeBarres": "6001002006",
        "prixAchat": 11700,
        "prixVente": 18e3,
        "stock": 24,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-7",
    "slug": "ceinture-lombaire",
    "nom": "Ceinture lombaire de musculation",
    "marque": "GymPro",
    "categorieId": "accessoires",
    "prixVente": 11e3,
    "prixAchat": 7150,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 3,
    "photo": "/images/ceinture-lombaire.jpg",
    "images": [
      "/images/ceinture-lombaire.jpg"
    ],
    "description": "Ceinture lombaire en néoprène haute densité pour soutenir le dos pendant les exercices lourds. Indispensable pour le squat, le soulevé de terre et le rowing.",
    "caracteristiques": [
      "Néoprène haute densité",
      "Fermeture velcro double",
      "Tailles M, L, XL, XXL",
      "Soutien lombaire renforcé"
    ],
    "variants": [
      {
        "id": "var-7-1",
        "productId": "prod-7",
        "nom": "Standard",
        "sku": "CEINTURE-PRO",
        "codeBarres": "6001002007",
        "prixAchat": 7150,
        "prixVente": 11e3,
        "stock": 29,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-8",
    "slug": "corde-a-sauter",
    "nom": "Corde à sauter",
    "marque": "KonatéFit",
    "categorieId": "accessoires",
    "prixVente": 3e3,
    "prixAchat": 1950,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 3,
    "photo": "/images/corde-a-sauter.jpg",
    "images": [
      "/images/corde-a-sauter.jpg"
    ],
    "description": "Corde à sauter légère et réglable pour l'échauffement et le cardio.",
    "caracteristiques": [
      "Longueur réglable",
      "Poignées antidérapantes"
    ],
    "variants": [
      {
        "id": "var-8-1",
        "productId": "prod-8",
        "nom": "Standard",
        "sku": "CORDEASA-PRO",
        "codeBarres": "6001002008",
        "prixAchat": 1950,
        "prixVente": 3e3,
        "stock": 16,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-9",
    "slug": "creatine",
    "nom": "Créatine Monohydrate 500 g",
    "marque": "GymPro",
    "categorieId": "nutrition",
    "prixVente": 14e3,
    "prixAchat": 9100,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/creatine.jpg",
    "images": [
      "/images/creatine.jpg"
    ],
    "description": "Créatine monohydrate micronisée pure à 99,9%, pour augmenter la force, la puissance et les performances en musculation.",
    "caracteristiques": [
      "Pureté : 99,9%",
      "500 g = 100 portions × 5 g",
      "Sans arômes ni additifs",
      "Dissolution rapide"
    ],
    "variants": [
      {
        "id": "var-9-1",
        "productId": "prod-9",
        "nom": "Standard",
        "sku": "CREATINE-PRO",
        "codeBarres": "6001002009",
        "prixAchat": 9100,
        "prixVente": 14e3,
        "stock": 21,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-10",
    "slug": "disques-20kg",
    "nom": "Set de disques 20 kg",
    "marque": "KonatéFit",
    "categorieId": "poids",
    "prixVente": 4e4,
    "prixAchat": 26e3,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 6,
    "photo": "/images/disques-20kg.jpg",
    "images": [
      "/images/disques-20kg.jpg"
    ],
    "description": "Set de disques de musculation compatibles avec les barres standard.",
    "caracteristiques": [
      "Poids total : 20 kg",
      "Diamètre de l'axe : 28 mm",
      "Matière : fonte"
    ],
    "variants": [
      {
        "id": "var-10-1",
        "productId": "prod-10",
        "nom": "Standard",
        "sku": "DISQUES2-PRO",
        "codeBarres": "6001002010",
        "prixAchat": 26e3,
        "prixVente": 4e4,
        "stock": 26,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-11",
    "slug": "elastiques-resistance",
    "nom": "Set d'élastiques de résistance (5 niveaux)",
    "marque": "GymPro",
    "categorieId": "accessoires",
    "prixVente": 12e3,
    "prixAchat": 7800,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 3,
    "photo": "/images/elastiques-resistance.jpg",
    "images": [
      "/images/elastiques-resistance.jpg"
    ],
    "description": "Lot de 5 bandes élastiques de résistance progressive, pour musculation, stretching et rééducation.",
    "caracteristiques": [
      "5 résistances : 10 à 50 kg",
      "Latex naturel haute durabilité",
      "Sac de rangement inclus"
    ],
    "variants": [
      {
        "id": "var-11-1",
        "productId": "prod-11",
        "nom": "Standard",
        "sku": "ELASTIQU-PRO",
        "codeBarres": "6001002011",
        "prixAchat": 7800,
        "prixVente": 12e3,
        "stock": 13,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-12",
    "slug": "gants-musculation",
    "nom": "Gants de musculation",
    "marque": "KonatéFit",
    "categorieId": "accessoires",
    "prixVente": 8500,
    "prixAchat": 5525,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/gants-musculation.jpg",
    "images": [
      "/images/gants-musculation.jpg"
    ],
    "description": "Gants de musculation en cuir synthétique avec protection de la paume et soutien du poignet. Améliore la prise en main et protège la peau.",
    "caracteristiques": [
      "Cuir synthétique renforcé",
      "Soutien poignet intégré",
      "Tailles S, M, L, XL",
      "Doigts ouverts pour la sensibilité"
    ],
    "variants": [
      {
        "id": "var-12-1",
        "productId": "prod-12",
        "nom": "Standard",
        "sku": "GANTSMUS-PRO",
        "codeBarres": "6001002012",
        "prixAchat": 5525,
        "prixVente": 8500,
        "stock": 18,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-13",
    "slug": "gourde-sport",
    "nom": "Gourde de sport 1 L",
    "marque": "GymPro",
    "categorieId": "accessoires",
    "prixVente": 3500,
    "prixAchat": 2275,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/gourde-sport.jpg",
    "images": [
      "/images/gourde-sport.jpg"
    ],
    "description": "Grande gourde réutilisable avec bouchon anti-fuite pour rester hydraté pendant la séance.",
    "caracteristiques": [
      "Contenance : 1 litre",
      "Plastique sans BPA",
      "Bouchon anti-fuite"
    ],
    "variants": [
      {
        "id": "var-13-1",
        "productId": "prod-13",
        "nom": "Standard",
        "sku": "GOURDESP-PRO",
        "codeBarres": "6001002013",
        "prixAchat": 2275,
        "prixVente": 3500,
        "stock": 23,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-14",
    "slug": "haltere-10kg",
    "nom": "Haltère 10 kg (la paire)",
    "marque": "KonatéFit",
    "categorieId": "musculation",
    "prixVente": 25e3,
    "prixAchat": 16250,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 6,
    "photo": "/images/haltere-10kg.jpg",
    "images": [
      "/images/haltere-10kg.jpg"
    ],
    "description": "Paire d'haltères en fonte avec revêtement antidérapant. Idéale pour la musculation à la maison ou en salle.",
    "caracteristiques": [
      "Poids : 2 × 10 kg",
      "Matière : fonte et caoutchouc",
      "Garantie : 6 mois"
    ],
    "variants": [
      {
        "id": "var-14-1",
        "productId": "prod-14",
        "nom": "Standard",
        "sku": "HALTERE1-PRO",
        "codeBarres": "6001002014",
        "prixAchat": 16250,
        "prixVente": 25e3,
        "stock": 28,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-15",
    "slug": "haltere-5kg",
    "nom": "Haltère 5 kg (la paire)",
    "marque": "GymPro",
    "categorieId": "musculation",
    "prixVente": 14e3,
    "prixAchat": 9100,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 6,
    "photo": "/images/haltere-5kg.jpg",
    "images": [
      "/images/haltere-5kg.jpg"
    ],
    "description": "Paire d'haltères hexagonaux en fonte revêtue de caoutchouc, idéale pour débuter ou pour les exercices d'épaules et de bras.",
    "caracteristiques": [
      "Poids : 2 × 5 kg",
      "Revêtement caoutchouc anti-roulement",
      "Poignée chromée moletée"
    ],
    "variants": [
      {
        "id": "var-15-1",
        "productId": "prod-15",
        "nom": "Standard",
        "sku": "HALTERE5-PRO",
        "codeBarres": "6001002015",
        "prixAchat": 9100,
        "prixVente": 14e3,
        "stock": 15,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-16",
    "slug": "halteres-reglables",
    "nom": "Haltères réglables 2–24 kg (paire)",
    "marque": "KonatéFit",
    "categorieId": "musculation",
    "prixVente": 95e3,
    "prixAchat": 61750,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 6,
    "photo": "/images/halteres-reglables.jpg",
    "images": [
      "/images/halteres-reglables.jpg"
    ],
    "description": "Paire d'haltères réglables par sélection de disques intégrée, de 2 à 24 kg par haltère. Remplace un rack entier d'haltères fixes.",
    "caracteristiques": [
      "2 à 24 kg par haltère en 15 réglages",
      "Sélecteur de poids rotatif",
      "Socle de rangement inclus",
      "Garantie : 2 ans"
    ],
    "variants": [
      {
        "id": "var-16-1",
        "productId": "prod-16",
        "nom": "Standard",
        "sku": "HALTERES-PRO",
        "codeBarres": "6001002016",
        "prixAchat": 61750,
        "prixVente": 95e3,
        "stock": 20,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-17",
    "slug": "kettlebell-16kg",
    "nom": "Kettlebell 16 kg",
    "marque": "GymPro",
    "categorieId": "musculation",
    "prixVente": 3e4,
    "prixAchat": 19500,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 6,
    "photo": "/images/kettlebell-16kg.jpg",
    "images": [
      "/images/kettlebell-16kg.jpg"
    ],
    "description": "Kettlebell en fonte solide, parfait pour les balancés, Turkish get-up et exercices fonctionnels.",
    "caracteristiques": [
      "Poids : 16 kg",
      "Matière : fonte brute",
      "Poignée large antidérapante",
      "Base plate anti-roulement"
    ],
    "variants": [
      {
        "id": "var-17-1",
        "productId": "prod-17",
        "nom": "Standard",
        "sku": "KETTLEBE-PRO",
        "codeBarres": "6001002017",
        "prixAchat": 19500,
        "prixVente": 3e4,
        "stock": 25,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-18",
    "slug": "lat-pulldown",
    "nom": "Poulie haute / tirage vertical",
    "marque": "KonatéFit",
    "categorieId": "machines",
    "prixVente": 3e5,
    "prixAchat": 195e3,
    "disponibilite": "sur-commande",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/lat-pulldown.jpg",
    "images": [
      "/images/lat-pulldown.jpg"
    ],
    "description": "Machine de tirage pour développer le dos et les épaules, avec poulie haute et siège réglable.",
    "caracteristiques": [
      "Barre de tirage large incluse",
      "Cuissardes de maintien réglables",
      "Câble acier gainé"
    ],
    "variants": [
      {
        "id": "var-18-1",
        "productId": "prod-18",
        "nom": "Standard",
        "sku": "LATPULLD-PRO",
        "codeBarres": "6001002018",
        "prixAchat": 195e3,
        "prixVente": 3e5,
        "stock": 3,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-19",
    "slug": "leg-press",
    "nom": "Presse à cuisses (leg press)",
    "marque": "GymPro",
    "categorieId": "machines",
    "prixVente": 42e4,
    "prixAchat": 273e3,
    "disponibilite": "sur-commande",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/leg-press.jpg",
    "images": [
      "/images/leg-press.jpg"
    ],
    "description": "Machine pour travailler cuisses et fessiers en sécurité, avec charge guidée sur disques.",
    "caracteristiques": [
      "Plateau de poussée large antidérapant",
      "Verrous de sécurité réglables",
      "Charge max : 400 kg"
    ],
    "variants": [
      {
        "id": "var-19-1",
        "productId": "prod-19",
        "nom": "Standard",
        "sku": "LEGPRESS-PRO",
        "codeBarres": "6001002019",
        "prixAchat": 273e3,
        "prixVente": 42e4,
        "stock": 3,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-20",
    "slug": "medecine-ball-5kg",
    "nom": "Medicine ball 5 kg",
    "marque": "KonatéFit",
    "categorieId": "accessoires",
    "prixVente": 15e3,
    "prixAchat": 9750,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/medecine-ball-5kg.jpg",
    "images": [
      "/images/medecine-ball-5kg.jpg"
    ],
    "description": "Balle lestée pour les exercices explosifs, le gainage et le travail fonctionnel.",
    "caracteristiques": [
      "Poids : 5 kg",
      "Surface texturée antidérapante",
      "Rebond contrôlé"
    ],
    "variants": [
      {
        "id": "var-20-1",
        "productId": "prod-20",
        "nom": "Standard",
        "sku": "MEDECINE-PRO",
        "codeBarres": "6001002020",
        "prixAchat": 9750,
        "prixVente": 15e3,
        "stock": 22,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-21",
    "slug": "pupitre-biceps",
    "nom": "Pupitre à biceps (preacher curl)",
    "marque": "GymPro",
    "categorieId": "bancs",
    "prixVente": 6e4,
    "prixAchat": 39e3,
    "disponibilite": "sur-commande",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/pupitre-biceps.jpg",
    "images": [
      "/images/pupitre-biceps.jpg"
    ],
    "description": "Pupitre incliné qui isole le biceps pendant les curls, utilisable avec une barre EZ ou des haltères.",
    "caracteristiques": [
      "Appui-bras rembourré",
      "Assise réglable en hauteur",
      "Structure acier"
    ],
    "variants": [
      {
        "id": "var-21-1",
        "productId": "prod-21",
        "nom": "Standard",
        "sku": "PUPITREB-PRO",
        "codeBarres": "6001002021",
        "prixAchat": 39e3,
        "prixVente": 6e4,
        "stock": 3,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-22",
    "slug": "push-up-bars",
    "nom": "Poignées de pompes (push-up bars)",
    "marque": "KonatéFit",
    "categorieId": "accessoires",
    "prixVente": 7e3,
    "prixAchat": 4550,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/push-up-bars.jpg",
    "images": [
      "/images/push-up-bars.jpg"
    ],
    "description": "Poignées surélevées pour des pompes plus profondes et moins de pression sur les poignets.",
    "caracteristiques": [
      "Paire de poignées",
      "Base antidérapante",
      "Poignée mousse confortable"
    ],
    "variants": [
      {
        "id": "var-22-1",
        "productId": "prod-22",
        "nom": "Standard",
        "sku": "PUSHUPBA-PRO",
        "codeBarres": "6001002022",
        "prixAchat": 4550,
        "prixVente": 7e3,
        "stock": 14,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-23",
    "slug": "rack-squat",
    "nom": "Rack squat / Power rack",
    "marque": "GymPro",
    "categorieId": "bancs",
    "prixVente": 18e4,
    "prixAchat": 117e3,
    "disponibilite": "sur-commande",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/rack-squat.jpg",
    "images": [
      "/images/rack-squat.jpg"
    ],
    "description": "Power rack en acier robuste avec barres de sécurité réglables, idéal pour le squat, le développé couché et le rowing barre.",
    "caracteristiques": [
      "Charge max : 500 kg",
      "Hauteur : 210 cm",
      "Barres de sécurité réglables",
      "Compatible barre olympique",
      "Garantie : 2 ans"
    ],
    "variants": [
      {
        "id": "var-23-1",
        "productId": "prod-23",
        "nom": "Standard",
        "sku": "RACKSQUA-PRO",
        "codeBarres": "6001002023",
        "prixAchat": 117e3,
        "prixVente": 18e4,
        "stock": 3,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-24",
    "slug": "rameur",
    "nom": "Rameur à câble",
    "marque": "KonatéFit",
    "categorieId": "cardio",
    "prixVente": 28e4,
    "prixAchat": 182e3,
    "disponibilite": "sur-commande",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/rameur.jpg",
    "images": [
      "/images/rameur.jpg"
    ],
    "description": "Rameur à câble résistance réglable, travaille 86% des muscles du corps. Silencieux et pliable pour un rangement facile à domicile.",
    "caracteristiques": [
      "8 niveaux de résistance",
      "Écran LCD : temps, distance, calories",
      "Pliable pour le rangement",
      "Charge max utilisateur : 120 kg",
      "Garantie : 1 an"
    ],
    "variants": [
      {
        "id": "var-24-1",
        "productId": "prod-24",
        "nom": "Standard",
        "sku": "RAMEUR-PRO",
        "codeBarres": "6001002024",
        "prixAchat": 182e3,
        "prixVente": 28e4,
        "stock": 3,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-25",
    "slug": "roue-abdominaux",
    "nom": "Roue abdominale double",
    "marque": "GymPro",
    "categorieId": "accessoires",
    "prixVente": 6e3,
    "prixAchat": 3900,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/roue-abdominaux.jpg",
    "images": [
      "/images/roue-abdominaux.jpg"
    ],
    "description": "Roue abdominale double roue pour un équilibre parfait. Renforce les abdos, le dos et les épaules.",
    "caracteristiques": [
      "Double roue stable",
      "Poignées mousse antidérapantes",
      "Genouillère incluse"
    ],
    "variants": [
      {
        "id": "var-25-1",
        "productId": "prod-25",
        "nom": "Standard",
        "sku": "ROUEABDO-PRO",
        "codeBarres": "6001002025",
        "prixAchat": 3900,
        "prixVente": 6e3,
        "stock": 29,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-26",
    "slug": "rouleau-massage",
    "nom": "Rouleau de massage (foam roller)",
    "marque": "KonatéFit",
    "categorieId": "accessoires",
    "prixVente": 9e3,
    "prixAchat": 5850,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/rouleau-massage.jpg",
    "images": [
      "/images/rouleau-massage.jpg"
    ],
    "description": "Rouleau de massage en mousse haute densité pour la récupération musculaire, réduction des courbatures et amélioration de la souplesse.",
    "caracteristiques": [
      "Longueur : 45 cm",
      "Diamètre : 15 cm",
      "Mousse haute densité EVA",
      "Surface texturée pour massage en profondeur"
    ],
    "variants": [
      {
        "id": "var-26-1",
        "productId": "prod-26",
        "nom": "Standard",
        "sku": "ROULEAUM-PRO",
        "codeBarres": "6001002026",
        "prixAchat": 5850,
        "prixVente": 9e3,
        "stock": 16,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-27",
    "slug": "sangles-tirage",
    "nom": "Sangles de tirage (lifting straps)",
    "marque": "GymPro",
    "categorieId": "accessoires",
    "prixVente": 4500,
    "prixAchat": 2925,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/sangles-tirage.jpg",
    "images": [
      "/images/sangles-tirage.jpg"
    ],
    "description": "Sangles en coton renforcé qui soulagent la prise sur les tractions, rowing et soulevés de terre.",
    "caracteristiques": [
      "Paire de sangles",
      "Coton renforcé",
      "Boucle ajustable au poignet"
    ],
    "variants": [
      {
        "id": "var-27-1",
        "productId": "prod-27",
        "nom": "Standard",
        "sku": "SANGLEST-PRO",
        "codeBarres": "6001002027",
        "prixAchat": 2925,
        "prixVente": 4500,
        "stock": 21,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-28",
    "slug": "shaker-sport",
    "nom": "Shaker de sport 700 ml",
    "marque": "KonatéFit",
    "categorieId": "accessoires",
    "prixVente": 4500,
    "prixAchat": 2925,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/shaker-sport.jpg",
    "images": [
      "/images/shaker-sport.jpg"
    ],
    "description": "Shaker de sport robuste avec bille de mélange en métal pour une texture lisse. Graduation précise et couvercle étanche.",
    "caracteristiques": [
      "Capacité : 700 ml",
      "Bille de mélange inox incluse",
      "Couvercle étanche",
      "Graduation intégrée",
      "Sans BPA"
    ],
    "variants": [
      {
        "id": "var-28-1",
        "productId": "prod-28",
        "nom": "Standard",
        "sku": "SHAKERSP-PRO",
        "codeBarres": "6001002028",
        "prixAchat": 2925,
        "prixVente": 4500,
        "stock": 26,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-29",
    "slug": "station-musculation",
    "nom": "Station de musculation multifonction",
    "marque": "GymPro",
    "categorieId": "machines",
    "prixVente": 35e4,
    "prixAchat": 227500,
    "disponibilite": "sur-commande",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/station-musculation.jpg",
    "images": [
      "/images/station-musculation.jpg"
    ],
    "description": "Station complète pour travailler tout le corps. Livraison gratuite et conseils de montage sur demande.",
    "caracteristiques": [
      "Dimensions : à confirmer",
      "Poids : à confirmer",
      "Garantie : 1 an"
    ],
    "variants": [
      {
        "id": "var-29-1",
        "productId": "prod-29",
        "nom": "Standard",
        "sku": "STATIONM-PRO",
        "codeBarres": "6001002029",
        "prixAchat": 227500,
        "prixVente": 35e4,
        "stock": 3,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-30",
    "slug": "stepper",
    "nom": "Stepper (mini-escalier)",
    "marque": "KonatéFit",
    "categorieId": "cardio",
    "prixVente": 95e3,
    "prixAchat": 61750,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 3,
    "photo": "/images/stepper.jpg",
    "images": [
      "/images/stepper.jpg"
    ],
    "description": "Stepper compact pour travailler cuisses, fessiers et endurance sans prendre de place.",
    "caracteristiques": [
      "Résistance hydraulique réglable",
      "Compteur de pas et de temps",
      "Pédales larges antidérapantes"
    ],
    "variants": [
      {
        "id": "var-30-1",
        "productId": "prod-30",
        "nom": "Standard",
        "sku": "STEPPER-PRO",
        "codeBarres": "6001002030",
        "prixAchat": 61750,
        "prixVente": 95e3,
        "stock": 18,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-31",
    "slug": "tapis-de-course",
    "nom": "Tapis de course électrique",
    "marque": "GymPro",
    "categorieId": "cardio",
    "prixVente": 45e4,
    "prixAchat": 292500,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 12,
    "photo": "/images/tapis-de-course.jpg",
    "images": [
      "/images/tapis-de-course.jpg"
    ],
    "description": "Tapis de course électrique pliable, avec écran de suivi de la vitesse, du temps et des calories.",
    "caracteristiques": [
      "Vitesse : 1 à 14 km/h",
      "Pliable pour le rangement",
      "Garantie : 1 an"
    ],
    "variants": [
      {
        "id": "var-31-1",
        "productId": "prod-31",
        "nom": "Standard",
        "sku": "TAPISDEC-PRO",
        "codeBarres": "6001002031",
        "prixAchat": 292500,
        "prixVente": 45e4,
        "stock": 23,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-32",
    "slug": "tapis-de-sol",
    "nom": "Tapis de sol (yoga et fitness)",
    "marque": "KonatéFit",
    "categorieId": "accessoires",
    "prixVente": 7500,
    "prixAchat": 4875,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 12,
    "photo": "/images/tapis-de-sol.jpg",
    "images": [
      "/images/tapis-de-sol.jpg"
    ],
    "description": "Tapis de sol épais et antidérapant pour les étirements, le yoga et les exercices au sol.",
    "caracteristiques": [
      "Épaisseur : 10 mm",
      "Dimensions : 180 × 60 cm"
    ],
    "variants": [
      {
        "id": "var-32-1",
        "productId": "prod-32",
        "nom": "Standard",
        "sku": "TAPISDES-PRO",
        "codeBarres": "6001002032",
        "prixAchat": 4875,
        "prixVente": 7500,
        "stock": 28,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-33",
    "slug": "velo-appartement",
    "nom": "Vélo d'appartement droit",
    "marque": "GymPro",
    "categorieId": "cardio",
    "prixVente": 12e4,
    "prixAchat": 78e3,
    "disponibilite": "en-stock",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/velo-appartement.jpg",
    "images": [
      "/images/velo-appartement.jpg"
    ],
    "description": "Vélo d'appartement simple et silencieux pour le cardio quotidien à la maison.",
    "caracteristiques": [
      "Résistance magnétique réglable",
      "Écran : temps, vitesse, distance, calories",
      "Selle réglable"
    ],
    "variants": [
      {
        "id": "var-33-1",
        "productId": "prod-33",
        "nom": "Standard",
        "sku": "VELOAPPA-PRO",
        "codeBarres": "6001002033",
        "prixAchat": 78e3,
        "prixVente": 12e4,
        "stock": 15,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-34",
    "slug": "velo-elliptique",
    "nom": "Vélo elliptique",
    "marque": "KonatéFit",
    "categorieId": "cardio",
    "prixVente": 32e4,
    "prixAchat": 208e3,
    "disponibilite": "sur-commande",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/velo-elliptique.jpg",
    "images": [
      "/images/velo-elliptique.jpg"
    ],
    "description": "Elliptique silencieux avec 16 niveaux de résistance et écran LCD affichant vitesse, distance, calories et fréquence cardiaque.",
    "caracteristiques": [
      "16 niveaux de résistance",
      "Volant d'inertie : 8 kg",
      "Écran LCD multifonctions",
      "Garantie : 1 an"
    ],
    "variants": [
      {
        "id": "var-34-1",
        "productId": "prod-34",
        "nom": "Standard",
        "sku": "VELOELLI-PRO",
        "codeBarres": "6001002034",
        "prixAchat": 208e3,
        "prixVente": 32e4,
        "stock": 3,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-35",
    "slug": "velo-spinning",
    "nom": "Vélo de spinning",
    "marque": "GymPro",
    "categorieId": "cardio",
    "prixVente": 25e4,
    "prixAchat": 162500,
    "disponibilite": "epuise",
    "vedette": false,
    "garantieMois": 12,
    "photo": "/images/velo-spinning.jpg",
    "images": [
      "/images/velo-spinning.jpg"
    ],
    "description": "Vélo d'appartement avec volant d'inertie et résistance réglable.",
    "caracteristiques": [
      "Volant d'inertie : 13 kg",
      "Selle réglable",
      "Garantie : 1 an"
    ],
    "variants": [
      {
        "id": "var-35-1",
        "productId": "prod-35",
        "nom": "Standard",
        "sku": "VELOSPIN-PRO",
        "codeBarres": "6001002035",
        "prixAchat": 162500,
        "prixVente": 25e4,
        "stock": 0,
        "seuilAlerte": 3
      }
    ]
  },
  {
    "id": "prod-36",
    "slug": "whey-proteine",
    "nom": "Whey Protéine 2 kg",
    "marque": "KonatéFit",
    "categorieId": "nutrition",
    "prixVente": 28e3,
    "prixAchat": 18200,
    "disponibilite": "en-stock",
    "vedette": true,
    "garantieMois": 3,
    "photo": "/images/whey-proteine.jpg",
    "images": [
      "/images/whey-proteine.jpg"
    ],
    "description": "Whey protéine concentrée de qualité premium, idéale pour la récupération musculaire après l'entraînement. Disponible en chocolat, vanille et fraise.",
    "caracteristiques": [
      "Protéines : 80 g / 100 g",
      "2 kg = ≈ 66 portions",
      "Faible en glucides",
      "Saveurs : Chocolat, Vanille, Fraise"
    ],
    "variants": [
      {
        "id": "var-36-1",
        "productId": "prod-36",
        "nom": "Standard",
        "sku": "WHEYPROT-PRO",
        "codeBarres": "6001002036",
        "prixAchat": 18200,
        "prixVente": 28e3,
        "stock": 12,
        "seuilAlerte": 3
      }
    ]
  }
];
const DEFAULT_CUSTOMERS = [
  {
    id: "cust-1",
    nom: "Adama Traoré",
    telephone: "22376123456",
    quartier: "ACI 2000",
    pointRepere: "Près de l'Immeuble BMS",
    totalAchats: 77e4,
    createdAt: "2026-09-15T10:00:00Z"
  },
  {
    id: "cust-2",
    nom: "Fatoumata Coulibaly",
    telephone: "22366987654",
    quartier: "Badalabougou",
    pointRepere: "Face au Palais de la Culture",
    totalAchats: 145e3,
    createdAt: "2026-09-20T14:30:00Z"
  },
  {
    id: "cust-3",
    nom: "Bakary Diarra",
    telephone: "22370112233",
    quartier: "Hamdallaye ACI",
    pointRepere: "À côté de la station Shell",
    totalAchats: 25e3,
    createdAt: "2026-09-28T09:15:00Z"
  },
  {
    id: "cust-4",
    nom: "Oumar Sidibé",
    telephone: "22379445566",
    quartier: "Hippodrome",
    pointRepere: "Rue 24, Porte 112",
    totalAchats: 65e4,
    createdAt: "2026-10-01T16:00:00Z"
  }
];
const DEFAULT_SUPPLIERS = [
  {
    id: "sup-1",
    nom: "Sahel Gym Imports SARL",
    telephone: "+223 20 22 33 44",
    email: "contact@sahelgym.ml",
    adresse: "Zone Industrielle Sotuba, Bamako",
    produitsFournis: ["Tapis de course", "Vélos spinning", "Stations musculation"]
  },
  {
    id: "sup-2",
    nom: "Afrique Fitness Equipements",
    telephone: "+223 76 50 40 30",
    email: "commercial@afriquefitness.com",
    adresse: "Quartier du Fleuve, Bamako",
    produitsFournis: ["Haltères", "Disques de fonte", "Bancs"]
  }
];
const DEFAULT_ORDERS = [
  {
    id: "ord-1001",
    numeroFacture: "FACT-2026-001",
    date: "2026-10-02T11:20:00Z",
    customerId: "cust-1",
    nomClient: "Adama Traoré",
    telephoneClient: "22376123456",
    canal: "whatsapp",
    mode: "livraison",
    remise: 0,
    tva: 0,
    sousTotal: 77e4,
    total: 77e4,
    montantPaye: 77e4,
    soldeDu: 0,
    statut: "payee",
    deliveryId: "del-1001",
    notes: "Commande WhatsApp livrée à ACI 2000 avec réfaction Orange Money",
    items: [
      {
        id: "item-1",
        orderId: "ord-1001",
        variantId: "var-3-1",
        produitNom: "Banc de musculation inclinable / déclinable PRO",
        variantNom: "Noir Mat Standard",
        quantite: 1,
        prixVente: 12e4,
        prixAchat: 78e3
      },
      {
        id: "item-2",
        orderId: "ord-1001",
        variantId: "var-4-1",
        produitNom: "Station de musculation complète Multi-Gym 100 kg",
        variantNom: "Station Complète 100kg",
        quantite: 1,
        prixVente: 65e4,
        prixAchat: 42e4,
        numeroSerie: "TITAN-2026-8891"
      }
    ],
    payments: [
      {
        id: "pay-1",
        orderId: "ord-1001",
        mode: "orange_money",
        montant: 77e4,
        date: "2026-10-02T11:25:00Z",
        referenceOm: "OM20261002.9941.A",
        confirme: true,
        notes: "Confirmé sur compte OM boutique"
      }
    ]
  },
  {
    id: "ord-1002",
    numeroFacture: "FACT-2026-002",
    date: "2026-10-03T15:10:00Z",
    customerId: "cust-4",
    nomClient: "Oumar Sidibé",
    telephoneClient: "22379445566",
    canal: "comptoir",
    mode: "livraison",
    remise: 0,
    tva: 0,
    sousTotal: 65e4,
    total: 65e4,
    montantPaye: 3e5,
    soldeDu: 35e4,
    statut: "partiellement_payee",
    deliveryId: "del-1002",
    notes: "Acompte versé au comptoir, solde à la livraison",
    items: [
      {
        id: "item-3",
        orderId: "ord-1002",
        variantId: "var-4-1",
        produitNom: "Station de musculation complète Multi-Gym 100 kg",
        variantNom: "Station Complète 100kg",
        quantite: 1,
        prixVente: 65e4,
        prixAchat: 42e4,
        numeroSerie: "TITAN-2026-9002"
      }
    ],
    payments: [
      {
        id: "pay-2",
        orderId: "ord-1002",
        mode: "especes",
        montant: 3e5,
        date: "2026-10-03T15:10:00Z",
        confirme: true,
        notes: "Acompte espèces comptoir"
      }
    ]
  },
  {
    id: "ord-1003",
    numeroFacture: "FACT-2026-003",
    date: "2026-10-04T09:45:00Z",
    customerId: "cust-2",
    nomClient: "Fatoumata Coulibaly",
    telephoneClient: "22366987654",
    canal: "whatsapp",
    mode: "livraison",
    remise: 5e3,
    tva: 0,
    sousTotal: 145e3,
    total: 14e4,
    montantPaye: 0,
    soldeDu: 14e4,
    statut: "en_attente_paiement",
    deliveryId: "del-1003",
    notes: "Vente WhatsApp en attente de validation Orange Money",
    items: [
      {
        id: "item-4",
        orderId: "ord-1003",
        variantId: "var-2-1",
        produitNom: "Lot de 2 Disques 20 kg (Olympique 50 mm)",
        variantNom: "Lot 2x20kg Fonte",
        quantite: 1,
        prixVente: 65e3,
        prixAchat: 42e3
      },
      {
        id: "item-5",
        orderId: "ord-1003",
        variantId: "var-1-1",
        produitNom: "Haltère 10 kg (la paire)",
        variantNom: "Paire 10 kg",
        quantite: 1,
        prixVente: 25e3,
        prixAchat: 16e3
      },
      {
        id: "item-6",
        orderId: "ord-1003",
        variantId: "var-8-1",
        produitNom: "Tapis de sol antidérapant Fitness 15 mm",
        variantNom: "Bleu Nuit 15mm",
        quantite: 1,
        prixVente: 15e3,
        prixAchat: 8e3
      }
    ],
    payments: []
  }
];
const DEFAULT_DELIVERIES = [
  {
    id: "del-1001",
    orderId: "ord-1001",
    numeroFacture: "FACT-2026-001",
    nomClient: "Adama Traoré",
    telephoneClient: "22376123456",
    adresse: "Rue 14, Immeuble BMS",
    quartier: "ACI 2000",
    pointRepere: "Face à la banque BMS",
    creneau: "14h00 - 17h00",
    dateSouhaitee: "2026-10-02",
    livreur: "Moussa Keïta",
    statut: "livree",
    dateRemise: "2026-10-02T16:10:00Z",
    montantEncaisse: 0,
    coutLivraison: 2500
  },
  {
    id: "del-1002",
    orderId: "ord-1002",
    numeroFacture: "FACT-2026-002",
    nomClient: "Oumar Sidibé",
    telephoneClient: "22379445566",
    adresse: "Rue 24, Porte 112",
    quartier: "Hippodrome",
    pointRepere: "Près du terrain de foot",
    creneau: "10h00 - 13h00",
    dateSouhaitee: "2026-10-04",
    livreur: "Ibrahim Sangaré",
    statut: "en_cours",
    montantEncaisse: 0,
    coutLivraison: 3e3
  },
  {
    id: "del-1003",
    orderId: "ord-1003",
    numeroFacture: "FACT-2026-003",
    nomClient: "Fatoumata Coulibaly",
    telephoneClient: "22366987654",
    adresse: "Avenue du 22 Septembre",
    quartier: "Badalabougou",
    pointRepere: "Face au Palais de la Culture",
    creneau: "15h00 - 18h00",
    dateSouhaitee: "2026-10-05",
    livreur: "À attribuer",
    statut: "a_preparer"
  }
];
const DEFAULT_STOCK_MOVEMENTS = [
  {
    id: "mov-1",
    variantId: "var-1-1",
    produitNom: "Haltère 10 kg (la paire)",
    variantNom: "Paire 10 kg",
    type: "entree",
    quantite: 20,
    date: "2026-09-10T08:00:00Z",
    motif: "Livraison Fournisseur Afrique Fitness",
    utilisateur: "Propriétaire (Admin)"
  },
  {
    id: "mov-2",
    variantId: "var-3-1",
    produitNom: "Banc de musculation inclinable / déclinable PRO",
    variantNom: "Noir Mat Standard",
    type: "vente",
    quantite: 1,
    date: "2026-10-02T11:20:00Z",
    motif: "Vente FACT-2026-001",
    utilisateur: "Propriétaire (Admin)"
  },
  {
    id: "mov-3",
    variantId: "var-4-1",
    produitNom: "Station de musculation complète Multi-Gym 100 kg",
    variantNom: "Station Complète 100kg",
    type: "vente",
    quantite: 1,
    date: "2026-10-02T11:20:00Z",
    motif: "Vente FACT-2026-001",
    utilisateur: "Propriétaire (Admin)"
  }
];
const DEFAULT_AUDIT_LOGS = [
  {
    id: "audit-1",
    action: "CONNEXION_SUCCES",
    details: "Connexion réussie du propriétaire.",
    date: "2026-10-04T08:00:00Z",
    utilisateur: "Propriétaire"
  },
  {
    id: "audit-2",
    action: "VALIDATION_VENTE",
    details: "Vente FACT-2026-001 validée pour un montant de 770 000 FCFA.",
    date: "2026-10-02T11:20:00Z",
    utilisateur: "Propriétaire"
  }
];

const CLES = {
  PRODUCTS: "konate_products_v2",
  ORDERS: "konate_orders_v2",
  DELIVERIES: "konate_deliveries_v2",
  CUSTOMERS: "konate_customers_v2",
  SUPPLIERS: "konate_suppliers_v2",
  STOCK_MOVEMENTS: "konate_stock_movements_v2",
  AUDIT_LOGS: "konate_audit_logs_v2",
  NOTIFS_READ_AT: "konate_notifs_read_at_v2",
  PROFILE: "konate_profil_v2",
  ADMIN_PASSWORD: "konate_admin_pwd_v2",
  EMPLOYE_PASSWORD: "konate_employe_pwd_v2",
  EMPLOYE_PROFILE: "konate_employe_profil_v2",
  EMPLOYEES: "konate_employees_v3",
  EMPLOYEES_PASSWORDS: "konate_employe_pwd_v2_map",
  DEPENSES: "konate_depenses_v2",
  COMMANDES_CLIENTES: "konate_commandes_clientes_v2"
};
const MOT_DE_PASSE_DEFAUT = "Konate2026!Gym";
const MOT_DE_PASSE_EMPLOYE_DEFAUT = "Employe2026!Ks";
const CHEMIN_REPLI = path.join(process.cwd(), ".netlify", "blobs-dev", "konate-data.json");
function storeBlobs() {
  try {
    return getStore({ name: "konate-data", consistency: "strong" });
  } catch {
    return null;
  }
}
function donneesParDefaut() {
  return {
    [CLES.PRODUCTS]: DEFAULT_PRODUCTS,
    [CLES.ORDERS]: DEFAULT_ORDERS,
    [CLES.DELIVERIES]: DEFAULT_DELIVERIES,
    [CLES.CUSTOMERS]: DEFAULT_CUSTOMERS,
    [CLES.SUPPLIERS]: DEFAULT_SUPPLIERS,
    [CLES.STOCK_MOVEMENTS]: DEFAULT_STOCK_MOVEMENTS,
    [CLES.AUDIT_LOGS]: DEFAULT_AUDIT_LOGS,
    [CLES.NOTIFS_READ_AT]: 0,
    [CLES.PROFILE]: {
      nom: "Aliou Konaté",
      role: "Fondateur & Gérant Principal",
      email: "admin@konate-service.ml",
      telephone: site.telephone,
      boutiqueNom: site.nom,
      orangeMoney: site.orangeMoney,
      adresse: site.adresse,
      horaires: site.horaires
    },
    [CLES.EMPLOYEES]: [
      {
        id: "emp-1",
        nom: "Employé de la boutique",
        email: "employe@konate-service.ml",
        actif: true,
        restrictions: ["sauvegarde", "depenses", "profil"]
      }
    ],
    [CLES.EMPLOYEES_PASSWORDS]: { "emp-1": MOT_DE_PASSE_EMPLOYE_DEFAUT },
    [CLES.ADMIN_PASSWORD]: MOT_DE_PASSE_DEFAUT,
    [CLES.DEPENSES]: [],
    [CLES.COMMANDES_CLIENTES]: []
  };
}
async function lireDonnees() {
  const store = storeBlobs();
  if (store) {
    try {
      const brut = await store.get("donnees", { type: "json" });
      if (brut && typeof brut === "object") {
        initialiserVersions(brut);
        return brut;
      }
      const defaut = donneesParDefaut();
      initialiserVersions(defaut);
      await store.setJSON("donnees", defaut);
      return defaut;
    } catch (e) {
      console.error("[server-data] Erreur lecture Blobs, repli fichier :", e);
    }
  }
  try {
    if (fs.existsSync(CHEMIN_REPLI)) {
      const donnees = JSON.parse(fs.readFileSync(CHEMIN_REPLI, "utf-8"));
      initialiserVersions(donnees);
      return donnees;
    }
  } catch (e) {
    console.error("[server-data] Erreur lecture repli fichier :", e);
  }
  return donneesParDefaut();
}
function initialiserVersions(d) {
  if (!d.versions || typeof d.versions !== "object") d.versions = {};
  const ref = d.updatedAt || (/* @__PURE__ */ new Date()).toISOString();
  for (const cle of Object.values(CLES)) {
    if (!d.versions[cle]) d.versions[cle] = ref;
  }
}
async function ecrireDonnees(d, clesModifiees) {
  const maintenant = (/* @__PURE__ */ new Date()).toISOString();
  initialiserVersions(d);
  if (clesModifiees && clesModifiees.length > 0) {
    const actuelles = await lireDonnees();
    for (const cle of Object.values(CLES)) {
      if (!clesModifiees.includes(cle)) {
        d[cle] = actuelles[cle];
        if (d.versions) d.versions[cle] = actuelles.versions?.[cle] ?? actuelles.updatedAt ?? maintenant;
      }
    }
  }
  d.updatedAt = maintenant;
  for (const cle of clesModifiees ?? Object.values(CLES)) {
    if (d.versions) d.versions[cle] = maintenant;
  }
  const store = storeBlobs();
  if (store) {
    await store.setJSON("donnees", d);
    return;
  }
  fs.mkdirSync(path.dirname(CHEMIN_REPLI), { recursive: true });
  fs.writeFileSync(CHEMIN_REPLI, JSON.stringify(d, null, 2), "utf-8");
}
const NOM_COOKIE = "konate_admin_session";
const DUREE_SESSION_MS = 8 * 60 * 60 * 1e3;
function secret() {
  return process.env.ADMIN_SESSION_SECRET || "konate-dev-secret-local";
}
function signer(payload) {
  return crypto.createHmac("sha256", secret()).update(payload).digest("hex");
}
function creerJeton() {
  const expiration = String(Date.now() + DUREE_SESSION_MS);
  return `${expiration}.${signer(expiration)}`;
}
function jetonValide(jeton) {
  if (!jeton) return false;
  const [expiration, signature] = jeton.split(".");
  if (!expiration || !signature) return false;
  const attendu = signer(expiration);
  try {
    if (!crypto.timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(attendu, "hex"))) return false;
  } catch {
    return false;
  }
  return Number(expiration) > Date.now();
}
function roleDepuisJeton(jeton) {
  if (!jeton) return "proprietaire";
  const parts = jeton.split(".");
  return parts.includes("emplo") ? "employe" : "proprietaire";
}
function idEmployeDepuisJeton(jeton) {
  if (!jeton) return null;
  const parts = jeton.split(".");
  const idx = parts.indexOf("emplo");
  if (idx === -1) return null;
  return parts[idx + 1] ?? null;
}
const nomCookieSession = NOM_COOKIE;
function optionsCookie() {
  return {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" || !!process.env.CONTEXT,
    maxAge: DUREE_SESSION_MS / 1e3
  };
}
function jetonDepuisEnTete(request) {
  const brut = request.headers.get("cookie") || "";
  for (const morceau of brut.split(";")) {
    const [k, ...v] = morceau.trim().split("=");
    if (k === NOM_COOKIE) return decodeURIComponent(v.join("="));
  }
  return void 0;
}

export { CLES as C, MOT_DE_PASSE_EMPLOYE_DEFAUT as M, jetonDepuisEnTete as a, MOT_DE_PASSE_DEFAUT as b, creerJeton as c, ecrireDonnees as e, idEmployeDepuisJeton as i, jetonValide as j, lireDonnees as l, nomCookieSession as n, optionsCookie as o, roleDepuisJeton as r };
