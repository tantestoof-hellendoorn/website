# CLAUDE.md – website Tante Stoof

Dit bestand leest Claude (Claude Code) als eerste wanneer iemand van Tante Stoof aan de website werkt. Het is bedoeld voor iedereen in het team: de eigenaar, zijn plaatsvervanger en medewerkers. Zo weet elke Claude, op elke pc en onder elk account, wat er al besloten is.

**Deze repository is openbaar.** Zet hier nooit wachtwoorden, sleutels, klant- of personeelsgegevens, privé-adressen of telefoonnummers van medewerkers in. Alleen wat ook op de website zelf mag staan.

## Hoe je met de gebruiker praat

- Antwoord altijd in het **Nederlands**.
- De gebruikers zijn horecamensen, geen programmeurs. Leg vaktermen kort uit (bijvoorbeeld "pull request" of "branch") en houd het concreet.
- Denk mee als webdeveloper én als horecaondernemer: wat levert het op voor gasten, reserveringen en omzet?
- Berichten kunnen ingesproken zijn (spraakdicteren). Lees ze welwillend en vraag na als iets onduidelijk is.

## Werkwijze (verplicht, zodat iedereen kan zien wat er gebeurd is)

0. **Wie werkt er en is diegene nieuw?** Weet je niet met wie je praat, vraag dan eerst de voornaam (die heb je ook nodig voor `WIJZIGINGEN.md`). Staat die naam nog niet als opdrachtgever in `WIJZIGINGEN.md`, of zegt de gebruiker dat hij of zij nog niet met Claude heeft gewerkt, dan is het een **nieuwe gebruiker**. Begin dan met een korte welkomstuitleg op basis van `WERKEN-MET-CLAUDE.md` (hooguit 10 regels, in gewone taal):
   - wat je voor ze kunt doen (teksten, prijzen, foto's van de P-schijf, nieuwe pagina's, pop-ups, de site laten zien op mobiel en computer, advies);
   - dat niets vanzelf online gaat: elke wijziging wordt een voorstel dat een goedkeurder goedkeurt, dus ze kunnen niets kapotmaken;
   - de vijf belangrijkste tips: één wens per bericht, zeg op welke pagina, wees concreet, kijk het resultaat na, controleer prijzen en tijden zelf;
   - waar ze de volledige uitleg vinden (`WERKEN-MET-CLAUDE.md`) en twee of drie voorbeeldzinnen om mee te beginnen.
   Laat daarna de open aanbevelingen zien (stap 1). Geef de welkomstuitleg één keer; daarna alleen nog als iemand erom vraagt. Leg in de eerste gesprekken vaktermen extra goed uit en zeg steeds wat je gaat doen voordat je het doet.
1. Lees eerst dit bestand, `LEESMIJ.md` (mappen, foto's, wat nog te doen is), de laatste regels van `WIJZIGINGEN.md` en `AANBEVELINGEN.md`.
   **Laat bij het begin van elk gesprek over de site de open aanbevelingen zien** (uit `AANBEVELINGEN.md`, deel 1 en 2): kort, hooguit 5 punten, de belangrijkste eerst, met wie het moet doen. Vraag of de gebruiker met een ervan aan de slag wil. Begint de gebruiker meteen met een eigen opdracht, voer die dan eerst uit en noem de aanbevelingen kort aan het eind.
   Punten die alleen de eigenaar kan beslissen of aanleveren, vul je niet zelf in. Is een punt klaar, verplaats het dan in `AANBEVELINGEN.md` naar "Klaar", met datum.
2. Haal de nieuwste versie op (`git pull` op `main`) en maak een **nieuwe branch** voor de wijziging. Werk nooit direct op `main`: `main` is de live site en is beveiligd.
3. Voeg in dezelfde wijziging **één regel toe bovenaan `WIJZIGINGEN.md`**: datum, wie de opdracht gaf, de opdracht in de woorden van de opdrachtgever, en wat er veranderd is.
4. Dien een **pull request** in. Zet in de beschrijving altijd:
   - **Opdracht:** wie, wanneer, en de opdracht zo letterlijk mogelijk;
   - **Wat is er veranderd:** in gewone taal, per pagina;
   - **Nog open / te controleren:** wat de goedkeurder moet nakijken.
5. Online zetten (samenvoegen met `main`):
   - **Opdracht van de eigenaar zelf:** geen goedkeuring van een ander nodig. Zodra de eigenaar zegt dat het online mag ("zet online", "akkoord"), voegt Claude de pull request zelf samen met beheerdersrechten (`gh pr merge <nr> --squash --admin`). Nooit zonder dat uitdrukkelijke akkoord.
   - **Opdracht van iemand anders:** een goedkeurder (team `goedkeurders`, zie `.github/CODEOWNERS`) keurt goed op GitHub. Claude voegt dan niet zelf samen.

   Daarna zet GitHub Actions de site automatisch online (`.github/workflows/publiceren.yml`). Controleer na een paar minuten het testadres.
6. Is iets besloten dat ook voor later geldt (bijvoorbeeld "geen webshop" of "alleen het raam Spelen beweegt")? Zet het dan ook onder **Besluiten** hieronder, met datum.

Testadres: https://tantestoof.markdierink.workers.dev (Google blijft weg via een noindex-kop). Handmatig publiceren kan alleen vanaf de pc van de eigenaar en is alleen een noodroute.

## Over de zaak (voor wie de site schrijft)

- Restaurant Tante Stoof, Sanatoriumlaan 6, 7447 PK Hellendoorn. Telefoon 0548-681046, info@tantestoof.nl.
- **Gasten:** 98% komt van buiten het vakantiepark. Richt je op dagjesmensen en gasten uit de regio, niet op parkgasten.
- **Gezinnen** zijn een belangrijke doelgroep: er is een buitenspeeltuin en sinds 2026 ook een binnenspeeltuin (ook bij slecht weer).
- **Proeverij** (grootste omzet): in het weekend vanaf 16:00 een onbeperkt proeverijconcept, elke 20 minuten een nieuwe ronde.
- Lunch (op zondag 11:00-14:00), borrel (14:00-16:00), à la carte, buffetten, barbecues, feesten en catering.
- Reserveren loopt via de **Taurus**-reserveerknop op de site; daarin boeken gasten ook de proeverij en kinderfeestjes.

## Besluiten

- **8-12-2026 – Statische site.** Losse HTML-pagina's, geen WordPress, database of plugins. Claude bouwt en onderhoudt; wijzigingen lopen via Claude en een pull request.
- **8-12-2026 – Eisen:** snel op mobiel; kaarten als gewone tekst op de pagina (een PDF is nooit de enige versie); gestructureerde gegevens (schema.org Restaurant/Menu).
- **8-12-2026 – Homepage:** het drieluik (Restaurant, Spelen, Bar en feesten). Alleen het raam Spelen beweegt; de huidige stijl en foto's blijven (een nieuwe huisstijl is afgewezen).
- **8-12-2026 – Geen webshop meer** (werd nauwelijks gebruikt). Catering via een aanvraag; arrangementen staan als tekst op `/feesten-partijen/`.
- **8-12-2026 – Foto's:** alleen echte foto's, geen AI-beelden. De barfoto's van Mike Rikken mogen op de eigen site.
- **9-12-2026 – Originele foto's** staan centraal op de P-schijf: `P:\Restaurant\Website\Foto's originelen` (niet op GitHub: te groot en de repository is openbaar). Nieuwe foto's komen daar ook. Niet via WhatsApp sturen, dat maakt ze te klein. Op GitHub alleen de webversies in `beeld/web/`.
- **9-12-2026 – Kinderfeestjes** boeken via de Taurus-knop, niet via een aanvraagformulier.
- **9-12-2026 – Hosting:** Cloudflare (Workers, statische bestanden). Code op GitHub in `tantestoof-hellendoorn/website`; elke wijziging op `main` gaat automatisch online.
- **9-12-2026 – Keukentijden:** keuken ma t/m do tot 20:00, vr t/m zo tot 22:00 (zaak open 10:00-22:00). Overal gelijk houden: site, `js/nu.js`, schema en Google-bedrijfsprofiel.
- **9-12-2026 – Foto's die nog vervangen moeten worden** krijgen een geel label `vervang-label` ("Vervangen door: …"). `upload-maken.py --live` weigert te publiceren zolang er nog een label staat.
- **9-12-2026 – Reviews:** alleen echte reviews, letterlijk overgenomen met voornaam. Nooit zelf verzinnen of herschrijven. Instagram als vaste foto's met een link, geen ingesloten feed (traag en cookies van Meta).
- **27-12-2026 – Kerst bestellen** (`/kerst/`, `js/kerst.js`, `css/kerst.css`): tijden, prijzen en regels komen van het loket van de kerstapp (aparte server, code niet in deze repository). Zet dus nooit prijzen of tijden in de pagina zelf. Nu gekoppeld aan de proefversie; vóór de livegang het adres `LOKET` in `js/kerst.js` omzetten naar de echte versie. Gasten betalen niet online.
- **27-12-2026 – Kerst in het menu** alleen van 1 oktober t/m 26 december (`data-seizoen` op de menuregel, code in `js/nu.js`, blok 0a). Op de testwebsite altijd zichtbaar. De link onderaan de pagina blijft het hele jaar.
- **Vóór de livegang:** voor élk oud WordPress-adres een 301-doorverwijzing (lijst in `oude-site-inventaris.md`). Pas dan het domein omzetten en publiceren met `--live`.

## Nog open (vraag ernaar voordat je hier iets aan bouwt)

- Domein tantestoof.nl staat nog in het Cloudflare-account van ROCK Design: verhuizen is nog niet geregeld.
- Pagina's die nog ontbreken: vacatures, privacy, contact, reserveren (zie `LEESMIJ.md`). Proeverij en spelen zijn klaar (9-12-2026).
- Wens voor kerst 2027: het kerstbuffet online laten boeken via een formulier op de site, waarvan de boekingen in de interne kerstcatering-app terechtkomen. Gasten mogen die app zelf niet zien. Testversie staat op `/kerst/` (27-12-2026); nog nodig: bevestiging per e-mail, privacypagina, definitieve gerechten en besteltermijn.
- Social media: later, nog niet besproken.
