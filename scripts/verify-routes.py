import urllib.request
import urllib.parse
import json

base_url = "http://localhost:3000"
routes = [
    "/",
    "/about",
    "/articles",
    "/articles/artemis-mission-earth-terminator-and-atmospheric-layers",
    "/articles/supermoon-perigee-and-ocean-tides",
    "/articles/pakistan-first-astronaut-muhammad-zeeshan-shenzhou-24",
    "/articles/gold-origin-in-stars-mponeng-mine-and-physics",
    "/articles/pew-research-demographic-projections-2035",
    "/articles/pale-blue-dot-and-cosmic-scale-hadith-reflection",
    "/journey",
    "/book",
    "/gallery",
    "/contact",
    "/admin/login",
    "/sitemap.xml",
    "/robots.txt",
    "/feed.xml",
]

print("=== VERIFYING PUBLIC ROUTES ===")
all_pass = True
for r in routes:
    try:
        req = urllib.request.Request(base_url + r, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req) as resp:
            status = resp.status
            content = resp.read()
            print(f"[PASS] {r}: {status} ({len(content):,} bytes)")
    except Exception as e:
        print(f"[FAIL] {r}: {e}")
        all_pass = False

print("\n=== VERIFYING SEARCH WITH URDU NORMALIZATION ===")
test_queries = [
    "ارٹیمس",
    "سپر مون",
    "محمد ذیشان",
    "سونا",
    "پیو",
    "وائجر",
    "مچھر",
]

for q in test_queries:
    encoded = urllib.parse.quote(q)
    url = f"{base_url}/articles?q={encoded}"
    try:
        with urllib.request.urlopen(url) as resp:
            content = resp.read().decode("utf-8")
            has_results = "مضمون دستیاب ہے" in content or "مضامین دستیاب ہیں" in content
            print(f"[SEARCH] Query «{q}»: Status={resp.status}, ResultsFound={has_results}")
    except Exception as e:
        print(f"[SEARCH FAIL] Query «{q}»: {e}")

print("\n=== VERIFYING SENSITIVE ASSETS ARE 100% BLOCKED / 404 ===")
sensitive_assets = [
    "/postsimages/0145.jpg",
    "/postsimages/0097.jpg",
    "/postsimages/0021.jpg",
    "/postsimages/0138.jpg",
]

for sa in sensitive_assets:
    try:
        urllib.request.urlopen(base_url + sa)
        print(f"[SECURITY VULNERABILITY] {sa} was found accessible!")
        all_pass = False
    except urllib.error.HTTPError as e:
        if e.code == 404:
            print(f"[SECURITY PASS] {sa}: 404 Not Found (Correctly quarantined)")
        else:
            print(f"[SECURITY NOTE] {sa}: {e.code}")

print("\nVerification status:", "ALL TESTS PASSED" if all_pass else "FAILURES DETECTED")
