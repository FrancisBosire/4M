#!/usr/bin/env python3
"""
Seed scraper for HustleSasa (hustle.events) — the official marketplace of
HustleSasa, a reputable African event ticketing platform (M-Pesa & card payments).

How it works:
  1. Fetches https://hustle.events/sitemap.xml -> list of event pages.
  2. Fetches each event page and parses its schema.org JSON-LD `Event` block
     (name, dates, venue, geo, image, offers/price, category breadcrumb).
  3. Writes src/data/events.generated.js consumed by the app as real seed data.

No API key needed; uses only public, machine-readable structured data that
HustleSasa publishes for SEO. Re-run any time to refresh the catalogue:
    python3 scripts/scrape-hustlesasa.py
"""
import json
import re
import sys
import urllib.request
from datetime import datetime, timezone

BASE = "https://hustle.events"
SITEMAP = BASE + "/sitemap.xml"
UA = {"User-Agent": "Mozilla/5.0 (compatible; FomNiGaniBot/1.0; seed-scraper)"}
OUT = "src/data/events.generated.js"

# Rough FX -> KES conversion for non-Kenyan listings (display only; the real
# price on HustleSasa checkout is in local currency).
FX_TO_KES = {"KES": 1.0, "UGX": 0.0038, "RWF": 7.6, "TZS": 7.6, "GHS": 70.0, "NGN": 0.12, "ZAR": 26.0}

NAIROI_AREAS = [
    ("westlands", "Westlands"), ("parkland", "Westlands"), ("kiambu rd", "Westlands"),
    ("ciel", "CBD / Downtown"), ("kiliimani", "Kilimani"), ("kilimani", "Kilimani"),
    ("carlton", "CBD / Downtown"), ("upper hill", "CBD / Downtown"), ("bomas rd", "CBD / Downtown"),
    ("ngong racecourse", "South C"), ("masshouse", "South C"), ("south c", "South C"),
    ("karen", "Karen"), ("karura", "Karen"), ("lavington", "Lavington"),
    ("runda", "Runda"), ("peponi", "Runda"), ("eastleigh", "Eastleigh"),
    ("nyali", "Nyali / Mombasa"), ("mombasa", "Mombasa Island"), ("diani", "Coast"),
    ("watamu", "Coast"), ("kilifi", "Coast"), ("nakuru", "Nakuru"),
    ("eldoret", "Eldoret"), ("kisumu", "Kisumu"), ("thika", "Thika"),
    ("juja", "Juja"), ("ruaka", "Ruaka"), ("kitengela", "Kitengela"),
]

def fetch(url, timeout=25):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", errors="ignore")

def jsonld_events(html_text):
    out = []
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html_text, re.S):
        try:
            d = json.loads(m.group(1))
        except Exception:
            continue
        items = d if isinstance(d, list) else [d]
        for it in items:
            if isinstance(it, dict) and it.get("@type") == "Event":
                out.append(it)
    return out

def norm_date(s):
    """'2026-12-31T18:0' -> ISO with EAT (+03:00) offset."""
    if not s:
        return None
    s = s.strip()
    m = re.match(r"(\d{4})-(\d{2})-(\d{2})(?:T(\d{1,2})(?::(\d{2}))?)?", s)
    if not m:
        return None
    y, mo, da, h, mi = m.groups()
    dt = datetime(int(y), int(mo), int(da), int(h or 0), int(mi or 0), tzinfo=timezone.utc)
    # Nairobi is UTC+3; times published are local — shift back then tag +03:00
    from datetime import timedelta
    local = dt + timedelta(hours=3)
    return local.isoformat()

def area_for(place_name):
    n = (place_name or "").lower()
    for key, label in NAIROI_AREAS:
        if key in n:
            return label
    return "Nairobi"


CITY_KEYS = [
    ("nairobi", "Nairobi"), ("thika", "Thika"), ("juja", "Juja"), ("kitengela", "Kitengela"),
    ("ngong", "Ngong"), ("tigoni", "Tigoni"), ("embu", "Embu"), ("nakuru", "Nakuru"),
    ("eldoret", "Eldoret"), ("kisumu", "Kisumu"), ("mombasa", "Mombasa"), ("nyali", "Mombasa"),
    ("mtwapa", "Mtwapa"), ("kilifi", "Kilifi"), ("diani", "Diani"), ("watamu", "Watamu"),
    ("malindi", "Malindi"), ("accra", "Accra"), ("kokrobite", "Kokrobite"), ("kampala", "Kampala"),
    ("kigali", "Kigali"), ("dar es salaam", "Dar es Salaam"),
]

COUNTRY_KEYS = [
    ("ghana", "GH"), ("accra", "GH"), ("kokrobite", "GH"), ("uganda", "UG"), ("kampala", "UG"),
    ("rwanda", "RW"), ("kigali", "RW"), ("tanzania", "TZ"), ("dar es", "TZ"),
    ("south africa", "ZA"),
]


def city_for(place_name):
    n = (place_name or "").lower()
    for key, label in CITY_KEYS:
        if key in n:
            return label
    parts = [p.strip() for p in (place_name or "").split(",") if p.strip()]
    return parts[-2] if len(parts) >= 2 else (parts[0] if parts else "Nairobi")


def guess_country(place_name):
    n = (place_name or "").lower()
    for key, code in COUNTRY_KEYS:
        if key in n:
            return code
    return "KE"


CATEGORY_RULES = [
    ("Comedy", ["comedy", "standup", "stand-up", "laugh"]),
    ("Workshops", ["workshop", "masterclass", "bootcamp", "soap making", "incense making", "scriptwriting"]),
    ("Business & Networking", ["fintech", "conference", "summit", "networking", "expo", "tech"]),
    ("Sports & Fitness", ["padel", "run", "marathon", "tournament", "gym", "football", "basketball", "sports"]),
    ("Food & Drink", ["food", "dinner", "brunch", "wine", "brew", "chef", "street kitchen"]),
    ("Arts & Culture", ["art", "exhibit", "gallery", "culture", "theatre", "theater", "cinema", "film", "launch", "poetry", "live paint", "music showcase", "label show"]),
    ("Festivals", ["festival", "carnival", "countdown"]),
]


def categorize(title, desc, url=""):
    text = (title + " " + desc + " " + url).lower()
    if "/events/nightlife-parties" in url:
        pass  # breadcrumb hint still falls through to keyword rules below
    for cat, keys in CATEGORY_RULES:
        if any(k in text for k in keys):
            return cat
    return "Music & Nightlife"


TAG_MAP = {
    "Comedy": ["standup", "live"],
    "Workshops": ["hands-on", "small group"],
    "Business & Networking": ["networking", "tickets"],
    "Sports & Fitness": ["active", "outdoors"],
    "Food & Drink": ["foodie", "tasting"],
    "Arts & Culture": ["culture", "creative"],
    "Festivals": ["festival", "all-day"],
    "Music & Nightlife": ["party", "dj", "nightlife"],
}


def tags_for(cat, title):
    t = TAG_MAP.get(cat, [])[:2]
    if "nye" in title.lower() or "new year" in title.lower():
        t = t + ["NYE"]
    return list(dict.fromkeys(t))


TONES = ["#7C3AED", "#DB2777", "#EA580C", "#15803D", "#0E7490", "#B91C1C", "#4338CA", "#A16207"]


def tone_for(slug):
    return TONES[sum(ord(c) for c in slug) % len(TONES)]

def best_price(offers):
    if not offers:
        return None
    prices = []
    for o in offers if isinstance(offers, list) else [offers]:
        p = o.get("price")
        try:
            prices.append(float(p))
        except (TypeError, ValueError):
            pass
    return min(prices) if prices else None

def main():
    print("Fetching sitemap...")
    sm = fetch(SITEMAP)
    urls = sorted(set(re.findall(r"<loc>([^<]+)</loc>", sm)))
    event_urls = [u for u in urls if "/events/" in u]
    print(f"{len(event_urls)} event pages found.")

    events, skipped = [], 0
    for i, u in enumerate(event_urls):
        try:
            evs = jsonld_events(fetch(u))
        except Exception as e:
            skipped += 1
            continue
        if not evs:
            skipped += 1
            continue
        e = evs[0]
        name = (e.get("name") or "").strip()
        if not name:
            skipped += 1
            continue
        loc = e.get("location") or {}
        place = loc.get("name") or ""
        geo = loc.get("geo") or {}
        offers = e.get("offers") or []
        price = best_price(offers)
        start = norm_date(e.get("startDate"))
        end = norm_date(e.get("endDate"))
        currency = ((offers[0].get("priceCurrency") if offers else "KES") or "KES").upper()
        # Normalise every price to KES for filtering; keep original for display.
        price_kes = round(price * FX_TO_KES.get(currency, 1.0)) if price is not None else None
        country = guess_country(place)
        cat = categorize(name, e.get("description") or "", u)
        img = e.get("image")
        if isinstance(img, list):
            img = img[0] if img else None
        slug = u.rstrip("/").split("/")[-1]
        events.append({
            "id": "hs-" + slug,
            "title": name,
            "source": "HustleSasa",
            "sourceUrl": u,
            "category": cat,
            "venue": place or "TBA",
            "area": area_for(place),
            "city": city_for(place),
            "country": country,
            "startsAt": start,
            "endsAt": end,
            "priceKES": price_kes if price_kes is not None else 0,
            "originalPrice": f"{int(price)} {currency}" if price else "Free",
            "image": img,
            "imageTone": tone_for(slug),
            "description": re.sub(r"\s+", " ", (e.get("description") or ""))[:500],
            "tags": tags_for(cat, name),
            "status": e.get("eventStatus", ""),
        })
        if (i + 1) % 10 == 0:
            print(f"  {i+1}/{len(event_urls)} ...")

    now = datetime.now(timezone.utc)
    upcoming = [x for x in events if x["startsAt"] and x["startsAt"] >= now.isoformat()]
    upcoming.sort(key=lambda x: x["startsAt"])
    print(f"Parsed {len(events)} events, {len(upcoming)} upcoming, {skipped} skipped.")

    header = (
        "// AUTO-GENERATED by scripts/scrape-hustlesasa.py on "
        + now.strftime("%Y-%m-%d %H:%M UTC") + "\n"
        "// Source: HustleSasa marketplace (https://hustle.events) schema.org JSON-LD.\n"
        "// Real listings with real ticket URLs — deep-link users here to buy tickets.\n\n"
        "export const GENERATED_AT = '" + now.isoformat() + "';\n\n"
        "export const HUSTLESASA_EVENTS = " + json.dumps(upcoming, indent=2, ensure_ascii=False) + ";\n"
    )
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(header)
    print("Wrote", OUT)

if __name__ == "__main__":
    sys.exit(main())
