import { site } from '../config';

export const lienWhatsApp = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const messageAccueil = `Bonjour ${site.nom}, j'ai une question sur votre matériel de gym.`;

export const messageProduit = (nom: string, prix: number, url: string) =>
  `Bonjour ${site.nom}, je souhaite commander : ${nom} – ${new Intl.NumberFormat('fr-FR').format(prix).replace(/ | /g, ' ')} ${site.devise}. Lien : ${url}`;

export const messageRetour = (nom: string, url: string) =>
  `Bonjour ${site.nom}, quand ${nom} sera-t-il de nouveau disponible ? Lien : ${url}`;
