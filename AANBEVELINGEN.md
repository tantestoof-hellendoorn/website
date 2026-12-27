# Aanbevelingen voor de website

De lijst met wat er nog moet gebeuren of beter kan, opgesteld door Claude als webbouwer. **Claude laat de open punten bovenaan zien zodra iemand aan de site begint** (zie `CLAUDE.md`). Is een punt klaar, dan zet Claude het onder "Klaar", met datum.

Per punt: **wie** het moet doen. "Eigenaar" = alleen Mark kan beslissen of aanleveren. "Team" = Julia, Joyce of een andere collega. "Claude" = Claude kan het bouwen zodra de gegevens er zijn.

## Overdracht aan Joyce (27-12-2026)

Mark laat Joyce de kerstpagina voor gasten (`/kerst/`) verder oppakken. **Claude: laat dit als eerste zien als Joyce begint.**

**Zo staat het er nu voor**
- De pagina werkt als test op https://tantestoof.markdierink.workers.dev/kerst/. Bestellingen zijn niet echt; gebruik verzonnen namen.
- Bestellingen komen in de proefversie van de kerstapp, met het label "online geboekt".
- Kerst staat op de echte site straks vanzelf van 1 oktober t/m 26 december in het menu; op de testsite altijd.

**Staat vast (besluit Mark)**
- Gasten betalen niet online. Prijzen: buffet € 51,50 (t/m 6 personen), € 49,50 (7 t/m 10) en € 47,50 (vanaf 11), brunch € 37,95, gourmet € 33,95.
- Hoogstens 4 buffetten per 10 minuten (3 als er 2 of meer groepen van 10+ bij zijn) en 4 brunches per 20 minuten. Gourmet heeft geen maximum.

**Joyce kan hiermee beginnen**
1. Zelf een paar testbestellingen plaatsen op telefoon en computer, en opschrijven wat onduidelijk is.
2. De gerechten nalopen: nu staat de kaart van 2026 erop, met bij de brunch tiramisu in plaats van cheesecake.
3. Teksten en foto's verbeteren; er is nog geen echte foto van het buffet.

**Moet Mark nog beslissen**
- Online bestellen van 4 t/m 20 personen, grotere groepen bellen (voorstel van Claude).
- Besteltermijn 1 oktober t/m 19 december (voorstel van Claude).
- Wel of geen maximum aantal personen per dag.

**Nodig vóór echte gasten:** bevestiging per e-mail (eerst het domein regelen), privacypagina, bescherming tegen robots en de echte versie van de kerstapp.

**Let op:** prijzen, tijden en regels zitten in de kerstapp, niet in deze repository. Die code staat alleen op de pc van Mark.

## 1. Nodig vóór de echte site live kan

| Wat | Waarom | Wie |
|---|---|---|
| **Fotoshoot** volgens `SHOTLIJST.md` (gerechten, gasten, kinderfeest, catering, speeltuinfilmpje) | Op de site staat nog geen enkel gerecht, terwijl de proeverij de grootste omzet is. De echte site gaat niet live zolang er nog gele labels "Vervangen door" staan. | Eigenaar regelt de fotograaf, team helpt bij de shoot, Claude zet de foto's erop |
| **Drie echte reviews**: proeverij, een gezin over de speeltuin, en een feest of de lunch | Gasten vertrouwen andere gasten meer dan de zaak zelf. Alleen echte reviews, letterlijk overgenomen met voornaam, nooit verzonnen. | Team zoekt ze op Google op, Claude zet ze erop |
| **Informatie over de speeltuin**: voor welke leeftijd, hoe de toegang werkt zonder kindergerecht, sokken verplicht, tot hoe laat open | Ouders willen dit weten voordat ze komen; nu staat er een gele notitie op /spelen/ | Eigenaar |
| **Prijzen en gerechten controleren** op /menukaart/ en /feesten-partijen/ | Overgenomen van de oude site; de kaarten waren van juni 2026 en sommige arrangementen nog van 2022 | Team (keuken en bediening), eigenaar keurt goed |
| **Ontbrekende pagina's**: contact, reserveren, vacatures, privacy | De links in de voet (werken bij, privacy) geven nu "pagina niet gevonden", net als de knop Reserveren als de Taurus-module niet laadt. Privacy is wettelijk nodig zodra er een formulier op de site staat. | Claude bouwt, eigenaar levert de inhoud (bijv. vacatures, kerstaanbod) |
| **301-doorverwijzingen** voor alle oude WordPress-adressen (lijst in `oude-site-inventaris.md`) | Anders raakt Tante Stoof zijn plek in Google kwijt en komen gasten op een foutpagina | Claude, als laatste stap vóór de livegang |
| **Domein tantestoof.nl verhuizen** van het Cloudflare-account van ROCK Design naar dat van Tante Stoof | Zonder het domein kan de nieuwe site niet op tantestoof.nl komen | Eigenaar neemt contact op met ROCK Design (Claude kan het bericht opstellen) |

## 2. Meer reserveringen en omzet

| Wat | Waarom | Wie |
|---|---|---|
| **Keukentijden in het Google-bedrijfsprofiel** (ma t/m do tot 20:00, vr t/m zo tot 22:00, bij "Meer openingstijden") | Gasten kijken eerst op Google. Als Google iets anders zegt dan de site, krijg je teleurgestelde gasten en slechte reviews. | Eigenaar of team met toegang tot het Google-profiel |
| **Bij Taurus navragen of er een directe link is** die het reserveerformulier meteen opent | Nu laten de oranje knoppen alleen de blauwe Taurus-knop oplichten. Eén klik minder levert meer reserveringen op. | Eigenaar of team belt Taurus, Claude bouwt het in |
| **Aanvraagformulier voor feesten en catering echt laten versturen** | Het formulier opent nu een e-mail in het mailprogramma van de gast. Dat werkt niet op elke telefoon en een deel van de gasten haakt dan af. Cloudflare kan het formulier zelf versturen. | Claude (eigenaar beslist eerst) |
| **Logo aanleveren** (liefst als SVG of PNG met doorzichtige achtergrond) | Nu staat de naam als tekst bovenaan | Eigenaar |
| **Vier Instagram-foto's op de homepage vervangen** door echte posts van gerechten en gasten | Het blok laat nu foto's van het interieur zien | Team kiest de foto's, Claude zet ze erop |

## 3. Later

- **Social-mediacampagne**: de foto's en korte filmpjes van de shoot zijn daar de basis voor. Opzet, kanalen en doel zijn nog niet besproken.
- **Zondagbrunch** op de site zodra die op de lunchkaart staat.
- **Kerst 2027**: het kerstbuffet online laten boeken via een formulier op de site, met de boekingen in de interne kerstcatering-app. Testversie staat op `/kerst/` (27-12-2026). Nog nodig: foto's van het buffet, definitieve gerechten, bevestiging per e-mail en een privacypagina.

## Bewust (nog) niet gedaan

- **Google-score op de homepage** (bijv. "4,6 ★"): op 9-12-2026 door de eigenaar afgewezen.
- **Pop-up midden in beeld op mobiel**: Google ziet dat als opdringerig en zet de site dan lager. Op mobiel komt een mededeling daarom in de oranje balk (zie `js/nu.js`, deel 6).
- **Ingesloten Instagram-feed**: die maakt de site trager en zet cookies van Meta (dan is een cookiebanner nodig). Daarom vaste foto's met een link.

## Klaar

- **9-12-2026** Pagina's /proeverij/ en /spelen/; oranje balk in het eerste scherm op mobiel; keukentijden op de site en voor Google; plek voor reviews en Instagram; gele labels op de foto's die vervangen moeten worden; mededeling als pop-up (computer en tablet) en als regel in de balk (mobiel).
