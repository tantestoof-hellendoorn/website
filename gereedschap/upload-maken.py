"""Maakt de map `upload` met alleen de bestanden die online moeten.

Gebruik:  python gereedschap/upload-maken.py          (testsite: Google blijft weg)
          python gereedschap/upload-maken.py --live   (echte site: Google mag indexeren)

De map `upload` sleep je daarna in Cloudflare (Workers & Pages > je project > nieuwe versie uploaden).
Originele foto's en video's (beeld/ behalve beeld/web/), notities en gereedschap gaan NIET mee.
"""
import shutil, sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
DOEL = SITE / "upload"

MEE = ["index.html", "404.html", "menukaart", "feesten-partijen", "css", "js", "fonts", "beeld/web"]

if DOEL.exists():
    shutil.rmtree(DOEL)
DOEL.mkdir()

for naam in MEE:
    bron = SITE / naam
    if bron.is_dir():
        shutil.copytree(bron, DOEL / naam)
    else:
        shutil.copy2(bron, DOEL / naam)

# _headers: extra instructies voor Cloudflare per adres.
headers = []
if "--live" not in sys.argv:
    # Testsite: zoekmachines mogen deze kopie niet opnemen (anders dubbele resultaten naast tantestoof.nl).
    headers += ["/*", "  X-Robots-Tag: noindex, nofollow", ""]
# Lettertypen, beelden en video veranderen zelden: lang bewaren in de browser.
headers += ["/fonts/*", "  Cache-Control: public, max-age=31536000, immutable", "",
            "/beeld/*", "  Cache-Control: public, max-age=2592000", ""]
(DOEL / "_headers").write_text("\n".join(headers), encoding="utf-8")

bestanden = [p for p in DOEL.rglob("*") if p.is_file()]
mb = sum(p.stat().st_size for p in bestanden) / 1_000_000
grootste = max(bestanden, key=lambda p: p.stat().st_size)
print(f"Klaar: {len(bestanden)} bestanden, {mb:.1f} MB in {DOEL}")
print(f"Grootste bestand: {grootste.relative_to(DOEL)} ({grootste.stat().st_size/1_000_000:.1f} MB, grens is 25 MB)")
print("Modus:", "LIVE (Google mag indexeren)" if "--live" in sys.argv else "TEST (noindex)")
