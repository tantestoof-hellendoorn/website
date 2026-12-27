# Website Tante Stoof (statisch)

Losse HTML-pagina's zonder database of plugins. Wordt gebouwd en onderhouden door Claude.

Nog nooit met Claude gewerkt? Lees eerst `WERKEN-MET-CLAUDE.md`. Werk je aan de site? Lees eerst `CLAUDE.md` (afspraken en besluiten) en zet je wijziging in `WIJZIGINGEN.md` (logboek: wie vroeg wat). Wat er nog moet gebeuren staat in `AANBEVELINGEN.md`; de foto's die nodig zijn in `SHOTLIJST.md`.

## Mappen

- `proeverij/`, `spelen/`: eigen pagina's voor de twee sterkste troeven (beter vindbaar in Google)
- `index.html`: homepage (drieluik: Restaurant, Spelen, Bar en feesten; gekozen door de eigenaar 8-12-2026)
- `variant-a.html`: eerdere versie met één grote foto, alleen ter vergelijking (noindex, niet publiceren)
- `css/site.css`: alle opmaak (kleuren en lettertypen bovenaan als variabelen)
- `js/nu.js`: mededeling/pop-up (deel 6: tekst, datums, aan/uit in het blok `MELDING`), menuknop, filmpjes laden als ze in beeld komen, en de balk "Nu bij Tante" (dag en tijd)
- `fonts/`: lettertypen Young Serif en Instrument Sans (zelf gehost, geen Google-verbinding)
- `beeld/`: **originelen** (foto's, filmpjes). Staan niet in git en gaan niet online. De centrale kopie voor het hele team staat op de gedeelde schijf: `P:\Restaurant\Website\Foto's originelen`. Nieuwe foto's eerst daar neerzetten, dan naar de eigen map `beeld/` kopiëren.
- `beeld/web/`: verkleinde versies die de site echt gebruikt (WebP, 800 en 1600 px breed)
- `gereedschap/video-maken.ps1`: zet een eigen filmpje om naar een lichte webversie voor een raam van het drieluik

## Gebruikte foto's (origineel → webversie)

| Plek | Origineel | Web |
|---|---|---|
| Hero (zoomt langzaam in) | Tante-Stoof-195.jpg | interieur-bomen |
| Proeverij | Tante-Stoof-103 / -107 / -109 | tafels-sfeer, haard, tap |
| Buitenspeeltuin | Tante-Stoof-260.jpg | buitenspeeltuin |
| Binnenspeeltuin | Tante-Stoof-073.jpg | binnenspeeltuin |
| Speeltuin-filmpje | Filmpje indoor speeltuin opening 9 mrt.mp4 (sec 13,5-21 en 27,8-34,5 aan elkaar, zonder geluid; stilstaand stuk bij de pannakooi eruit) | speeltuin-clip |
| Lunch en borrel | Tante-Stoof-216, 13-DSC02362, 7-DSC02346 | terras, tante-muur, ronde-tafel |
| Feesten (beide varianten) | bar/…-0317.JPG (Mike Rikken, 2022) | bar-tap |
| Drieluik "Bar en feesten" | bar/…-0313.JPG (Mike Rikken, 2022) | bar-feestzaal |
| Nog niet gebruikt | bar/…-0325.JPG (statafels, neon) | bar-statafels |

Gebruiksrecht foto's Mike Rikken (map beeld/bar): Tante Stoof mag ze op de eigen site gebruiken (bevestigd door de eigenaar, 8-12-2026).
| Kinderfeestjes | Glijbaan indoor speeltuin.jpg | glijbaan |
| Kom langs | Tante-Stoof-215.jpg | gevel |
| Delen op social media | Tante-Stoof-195.jpg | deelbeeld.jpg |

Nieuwe foto omzetten (in de map website):
`ffmpeg -i beeld\FOTO.jpg -vf "scale='min(1600,iw)':-2" -c:v libwebp -quality 72 beeld\web\naam-1600.webp`
(en hetzelfde met 800).

## Nog te doen

1. **Filmpjes in het drieluik**: het raam Spelen speelt nu 10 sec van het speeltuinfilmpje (glijbaan).
   Afspraak (8-12-2026): alleen het raam Spelen beweegt; Restaurant en Bar blijven een stilstaande foto.
   Er komt een nieuw speeltuinfilmpje (liggend, kinderen in actie, toestemming ouders). Film omzetten:
   `.\gereedschap\video-maken.ps1 -Bron "beeld\film.mp4" -Naam restaurant-film -Start 0 -Duur 8`
   en dan de `<video class="luik-film">` in dat raam zetten (voorbeeld staat als commentaar in index.html).
   Liggend filmen, onderwerp in het midden: het raam is op de computer hoog en smal, op mobiel breed en laag.
2. **Eten**: er zijn nog geen foto's van gerechten (proeverij, Flammkuchen, lunch). Echte foto's, geen AI.
3. **Catering**: fotoplek "Foto nodig: opgebouwd buffet of barbecue op locatie".
4. **Openingstijden**: bevestigd door de eigenaar (8-12-2026).
5. **Reserveren**: de Taurus-widget (zwevende knop) staat op de pagina. De oranje knoppen laten de blauwe Taurus-knop oplichten met een tekstballon (js/nu.js deel 3); in die module boeken gasten ook de proeverij. Bij Taurus navragen of er een directe link is die het formulier meteen opent.
6. **Subpagina's**: menukaart/, feesten-partijen/, proeverij/ en spelen/ zijn klaar (9-12-2026); kerst/ staat er als test (27-12-2026). Nog niet: vacatures, privacy, contact, reserveren.
8. **Gele labels "Vervangen door"**: op elke foto die nog vervangen moet worden staat wat er moet komen (zoek in de code op `vervang-label`). Nieuwe foto erin, label weg. Ook de 3 reviews op de homepage zijn nog plekken.
7. **Logo**: nog niet aangeleverd; nu staat de naam als tekst.

## Samenwerken en online zetten

- De code staat op GitHub: **tantestoof-hellendoorn/website** (openbaar, want de site zelf is ook openbaar; geen wachtwoorden of sleutels in deze map zetten).
- De branch `main` is de live versie. Medewerkers werken in een eigen branch en dienen een **pull request** in; de eigenaar of de vervanger keurt goed (zie `.github/CODEOWNERS`).
- Na elke wijziging op `main` zet GitHub Actions de site automatisch online op Cloudflare (`.github/workflows/publiceren.yml`, met de sleutel als geheim `CLOUDFLARE_API_TOKEN`).
- Testadres: https://tantestoof.markdierink.workers.dev (Google blijft weg via `_headers`). Bij live gaan: `upload-maken.py --live` in de workflow.
