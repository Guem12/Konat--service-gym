#!/usr/bin/env python3
"""Télécharge de vraies photos libres de droits (Openverse : CC0/PD/BY) pour les produits."""
import json, os, urllib.request, urllib.parse

OUT = "public/images"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) KonateServiceImageFetch/1.0"}
USED = set()  # éviter les doublons entre produits

# slug -> [requêtes par priorité décroissante]
QUERIES = {
    "barre-ez-curl":     ["ez curl bar", "curl barbell gym", "barbell bar gym"],
    "haltere-5kg":       ["hex dumbbells floor", "dumbbells pair", "dumbbell weight"],
    "banc-plat":         ["weight bench gym", "bench press gym equipment", "gym bench"],
    "pupitre-biceps":    ["preacher curl bench", "preacher curl", "biceps curl machine gym"],
    "leg-press":         ["leg press machine gym", "leg press", "gym machine weights"],
    "lat-pulldown":      ["lat pulldown machine", "cable machine gym", "gym pulley weights"],
    "velo-appartement":  ["upright exercise bike", "exercise bike gym", "stationary bicycle fitness"],
    "stepper":           ["stepper exercise machine", "step aerobics platform", "fitness stepper"],
    "medecine-ball-5kg": ["medicine ball gym", "medicine ball", "weighted ball fitness"],
    "sangles-tirage":    ["lifting straps gym", "wrist straps weightlifting", "weightlifting straps"],
    "push-up-bars":      ["parallettes", "push up bars", "push up handles fitness"],
    "bcaa":              ["bcaa supplement powder", "amino acid supplement", "protein supplement container"],
    "gourde-sport":      ["sports water bottle", "sport bottle fitness", "water bottle gym"],
    "rameur":            ["rowing machine gym", "indoor rowing machine", "rowing machine"],
    "rack-squat":        ["squat rack gym", "power rack barbell", "barbell rack gym"],
    "halteres-reglables":["adjustable dumbbells", "dumbbell rack gym", "set of dumbbells"],
    "ceinture-lombaire": ["weightlifting belt", "lifting belt gym", "leather weightlifting belt"],
    "gants-musculation": ["weightlifting gloves", "gym gloves", "fitness gloves"],
    "rouleau-massage":   ["foam roller fitness", "foam roller", "massage roller"],
    "shaker-sport":      ["protein shaker bottle", "shaker bottle fitness", "sports shaker"],
    "creatine":          ["creatine powder supplement", "protein powder scoop", "supplement powder container"],
    "tapis-de-sol":      ["yoga mat rolled", "exercise mat gym", "yoga mat fitness"],
    "velo-spinning":     ["spin bike gym", "spinning bike fitness", "indoor cycling bike gym"],
    "whey-proteine":     ["whey protein powder container", "protein powder jar", "protein powder"],
}

# Sources préférées d'abord (qualité), flickr en dernier recours
SOURCE_RANK = {"wordpress": 0, "stocksnap": 1, "wikimedia": 2, "rawpixel": 3, "flickr": 4}
BAD_WORDS = ("nude", "naked", "sex", "lingerie", "bikini", "party", "cat ", "dog ", "baby")


def api(q):
    params = urllib.parse.urlencode({
        "q": q, "license": "cc0,pdm,by", "extension": "jpg",
        "size": "large", "mature": "false", "per_page": 20,
    })
    req = urllib.request.Request(
        f"https://api.openverse.org/v1/images/?{params}", headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)["results"]


def wikimedia_thumb(url, width=1024):
    """Convertit une URL Wikimedia en vignette à largeur standard (obligatoire)."""
    if "upload.wikimedia.org/wikipedia/commons/" not in url:
        return url
    base = url.split("/wikipedia/commons/")[1]
    name = base.split("/")[-1]
    if "/thumb/" in url:
        # /thumb/a/ab/Fichier.jpg/2048px-Fichier.jpg -> largeur normalisée 1024px
        parts = base.split("/")
        parts[-1] = f"{width}px-{name}"
        return f"https://upload.wikimedia.org/wikipedia/commons/thumb/{'/'.join(parts)}"
    return f"https://upload.wikimedia.org/wikipedia/commons/thumb/{base}/{width}px-{name}"


# Mots obligatoires / interdits par produit pour la pertinence (titre + tags)
MUST = {
    "leg-press": ["leg press", "hack squat", "legpress"],
    "pupitre-biceps": ["preacher", "biceps"],
    "stepper": ["stepper", "step board", "step platform"],
    "medecine-ball-5kg": ["medicine ball", "med ball", "wall ball"],
    "push-up-bars": ["parallette", "push up", "push-up", "pushup", "calisthenics"],
    "bcaa": ["powder", "supplement", "nutrition", "amino"],
    "ceinture-lombaire": ["belt"],
    "creatine": ["creatine", "powder", "supplement"],
    "velo-spinning": ["bike", "cycling", "bicycle", "spin"],
    "whey-proteine": ["protein", "whey", "powder"],
    "rameur": ["rowing", "rower", "erg"],
    "shaker-sport": ["shaker", "bottle", "flask"],
    "gants-musculation": ["glove", "gloves"],
    "sangles-tirage": ["strap", "straps", "deadlift", "barbell"],
}
FORBID = {
    "rameur": ["washing", "laundry", "row boat", "rowboat", "crew team", "regatta"],
    "shaker-sport": ["cocktail", "martini", "museum", "bar set", "corkscrew", "drink shaker"],
    "gants-musculation": ["boxing", "boxe", "kickbox", "mma"],
    "sangles-tirage": ["wooden", "frame", "furniture", "suspension"],
    "velo-spinning": ["motor", "motorcycle"],
    "banc-plat": ["park bench", "picnic"],
    "gourde-sport": ["perfume", "beer"],
}


def pertinent(r, slug):
    titre = (r.get("title") or "").lower()
    tags = " ".join((t.get("name") or "") for t in (r.get("tags") or [])).lower()
    blob = titre + " " + tags
    if any(w in blob for w in FORBID.get(slug, [])):
        return False
    need = MUST.get(slug)
    if need and not any(w in blob for w in need):
        return False
    return True


def fetch(slug, queries):
    for q in queries:
        try:
            results = api(q)
        except Exception as e:
            print(f"  ! API erreur ({q}) : {e}")
            continue
        cands = [r for r in results
                 if r.get("url")
                 and r.get("mature") is False
                 and (r.get("width") or 0) >= 800
                 and (r.get("height") or 0) >= 500
                 and r["url"] not in USED
                 and pertinent(r, slug)]
        cands.sort(key=lambda r: SOURCE_RANK.get(r.get("source"), 9))
        for r in cands[:3]:
            url = wikimedia_thumb(r["url"])
            dest = os.path.join(OUT, f"{slug}.jpg")
            try:
                req = urllib.request.Request(url, headers=UA)
                with urllib.request.urlopen(req, timeout=60) as resp, open(dest, "wb") as f:
                    f.write(resp.read())
                if os.path.getsize(dest) < 15_000:  # image cassée / trop petite
                    os.remove(dest)
                    continue
                USED.add(r["url"])
                print(f"OK {slug}.jpg  <- «{r['title'][:50]}» [{r['source']}] ({q})")
                return (slug, r["title"], r.get("creator", "?"), r["license"].upper(),
                        r.get("license_url", ""), r.get("foreign_landing_url", ""))
            except Exception as e:
                print(f"  ! téléchargement échoué ({slug}) : {e}")
    print(f"ÉCHEC {slug}")
    return None


attrs, fails = [], []
for slug, queries in QUERIES.items():
    dest = os.path.join(OUT, f"{slug}.jpg")
    if os.path.exists(dest):
        print(f"SKIP {slug} (existe déjà)")
        continue
    res = fetch(slug, queries)
    if res:
        attrs.append(res)
    else:
        fails.append(slug)

with open("tools/attributions.json", "w", encoding="utf-8") as f:
    json.dump(attrs, f, ensure_ascii=False, indent=2)
print(f"\n=== {len(attrs)} OK, {len(fails)} échecs : {fails} ===")
