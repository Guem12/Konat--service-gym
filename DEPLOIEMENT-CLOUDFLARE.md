# 🚀 Déploiement Cloudflare Pages — Konaté Service

Le site tourne sur **Cloudflare Pages** (statique pré-généré + Pages Functions SSR) avec les
données partagées dans un **namespace Cloudflare KV** (`DONNEES_KV`).

---

## 1. Ce qu'il faut avant la mise en ligne

Pourquoi Cloudflare : le crédit Netlify est épuisé ; Cloudflare Pages offre gratuite la
même architecture (SSR Functions + stockage clé/valeur via KV).

### Étape 1 — Réseaux

1. Pousse le code sur GitHub :
   ```bash
   git add -A
   git commit -m "Migration Cloudflare Pages (KV) — sortie de Netlify"
   git push
   ```
2. Dans le dashboard : `Workers & Pages → Create → Pages → Connect to Git`.
   Sélectionne le dépôt `konate-service`.
3. Build settings (lu automatiquement depuis `wrangler.toml`, mais à vérifier) :
   | Champ | Valeur |
   |---|---|
   | Framework preset | **Astro** |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

### Étape 2 — Créer les namespaces Cloudflare KV

```bash
npx wrangler login
npx wrangler kv namespace create "DONNEES_KV"          # production
npx wrangler kv namespace create "DONNEES_KV" --preview # preview
```
Copie les `id` affichés dans [wrangler.toml](wrangler.toml)
(champs `id` et `preview_id`) ; « 00000000000000000000000000000000 » ne sert qu'en local.

### Étape 3 — Secret de session (obligatoire)

Dashboard → Pages → konate-service → Settings → Variables →
`ADMIN_SESSION_SECRET` = longue chaîne aléatoire (64 caractères).
Les variables `[vars]` non secrètes restent dans `wrangler.toml`.

### Étape 4 — Déployer

**Méthode principale — GitHub Actions (recommandée)** : le workflow
[.github/workflows/deploy.yml](.github/workflows/deploy.yml) build, teste et déploie
automatiquement à chaque push sur `main`.

Secrets à définir sur GitHub (Repository → Settings → Secrets and variables → Actions → New repository secret) :

| Secret | Où trouver / comment créer |
|---|---|
| `CLOUDFLARE_API_TOKEN` | dash.cloudflare.com → Profil → API Tokens → Create Token → template **"Edit Cloudflare Workers"** (inclut Pages) — le jeton doit avoir la permission **Account · Cloudflare Pages · Edit** |
| `CLOUDFLARE_ACCOUNT_ID` | dash.cloudflare.com → n'importe quel domaine → panneau de droite « Account ID », ou Workers & Pages → Overview |

Chaîne du workflow à chaque push sur `main` :

1. `npm ci` + vérification que `wrangler.toml` ne contient plus d'ids KV placeholder
   (sinon le job s'arrête avec le message explicatif) ;
2. `npm run build` ;
3. tests de fumée du bundle (`index.html`, `_worker.js`, `admin/`, contenu vitrine) ;
4. déploiement `wrangler pages deploy dist --project-name=konate-service`.

**Méthode alternative — connexion Git du dashboard** (moins souple) : Pages →
connexion directe du dépôt ; à chaque push Cloudflare build lui-même.

---

## 2. Migration des données (Netlify Blobs → Cloudflare KV)

Les anciennes données (produits modifiés, ventes, commandes clients…) restent dans
Netlify Blobs : il faut les exporter/importer une fois.

1. Sur l'ancien site Netlify : Admin → Sauvegarde → **Export** (JSON complet).
2. Sur le nouveau site Cloudflare : Admin → Sauvegarde → **Import** de ce JSON.

Les mots de passe hachés migreront tels quels : le scrypt avec `nodejs_compat`
fonctionne à l'identique (vérifié en local via `wrangler pages dev`).

---

## 3. Vérifier après déploiement

| Test | Résultat attendu |
|---|---|
| Ouvre l'URL `*.pages.dev` | Vitrine + catalogue affichés |
| `/admin/login` → `admin@konate-service.ml` / `Konate2026!Gym` | Dashboard (change le mdp ensuite) |
| Modifie un prix → autre navigateur | Nouveau prix visible partout (KV partagé) |
| `/commande/` soumet une commande | Commande applique l'admin (Commandes clients) |

---

## 4. Développement local

```bash
npm run dev            # Astro dev ; bindings KV de wrangler.toml injectés
npm run build          # build production (dist/)
npm run test:cf        # build + wrangler pages dev, simule le runtime réel
```
En local, le KV simule dans `.wrangler/state/v3/kv` ; sans binding (hors wrangler),
repli sur `.netlify/blobs-dev/konate-data.json` (fichier). Les mots de passe dans la
base locale sont pré-hachés au premier seed.

---

## 5. Changements liés à la migration

| Fichier | Rôle |
|---|---|
| `astro.config.mjs` | adapter `@astrojs/cloudflare` + `platformProxy` + external Node built-ins |
| `wrangler.toml` | bindings KV, `nodejs_compat`, date compat |
| `src/lib/server-data.ts` | stockage KV (clé unique « donnees ») + fusion par clé + repli fichier |
| `src/pages/api/**` | init `initStockageKV(locals.runtime.env.DONNEES_KV)` dans chaque handler |

## Limites connues

- **Gratuit Cloudflare** : écritures KV limitées à 1 000/jour sur le free tier ; pour
  les commandes visiteurs et mutations admin c'est largement suffisant (sync débouncée).
- **Import/restauration** : un PUT **sans** `dirtyKeys` VIDE les clés absentes de
  l'objet envoyé (sémantique import strict) — la page Sauvegarde envoie toujours
  l'objet complet, utilise-la pour les restaurations.
- La concurrence « dernier écrit gagne » est inchangée ; il faudrait un verrou ou une
  fusion plus fine si plusieurs employés poussent simultanément des modifs.
