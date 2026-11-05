/**
 * Module d'analytics respectueux de la vie privée (Plausible / Umami).
 * - 0 cookies, 0 stockage persistant intrusif, conforme RGPD / vie privée.
 * - Ne ralentit pas le chargement (différé, < 1 kB).
 * - Tolérant aux pannes : fonctionne hors ligne sans lever d'exception.
 */

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string | number | boolean>; callback?: () => void }) => void;
    umami?: {
      track: (event: string, data?: Record<string, string | number | boolean>) => void;
    };
  }
}

export type AnalyticsProps = Record<string, string | number | boolean>;

/**
 * Envoie un événement personnalisé à Plausible ou Umami.
 */
export function trackEvent(nom: string, proprietes: AnalyticsProps = {}) {
  try {
    // 1. Envoi vers Plausible (si présent)
    if (typeof window.plausible === 'function') {
      window.plausible(nom, { props: proprietes });
    }

    // 2. Envoi vers Umami (si présent)
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(nom, proprietes);
    }

    // 3. Événement local pour débogage et tests unitaires/E2E
    window.dispatchEvent(
      new CustomEvent('ks:analytics', {
        detail: { event: nom, props: proprietes, timestamp: Date.now() }
      })
    );

    // Journal discret en mode développement
    if (import.meta.env?.DEV) {
      console.log(`📊 [Analytics] ${nom}`, proprietes);
    }
  } catch (err) {
    // Échec silencieux (offline, bloqueur de pub, etc.)
  }
}

/**
 * 1. Suivi des clics WhatsApp (avec contexte du produit ou de la page).
 */
export function trackWhatsAppClick(contexte: { source: string; produit?: string; label?: string }) {
  trackEvent('whatsapp_click', {
    source: contexte.source || 'bouton',
    produit: contexte.produit || 'aucun',
    label: contexte.label || 'Discussion WhatsApp',
    page: window.location.pathname
  });
}

/**
 * 2. Suivi des ajouts au panier.
 */
export function trackCartAdd(produit: { slug: string; nom: string; prix: number; qte: number }) {
  trackEvent('cart_add', {
    slug: produit.slug,
    nom: produit.nom,
    prix: produit.prix,
    quantite: produit.qte,
    montant_total: produit.prix * produit.qte
  });
}

/**
 * 3. Suivi des commandes envoyées via WhatsApp.
 */
export function trackOrderSubmitted(commande: {
  id: string;
  total: number;
  articlesCount: number;
  paiement: string;
  quartier: string;
}) {
  trackEvent('order_submitted', {
    commande_id: commande.id,
    total_fcfa: commande.total,
    articles_count: commande.articlesCount,
    mode_paiement: commande.paiement,
    quartier: commande.quartier
  });
}

/**
 * 4. Suivi des recherches sans résultat (terme recherché).
 */
const requetesDejaEnvoyees = new Set<string>();

export function trackSearchZeroResults(terme: string) {
  const propre = (terme || '').trim().toLowerCase();
  if (!propre || propre.length < 2 || requetesDejaEnvoyees.has(propre)) return;
  requetesDejaEnvoyees.add(propre);

  trackEvent('search_zero_results', {
    recherche: propre,
    longueur: propre.length,
    page: window.location.pathname
  });
}

/**
 * Écouteur global automatique sur les liens WhatsApp.
 */
export function initGlobalAnalytics() {
  if (typeof document === 'undefined') return;

  document.addEventListener('click', (e) => {
    const cible = (e.target as HTMLElement).closest('a, button') as HTMLElement | null;
    if (!cible) return;

    // Détection de lien WhatsApp
    const href = cible.getAttribute('href') || '';
    const isWhatsApp = href.includes('wa.me') || href.includes('whatsapp.com') || cible.dataset.analytics === 'whatsapp';

    if (isWhatsApp) {
      const source =
        cible.getAttribute('aria-label') ||
        cible.getAttribute('title') ||
        cible.textContent?.trim().slice(0, 40) ||
        'whatsapp-link';
      
      const carte = cible.closest('article, [data-slug]');
      const produitNom = carte ? carte.querySelector('h2, h3, [data-nom]')?.textContent?.trim() : undefined;

      trackWhatsAppClick({
        source,
        produit: produitNom,
        label: cible.id || cible.className
      });
    }
  }, { passive: true });
}

