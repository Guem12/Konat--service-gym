# Images — état des lieux (octobre 2026)

## Situation actuelle : 27 vraies photos, 9 illustrations maison

Sur les 36 produits du catalogue :

- **27 produits** affichent une **vraie photo** (`.jpg` dans `public/images/`) ;
- **9 produits** affichent une **illustration SVG maison** (fond sombre + halo émeraude,
  dans le style du site) : `barre-ez-curl`, `bcaa`, `gants-musculation`, `pupitre-biceps`,
  `push-up-bars`, `rack-squat`, `sangles-tirage`, `stepper`, `velo-appartement`.

Les SVG sont propres et cohérents avec la charte — **aucune action requise**. Si tu
veux malgré tout de vraies photos pour ces 9 produits, voici quoi chercher :

| Fichier à créer | Produit | Recherche photo |
|---|---|---|
| barre-ez-curl.jpg | Barre EZ de curl | "EZ curl bar" |
| bcaa.jpg | BCAA 300 g | "BCAA amino acid powder tub" |
| gants-musculation.jpg | Gants de musculation | "gym gloves" |
| pupitre-biceps.jpg | Pupitre à biceps | "preacher curl bench" |
| push-up-bars.jpg | Poignées de pompes | "push up bars handles" |
| rack-squat.jpg | Rack à squat | "squat rack gym" |
| sangles-tirage.jpg | Sangles de tirage | "lifting straps" |
| stepper.jpg | Stepper | "fitness stepper machine" |
| velo-appartement.jpg | Vélo d'appartement | "upright exercise bike" |

Après avoir déposé la photo `.jpg` dans `public/images/`, change aussi la première
entrée de `"images"` dans `src/products/<produit>.json`
(ex. `"/images/stepper.svg"` → `"/images/stepper.jpg"`).

## Formats conseillés

JPG, 1200 px de large, < 300 Ko, produit bien visible, pas de marque concurrente lisible.

## Sources de photos libres

Pexels, Pixabay, Unsplash, Openverse (Wikimedia Commons, licence CC0/PDM/BY/BY-SA).
Voir `tools/attributions.json` pour les crédits des photos déjà installées.
