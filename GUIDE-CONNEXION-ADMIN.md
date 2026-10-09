# Guide de connexion & gestion de l'admin — Konaté Service

## 1. Comment se connecter

1. Ouvrez **/admin/login** (en production : `https://VOTRE-SITE.netlify.app/admin/login`).
2. Saisissez votre **adresse email** puis votre **mot de passe**.
3. Cliquez sur **« Se connecter »** — une seule étape, pas de code supplémentaire.

En cas d'erreur de mot de passe : 4 tentatives tolérées. Au **5ᵉ échec**, le système bloque
temporairement les tentatives (1 min, puis 2 min, 4 min, 8 min à chaque nouvel échec) et une
**notification de sécurité** apparaît dans la cloche admin pour prévenir le propriétaire.

## 2. Deux comptes de connexion

| Compte | Adresse email | Mot de passe par défaut | Qui peut l'utiliser |
|---|---|---|---|
| **Propriétaire** (Aliou Konaté) | `admin@konate-service.ml` | `Konate2026!Gym` | Aliou Konaté uniquement |
| **Employé** (membre boutique) | `employe@konate-service.ml` | `Employe2026!Ks` | Membre de la boutique autorisé par le propriétaire |

> Changez ces mots de passe dès la première connexion (page **Profil Admin → Nouveau Mot de Passe**).

### Accueil d'un employé
Quand l'employé se connecte, la navbar affiche son propre identité (« Employé de la boutique »),
et son rôle est visible dans le menu utilisateur. Il travaille avec les mêmes outils de gestion
(ventes, stock, livraisons), mais ne remplace pas le profil du propriétaire.

## 3. Comment un membre de la boutique peut gérer l'admin (à l'avenir)

Deux options — la première est déjà en place :

**A. Compte employé déjà prêt** : le membre se connecte avec `employe@konate-service.ml`.
Le propriétaire garde un accès **complet** et **séparé** ; si l'employé quitte la boutique,
seul le mot de passe du compte employé est concerné par la révocation.

**B. Accès plus restreint (à venir)** : pour empêcher un employé de gérer le profil, les
paramètres de sécurité, les dépenses ou la sauvegarde, une surcouche de permissions reste à
ajouter (masquer ces entrées du menu et refuser les pages côté serveur). La base technique
(rôle dans le jeton de session) est déjà en place pour accueillir cette évolution.

## 4. Bonnes pratiques de sécurité

- Ne partagez **jamais** le mot de passe du propriétaire : chaque personne a son compte.
- Déconnectez-vous (menu utilisateur → Déconnexion) sur un appareil partagé.
- En cas de doute, changez le mot de passe depuis **Profil Admin** (mot de passe actuel demandé).
- Les tentatives de connexion échouées finissent bloquées automatiquement — c'est voulu.
