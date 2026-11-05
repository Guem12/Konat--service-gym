export interface StatutOuverture {
  ouvert: boolean;
  message: string;
  badgeClasse: string;
  dotClasse: string;
}

/**
 * Calcule l'état d'ouverture en temps réel basé sur le fuseau horaire de Bamako (UTC+0 / GMT).
 * Horaires de la boutique :
 * - Lundi à Samedi : 08:00 - 20:00
 * - Dimanche : 08:00 - 12:00
 */
export function getStatutOuverture(): StatutOuverture {
  const now = new Date();
  
  // Formatage dans le fuseau horaire officiel de Bamako
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Africa/Bamako',
    hour12: false,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit'
  };
  
  const formatter = new Intl.DateTimeFormat('fr-FR', options);
  const parts = formatter.formatToParts(now);

  const getPart = (type: string) => parts.find((p) => p.type === type)?.value || '';
  const jour = getPart('weekday').toLowerCase();
  const heure = parseInt(getPart('hour'), 10) || 0;
  const minute = parseInt(getPart('minute'), 10) || 0;
  const totalMinutes = heure * 60 + minute;

  const estDimanche = jour.startsWith('dim');

  if (estDimanche) {
    // Dimanche : 08:00 - 12:00 (480 à 720 minutes)
    if (totalMinutes >= 480 && totalMinutes < 720) {
      return {
        ouvert: true,
        message: 'Ouvert maintenant · Ferme à 12h00',
        badgeClasse: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        dotClasse: 'bg-emerald-400 animate-pulse'
      };
    } else if (totalMinutes < 480) {
      return {
        ouvert: false,
        message: 'Fermé · Ouvre ce matin à 08h00',
        badgeClasse: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
        dotClasse: 'bg-amber-400'
      };
    } else {
      return {
        ouvert: false,
        message: 'Fermé · Ouvre lundi à 08h00',
        badgeClasse: 'bg-slate-800 text-slate-400 border-slate-700',
        dotClasse: 'bg-slate-500'
      };
    }
  } else {
    // Lundi à Samedi : 08:00 - 20:00 (480 à 1200 minutes)
    if (totalMinutes >= 480 && totalMinutes < 1200) {
      return {
        ouvert: true,
        message: 'Ouvert maintenant · Ferme à 20h00',
        badgeClasse: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        dotClasse: 'bg-emerald-400 animate-pulse'
      };
    } else if (totalMinutes < 480) {
      return {
        ouvert: false,
        message: 'Fermé · Ouvre ce matin à 08h00',
        badgeClasse: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
        dotClasse: 'bg-amber-400'
      };
    } else {
      return {
        ouvert: false,
        message: 'Fermé actuellement · Ouvre demain à 08h00',
        badgeClasse: 'bg-slate-800 text-slate-400 border-slate-700',
        dotClasse: 'bg-slate-500'
      };
    }
  }
}

