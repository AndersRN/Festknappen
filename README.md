# Festknappen

Et dansk nytårsspil til Home Assistant. Tryk på den røde knap, og træk en udfordring, en duel, en ny lov eller et af fem andre festindslag. Et tryk låser normalt knappen i fem minutter. En lov gælder i ti minutter, selv om næste gæst trækker noget andet.

**Version 1 beta** · [Download ZIP](https://github.com/AndersRN/Festknappen/archive/refs/heads/main.zip) · [Tilføj i HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=AndersRN&repository=Festknappen&category=plugin)

## Prøv uden Home Assistant

Hent projektet som ZIP og pak det ud. Åbn **demo.html** for at prøve den grafiske editor med fiktive enheder. Åbn **index.html** for at spille i fuld skærm. Under **Vært** kan du prøve hvert spil uden at trække en rigtig præmie. Alle drikke er valgfrie.

## Installation i Home Assistant

Vælg én metode. Kortet kræver ingen scripts, hvis du vælger enhederne direkte.

### HACS via brugerdefineret repository

1. Kopiér den offentlige GitHub-adresse til projektet. I HACS vælger du ⋮ → Custom repositories, indsætter URL'en og vælger Dashboard.
2. Tilføj projektet og download Festknappen. Genindlæs browseren. Kontrollér ved behov, at ressourcen er registreret én gang som JavaScript-modul.
3. Redigér et dashboard. Tilføj kortet **Festknappen**. Brug gerne panelvisning med kun dette kort på en fælles skærm.

### Manuelt fra ZIP

1. Kopiér `dist/Festknappen.js` til `/config/www/Festknappen.js`. Hvis du lige har oprettet www, genstart Home Assistant.
2. Under Indstillinger → Dashboards → ⋮ → Ressourcer tilføjes `/local/Festknappen.js?v=1.0.0-beta.1` som JavaScript-modul. Ressourcer kan kræve avanceret tilstand.
3. Genindlæs siden og vælg Tilføj kort → Festknappen. Den tekniske korttype er `custom:festknappen-card`.

### Bruger du den gamle scriptbaserede udgave?

Behold den gamle ressource og opret en separat visning. Vælg dine hidtidige lys- og TV-scripts i editoren. Scriptet har forrang for direkte styring på sit område. Spilstatus er adskilt fra den gamle scriptbaserede udgave. Vælg kun én aktiv skærm til festen.

## Indstillinger

| Sektion | Valg |
| --- | --- |
| Spillet | Navn, lyde, pause fra 1 til 60 minutter og jackpotchance |
| Belysning | To grupper, lysstyrke og valgfrit lysscript |
| TV og lyd | TV, filmmappe, stemme, højttaler, musikafspiller og forsinkelser |
| Google Cast | Modtager og stier til et gemt dashboard og en visning |

Alle enheder er valgfrie. Start med et rent spil og tilføj et område ad gangen. Editorens testknapper kan faktisk styre enheder. Værtsmenuens spilprøver styrer ingen enheder. Gem dashboardet, før du tester Cast. Brug HTTPS og administratorrettigheder. Cast og touch afhænger af skærmen.

Lys med farvestyring får farver. Øvrige lamper bruger de funktioner, de oplyser, herunder dæmpning eller tænd/sluk. Ved direkte styring kræves scene.create og scene.turn_on. Kortet gemmer en midlertidig scene og forsøger at gendanne den. Hold dashboardet åbent under effekter. Lukning, dvale og tab af forbindelse kan afbryde gendannelse og musik. Egne scripts anbefales, hvis effekterne skal kunne fortsætte uden skærmen.

**Video er valgfrit.** Tilføj selv MP4-filer i /media/festfilm eller vælg en anden mappe. Film ligger separat fra HACS-kortet. Lad video være slået fra, hvis du ingen film har. Standardnavne og længder i sekunder er Faellesskaal.mp4 (5), Udfordring.mp4 (6), Festpolitiet.mp4 (8), Den-nye-lov.mp4 (7), Spaakuglen.mp4 (8), Duellen.mp4 (6), Jackpot.mp4 (10) og Dansegulvet.mp4 (5). Jackpotfilmen starter kun ved 777. Musik, der spillede før videoen, forsøges genoptaget efter fem sekunder. Timing afhænger af TV-status og ellers den valgte opstartstid. Hvis en lang oplæsning overlapper, forlæng forsinkelsen. Undgå at bruge Cast-skærmen som TTS-modtager.

**Spillets tilstand** gemmes lokalt i browseren. Værtsmenuen er ulåst. Præmier og timer synkroniseres ikke mellem enheder. Jackpotspillet kan vælges med standardchancen 15 %, når det ikke var sidste træk og guldgaven er ledig. Tre spin pr. runde. Der er én guldgave, seks bordbomber og to konfettirør. Nulstil i værtsmenuen før en ny fest. Ved cloud-TTS sendes oplæsningsteksten til din valgte udbyder.

## Udvikling

Redigér spillet i index.html og integrationen i src/card.js. Kør `node build.cjs` efter ændringer, så dist/Festknappen.js følger med. Ingen npm-pakker kræves. Betaversion testet i Chrome med simulerede Home Assistant-kald. Fysisk Cast, HACS og enhedsunderstøttelse skal verificeres på din installation.
