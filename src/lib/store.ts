import { site } from '../config';
import type {
  Depense,
  MovementType,
  Product,
  ProductVariant,
  Order,
  OrderItem,
  Delivery,
  Customer,
  Supplier,
  StockMovement,
  AuditLog,
  Payment,
  ReportMetrics,
  DeliveryStatus,
  OrderStatus,
  AppNotification,
  CommandeClient,
  CommandeClientItem,
  EmployeeProfile
} from './types';

/** Clé des données partagées décrivant l'état anti-brute-force du login (écrite par l'API serveur). */
export const CLE_ETAT_BRUTE = 'konate_admin_brute_v1';

// Exporté pour la synchronisation cloud (cloud-sync.ts) : mêmes noms que côté serveur.
export const STORAGE_KEYS = {
  PRODUCTS: 'konate_products_v2',
  ORDERS: 'konate_orders_v2',
  DELIVERIES: 'konate_deliveries_v2',
  CUSTOMERS: 'konate_customers_v2',
  SUPPLIERS: 'konate_suppliers_v2',
  STOCK_MOVEMENTS: 'konate_stock_movements_v2',
  AUDIT_LOGS: 'konate_audit_logs_v2',
  AUTH: 'konate_auth_session_v2',
  NOTIFS_READ_AT: 'konate_notifs_read_at_v2',
  PROFILE: 'konate_profil_v2',
  ADMIN_PASSWORD: 'konate_admin_pwd_v2',
  EMPLOYE_PASSWORD: 'konate_employe_pwd_v2',
  EMPLOYE_PROFILE: 'konate_employe_profil_v2',
  EMPLOYEES: 'konate_employees_v3',
  DEPENSES: 'konate_depenses_v2',
  COMMANDES_CLIENTES: 'konate_commandes_clientes_v2',
  ADMIN_PASSWORD_HISTORY: 'konate_admin_pwd_history_v1',
  EMPLOYEES_PASSWORD_HISTORY: 'konate_employees_pwd_history_v1'
};

// Seed Data Initialization
export const DEFAULT_PRODUCTS: Product[] = [
  {
    "id": "prod-1",
    "slug": "banc-plat",
    "nom": "Banc de musculation plat",
    "marque": "GymPro",
    "categorieId": "bancs",
    "prixVente": 45000,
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
        "prixVente": 45000,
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
    "prixVente": 85000,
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
        "prixVente": 85000,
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
    "prixVente": 35000,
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
        "prixVente": 35000,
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
    "prixVente": 55000,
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
        "prixVente": 55000,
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
    "prixVente": 18000,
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
        "prixVente": 18000,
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
    "prixVente": 18000,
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
        "prixVente": 18000,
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
    "prixVente": 11000,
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
        "prixVente": 11000,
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
    "prixVente": 3000,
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
        "prixVente": 3000,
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
    "prixVente": 14000,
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
        "prixVente": 14000,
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
    "prixVente": 40000,
    "prixAchat": 26000,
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
        "prixAchat": 26000,
        "prixVente": 40000,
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
    "prixVente": 12000,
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
        "prixVente": 12000,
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
    "prixVente": 25000,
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
        "prixVente": 25000,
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
    "prixVente": 14000,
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
        "prixVente": 14000,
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
    "prixVente": 95000,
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
        "prixVente": 95000,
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
    "prixVente": 30000,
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
        "prixVente": 30000,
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
    "prixVente": 300000,
    "prixAchat": 195000,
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
        "prixAchat": 195000,
        "prixVente": 300000,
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
    "prixVente": 420000,
    "prixAchat": 273000,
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
        "prixAchat": 273000,
        "prixVente": 420000,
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
    "prixVente": 15000,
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
        "prixVente": 15000,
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
    "prixVente": 60000,
    "prixAchat": 39000,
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
        "prixAchat": 39000,
        "prixVente": 60000,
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
    "prixVente": 7000,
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
        "prixVente": 7000,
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
    "prixVente": 180000,
    "prixAchat": 117000,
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
        "prixAchat": 117000,
        "prixVente": 180000,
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
    "prixVente": 280000,
    "prixAchat": 182000,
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
        "prixAchat": 182000,
        "prixVente": 280000,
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
    "prixVente": 6000,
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
        "prixVente": 6000,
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
    "prixVente": 9000,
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
        "prixVente": 9000,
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
    "prixVente": 350000,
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
        "prixVente": 350000,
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
    "prixVente": 95000,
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
        "prixVente": 95000,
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
    "prixVente": 450000,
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
        "prixVente": 450000,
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
    "prixVente": 120000,
    "prixAchat": 78000,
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
        "prixAchat": 78000,
        "prixVente": 120000,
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
    "prixVente": 320000,
    "prixAchat": 208000,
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
        "prixAchat": 208000,
        "prixVente": 320000,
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
    "prixVente": 250000,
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
        "prixVente": 250000,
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
    "prixVente": 28000,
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
        "prixVente": 28000,
        "stock": 12,
        "seuilAlerte": 3
      }
    ]
  }
];

export const DEFAULT_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    nom: 'Adama Traoré',
    telephone: '22376123456',
    quartier: 'ACI 2000',
    pointRepere: 'Près de l\'Immeuble BMS',
    totalAchats: 770000,
    createdAt: '2026-09-15T10:00:00Z'
  },
  {
    id: 'cust-2',
    nom: 'Fatoumata Coulibaly',
    telephone: '22366987654',
    quartier: 'Badalabougou',
    pointRepere: 'Face au Palais de la Culture',
    totalAchats: 145000,
    createdAt: '2026-09-20T14:30:00Z'
  },
  {
    id: 'cust-3',
    nom: 'Bakary Diarra',
    telephone: '22370112233',
    quartier: 'Hamdallaye ACI',
    pointRepere: 'À côté de la station Shell',
    totalAchats: 25000,
    createdAt: '2026-09-28T09:15:00Z'
  },
  {
    id: 'cust-4',
    nom: 'Oumar Sidibé',
    telephone: '22379445566',
    quartier: 'Hippodrome',
    pointRepere: 'Rue 24, Porte 112',
    totalAchats: 650000,
    createdAt: '2026-10-01T16:00:00Z'
  }
];

export const DEFAULT_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    nom: 'Sahel Gym Imports SARL',
    telephone: '+223 20 22 33 44',
    email: 'contact@sahelgym.ml',
    adresse: 'Zone Industrielle Sotuba, Bamako',
    produitsFournis: ['Tapis de course', 'Vélos spinning', 'Stations musculation']
  },
  {
    id: 'sup-2',
    nom: 'Afrique Fitness Equipements',
    telephone: '+223 76 50 40 30',
    email: 'commercial@afriquefitness.com',
    adresse: 'Quartier du Fleuve, Bamako',
    produitsFournis: ['Haltères', 'Disques de fonte', 'Bancs']
  }
];

export const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    numeroFacture: 'FACT-2026-001',
    date: '2026-10-02T11:20:00Z',
    customerId: 'cust-1',
    nomClient: 'Adama Traoré',
    telephoneClient: '22376123456',
    canal: 'whatsapp',
    mode: 'livraison',
    remise: 0,
    tva: 0,
    sousTotal: 770000,
    total: 770000,
    montantPaye: 770000,
    soldeDu: 0,
    statut: 'payee',
    deliveryId: 'del-1001',
    notes: 'Commande WhatsApp livrée à ACI 2000 avec réfaction Orange Money',
    items: [
      {
        id: 'item-1',
        orderId: 'ord-1001',
        variantId: 'var-3-1',
        produitNom: 'Banc de musculation inclinable / déclinable PRO',
        variantNom: 'Noir Mat Standard',
        quantite: 1,
        prixVente: 120000,
        prixAchat: 78000
      },
      {
        id: 'item-2',
        orderId: 'ord-1001',
        variantId: 'var-4-1',
        produitNom: 'Station de musculation complète Multi-Gym 100 kg',
        variantNom: 'Station Complète 100kg',
        quantite: 1,
        prixVente: 650000,
        prixAchat: 420000,
        numeroSerie: 'TITAN-2026-8891'
      }
    ],
    payments: [
      {
        id: 'pay-1',
        orderId: 'ord-1001',
        mode: 'orange_money',
        montant: 770000,
        date: '2026-10-02T11:25:00Z',
        referenceOm: 'OM20261002.9941.A',
        confirme: true,
        notes: 'Confirmé sur compte OM boutique'
      }
    ]
  },
  {
    id: 'ord-1002',
    numeroFacture: 'FACT-2026-002',
    date: '2026-10-03T15:10:00Z',
    customerId: 'cust-4',
    nomClient: 'Oumar Sidibé',
    telephoneClient: '22379445566',
    canal: 'comptoir',
    mode: 'livraison',
    remise: 0,
    tva: 0,
    sousTotal: 650000,
    total: 650000,
    montantPaye: 300000,
    soldeDu: 350000,
    statut: 'partiellement_payee',
    deliveryId: 'del-1002',
    notes: 'Acompte versé au comptoir, solde à la livraison',
    items: [
      {
        id: 'item-3',
        orderId: 'ord-1002',
        variantId: 'var-4-1',
        produitNom: 'Station de musculation complète Multi-Gym 100 kg',
        variantNom: 'Station Complète 100kg',
        quantite: 1,
        prixVente: 650000,
        prixAchat: 420000,
        numeroSerie: 'TITAN-2026-9002'
      }
    ],
    payments: [
      {
        id: 'pay-2',
        orderId: 'ord-1002',
        mode: 'especes',
        montant: 300000,
        date: '2026-10-03T15:10:00Z',
        confirme: true,
        notes: 'Acompte espèces comptoir'
      }
    ]
  },
  {
    id: 'ord-1003',
    numeroFacture: 'FACT-2026-003',
    date: '2026-10-04T09:45:00Z',
    customerId: 'cust-2',
    nomClient: 'Fatoumata Coulibaly',
    telephoneClient: '22366987654',
    canal: 'whatsapp',
    mode: 'livraison',
    remise: 5000,
    tva: 0,
    sousTotal: 145000,
    total: 140000,
    montantPaye: 0,
    soldeDu: 140000,
    statut: 'en_attente_paiement',
    deliveryId: 'del-1003',
    notes: 'Vente WhatsApp en attente de validation Orange Money',
    items: [
      {
        id: 'item-4',
        orderId: 'ord-1003',
        variantId: 'var-2-1',
        produitNom: 'Lot de 2 Disques 20 kg (Olympique 50 mm)',
        variantNom: 'Lot 2x20kg Fonte',
        quantite: 1,
        prixVente: 65000,
        prixAchat: 42000
      },
      {
        id: 'item-5',
        orderId: 'ord-1003',
        variantId: 'var-1-1',
        produitNom: 'Haltère 10 kg (la paire)',
        variantNom: 'Paire 10 kg',
        quantite: 1,
        prixVente: 25000,
        prixAchat: 16000
      },
      {
        id: 'item-6',
        orderId: 'ord-1003',
        variantId: 'var-8-1',
        produitNom: 'Tapis de sol antidérapant Fitness 15 mm',
        variantNom: 'Bleu Nuit 15mm',
        quantite: 1,
        prixVente: 15000,
        prixAchat: 8000
      }
    ],
    payments: []
  }
];

export const DEFAULT_DELIVERIES: Delivery[] = [
  {
    id: 'del-1001',
    orderId: 'ord-1001',
    numeroFacture: 'FACT-2026-001',
    nomClient: 'Adama Traoré',
    telephoneClient: '22376123456',
    adresse: 'Rue 14, Immeuble BMS',
    quartier: 'ACI 2000',
    pointRepere: 'Face à la banque BMS',
    creneau: '14h00 - 17h00',
    dateSouhaitee: '2026-10-02',
    livreur: 'Moussa Keïta',
    statut: 'livree',
    dateRemise: '2026-10-02T16:10:00Z',
    montantEncaisse: 0,
    coutLivraison: 2500
  },
  {
    id: 'del-1002',
    orderId: 'ord-1002',
    numeroFacture: 'FACT-2026-002',
    nomClient: 'Oumar Sidibé',
    telephoneClient: '22379445566',
    adresse: 'Rue 24, Porte 112',
    quartier: 'Hippodrome',
    pointRepere: 'Près du terrain de foot',
    creneau: '10h00 - 13h00',
    dateSouhaitee: '2026-10-04',
    livreur: 'Ibrahim Sangaré',
    statut: 'en_cours',
    montantEncaisse: 0,
    coutLivraison: 3000
  },
  {
    id: 'del-1003',
    orderId: 'ord-1003',
    numeroFacture: 'FACT-2026-003',
    nomClient: 'Fatoumata Coulibaly',
    telephoneClient: '22366987654',
    adresse: 'Avenue du 22 Septembre',
    quartier: 'Badalabougou',
    pointRepere: 'Face au Palais de la Culture',
    creneau: '15h00 - 18h00',
    dateSouhaitee: '2026-10-05',
    livreur: 'À attribuer',
    statut: 'a_preparer'
  }
];

export const DEFAULT_STOCK_MOVEMENTS: StockMovement[] = [
  {
    id: 'mov-1',
    variantId: 'var-1-1',
    produitNom: 'Haltère 10 kg (la paire)',
    variantNom: 'Paire 10 kg',
    type: 'entree',
    quantite: 20,
    date: '2026-09-10T08:00:00Z',
    motif: 'Livraison Fournisseur Afrique Fitness',
    utilisateur: 'Propriétaire (Admin)'
  },
  {
    id: 'mov-2',
    variantId: 'var-3-1',
    produitNom: 'Banc de musculation inclinable / déclinable PRO',
    variantNom: 'Noir Mat Standard',
    type: 'vente',
    quantite: 1,
    date: '2026-10-02T11:20:00Z',
    motif: 'Vente FACT-2026-001',
    utilisateur: 'Propriétaire (Admin)'
  },
  {
    id: 'mov-3',
    variantId: 'var-4-1',
    produitNom: 'Station de musculation complète Multi-Gym 100 kg',
    variantNom: 'Station Complète 100kg',
    type: 'vente',
    quantite: 1,
    date: '2026-10-02T11:20:00Z',
    motif: 'Vente FACT-2026-001',
    utilisateur: 'Propriétaire (Admin)'
  }
];

export const DEFAULT_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'audit-1',
    action: 'CONNEXION_SUCCES',
    details: 'Connexion réussie du propriétaire.',
    date: '2026-10-04T08:00:00Z',
    utilisateur: 'Propriétaire'
  },
  {
    id: 'audit-2',
    action: 'VALIDATION_VENTE',
    details: 'Vente FACT-2026-001 validée pour un montant de 770 000 FCFA.',
    date: '2026-10-02T11:20:00Z',
    utilisateur: 'Propriétaire'
  }
];

// Helper Store Class for Browser Environment (100% mémoire + synchro base de données serveur, zéro localStorage métier)
class Store {
  private isBrowser: boolean;
  private memoryStore = new Map<string, string>();
  private hydrating = false;

  constructor() {
    this.isBrowser = typeof window !== 'undefined';
    if (this.isBrowser) {
      // Purge des anciennes données métier éventuellement présentes dans localStorage
      try {
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (k && k.startsWith('konate_') && k !== 'konate_pwa_ios_dismissed') {
            localStorage.removeItem(k);
          }
        }
      } catch { /* localStorage indisponible */ }
    }
  }

  private getItem<T>(key: string, defaultValue: T): T {
    if (!this.isBrowser) return defaultValue;
    try {
      const item = this.memoryStore.get(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  private setItem<T>(key: string, value: T): void {
    if (!this.isBrowser) return;
    try {
      this.memoryStore.set(key, JSON.stringify(value));
      if (!this.hydrating && key !== CLE_ETAT_BRUTE) {
        document.dispatchEvent(new CustomEvent('admin:data-changed'));
      }
    } catch (e) {
      console.error('Store Write Error:', e);
    }
  }

  /** Hydrate le store en mémoire depuis la réponse serveur (/api/admin/data). */
  hydrateFromServer(data: Record<string, unknown>): boolean {
    if (!this.isBrowser || !data) return false;
    let changed = false;
    this.hydrating = true;
    try {
      for (const cle of Object.values(STORAGE_KEYS)) {
        if (!(cle in data)) continue;
        const brut = JSON.stringify(data[cle]);
        if (brut !== this.memoryStore.get(cle)) {
          this.memoryStore.set(cle, brut);
          changed = true;
        }
      }
      if (CLE_ETAT_BRUTE in data) {
        const brut = JSON.stringify(data[CLE_ETAT_BRUTE]);
        if (brut !== this.memoryStore.get(CLE_ETAT_BRUTE)) {
          this.memoryStore.set(CLE_ETAT_BRUTE, brut);
          changed = true;
        }
      }
    } finally {
      this.hydrating = false;
    }
    return changed;
  }

  /** Exporte l'instantané actuel en mémoire pour l'envoi vers le serveur. */
  exportSnapshot(): Record<string, unknown> {
    const snap: Record<string, unknown> = {};
    for (const cle of Object.values(STORAGE_KEYS)) {
      const brut = this.memoryStore.get(cle);
      if (brut !== undefined) {
        try { snap[cle] = JSON.parse(brut); } catch {}
      }
    }
    const bruteRaw = this.memoryStore.get(CLE_ETAT_BRUTE);
    if (bruteRaw !== undefined) {
      try { snap[CLE_ETAT_BRUTE] = JSON.parse(bruteRaw); } catch {}
    }
    return snap;
  }

  /** Lit une valeur brute en mémoire (ex: état anti-brute-force). */
  getRawValue(key: string): string | null {
    return this.memoryStore.get(key) ?? null;
  }

  // Auth Session
  getAuthSession(): { authenticated: boolean; timestamp: number } {
    const session = this.getItem(STORAGE_KEYS.AUTH, { authenticated: false, timestamp: 0 });
    // Expiration automatique : une session admin expire après 8 heures.
    // La durée de vie est bornée même si le marqueur localStorage est altéré manuellement.
    const MAX_SESSION_MS = 8 * 60 * 60 * 1000;
    if (session.authenticated && Date.now() - session.timestamp > MAX_SESSION_MS) {
      return { authenticated: false, timestamp: 0 };
    }
    return session;
  }

  /** Rôle de la session courante : « proprietaire » (défaut) ou « employe ». */
  getAuthRole(): 'proprietaire' | 'employe' {
    return this.getItem('konate_auth_role_v2', 'proprietaire' as const);
  }

  /** Enregistre le rôle (employé ou propriétaire) au moment de la connexion. */
  setAuthRole(role: 'proprietaire' | 'employe'): void {
    this.setItem('konate_auth_role_v2', role);
  }

  setAuthSession(auth: boolean): void {
    if (!auth) {
      this.setItem(STORAGE_KEYS.AUTH, { authenticated: false, timestamp: 0 });
    } else {
      this.setItem(STORAGE_KEYS.AUTH, { authenticated: true, timestamp: Date.now() });
    }
    this.addAuditLog('AUTHENTIFICATION', auth ? 'Connexion administrateur réussie' : 'Déconnexion session');
  }

  // Paramètres administrateur (profil, mot de passe)
  getAdminProfile(): {
    nom: string; role: string; email: string; telephone: string;
    boutiqueNom: string; orangeMoney: string; adresse: string; horaires: string;
  } {
    return this.getItem(STORAGE_KEYS.PROFILE, {
      nom: 'Aliou Konaté',
      role: 'Fondateur & Gérant Principal',
      email: 'admin@konate-service.ml',
      telephone: site.telephone,
      boutiqueNom: site.nom,
      orangeMoney: site.orangeMoney,
      adresse: site.adresse,
      horaires: site.horaires
    });
  }

  saveAdminProfile(p: Partial<ReturnType<Store['getAdminProfile']>>): void {
    const merged = { ...this.getAdminProfile(), ...p };
    this.setItem(STORAGE_KEYS.PROFILE, merged);
    this.addAuditLog('MISE_A_JOUR_PROFIL', 'Paramètres du profil administrateur et coordonnées boutique mis à jour.');
  }

  getAdminPassword(): string {
    return this.getItem(STORAGE_KEYS.ADMIN_PASSWORD, 'Konate2026!Gym');
  }

  // ─── Gestion Multi-Employés ───

  /** Retourne la liste complète des employés (migre l'ancien profil unique si besoin). */
  getEmployees(): EmployeeProfile[] {
    const list = this.getItem<EmployeeProfile[] | null>(STORAGE_KEYS.EMPLOYEES, null);
    if (list !== null) return list;
    // Migration : ancien profil unique → liste
    const ancien = this.getItem(STORAGE_KEYS.EMPLOYE_PROFILE, null) as EmployeeProfile | null;
    if (ancien && ancien.email) {
      const migrated: EmployeeProfile[] = [{
        id: 'emp-1',
        nom: ancien.nom || 'Employé de la boutique',
        email: ancien.email || 'employe@konate-service.ml',
        actif: ancien.actif !== false,
        restrictions: ancien.restrictions ?? ['sauvegarde', 'depenses', 'profil']
      }];
      this.setItem(STORAGE_KEYS.EMPLOYEES, migrated);
      return migrated;
    }
    return [];
  }

  saveEmployees(employees: EmployeeProfile[]): void {
    this.setItem(STORAGE_KEYS.EMPLOYEES, employees);
  }

  addEmployee(emp: Omit<EmployeeProfile, 'id'>): EmployeeProfile {
    const list = this.getEmployees();
    const newEmp: EmployeeProfile = { ...emp, id: 'emp-' + Date.now() };
    list.push(newEmp);
    this.saveEmployees(list);
    this.addAuditLog('CREATION_EMPLOYE', `Compte employé « ${emp.nom} » (${emp.email}) créé.`);
    return newEmp;
  }

  updateEmployee(id: string, updates: Partial<Omit<EmployeeProfile, 'id'>>): void {
    const list = this.getEmployees();
    const idx = list.findIndex((e) => e.id === id);
    if (idx === -1) return;
    list[idx] = { ...list[idx], ...updates };
    this.saveEmployees(list);
    this.addAuditLog('MISE_A_JOUR_EMPLOYE', `Compte employé « ${list[idx].nom} » mis à jour.`);
  }

  deleteEmployee(id: string): void {
    const list = this.getEmployees();
    const emp = list.find((e) => e.id === id);
    const filtered = list.filter((e) => e.id !== id);
    this.saveEmployees(filtered);
    if (emp) this.addAuditLog('SUPPRESSION_EMPLOYE', `Compte employé « ${emp.nom} » supprimé.`);
  }

  /** Retourne les mots de passe de tous les employés (map id → pwd). */
  getEmployeePasswords(): Record<string, string> {
    return this.getItem<Record<string, string>>(STORAGE_KEYS.EMPLOYE_PASSWORD + '_map', {});
  }

  getEmployeePasswordHistory(empId: string): string[] {
    const map = this.getItem<Record<string, string[]>>(STORAGE_KEYS.EMPLOYEES_PASSWORD_HISTORY, {});
    return map[empId] ?? [];
  }

  addEmployeePasswordHistory(empId: string, pwd: string): void {
    const map = this.getItem<Record<string, string[]>>(STORAGE_KEYS.EMPLOYEES_PASSWORD_HISTORY, {});
    const list = map[empId] ?? [];
    const clean = list.filter((p) => p !== pwd);
    map[empId] = [pwd, ...clean].slice(0, 5);
    this.setItem(STORAGE_KEYS.EMPLOYEES_PASSWORD_HISTORY, map);
  }

  isPasswordInEmployeeHistory(empId: string, pwd: string): boolean {
    const current = this.getEmployeePasswordById(empId);
    if (current && (current === pwd || current.endsWith(pwd))) return true;
    const history = this.getEmployeePasswordHistory(empId);
    return history.some((p) => p === pwd);
  }

  setEmployeePassword(id: string, pwd: string): void {
    this.addEmployeePasswordHistory(id, pwd);
    const map = this.getEmployeePasswords();
    map[id] = pwd;
    this.setItem(STORAGE_KEYS.EMPLOYE_PASSWORD + '_map', map);
    this.addAuditLog('MOT_DE_PASSE_EMPLOYE', `Mot de passe de l'employé modifié.`);
  }

  getEmployeePasswordById(id: string): string {
    const map = this.getEmployeePasswords();
    // Fallback sur l'ancien mot de passe unique pour la migration
    return map[id] || this.getItem(STORAGE_KEYS.EMPLOYE_PASSWORD, 'Employe2026!Ks');
  }

  getEmployeeRestrictions(): string[] {
    // Retourne les restrictions de l'employé courant (via auth session)
    const role = this.getAuthRole();
    if (role !== 'employe') return [];
    const empId = this.getItem<string | null>('konate_current_emp_id', null);
    if (empId) {
      const emp = this.getEmployees().find((e) => e.id === empId);
      return emp?.restrictions ?? ['sauvegarde', 'depenses', 'profil'];
    }
    // Fallback liste
    const employees = this.getEmployees();
    return employees[0]?.restrictions ?? ['sauvegarde', 'depenses', 'profil'];
  }

  // Compat legacy (utilisé dans AdminLayout)
  getEmployeeProfile(): EmployeeProfile {
    const employees = this.getEmployees();
    return employees[0] ?? {
      id: 'emp-default',
      nom: 'Employé de la boutique',
      email: 'employe@konate-service.ml',
      actif: true,
      restrictions: ['sauvegarde', 'depenses', 'profil']
    };
  }

  saveEmployeeProfile(p: Partial<EmployeeProfile>): void {
    const emp = this.getEmployeeProfile();
    this.updateEmployee(emp.id, p);
  }


  // ─── Dépenses fournisseurs & marge réelle ───
  getDepenses(): Depense[] {
    return this.getItem(STORAGE_KEYS.DEPENSES, [
      { id: 'dep-1', libelle: "Réapprovisionnement haltères & disques", fournisseur: 'GymPro Import Chine', categorie: 'reappro', montant: 420000, date: '2026-10-01', notes: 'Lot de 20 haltères + 10 paires de disques' },
      { id: 'dep-2', libelle: "Transport conteneur Bamako", fournisseur: 'SOCOMA Logistique', categorie: 'logistique', montant: 85000, date: '2026-10-02', notes: 'Fret + dédouanement' },
      { id: 'dep-3', libelle: "Loyer boutique Hamdallaye", fournisseur: 'Propriétaire ACI', categorie: 'loyer', montant: 150000, date: '2026-10-03', notes: "Octobre 2026" }
    ]);
  }

  saveDepenses(d: Depense[]): void {
    this.setItem(STORAGE_KEYS.DEPENSES, d);
    this.addAuditLog('MAJ_DEPENSES', `Liste des dépenses fournisseurs mise à jour (${d.length} entrées).`);
    // Synchroniser avec le serveur
    if (this.isBrowser) {
      fetch('/api/admin/depense', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(d),
      }).catch((err) => console.warn('[store] Sync dépenses serveur échouée:', err));
    }
  }

  addDepense(d: Omit<Depense, 'id'>): Depense {
    const item: Depense = { ...d, id: 'dep-' + Date.now() };
    const list = this.getDepenses();
    list.unshift(item);
    this.saveDepenses(list);
    this.addAuditLog('CREATION_DEPENSE', `Dépense « ${d.libelle} » (${d.montant.toLocaleString('fr-FR')} FCFA — ${d.fournisseur}) enregistrée.`);
    return item;
  }

  deleteDepense(id: string): boolean {
    const list = this.getDepenses();
    const dep = list.find((x) => x.id === id);
    if (!dep) return false;
    this.setItem(STORAGE_KEYS.DEPENSES, list.filter((x) => x.id !== id));
    this.addAuditLog('SUPPRESSION_DEPENSE', `Dépense « ${dep.libelle} » (${dep.montant.toLocaleString('fr-FR')} FCFA) supprimée.`);
    return true;
  }

  getAdminPasswordHistory(): string[] {
    return this.getItem<string[]>(STORAGE_KEYS.ADMIN_PASSWORD_HISTORY, []);
  }

  addAdminPasswordHistory(pwd: string): void {
    const list = this.getAdminPasswordHistory();
    const clean = list.filter((p) => p !== pwd);
    this.setItem(STORAGE_KEYS.ADMIN_PASSWORD_HISTORY, [pwd, ...clean].slice(0, 5));
  }

  isPasswordInAdminHistory(pwd: string): boolean {
    const current = this.getAdminPassword();
    if (current && (current === pwd || current.endsWith(pwd))) return true;
    const history = this.getAdminPasswordHistory();
    return history.some((p) => p === pwd);
  }

  setAdminPassword(pwd: string): void {
    this.addAdminPasswordHistory(pwd);
    this.setItem(STORAGE_KEYS.ADMIN_PASSWORD, pwd);
    this.addAuditLog('SECURITE_MDP', "Mot de passe administrateur modifié depuis la page profil.");
  }

  // Products & Variants
  getProducts(): Product[] {
    const list = this.getItem(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
    if (!Array.isArray(list)) return DEFAULT_PRODUCTS;

    // Dédoublonnage automatique par id, nom normalisé et élimination des slugs obsolètes
    const vusId = new Set<string>();
    const vusNom = new Set<string>();
    const dedupliques: Product[] = [];
    let mod = false;

    for (const p of list) {
      if (!p) continue;
      if (p.slug === 'banc-de-musculation-plat' || p.slug === 'whey-proteine-2-kg') {
        mod = true;
        continue;
      }
      const nomNorm = (p.nom || '').trim().toLowerCase();
      if (vusId.has(p.id) || (nomNorm && vusNom.has(nomNorm))) {
        mod = true;
        continue;
      }
      vusId.add(p.id);
      if (nomNorm) vusNom.add(nomNorm);
      dedupliques.push(p);
    }

    if (dedupliques.length < DEFAULT_PRODUCTS.length) {
      const slugs = new Set(dedupliques.map((p) => p.slug).filter(Boolean));
      for (const pdef of DEFAULT_PRODUCTS) {
        const nomNorm = pdef.nom.trim().toLowerCase();
        if (!vusId.has(pdef.id) && !vusNom.has(nomNorm) && !slugs.has(pdef.slug)) {
          dedupliques.push(pdef);
          vusId.add(pdef.id);
          vusNom.add(nomNorm);
          slugs.add(pdef.slug);
          mod = true;
        }
      }
    }

    if (mod || dedupliques.length !== list.length) {
      this.saveProducts(dedupliques);
    }
    return dedupliques;
  }

  saveProducts(products: Product[]): void {
    this.setItem(STORAGE_KEYS.PRODUCTS, products);
    // Synchroniser avec le serveur pour que le site public reflète les changements
    if (this.isBrowser) {
      fetch('/api/admin/catalogue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(products),
      }).catch((err) => console.warn('[store] Sync catalogue serveur échouée:', err));
    }
  }

  getProductBySlug(slug: string): Product | undefined {
    return this.getProducts().find((p) => p.slug === slug);
  }

  // Orders
  getOrders(): Order[] {
    return this.getItem(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
  }

  saveOrders(orders: Order[]): void {
    this.setItem(STORAGE_KEYS.ORDERS, orders);
  }

  // Deliveries
  getDeliveries(): Delivery[] {
    return this.getItem(STORAGE_KEYS.DELIVERIES, DEFAULT_DELIVERIES);
  }

  saveDeliveries(deliveries: Delivery[]): void {
    this.setItem(STORAGE_KEYS.DELIVERIES, deliveries);
  }

  // Customers
  getCustomers(): Customer[] {
    return this.getItem(STORAGE_KEYS.CUSTOMERS, DEFAULT_CUSTOMERS);
  }

  saveCustomers(customers: Customer[]): void {
    this.setItem(STORAGE_KEYS.CUSTOMERS, customers);
  }

  // Suppliers
  getSuppliers(): Supplier[] {
    return this.getItem(STORAGE_KEYS.SUPPLIERS, DEFAULT_SUPPLIERS);
  }

  saveSuppliers(suppliers: Supplier[]): void {
    this.setItem(STORAGE_KEYS.SUPPLIERS, suppliers);
  }

  // Stock Movements
  getStockMovements(): StockMovement[] {
    return this.getItem(STORAGE_KEYS.STOCK_MOVEMENTS, DEFAULT_STOCK_MOVEMENTS);
  }

  // Audit Logs
  getAuditLogs(): AuditLog[] {
    return this.getItem(STORAGE_KEYS.AUDIT_LOGS, DEFAULT_AUDIT_LOGS);
  }

  addAuditLog(action: string, details: string): void {
    const logs = this.getAuditLogs();
    const newLog: AuditLog = {
      id: `audit-${Date.now()}`,
      action,
      details,
      date: new Date().toISOString(),
      utilisateur: 'Propriétaire (Admin)'
    };
    logs.unshift(newLog);
    this.setItem(STORAGE_KEYS.AUDIT_LOGS, logs.slice(0, 200));
  }

  // Create Order (Transactional Stock Control)
  createOrder(orderData: Omit<Order, 'id' | 'numeroFacture' | 'date'>): { success: boolean; order?: Order; error?: string } {
    const products = this.getProducts();

    // 1. Verify stock for all items
    for (const item of orderData.items) {
      let foundVariant: ProductVariant | undefined;
      for (const prod of products) {
        foundVariant = prod.variants.find((v) => v.id === item.variantId);
        if (foundVariant) break;
      }

      if (!foundVariant) {
        return { success: false, error: `Variante introuvable (${item.produitNom})` };
      }

      if (foundVariant.stock < item.quantite) {
        return {
          success: false,
          error: `Stock insuffisant pour "${item.produitNom}". Stock disponible: ${foundVariant.stock}, demandé: ${item.quantite}`
        };
      }
    }

    // 2. Decrement Stock & Record Movements
    const movements = this.getStockMovements();
    const now = new Date().toISOString();
    const numSeq = this.getOrders().length + 1;
    const numFacture = `FACT-2026-${String(numSeq).padStart(3, '0')}`;
    const orderId = `ord-${Date.now()}`;

    for (const item of orderData.items) {
      for (const prod of products) {
        const variant = prod.variants.find((v) => v.id === item.variantId);
        if (variant) {
          variant.stock -= item.quantite;
          if (variant.stock <= 0) {
            prod.disponibilite = 'epuise';
          }
          movements.unshift({
            id: `mov-${Date.now()}-${variant.id}`,
            variantId: variant.id,
            produitNom: item.produitNom,
            variantNom: item.variantNom,
            type: 'vente',
            quantite: item.quantite,
            date: now,
            motif: `Vente ${numFacture}`,
            utilisateur: 'Propriétaire (Admin)'
          });
        }
      }
    }

    this.saveProducts(products);
    this.setItem(STORAGE_KEYS.STOCK_MOVEMENTS, movements);

    // 3. Create Delivery if required
    let deliveryId: string | undefined;
    if (orderData.mode === 'livraison') {
      const deliveries = this.getDeliveries();
      deliveryId = `del-${Date.now()}`;
      const newDelivery: Delivery = {
        id: deliveryId,
        orderId,
        numeroFacture: numFacture,
        nomClient: orderData.nomClient,
        telephoneClient: orderData.telephoneClient,
        adresse: orderData.notes || 'Adresse à confirmer',
        quartier: 'Bamako',
        pointRepere: 'Point de repère client',
        creneau: '09h00 - 18h00',
        dateSouhaitee: now.split('T')[0],
        livreur: 'À attribuer',
        statut: 'a_preparer'
      };
      deliveries.unshift(newDelivery);
      this.saveDeliveries(deliveries);
    }

    // 4. Create & Save Order
    const newOrder: Order = {
      ...orderData,
      id: orderId,
      numeroFacture: numFacture,
      date: now,
      deliveryId
    };

    const orders = this.getOrders();
    orders.unshift(newOrder);
    this.saveOrders(orders);

    // 5. Customer Record Update
    const customers = this.getCustomers();
    let customer = customers.find((c) => c.telephone === orderData.telephoneClient);
    if (!customer && orderData.nomClient) {
      customer = {
        id: `cust-${Date.now()}`,
        nom: orderData.nomClient,
        telephone: orderData.telephoneClient,
        quartier: 'Bamako',
        pointRepere: '',
        totalAchats: newOrder.total,
        createdAt: now
      };
      customers.unshift(customer);
    } else if (customer) {
      customer.totalAchats += newOrder.total;
    }
    this.saveCustomers(customers);

    this.addAuditLog('CREATION_VENTE', `Vente ${numFacture} créée (${newOrder.total} FCFA, canal: ${newOrder.canal})`);

    return { success: true, order: newOrder };
  }

  // Confirm Orange Money / Record Balance Payment
  addPaymentToOrder(orderId: string, payment: Omit<Payment, 'id' | 'orderId'>): boolean {
    const orders = this.getOrders();
    const order = orders.find((o) => o.id === orderId);
    if (!order) return false;

    // Check unique Orange Money ref
    if (payment.referenceOm) {
      const exists = orders.some((o) => o.payments.some((p) => p.referenceOm === payment.referenceOm));
      if (exists) {
        alert(`Attention: La référence Orange Money "${payment.referenceOm}" a déjà été utilisée pour une autre vente!`);
        return false;
      }
    }

    const newPayment: Payment = {
      ...payment,
      id: `pay-${Date.now()}`,
      orderId
    };

    order.payments.push(newPayment);
    order.montantPaye = order.payments.reduce((acc, p) => (p.confirme ? acc + p.montant : acc), 0);
    order.soldeDu = Math.max(0, order.total - order.montantPaye);

    if (order.soldeDu === 0) {
      order.statut = 'payee';
    } else if (order.montantPaye > 0) {
      order.statut = 'partiellement_payee';
    }

    this.saveOrders(orders);
    this.addAuditLog('PAIEMENT_ENREGISTRE', `Paiement ${payment.montant} FCFA (${payment.mode}) enregistré sur vente ${order.numeroFacture}`);
    return true;
  }

  // Mouvement de stock manuel (entrée / sortie / ajustement) avec traçabilité audit
  addManualStockMovement(opts: {
    variantId: string;
    type: 'entree' | 'casse' | 'correction';
    quantite: number;
    motif: string;
    nouveauStock?: number;
  }): { success: boolean; error?: string; stock?: number } {
    const products = this.getProducts();
    let target: { prod: Product; v: ProductVariant } | undefined;
    for (const p of products) {
      const v = p.variants.find((x) => x.id === opts.variantId);
      if (v) { target = { prod: p, v }; break; }
    }
    if (!target) return { success: false, error: 'Variante introuvable.' };
    const { prod, v } = target;

    const qte = Math.abs(Math.floor(opts.quantite || 0));
    const avant = v.stock;
    let apres = avant;

    if (opts.type === 'entree') {
      if (qte <= 0) return { success: false, error: 'La quantité doit être supérieure à 0.' };
      apres = avant + qte;
    } else if (opts.type === 'casse') {
      if (qte <= 0) return { success: false, error: 'La quantité doit être supérieure à 0.' };
      if (qte > avant) return { success: false, error: `Stock insuffisant (${avant} restant(s)).` };
      apres = avant - qte;
    } else {
      // Ajustement d'inventaire : peu importe le champ quantité
      const ns = Number(opts.nouveauStock);
      if (ns == null || Number.isNaN(ns) || ns < 0) return { success: false, error: "Nouveau stock invalide (entier ≥ 0)." };
      apres = Math.floor(ns);
    }

    v.stock = apres;
    this.saveProducts(products);
    const movements = this.getStockMovements();
    movements.unshift({
      id: `mov-${Date.now()}-${v.id}`,
      variantId: v.id,
      produitNom: prod.nom,
      variantNom: v.nom,
      type: opts.type === 'entree' ? 'entree' : opts.type,
      quantite: opts.type === 'correction' ? Math.abs(apres - avant) : qte,
      date: new Date().toISOString(),
      motif: `[${opts.type === 'entree' ? 'ENTRÉE' : opts.type === 'casse' ? 'CASSE' : 'AJUSTEMENT'}] ${opts.motif} ${apres > avant ? "(stock +" : apres < avant ? "(stock −" : "(stock ="} ${Math.abs(apres - avant)} : ${avant} → ${apres})`.replace(/\s+/g, ' '),
      utilisateur: 'Propriétaire (Admin)'
    });
    this.setItem(STORAGE_KEYS.STOCK_MOVEMENTS, movements);

    const label = opts.type === 'entree' ? 'ENTRÉE' : opts.type === 'casse' ? 'CASSE' : 'AJUSTEMENT';
    this.addAuditLog('MOUVEMENT_STOCK', `${label} de stock — ${prod.nom} (${v.nom}) : ${avant} → ${apres} unité(s). Motif : ${opts.motif}`);

    return { success: true, stock: apres };
  }

  // Update Delivery Status & Driver
  updateDelivery(deliveryId: string, updates: Partial<Delivery>): boolean {
    const deliveries = this.getDeliveries();
    const del = deliveries.find((d) => d.id === deliveryId);
    if (!del) return false;

    Object.assign(del, updates);
    this.saveDeliveries(deliveries);

    this.addAuditLog('MAJ_LIVRAISON', `Livraison ${del.numeroFacture} mise à jour (statut: ${del.statut}, livreur: ${del.livreur})`);
    return true;
  }

  // Cancel / Return Order
  cancelOrder(orderId: string, restock: boolean, motif: string): boolean {
    const orders = this.getOrders();
    const order = orders.find((o) => o.id === orderId);
    if (!order || order.statut === 'annulee') return false;

    order.statut = 'annulee';
    this.saveOrders(orders);

    if (restock) {
      const products = this.getProducts();
      const movements = this.getStockMovements();
      const now = new Date().toISOString();

      for (const item of order.items) {
        for (const prod of products) {
          const variant = prod.variants.find((v) => v.id === item.variantId);
          if (variant) {
            variant.stock += item.quantite;
            prod.disponibilite = 'en-stock';
            movements.unshift({
              id: `mov-${Date.now()}-${variant.id}`,
              variantId: variant.id,
              produitNom: item.produitNom,
              variantNom: item.variantNom,
              type: 'retour',
              quantite: item.quantite,
              date: now,
              motif: `Annulation Vente ${order.numeroFacture}: ${motif}`,
              utilisateur: 'Propriétaire (Admin)'
            });
          }
        }
      }
      this.saveProducts(products);
      this.setItem(STORAGE_KEYS.STOCK_MOVEMENTS, movements);
    }

    this.addAuditLog('ANNULATION_VENTE', `Vente ${order.numeroFacture} annulée (Motif: ${motif}, Remise en stock: ${restock ? 'Oui' : 'Non'})`);
    return true;
  }

  // ─── Réception de commandes clientes (WhatsApp / téléphone / boutique) ───
  // Une commande reçue n'a AUCUN effet sur le stock ni sur le Kanban : ces effets
  // ne surviennent qu'à la confirmation (confirmCommandeCliente → createOrder).
  getCommandesClientes(): CommandeClient[] {
    return this.getItem(STORAGE_KEYS.COMMANDES_CLIENTES, []);
  }

  addCommandeCliente(data: {
    nomClient: string;
    telephoneClient: string;
    quartier?: string;
    canal: CommandeClient['canal'];
    mode: CommandeClient['mode'];
    items: CommandeClientItem[];
    notes?: string;
  }): { success: boolean; commande?: CommandeClient; error?: string } {
    const nom = (data.nomClient || '').trim();
    const tel = (data.telephoneClient || '').trim();
    if (!nom) return { success: false, error: 'Le nom du client est obligatoire.' };
    if (!tel) return { success: false, error: 'Le numéro WhatsApp / téléphone est obligatoire.' };
    if (!Array.isArray(data.items) || data.items.length === 0) {
      return { success: false, error: 'Ajoutez au moins un article à la commande.' };
    }

    // Résolution depuis le catalogue réel : pas de données fabriquées par le formulaire
    const products = this.getProducts();
    const items: CommandeClientItem[] = [];
    for (const it of data.items) {
      let prod: Product | undefined;
      let variant: ProductVariant | undefined;
      for (const p of products) {
        const v = p.variants.find((x) => x.id === it.variantId);
        if (v) { prod = p; variant = v; break; }
      }
      if (!prod || !variant) {
        return { success: false, error: 'Un article de la commande est introuvable dans le catalogue.' };
      }
      const qte = Math.abs(Math.floor(Number(it.quantite) || 0));
      if (qte <= 0) return { success: false, error: `Quantité invalide pour « ${prod.nom} ».` };
      items.push({
        variantId: variant.id,
        produitNom: prod.nom,
        variantNom: variant.nom,
        quantite: qte,
        prixVente: variant.prixVente,
        prixAchat: variant.prixAchat
      });
    }

    const commande: CommandeClient = {
      id: `cc-${Date.now()}`,
      date: new Date().toISOString(),
      nomClient: nom,
      telephoneClient: tel,
      quartier: (data.quartier || '').trim() || undefined,
      canal: data.canal,
      mode: data.mode,
      items,
      notes: (data.notes || '').trim() || undefined,
      statut: 'recue'
    };

    const list = this.getCommandesClientes();
    list.unshift(commande);
    this.setItem(STORAGE_KEYS.COMMANDES_CLIENTES, list);

    const total = items.reduce((a, it) => a + it.prixVente * it.quantite, 0);
    this.addAuditLog(
      'COMMANDE_CLIENT_RECUE',
      `Commande cliente reçue de ${nom} (${tel}) : ${items.length} article(s), total ${total.toLocaleString('fr-FR')} FCFA, ${data.mode === 'livraison' ? 'livraison' : 'retrait comptoir'}. En attente de confirmation.`
    );

    return { success: true, commande };
  }

  confirmCommandeCliente(id: string): { success: boolean; order?: Order; error?: string } {
    const list = this.getCommandesClientes();
    const cc = list.find((c) => c.id === id);
    if (!cc) return { success: false, error: 'Commande cliente introuvable.' };
    if (cc.statut !== 'recue') return { success: false, error: 'Cette commande a déjà été traitée.' };

    const sousTotal = cc.items.reduce((a, it) => a + it.prixVente * it.quantite, 0);
    const orderItems: OrderItem[] = cc.items.map((it, i) => ({
      id: `item-${Date.now()}-${i}`,
      orderId: '',
      variantId: it.variantId,
      produitNom: it.produitNom,
      variantNom: it.variantNom,
      quantite: it.quantite,
      prixVente: it.prixVente,
      prixAchat: it.prixAchat
    }));

    // createOrder vérifie le stock, déduit les quantités, trace les mouvements « vente »,
    // crée la livraison au Kanban (si mode livraison) et met à jour la fiche client.
    const notesLivraison = [cc.quartier ? `Quartier : ${cc.quartier}` : null, cc.notes]
      .filter(Boolean)
      .join(' — ') || undefined;

    const res = this.createOrder({
      nomClient: cc.nomClient,
      telephoneClient: cc.telephoneClient,
      // Canal de la vente : une demande reçue sur place (boutique) reste un comptoir,
      // les demandes à distance (WhatsApp / téléphone) sont des ventes WhatsApp.
      canal: cc.canal === 'boutique' ? 'comptoir' : 'whatsapp',
      mode: cc.mode,
      remise: 0,
      tva: 0,
      sousTotal,
      total: sousTotal,
      montantPaye: 0,
      soldeDu: sousTotal,
      statut: 'en_attente_paiement',
      items: orderItems,
      payments: [],
      notes: notesLivraison
    });

    if (!res.success || !res.order) {
      return { success: false, error: res.error || 'Confirmation impossible.' };
    }

    cc.statut = 'confirmee';
    cc.orderId = res.order.id;
    this.setItem(STORAGE_KEYS.COMMANDES_CLIENTES, list);

    this.addAuditLog(
      'COMMANDE_CLIENT_CONFIRMEE',
      `Commande client de ${cc.nomClient} confirmée → vente ${res.order.numeroFacture} (${sousTotal.toLocaleString('fr-FR')} FCFA). Stock déduit${cc.mode === 'livraison' ? ', livraison ajoutée au Kanban (À préparer)' : ' (retrait comptoir, pas de livraison)'}.`
    );

    return { success: true, order: res.order };
  }

  refuseCommandeCliente(id: string, motif: string): { success: boolean; error?: string } {
    const list = this.getCommandesClientes();
    const cc = list.find((c) => c.id === id);
    if (!cc) return { success: false, error: 'Commande cliente introuvable.' };
    if (cc.statut !== 'recue') return { success: false, error: 'Cette commande a déjà été traitée.' };
    const motifPropre = (motif || '').trim();
    if (!motifPropre) return { success: false, error: 'Le motif du refus est obligatoire.' };

    cc.statut = 'refusee';
    cc.motifRefus = motifPropre;
    this.setItem(STORAGE_KEYS.COMMANDES_CLIENTES, list);

    this.addAuditLog(
      'COMMANDE_CLIENT_REFUSEE',
      `Commande client de ${cc.nomClient} refusée. Motif : ${motifPropre}. Aucun impact sur le stock ni sur le Kanban.`
    );

    return { success: true };
  }

  // ─── Notifications dérivées ───
  getNotifications(): AppNotification[] {
    const notifs: AppNotification[] = [];
    const now = Date.now();

    // 1. Stock sous le seuil d'alerte
    for (const p of this.getProducts()) {
      for (const v of p.variants) {
        if (v.stock <= v.seuilAlerte) {
          notifs.push({
            id: `stock-${v.id}`,
            type: 'stock',
            titre: 'Stock faible',
            message: `${p.nom} — ${v.stock} restant(s) (seuil : ${v.seuilAlerte})`,
            date: now,
            lu: false,
            href: '/admin/stock'
          });
        }
      }
    }

    // 2. Paiements en attente / partiellement payés
    for (const o of this.getOrders()) {
      if (o.statut === 'en_attente_paiement') {
        notifs.push({
          id: `pay-${o.id}`,
          type: 'paiement',
          titre: 'Paiement en attente',
          message: `${o.numeroFacture} — ${o.nomClient} (${o.total.toLocaleString('fr-FR')} FCFA)`,
          date: new Date(o.date).getTime(),
          lu: false,
          href: '/admin/pos'
        });
      } else if (o.soldeDu > 0 && o.statut !== 'annulee') {
        notifs.push({
          id: `solde-${o.id}`,
          type: 'paiement',
          titre: 'Solde à percevoir',
          message: `${o.numeroFacture} — ${o.soldeDu.toLocaleString('fr-FR')} FCFA restants`,
          date: new Date(o.date).getTime(),
          lu: false,
          href: '/admin/pos'
        });
      }
    }

    // 3. Livraisons non livrées
    for (const d of this.getDeliveries()) {
      if (d.statut !== 'livree') {
        notifs.push({
          id: `liv-${d.id}`, 
          type: 'livraison',
          titre: d.livreur === 'À attribuer' ? 'Livreur à attribuer' : 'Livraison en cours',
          message: `${d.numeroFacture} — ${d.nomClient} (${d.quartier})`,
          date: now - 3600_000,
          lu: false,
          href: '/admin/livraisons'
        });
      }
    }

    // 4. Blocage anti-brute-force du login (état écrit par l'API serveur, synchronisé dans les données partagées)
    try {
      const brut = this.getRawValue(CLE_ETAT_BRUTE);
      if (brut) {
        const e = JSON.parse(brut) as { echecs?: number; blocageJusqua?: number; dernierEchec?: number };
        const nb = Number(e.echecs) || 0;
        const resteMs = (Number(e.blocageJusqua) || 0) - now;
        if (nb >= 5) {
          const bloque = resteMs > 0;
          notifs.push({
            id: 'brute-force-etat',
            type: 'securite',
            titre: bloque ? 'Tentatives de connexion bloquées' : "Tentatives d'intrusion (bloquées)",
            message: bloque
              ? `${nb} échecs — connexion suspendue ${Math.ceil(resteMs / 60000)} min. Source : tentatives anormales sur la page de connexion.`
              : `${nb} échecs récents — blocage expiré, surveillance active.`,
            date: Number(e.dernierEchec) || now,
            lu: false,
            href: '/admin/audit'
          });
        }
      }
    } catch { /* état illisible : aucune notification de sécurité */ }

    // 5. Audit de sécurité automatique : assainissement dynamique des mots de passe en clair dans localStorage
    try {
      const cles = [STORAGE_KEYS.ADMIN_PASSWORD, STORAGE_KEYS.EMPLOYE_PASSWORD, STORAGE_KEYS.EMPLOYE_PASSWORD + '_map'];
      for (const k of cles) {
        const val = localStorage.getItem(k);
        if (!val) continue;
        if (k.endsWith('_map')) {
          try {
            const m = JSON.parse(val) as Record<string, string>;
            let mod = false;
            for (const [id, v] of Object.entries(m)) {
              if (typeof v === 'string' && v && !v.startsWith('scrypt$')) {
                delete m[id];
                mod = true;
              }
            }
            if (mod) localStorage.setItem(k, JSON.stringify(m));
          } catch {}
        } else {
          let v = val;
          try { v = JSON.parse(val); } catch {}
          if (typeof v === 'string' && v && !v.startsWith('scrypt$')) {
            localStorage.removeItem(k);
          }
        }
      }
    } catch { /* pas de localStorage */ }
    // Tri : plus récentes d'abord
    return notifs.sort((a, b) => b.date - a.date);
  }

  markNotificationsRead(): void {
    // « Tout marquer comme lu » : on enregistre l'instant du marquage global.
    this.setItem(STORAGE_KEYS.NOTIFS_READ_AT, Date.now());
  }

  /** Clés localStorage des notifications marquées lues individuellement. */
  private notifsLues(): string[] {
    return this.getItem('konate_notifs_lues_ids_v2', [] as string[]);
  }

  /** Marque UNE notification comme lue (persistant, par identifiant). */
  markNotificationRead(id: string): void {
    const lues = this.notifsLues();
    if (!lues.includes(id)) {
      lues.push(id);
      this.setItem('konate_notifs_lues_ids_v2', lues);
    }
  }

  /** Cette notification précise est-elle lue ? (individuel OU marquage global antérieur) */
  isNotificationRead(id: string, date: number): boolean {
    return this.notifsLues().includes(id) || date <= this.getNotificationsReadAt();
  }

  getNotificationsReadAt(): number {
    return this.getItem(STORAGE_KEYS.NOTIFS_READ_AT, 0);
  }

  // ─── Sauvegarde / restauration ───
  exportAllData(): string {
    const payload = {
      meta: { version: 2, exportedAt: new Date().toISOString(), app: 'Konaté Service Admin' },
      products: this.getProducts(),
      orders: this.getOrders(),
      deliveries: this.getDeliveries(),
      customers: this.getCustomers(),
      stockMovements: this.getStockMovements(),
      auditLogs: this.getAuditLogs()
    };
    return JSON.stringify(payload, null, 2);
  }

  importAllData(json: string): { success: boolean; error?: string; counts?: Record<string, number> } {
    let data: Record<string, unknown>;
    try {
      data = JSON.parse(json);
    } catch {
      return { success: false, error: 'Fichier JSON invalide ou corrompu.' };
    }

    if (!data || typeof data !== 'object' || !Array.isArray(data.products)) {
      return { success: false, error: 'Structure inattendue : la clé "products" (tableau) est absente.' };
    }

    try {
      this.saveProducts(data.products as Product[]);
      if (Array.isArray(data.orders)) this.saveOrders(data.orders as Order[]);
      if (Array.isArray(data.deliveries)) this.saveDeliveries(data.deliveries as Delivery[]);
      if (Array.isArray(data.customers)) this.saveCustomers(data.customers as Customer[]);
      if (Array.isArray(data.stockMovements)) this.setItem(STORAGE_KEYS.STOCK_MOVEMENTS, data.stockMovements);
      if (Array.isArray(data.auditLogs)) this.setItem(STORAGE_KEYS.AUDIT_LOGS, data.auditLogs);
    } catch (e) {
      return { success: false, error: `Erreur lors de l\'écriture : ${e instanceof Error ? e.message : String(e)}` };
    }

    this.addAuditLog('IMPORT_DONNEES', `Import de données effectué (${(data.products as unknown[]).length} produits)`);

    return {
      success: true,
      counts: {
        produits: (data.products as unknown[]).length,
        commandes: Array.isArray(data.orders) ? (data.orders as unknown[]).length : 0,
        livraisons: Array.isArray(data.deliveries) ? (data.deliveries as unknown[]).length : 0,
        clients: Array.isArray(data.customers) ? (data.customers as unknown[]).length : 0
      }
    };
  }

  resetAllData(): void {
    this.saveProducts(DEFAULT_PRODUCTS);
    this.saveOrders(DEFAULT_ORDERS);
    this.saveDeliveries(DEFAULT_DELIVERIES);
    this.saveCustomers(DEFAULT_CUSTOMERS);
    this.setItem(STORAGE_KEYS.STOCK_MOVEMENTS, DEFAULT_STOCK_MOVEMENTS);
    this.setItem(STORAGE_KEYS.AUDIT_LOGS, DEFAULT_AUDIT_LOGS);
    this.setItem(STORAGE_KEYS.NOTIFS_READ_AT, 0);
    this.setItem(STORAGE_KEYS.COMMANDES_CLIENTES, []);
    this.setItem(STORAGE_KEYS.DEPENSES, [
      { id: 'dep-1', libelle: "Réapprovisionnement haltères & disques", fournisseur: 'GymPro Import Chine', categorie: 'reappro', montant: 420000, date: '2026-10-01', notes: 'Lot de 20 haltères + 10 paires de disques' },
      { id: 'dep-2', libelle: 'Transport conteneur Bamako', fournisseur: 'SOCOMA Logistique', categorie: 'logistique', montant: 85000, date: '2026-10-02', notes: 'Fret + dédouanement' },
      { id: 'dep-3', libelle: 'Loyer boutique Hamdallaye', fournisseur: 'Propriétaire ACI', categorie: 'loyer', montant: 150000, date: '2026-10-03', notes: 'Octobre 2026' }
    ]);
    this.addAuditLog('RESET_DONNEES', 'Réinitialisation complète aux données de démonstration');
  }

  // Report Metrics Calculation
  getReportMetrics(): ReportMetrics {
    const orders = this.getOrders().filter((o) => o.statut !== 'annulee');
    const products = this.getProducts();
    const deliveries = this.getDeliveries();

    let caJour = 0;
    let caSemaine = 0;
    let caMois = 0;
    let totalCoutAchatMois = 0;

    let ventesEspeces = 0;
    let ventesOM = 0;
    let ventesComptoir = 0;
    let ventesWhatsApp = 0;
    let soldesAcomptesDus = 0;

    const prodStats: Record<string, { nom: string; quantite: number; ca: number }> = {};
    const catStats: Record<string, number> = {};

    orders.forEach((o) => {
      if (o.statut === 'payee' || o.statut === 'partiellement_payee') {
        caMois += o.montantPaye;
        if (o.soldeDu > 0) soldesAcomptesDus += o.soldeDu;

        if (o.canal === 'comptoir') ventesComptoir += o.montantPaye;
        else ventesWhatsApp += o.montantPaye;

        o.payments.forEach((p) => {
          if (p.mode === 'especes') ventesEspeces += p.montant;
          else if (p.mode === 'orange_money') ventesOM += p.montant;
        });

        o.items.forEach((item) => {
          totalCoutAchatMois += item.prixAchat * item.quantite;
          if (!prodStats[item.produitNom]) {
            prodStats[item.produitNom] = { nom: item.produitNom, quantite: 0, ca: 0 };
          }
          prodStats[item.produitNom].quantite += item.quantite;
          prodStats[item.produitNom].ca += item.prixVente * item.quantite;
        });
      }
    });

    // Stock Value & Alert threshold count
    let valeurStock = 0;
    let nbArticlesAlerte = 0;

    products.forEach((p) => {
      p.variants.forEach((v) => {
        valeurStock += v.prixAchat * v.stock;
        if (v.stock <= v.seuilAlerte) nbArticlesAlerte++;
      });
    });

    // Delivery costs to deduct
    const totalCoutLivraison = deliveries.reduce((acc, d) => acc + (d.coutLivraison || 0), 0);
    const margeNetteMois = Math.max(0, caMois - totalCoutAchatMois - totalCoutLivraison);

    const topProduits = Object.values(prodStats)
      .sort((a, b) => b.ca - a.ca)
      .slice(0, 5);

    const depenses = this.getDepenses();
    const totalDepensesMois = depenses.reduce((a, d) => a + d.montant, 0);
    const margeReelleMois = Math.max(0, margeNetteMois - totalDepensesMois);

    return {
      totalDepensesMois,
      margeReelleMois,
      caJour: Math.round(caMois * 0.25),
      caSemaine: Math.round(caMois * 0.6),
      caMois,
      margeNetteMois,
      valeurStock,
      nbArticlesAlerte,
      ventesParMode: { especes: ventesEspeces, orangeMoney: ventesOM },
      ventesParCanal: { comptoir: ventesComptoir, whatsapp: ventesWhatsApp },
      soldesAcomptesDus,
      livraisonsEncaisseesNonReversees: 0,
      topProduits,
      topCategories: [
        { nom: 'Musculation', ca: Math.round(caMois * 0.45) },
        { nom: 'Machines', ca: Math.round(caMois * 0.35) },
        { nom: 'Cardio', ca: Math.round(caMois * 0.15) },
        { nom: 'Bancs', ca: Math.round(caMois * 0.05) }
      ]
    };
  }
}

export const store = new Store();
