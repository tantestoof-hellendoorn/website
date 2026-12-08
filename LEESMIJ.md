# Website Tante Stoof (statisch)

Losse HTML-pagina's zonder database of plugins. Wordt gebouwd en onderhouden door Claude.

## Mappen

- `index.html` – homepage
- `css/site.css` – alle opmaak (kleuren en lettertypen bovenaan als variabelen)
- `js/nu.js` – start de hero-video en vult de balk "Nu bij Tante" op basis van dag en tijd
- `fonts/` – lettertypen Young Serif en Instrument Sans (zelf gehost, geen Google-verbinding)
- `beeld/` – foto's en video
- `gereedschap/video-maken.ps1` – zet een eigen filmpje om naar de hero-video

## Tijdelijk (nog vervangen voor livegang)

1. **Hero-video**: nu een tijdelijke kleurenfilm (`beeld/hero-tijdelijk.*`). Echte video:
   `.\gereedschap\video-maken.ps1 -Bron "pad\naar\film.mp4" -Start 0 -Duur 15`
   maakt `hero.mp4`, `hero.webm` en `hero-poster.jpg`. Vervang daarna in `index.html` overal
   `hero-tijdelijk` door `hero` en haal de gele `tijdelijk-label` weg.
2. **Foto's**: elke `<div class="plek">` met de tekst "Foto nodig: ..." is een fotoplek. De tekst
   is meteen de shotlist voor de fotograaf. Vervangen door bijv.
   `<img src="beeld/proeverij-tafel.jpg" alt="Tafel vol proeverijgerechten" loading="lazy" width="1200" height="900">`.
   Lever foto's aan als JPG van minimaal 1600 px breed; Claude verkleint ze naar WebP/AVIF.
   Geen AI-gegenereerde foto's van eten als definitief beeld.
3. **Openingstijden**: overgenomen van de oude site, gele melding blijft staan tot ze bevestigd zijn
   (ook in de schema.org-gegevens in de `<head>`).
4. **Reserveren**: knoppen wijzen naar `reserveren/`. Welk systeem erachter komt, is nog niet bepaald.
5. **Subpagina's** (proeverij, menukaart, feesten, kinderfeestjes, catering, kerst, vacatures, privacy)
   bestaan nog niet.
