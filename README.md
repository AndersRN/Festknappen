# Festknappen

**Version 1 beta 2** · [Tilføj i HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=AndersRN&repository=Festknappen&category=plugin) · [Hent spillet som ZIP](https://github.com/AndersRN/Festknappen/archive/refs/heads/main.zip) · [Hent videopakken](https://github.com/AndersRN/Festknappen/releases/download/v1.0.0-beta.1/Festknappen-videoer-v1.zip)

Et dansk festspil til Home Assistant. Sæt en skærm frem, og lad gæsterne trykke på den røde knap. Måske skal de holde en nytårstale, udfordre en makker eller indføre en ny lov for hele selskabet.

Spillet virker uden ekstra enheder, scripts eller mediefiler. Du kan tilføje lys, oplæsning og videoklip i kortets grafiske editor.

## Prøv spillet i browseren

Vælg **Hent spillet som ZIP** ovenfor, og pak spillet ud. Åbn `index.html` for at spille eller `demo.html` for at prøve editoren med fiktive enheder. Vælg **Vært** for at prøve et bestemt spil uden at bruge præmier eller aktivere enheder.

## Installer i Home Assistant

### Med HACS

1. Vælg **Tilføj i HACS** øverst på siden. Du kan også åbne **HACS → ⋮ → Custom repositories**, indsætte `https://github.com/AndersRN/Festknappen` og vælge **Dashboard**.
2. Hent **Festknappen** i HACS, og genindlæs browseren.
3. Redigér dit dashboard, vælg **Tilføj kort → Festknappen**, og gem. På en fælles skærm kan du bruge panelvisning med Festknappen som eneste kort.

<details>
<summary>Manuel installation uden HACS</summary>

1. Hent og udpak spillets ZIP-fil, og kopiér `dist/Festknappen.js` til `/config/www/Festknappen.js`. Genstart Home Assistant, hvis du lige har oprettet mappen `www`.
2. Gå til **Indstillinger → Dashboards → ⋮ → Ressourcer**, og tilføj `/local/Festknappen.js?v=1.0.0-beta.2` som JavaScript-modul. Du skal muligvis slå avanceret tilstand til.
3. Genindlæs browseren, og vælg **Tilføj kort → Festknappen**. Korttypen er `custom:festknappen-card`.

Brug kun én installationsmetode, så kortet registreres én gang.

</details>

## Sådan spiller I

Der er 85 indslag fordelt på 14 fællesskåle, 16 udfordringer, 12 bøder, 15 love, 22 spådomme og 6 dueller. Derudover kan I trække Jackpot.

Efter hvert tryk tæller knappen ned i fem minutter som standard. Alle drikke er valgfrie, og alkoholfrit tæller også.

| Spil | Hvad sker der? | Valgfri videofil | Varighed |
| --- | --- | --- | --- |
| 🥂 Fællesskål | Følg opfordringen, og skål sammen. | `Faellesskaal.mp4` | 5 sek. |
| 🎲 Udfordring | Løs en opgave på 30 sekunder. | `Udfordring.mp4` | 6 sek. |
| 🚨 Festpolitiet | Se din forseelse og bøde på skærmen. | `Festpolitiet.mp4` | 8 sek. |
| 📜 Den nye lov | En regel gælder i ti minutter, også efter næste tryk. | `Den-nye-lov.mp4` | 7 sek. |
| 🔮 Spåkuglen | Få en spådom for det nye år. | `Spaakuglen.mp4` | 8 sek. |
| ⚔️ Duellen | Vælg en makker, før opgaven afsløres. | `Duellen.mp4` | 6 sek. |
| 🎰 Jackpot | Få tre forsøg på den enarmede tyveknægt. Filmen vises ved 777. | `Jackpot.mp4` | 10 sek. |

**Jackpot** har som standard 15 % chance, når guldgaven er ledig, og sidste træk var et andet spil. Spillet holder styr på én guldgave, seks bordbomber og to konfettirør.

**Brug én fælles skærm.** Browseren gemmer pauser, love og præmier lokalt. De synkroniseres ikke mellem enheder. Nulstil om nødvendigt spillet i værtsmenuen før en ny fest.

## Lås værtsmenuen

På det gemte dashboard er **Vært** skjult, indtil du vælger en firecifret kode under **Spillet → Værtskode** og gemmer kortet. Tryk på **🔒 Vært** og indtast koden på skærmen. Menuen låser igen, når du lukker den eller efter 30 sekunders inaktivitet. Tre forkerte forsøg giver 15 sekunders ventetid.

Du kan ændre eller fjerne koden i editoren. Brug en særskilt festkode. Den gemmes læsbart i kortets konfiguration og beskytter kun mod gæsters tryk på skærmen. I den fritstående demo er menuen åben uden kode.

## Tilpas kortet

Start med at gemme kortet uden enheder. Tilføj derefter én funktion ad gangen. **Editorens testknapper aktiverer de valgte enheder.** Når du vil teste hele forløbet, skal du trykke på den røde knap på det gemte dashboard.

| Sektion | Indstillinger |
| --- | --- |
| Spillet | Festens navn, værtskode, lyde, pause fra 1 til 60 minutter og jackpotchance |
| Belysning | To lysgrupper, lysstyrke og valgfrit lysscript |
| TV og lyd | Videoafspiller, filmmappe, oplæsning, musikafspiller og forsinkelser |
| Google Cast | Modtager samt stier til det gemte dashboard og den valgte visning |

### Video og musik

[Hent videopakken med lyd (ZIP, 46 MB)](https://github.com/AndersRN/Festknappen/releases/download/v1.0.0-beta.1/Festknappen-videoer-v1.zip). Den er valgfri og hentes separat fra HACS. Du kan også bruge dine egne klip med filnavnene og varighederne i spiltabellen.

1. Pak ZIP-filen ud. Brug de syv MP4-filer i tabellen. Den ekstra fil i den oprindelige pakke kan udelades.
2. Læg filerne direkte i `/media/festfilm/` i Home Assistant, eller upload dem til roden af den lokale mediemappe. Behold filnavnene.
3. Åbn kortets editor, vælg dit TV under **TV og lyd → Videoafspiller**, og slå **Brug MP4-klip fra mediemappen** til.
4. Vælg den sti nedenfor, der passer til placeringen. Gem kortet, og prøv **Test film med musikpause**.

| Placering i Home Assistant | Værdi i feltet **Mappe til video** |
| --- | --- |
| Direkte i den lokale mediemappe | `media-source://media_source/local/` |
| I undermappen `festfilm` | `media-source://media_source/local/festfilm/` |

**Test film med musikpause** bruger `Festpolitiet.mp4`. Hvis testen virker, men et andet spil fejler, så kontrollér det pågældende klips navn, store og små bogstaver og filendelse.

Hvis den valgte musikafspiller spiller, sætter kortet musikken på pause før filmen og forsøger som standard at genoptage den fem sekunder efter. Kortet bruger klippets forventede længde, TV-status og den valgte opstartstid. Forlæng forsinkelsen, hvis musikken overlapper oplæsningen.

### Oplæsning og Google Cast

Vælg en stemme, der understøtter dit sprog. Ved cloudbaseret oplæsning sendes teksten til den valgte udbyder. Brug en separat højttaler til oplæsning, hvis du viser dashboardet på en Nest Hub. Ellers kan lyden afbryde visningen.

Gem dashboardet, før du tester Cast. Brug HTTPS og administratorrettigheder. Understøttelse af Cast og berøring afhænger af skærmen.

### Lys og scripts

Kortet bruger lampernes muligheder for farver, dæmpning eller tænd/sluk. Ved direkte styring bruger det `scene.create` og `scene.turn_on` til at gemme og gendanne lyset. Hold dashboardet åbent under effekterne. Dvale eller tab af forbindelse kan afbryde både gendannelse og musik.

Et valgt lysscript overtager lysstyringen. Et valgt TV-script overtager hele forløbet for TV og lyd, også musikpausen og oplæsningen.

## Udvikling

Redigér spillet i `index.html` og Home Assistant-kortet i `src/card.js`. Kør `node build.cjs` fra projektmappen, og medtag den opdaterede `dist/Festknappen.js` i dit commit. Der kræves ingen npm-pakker.

[Rapportér en fejl på GitHub](https://github.com/AndersRN/Festknappen/issues). Oplys gerne, hvilket spil du trak, og hvilken skærm eller afspiller du brugte.
