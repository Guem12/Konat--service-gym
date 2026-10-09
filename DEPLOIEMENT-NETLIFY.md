# 🚀 Déploiement Netlify — Konaté Service

Ce guide explique comment mettre le site en ligne sur Netlify avec des **données partagées entre tous les navigateurs** (via Netlify Blobs), et ce que cela change par rapport à l'ancienne version 100 % localStorage.

---

## 1. Ce qui change par rapport à l'ancienne version

| Avant (localStorage seul) | Maintenant (Netlify Blobs) |
|---|---|
| Chaque navigateur avait ses propres données | **Une seule base partagée** sur les serveurs Netlify |
| Un produit modifié par l'admin n'était visible que sur son PC | Visible **immédiatement par tous les visiteurs** |
| Le PIN / mot de passe admin vivaient dans le navigateur | Validés **côté serveur** (cookie HttpOnly signé, 8 h) |
| Un visiteur qui vide son cache perdait le panier | Les données **business** (catalogue, ventes, commandes) restent sur Netlify |
| Panier client (localStorage) | Inchangé : il reste local (confidentialité, simplicité) + **copie serveur** pour l'admin |

### Ce qui reste côté navigateur (volontairement)
- Le **panier client** (`konate-commande`) — il n'y a rien de confidentiel.
- La **préférence de thème** (clair/sombre).
- Un cache de session (30 s) pour le catalogue live.

### Ce qui vit désormais côté serveur (Netlify Blobs, store `konate-data`)
- Catalogue produits (prix, disponibilité, images)
- Ventes / commandes / livraisons / clients / fournisseurs
- Mouvements de stock, dépenses, journal d'audit
- Profil boutique + identifiants admin (email et mot de passe)
- Commandes déposées par les visiteurs depuis la page `/commande/`

---

## 2. Étapes de déploiement

### Étape 1 — Pousser le code sur GitHub

```bash
git add -A
git commit -m "Migration Netlify Blobs : données partagées + login serveur"
git push origin main
```

### Étape 2 — Créer le site sur Netlify

1. Allez sur [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**
2. Choisissez le dépôt GitHub `konate-service`
3. Netlify lit automatiquement le fichier `netlify.toml` :
   - **Build command** : `npm run build`
   - **Publish directory** : `dist`
4. Cliquez sur **Deploy**.

### Étape 3 — Définir le secret de session (obligatoire)

Dans **Site configuration → Environment variables → Add a variable** :

| Clé | Valeur |
|---|---|
| `ADMIN_SESSION_SECRET` | Une longue phrase aléatoire (ex. `f9Kx2mQp7...` 64 caractères) |

> Sans cette variable, un secret de développement par défaut est utilisé — **à ne pas faire en production**.

### Étape 4 — Netlify Blobs : rien à faire 🎉

Le store `konate-data` est **créé automatiquement** au premier accès à une route API. Inclus dans le plan gratuit Netlify.

---

## 3. Vérifier que tout fonctionne après déploiement

| Test | Comment | Résultat attendu |
|---|---|---|
| Site vitrine | Ouvrir l'URL Netlify | Page d'accueil + catalogue s'affichent |
| Connexion admin | `/admin/login` → `Konate2026!Gym` + `123456` | Redirection vers le dashboard |
| Modification partagée | Changez un prix dans l'admin → ouvrez le catalogue dans un autre navigateur | Nouveau prix visible partout |
| Commande visiteur | Remplir `/commande/` et cliquer « Envoyer » | La commande apparaît dans l'admin (Commandes clients) |
| Déconnexion | Bouton Déconnexion | Cookie serveur effacé + retour au login |

---

## 4. Fonctionnement technique (résumé)

### Pages publiques (accueil, catalogue, fiches produits)
- Pré-générées au build (statiques → très rapides, bon SEO).
- Un script (`prix-live`) actualise **prix + disponibilité** depuis `GET /api/catalogue` (cache 30 s).
- Ne s'applique **que si la valeur a changé** : le HTML du build reste intact sinon.

### Admin (`/admin/**`)
- Au chargement : les données serveur sont **tirées** (`GET /api/admin/data`) et écrasent le localStorage si différentes.
- Chaque mutation admin est **poussée** vers le serveur (`PUT /api/admin/data`, débouncée 1,2 s).
- Un **polling léger (20 s)** + un `BroadcastChannel` synchronisent les autres onglets/navigateurs.
- Connexion : validée **côté serveur** (`POST /api/admin/login`), adresse email + mot de passe. Cookie HttpOnly signé (HMAC), valable 8 h.
- Déconnexion : `POST /api/admin/logout` efface le cookie serveur.

### Commandes des visiteurs
- Sur la page `/commande/`, cliquer « Envoyer ma Commande » **enregistre la commande sur le serveur** (`POST /api/commande`) avant d'ouvrir WhatsApp.
- Le gérant la voit dans l'admin (Commandes clients) sans dépendre du seul WhatsApp.

---

## 5. Architecture des fichiers

```
netlify.toml                      # build command + publish + secret + en-têtes
astro.config.mjs                  # output: 'hybrid' + adapter @astrojs/netlify
src/lib/server-data.ts            # module serveur : Blobs, seed, jetons de session HMAC
src/scripts/cloud-sync.ts         # client admin : pull/push/polling/BroadcastChannel
src/scripts/prix-live.ts          # client vitrine : prix + dispo en direct
src/pages/api/admin/login.ts      # POST — authentification serveur
src/pages/api/admin/logout.ts     # POST — efface le cookie de session
src/pages/api/admin/data.ts       # GET/PUT — données partagées (protégé)
src/pages/api/catalogue.ts        # GET — catalogue public
src/pages/api/commande.ts         # POST — commande visiteur → Blobs
tools/test-ssr-local.mjs          # harnais de test local de la fonction SSR
.netlify/blobs-dev/konate-data.json  # repli fichier en dev (créé automatiquement)
```

---

## 6. Test local du build de production

```bash
npm run build                                   # génère dist/ + la fonction SSR
node tools/test-ssr-local.mjs 8899              # serve le build + l'API en local
# puis : http://localhost:8899  (site) et /admin/login (admin)
```

En local (hors Netlify), les données vont dans `.netlify/blobs-dev/konate-data.json` — c'est le même code que sur Netlify, seul le stockage change.

---

## 7. Limites connues et évolutions possibles

- **Concurrence** : dernier écrit gagne. Pour un usage mono-gérant c'est largement suffisant ; si plusieurs employés éditent en même temps, une fusion par clé serait à ajouter.
- **Mots de passe** : les identifiants sont comparés en clair côté serveur (pas de hachage bcrypt). Acceptable pour un usage mono-utilisateur ; à durcir si plusieurs admins.
- **Sauvegardes** : pensez à exporter régulièrement depuis l'admin (page Sauvegarde) — Netlify Blobs n'a pas d'historique intégré.
- **Trafic Blobs** : le plan gratuit Netlify est très généreux ; pour ce site la consommation sera marginale.
