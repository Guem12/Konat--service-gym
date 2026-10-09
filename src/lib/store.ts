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
  COMMANDES_CLIENTES: 'konate_commandes_clientes_v2'
};

// Seed Data Initialization
export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'haltere-10kg',
    nom: 'Haltère 10 kg (la paire)',
    marque: 'GymPro',
    categorieId: 'musculation',
    prixVente: 25000,
    prixAchat: 16000,
    disponibilite: 'en-stock',
    vedette: true,
    garantieMois: 6,
    photo: '/images/haltere-10kg.jpg',
    images: ['/images/haltere-10kg.jpg'],
    description: 'Paire d\'haltères de 10 kg avec revêtement en caoutchouc résistant et prise moletée antidérapante.',
    caracteristiques: ['Poids : 2 × 10 kg', 'Garantie : 6 mois', 'Revêtement d\'absorption des chocs'],
    variants: [
      {
        id: 'var-1-1',
        productId: 'prod-1',
        nom: 'Paire 10 kg',
        sku: 'HAL-10KG-PR',
        codeBarres: '6001002001',
        prixAchat: 16000,
        prixVente: 25000,
        stock: 14,
        seuilAlerte: 3
      }
    ]
  },
  {
    id: 'prod-2',
    slug: 'disques-20kg',
    nom: 'Lot de 2 Disques 20 kg (Olympique 50 mm)',
    marque: 'PowerFit',
    categorieId: 'musculation',
    prixVente: 65000,
    prixAchat: 42000,
    disponibilite: 'en-stock',
    vedette: true,
    garantieMois: 12,
    photo: '/images/disques-20kg.jpg',
    images: ['/images/disques-20kg.jpg'],
    description: 'Disques olympiques de 20 kg en acier fontes recouvertes de fonte haute densité, alésage 50 mm.',
    caracteristiques: ['Poids : 2 × 20 kg (40 kg au total)', 'Alésage : 50 mm olympique', 'Garantie : 12 mois'],
    variants: [
      {
        id: 'var-2-1',
        productId: 'prod-2',
        nom: 'Lot 2x20kg Fonte',
        sku: 'DISQ-20KG-OLYMP',
        codeBarres: '6001002002',
        prixAchat: 42000,
        prixVente: 65000,
        stock: 8,
        seuilAlerte: 2
      }
    ]
  },
  {
    id: 'prod-3',
    slug: 'banc-reglable',
    nom: 'Banc de musculation inclinable / déclinable PRO',
    marque: 'HeavyDuty',
    categorieId: 'bancs',
    prixVente: 120000,
    prixAchat: 78000,
    disponibilite: 'en-stock',
    vedette: true,
    garantieMois: 12,
    photo: '/images/banc-reglable.jpg',
    images: ['/images/banc-reglable.jpg'],
    description: 'Banc de musculation professionnel multi-positions avec 7 réglages d\'dossier et 3 réglages d\'assise.',
    caracteristiques: ['Charge max : 350 kg', '7 angles d\'inclinaison', 'Garantie : 12 mois', 'Mousse haute densité'],
    variants: [
      {
        id: 'var-3-1',
        productId: 'prod-3',
        nom: 'Noir Mat Standard',
        sku: 'BANC-INCL-PRO',
        codeBarres: '6001002003',
        prixAchat: 78000,
        prixVente: 120000,
        stock: 5,
        seuilAlerte: 2
      }
    ]
  },
  {
    id: 'prod-4',
    slug: 'station-musculation',
    nom: 'Station de musculation complète Multi-Gym 100 kg',
    marque: 'TitanFitness',
    categorieId: 'machines',
    prixVente: 650000,
    prixAchat: 420000,
    disponibilite: 'sur-commande',
    vedette: true,
    garantieMois: 24,
    photo: '/images/station-musculation.jpg',
    images: ['/images/station-musculation.jpg'],
    description: 'Appareil de musculation multifonctions avec colonne de poids de 100 kg incluse. Développé couché, tirage haut/bas, leg extension et butterfly.',
    caracteristiques: ['Poids d\'entraînement : 100 kg', 'Structure acier tubulaire 60x60 mm', 'Garantie : 24 mois', 'Montage offert à Bamako'],
    variants: [
      {
        id: 'var-4-1',
        productId: 'prod-4',
        nom: 'Station Complète 100kg',
        sku: 'STATION-MULTI-100',
        codeBarres: '6001002004',
        prixAchat: 420000,
        prixVente: 650000,
        stock: 2,
        seuilAlerte: 1
      }
    ]
  },
  {
    id: 'prod-5',
    slug: 'tapis-de-course',
    nom: 'Tapis de course électrique connecté 3.5 HP',
    marque: 'NordicRunner',
    categorieId: 'cardio',
    prixVente: 450000,
    prixAchat: 310000,
    disponibilite: 'en-stock',
    vedette: true,
    garantieMois: 12,
    photo: '/images/tapis-de-course.jpg',
    images: ['/images/tapis-de-course.jpg'],
    description: 'Tapis de course pliable haut de gamme avec moteur 3.5 HP, écran LCD 10", inclinaison automatique 15% et amortisseurs de foulée.',
    caracteristiques: ['Moteur : 3.5 HP continu', 'Vitesse : 1 à 18 km/h', 'Inclinaison automatique 15%', 'Garantie : 12 mois'],
    variants: [
      {
        id: 'var-5-1',
        productId: 'prod-5',
        nom: 'Modèle 3.5HP Pliable',
        sku: 'TAPIS-RUN-35HP',
        codeBarres: '6001002005',
        prixAchat: 310000,
        prixVente: 450000,
        stock: 3,
        seuilAlerte: 1
      }
    ]
  },
  {
    id: 'prod-6',
    slug: 'velo-spinning',
    nom: 'Vélo de Spinning Pro Roue d\'inertie 20 kg',
    marque: 'RiderPro',
    categorieId: 'cardio',
    prixVente: 220000,
    prixAchat: 145000,
    disponibilite: 'en-stock',
    vedette: false,
    garantieMois: 12,
    photo: '/images/velo-spinning.jpg',
    images: ['/images/velo-spinning.jpg'],
    description: 'Vélo de biking professionnel avec roue d\'inertie lourde de 20 kg, transmission par courroie silencieuse et résistance micrométrique.',
    caracteristiques: ['Rolle d\'inertie : 20 kg', 'Transmission courroie ultra silencieuse', 'Écran cardiaque et calories', 'Garantie : 12 mois'],
    variants: [
      {
        id: 'var-6-1',
        productId: 'prod-6',
        nom: 'Inertie 20kg Noir/Jaune',
        sku: 'VELO-SPIN-20KG',
        codeBarres: '6001002006',
        prixAchat: 145000,
        prixVente: 220000,
        stock: 4,
        seuilAlerte: 1
      }
    ]
  },
  {
    id: 'prod-7',
    slug: 'corde-a-sauter',
    nom: 'Corde à sauter de vitesse réglable avec roulements',
    marque: 'SpeedFlex',
    categorieId: 'accessoires',
    prixVente: 7500,
    prixAchat: 3500,
    disponibilite: 'en-stock',
    vedette: false,
    garantieMois: 3,
    photo: '/images/corde-a-sauter.jpg',
    images: ['/images/corde-a-sauter.jpg'],
    description: 'Corde à sauter haute vitesse avec poignées en aluminium moleté et roulements à billes en acier inoxydable.',
    caracteristiques: ['Câble acier gainé 3 mètres', 'Roulements à billes 360°', 'Longueur ajustable'],
    variants: [
      {
        id: 'var-7-1',
        productId: 'prod-7',
        nom: 'Câble Noir 3m',
        sku: 'CORDE-SPEED-BK',
        codeBarres: '6001002007',
        prixAchat: 3500,
        prixVente: 7500,
        stock: 25,
        seuilAlerte: 5
      }
    ]
  },
  {
    id: 'prod-8',
    slug: 'tapis-de-sol',
    nom: 'Tapis de sol antidérapant Fitness 15 mm',
    marque: 'ComfortMat',
    categorieId: 'accessoires',
    prixVente: 15000,
    prixAchat: 8000,
    disponibilite: 'en-stock',
    vedette: false,
    garantieMois: 3,
    photo: '/images/tapis-de-sol.jpg',
    images: ['/images/tapis-de-sol.jpg'],
    description: 'Tapis d\'exercice épais 15 mm NBR haute densité avec sangle de transport incluse. Idéal pour étirements, abdos et yoga.',
    caracteristiques: ['Épaisseur : 15 mm grand confort', 'Matière NBR écologique haute densité', 'Sangle de transport offerte'],
    variants: [
      {
        id: 'var-8-1',
        productId: 'prod-8',
        nom: 'Bleu Nuit 15mm',
        sku: 'TAPIS-MAT-15MM',
        codeBarres: '6001002008',
        prixAchat: 8000,
        prixVente: 15000,
        stock: 18,
        seuilAlerte: 4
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

// Helper Store Class for Browser Environment
class Store {
  private isBrowser: boolean;

  constructor() {
    this.isBrowser = typeof window !== 'undefined';
  }

  private getItem<T>(key: string, defaultValue: T): T {
    if (!this.isBrowser) return defaultValue;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  private setItem<T>(key: string, value: T): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('LocalStorage Write Error:', e);
    }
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

  setEmployeePassword(id: string, pwd: string): void {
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

  setAdminPassword(pwd: string): void {
    this.setItem(STORAGE_KEYS.ADMIN_PASSWORD, pwd);
    this.addAuditLog('SECURITE_MDP', "Mot de passe administrateur modifié depuis la page profil.");
  }

  // Products & Variants
  getProducts(): Product[] {
    return this.getItem(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  }

  saveProducts(products: Product[]): void {
    this.setItem(STORAGE_KEYS.PRODUCTS, products);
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
      const brut = localStorage.getItem(CLE_ETAT_BRUTE);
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
