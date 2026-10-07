#!/usr/bin/env python3
"""2e passe : produits restants. Wikimedia via Special:FilePath (pas de souci de largeur)."""
import json, os, urllib.request, urllib.parse

OUT = "public/images"
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) KonateServiceImageFetch/1.0"}
USED = set()

QUERIES = {
    "pupitre-biceps":  ["preacher curl bench", "arm curl bench gym", "preacher bench barbell"],
    "stepper":         ["stepper fitness machine", "aerobic step platform", "mini stepper exercise"],
    "push-up-bars":    ["parallettes bars", "push up stands", "push up bars home gym"],
    "bcaa":            ["bcaa supplement powder", "amino acid supplement", "supplement powder container"],
    "creatine":        ["creatine monohydrate", "creatine powder supplement", "supplement scoop powder"],
    "gants-musculation": ["weightlifting gloves", "workout gloves gym", "fitness gloves pair"],
    "sangles-tirage":  ["lifting straps", "deadlift straps", "wrist straps barbell"],
}
MUST = {
    "pupitre-biceps": ["preacher", "curl bench", "arm curl", "curl station"],
    "stepper": ["stepper", "step platform", "aerobic step", "step board"],
    "push-up-bars": ["parallette", "push up", "push-up", "pushup"],
    "bcaa": ["bcaa", "amino", "supplement", "powder"],
    "creatine": ["creatine", "supplement", "powder"],
    "gants-musculation": ["glove", "gloves"],
    "sangles-tirage": ["strap", "straps"],
}
FORBID = {
    "gants-musculation": ["boxing", "boxe", "kickbox", "mma", "goalkeeper", "baseball", "winter"],
    "sangles-tirage": ["wooden", "frame", "suspension", "furniture", "watch", "bra"],
    "stepper": ["motor", "climbing stairs", "ladder"],
    "pupitre-biceps": ["church", "pulpit", "preaching priest"],
}
SOURCE_RANK = {"wordpress": 0, "stocksnap": 1, "wikimedia": 2, "rawpixel": 3, "flickr": 4}


def api(q):
    params = urllib.parse.urlencode({
        "q": q, "license": "cc0,pdm,by,by-sa", "extension": "jpg",
        "size": "large", "mature": "false", "per_page": 20,
    })
    req = urllib.request.Request(f"https://api.openverse.org/v1/images/?{params}", headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)["results"]


def real_url(r):
    url = r["url"]
    if "upload.wikimedia.org/wikipedia/commons/" in url and "/thumb/" not in url:
        name = url.split("/wikipedia/commons/")[1].split("/")[-1]
        return f"https://commons.wikimedia.org/wiki/Special:FilePath/{name}?width=1024"
    return url


def pertinent(r, slug):
    blob = ((r.get("title") or "") + " " + " ".join((t.get("name") or "") for t in (r.get("tags") or []))).lower()
    if any(w in blob for w in FORBID.get(slug, [])):
        return False
    return any(w in blob for w in MUST.get(slug, [""]))


def fetch(slug, queries):
    for q in queries:
        try:
            results = api(q)
        except Exception as e:
            print(f"  ! API ({q}): {e}")
            continue
        cands = [r for r in results
                 if r.get("url") and r.get("mature") is False
                 and (r.get("width") or 0) >= 700 and (r.get("height") or 0) >= 450
                 and r["url"] not in USED and pertinent(r, slug)]
        cands.sort(key=lambda r: SOURCE_RANK.get(r.get("source"), 9))
        for r in cands[:4]:
            dest = os.path.join(OUT, f"{slug}.jpg")
            try:
                req = urllib.request.Request(real_url(r), headers=UA)
                with urllib.request.urlopen(req, timeout=60) as resp, open(dest, "wb") as f:
                    f.write(resp.read())
                if os.path.getsize(dest) < 12_000:
                    os.remove(dest)
                    continue
                USED.add(r["url"])
                print(f"OK {slug}.jpg <- «{(r.get('title') or '')[:55]}» [{r.get('source')}] ({q})")
                return (slug, r.get("title"), r.get("creator"), r.get("license", "").upper(),
                        r.get("license_url"), r.get("foreign_landing_url"))
            except Exception as e:
                print(f"  ! dl {slug}: {e}")
    print(f"ECHEC {slug}")
    return None


attrs, fails = [], []
for slug, queries in QUERIES.items():
    dest = os.path.join(OUT, f"{slug}.jpg")
    if os.path.exists(dest):
        print(f"SKIP {slug}")
        continue
    res = fetch(slug, queries)
    (attrs if res else fails).append(res or slug)

with open("tools/attributions2.json", "w", encoding="utf-8") as f:
    json.dump(attrs, f, ensure_ascii=False, indent=2)
print(f"\n=== OK: {len(attrs)} | ÉCHECS: {fails} ===")
