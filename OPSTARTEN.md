# Opstarten: zo ga je aan de slag met de website

Voor nieuwe collega's die aan de site gaan werken (eerst Julia en Joyce). Reken op ongeveer een half uur. Daarna lees je `WERKEN-MET-CLAUDE.md`: hoe je met Claude werkt en hoe je het beste resultaat krijgt.

## Deel A – Voor Mark (eenmalig, vóór de eerste werkdag)

1. **Claude-account**: geef de collega een plek in het Claude Team-abonnement van Tante Stoof. Ze krijgt dan een uitnodiging per e-mail. Controleer in de beheerinstellingen van het abonnement dat haar plek **Claude Code** mag gebruiken; dat heeft ze nodig om aan de site te werken.
2. **GitHub**: vraag haar GitHub-gebruikersnaam (zie deel B, stap 2). Nodig haar daarna uit in de organisatie: github.com/tantestoof-hellendoorn → **People** → **Invite member**.
3. **Schrijfrechten**: geef haar recht om voorstellen te maken. Ga naar de repository *website* → **Settings** → **Collaborators and teams** → **Add people**, kies haar naam en de rol **Write**.
   Met "Write" kan ze voorstellen indienen, maar niets zelf online zetten: `main` is beveiligd en elk voorstel heeft een goedkeuring nodig.
4. **Alleen voor Joyce (plaatsvervanger)**: zet haar ook in het team **goedkeurders** (organisatie → **Teams** → goedkeurders → **Add a member**). Dan kan zij voorstellen van anderen goedkeuren als Mark er niet is.
5. **P-schijf**: controleer of ze vanaf haar pc bij `P:\Restaurant\Website\Foto's originelen` kan.

Liever dat Claude stap 2 tot en met 4 voor je doet? Zeg in een gesprek met Claude: "Nodig [GitHub-naam] uit voor de website, met schrijfrechten" (en voor Joyce: "en zet haar bij de goedkeurders").

## Deel B – Voor de collega zelf

1. **Claude installeren**
   - Accepteer de uitnodiging voor Claude in je e-mail en maak je account af.
   - Download de Claude-app voor Windows via **claude.ai/download**, installeer hem en log in met je eigen account (niet met het gastaccount van de keukenschermen).
2. **GitHub-account maken**
   - Ga naar **github.com** → **Sign up**. Gebruik je eigen e-mailadres en kies een gebruikersnaam, bijvoorbeeld "julia-tantestoof".
   - Stuur je gebruikersnaam naar Mark (alleen de naam, nooit je wachtwoord).
   - Accepteer de uitnodiging van **tantestoof-hellendoorn** die je daarna per e-mail krijgt.
3. **De site op je pc zetten** (Claude doet het werk)
   - Maak in **Documenten** een lege map **Website Tante Stoof**.
   - Open de Claude-app, ga naar het tabblad **Code** en kies die map als werkmap.
   - Typ of spreek in:
     > Ik ben [voornaam] van Tante Stoof. Zet de website van GitHub (tantestoof-hellendoorn/website) in deze map en stel alles in wat ik nodig heb.
   - Claude installeert dan de benodigde programma's (Git en GitHub CLI) en haalt de site op. Claude vraagt soms toestemming om iets te installeren of uit te voeren: lees wat er staat en klik op toestaan als het over de website gaat.
   - **Inloggen bij GitHub doe je zelf**: Claude opent een venster in je browser, jij logt in. Claude ziet of typt je wachtwoord nooit.
4. **Eerste gesprek**
   - Begin een **nieuw gesprek** in het tabblad Code, met dezelfde map. Pas dan leest Claude de afspraken van de site (die stonden er bij het vorige gesprek nog niet).
   - Typ: *"Hallo, ik ben [voornaam] en ik ga voor het eerst aan de site werken."*
   - Claude geeft dan een korte uitleg en laat zien wat er nog openstaat. Kies iets kleins om mee te beginnen, bijvoorbeeld een prijs controleren op de menukaart.

## Klaar? Zo controleer je het

- Je kunt de testsite openen: https://tantestoof.markdierink.workers.dev
- Je hebt een eerste kleine wijziging gevraagd, en Claude heeft daar een voorstel (pull request) van gemaakt.
- Mark (of Joyce) heeft het voorstel goedgekeurd, en een paar minuten later staat het op de testsite.

## Hulp nodig?

Vraag het eerst aan Claude: "Het lukt niet om … , wat moet ik doen?" Lukt het dan nog niet, neem contact op met Mark.
