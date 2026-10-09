export type CategoryId =
  | 'musculation'
  | 'bancs'
  | 'machines'
  | 'cardio'
  | 'poids'
  | 'accessoires'
  | 'textile'
  | 'nutrition';

export interface Category {
  id: CategoryId;
  nom: string;
  description: string;
  icon: string;
}

export interface Supplier {
  id: string;
  nom: string;
  telephone: string;
  email: string;
  adresse: string;
  produitsFournis: string[];
}

export interface ProductVariant {
  id: string;
  productId: string;
  nom: string; // ex: "10 kg", "Noir", "Pliable"
  sku: string;
  codeBarres: string;
  prixAchat: number;
  prixVente: number;
  stock: number;
  seuilAlerte: number;
}

export interface Product {
  id: string;
  slug: string;
  nom: string;
  marque: string;
  categorieId: CategoryId;
  description: string;
  photo: string;
  images: string[];
  prixVente: number; // Prix de base
  prixAchat: number;
  disponibilite: 'en-stock' | 'sur-commande' | 'epuise';
  vedette?: boolean;
  garantieMois?: number;
  caracteristiques?: string[];
  variants: ProductVariant[];
}

export type MovementType = 'entree' | 'vente' | 'casse' | 'retour' | 'correction';

export interface StockMovement {
  id: string;
  variantId: string;
  produitNom: string;
  variantNom: string;
  type: MovementType;
  quantite: number;
  date: string;
  motif: string;
  utilisateur: string;
}

export interface Customer {
  id: string;
  nom: string;
  telephone: string; // Numéro WhatsApp
  quartier: string;
  pointRepere: string;
  totalAchats: number;
  createdAt: string;
}

export type DeliveryStatus = 'a_preparer' | 'en_cours' | 'livree' | 'echec';

export interface Delivery {
  id: string;
  orderId: string;
  numeroFacture: string;
  nomClient: string;
  telephoneClient: string;
  adresse: string;
  quartier: string;
  pointRepere: string;
  creneau: string;
  dateSouhaitee: string;
  livreur: string;
  statut: DeliveryStatus;
  dateRemise?: string;
  montantEncaisse?: number;
  coutLivraison?: number; // Coût réel supporté par la boutique
}

export type OrderStatus = 'payee' | 'partiellement_payee' | 'en_attente_paiement' | 'annulee';
export type OrderChannel = 'comptoir' | 'whatsapp';
export type OrderMode = 'comptoir' | 'livraison';

export interface OrderItem {
  id: string;
  orderId: string;
  variantId: string;
  produitNom: string;
  variantNom: string;
  quantite: number;
  prixVente: number;
  prixAchat: number;
  numeroSerie?: string;
}

export type PaymentMethod = 'especes' | 'orange_money' | 'virement';

export type DepenseCategorie = 'reappro' | 'logistique' | 'loyer' | 'marketing' | 'divers';
export interface Depense {
  id: string;
  libelle: string;
  fournisseur: string;
  categorie: DepenseCategorie;
  montant: number;
  date: string; // AAAA-MM-JJ
  notes?: string;
}

export interface Payment {
  id: string;
  orderId: string;
  mode: PaymentMethod;
  montant: number;
  date: string;
  referenceOm?: string; // Référence de transaction Orange Money
  captureUrl?: string;
  confirme: boolean;
  notes?: string;
}

export interface Order {
  id: string;
  numeroFacture: string;
  date: string;
  customerId?: string;
  nomClient: string;
  telephoneClient: string;
  canal: OrderChannel;
  mode: OrderMode;
  remise: number; // en FCFA
  tva: number; // en FCFA (ex: 18%)
  sousTotal: number;
  total: number;
  montantPaye: number;
  soldeDu: number;
  statut: OrderStatus;
  items: OrderItem[];
  payments: Payment[];
  deliveryId?: string;
  notes?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  details: string;
  date: string;
  utilisateur: string;
}

export interface AppNotification {
  id: string;
  type: 'stock' | 'paiement' | 'livraison' | 'securite';
  titre: string;
  message: string;
  date: number;
  lu: boolean;
  href: string;
}

export interface ReportMetrics {
  totalDepensesMois: number;
  margeReelleMois: number;
  caJour: number;
  caSemaine: number;
  caMois: number;
  margeNetteMois: number;
  valeurStock: number;
  nbArticlesAlerte: number;
  ventesParMode: { especes: number; orangeMoney: number };
  ventesParCanal: { comptoir: number; whatsapp: number };
  soldesAcomptesDus: number;
  livraisonsEncaisseesNonReversees: number;
  topProduits: { nom: string; quantite: number; ca: number }[];
  topCategories: { nom: string; ca: number }[];
}

// ─── Réception de commandes clientes (WhatsApp / téléphone / boutique) ───
// Une commande cliente reçue n'a AUCUN effet sur le stock ni sur le Kanban :
// ces effets ne surviennent qu'à la confirmation par le propriétaire (POS).
export type CommandeClientCanal = 'whatsapp' | 'telephone' | 'boutique';
export type CommandeClientStatut = 'recue' | 'confirmee' | 'refusee';

export interface CommandeClientItem {
  variantId: string;
  produitNom: string;
  variantNom: string;
  quantite: number;
  prixVente: number;
  prixAchat: number;
}

export interface CommandeClient {
  id: string;
  date: string; // ISO
  nomClient: string;
  telephoneClient: string;
  quartier?: string;
  canal: CommandeClientCanal;
  mode: OrderMode; // livraison (crée une entrée Kanban à la confirmation) | comptoir (retrait)
  items: CommandeClientItem[];
  notes?: string; // adresse / point de repère transmis à la livraison
  statut: CommandeClientStatut;
  motifRefus?: string;
  orderId?: string; // rempli à la confirmation (vente créée)
}

export interface EmployeeProfile {
  id: string;          // Identifiant unique de l'employé
  nom: string;
  email: string;
  actif: boolean;
  restrictions: string[]; // Liste des IDs de pages non autorisées
}

