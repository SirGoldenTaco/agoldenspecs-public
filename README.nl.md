<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenSpecs

Een specificatierapport van het apparaat waarop het draait: Windows en Linux pc's, Android telefoons en tablets, en Android TV / Google TV.

Gratis en open source. De downloads zijn gebouwd van de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Checking it yourself](#checking-it-yourself)).

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Frans is met de hand geschreven; de andere zijn vertaald met AI-modellen (een lokaal model, en Claude voor de regels die nieuw zijn in 2.0) en vervolgens gecontroleerd: een paar regels kunnen een beetje stijf klinken. Correcties zijn welkom (open een issue).

The app opent in de taal van je apparaat als die beschikbaar is, anders in het Engels. **Settings → Language** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload. Het rapport op het scherm, zowel afbeeldingen als het .txt-rapport, volgt de taal (titels, labels en waarden; modelnamen blijven zoals ze zijn). Op Android kunnen sommige waarden die uit meerdere delen bestaan nog steeds in het Engels worden weergegeven.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Het scherm met specificaties"></a><br><b>Het scherm met specificaties</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Configurator"></a><br><b>Configurator</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Zeer gedetailleerd (licht)"></a><br><b>Zeer gedetailleerd (licht)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Instellingen"></a><br><b>Instellingen</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Telefoonweergave (AMOLED)"></a><br><b>Telefoonweergave (AMOLED)</b></td></tr>
</table>

<sub>De screenshots tonen de eigen schermen van de app met een verzonnen pc en een verzonnen telefoon (echte namen van onderdelen, van niemands apparaat): niets erin is van een echte computer gelezen. De telefoonafbeelding is dezelfde pagina op telefoonformaat.</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Startconfiguratie** elke instelling. Er verandert niets tenzij je het verandert; **Alles behouden en beginnen** laat alles zoals het is, en Instellingen → Startconfiguratie → **Voer de startconfiguratie opnieuw uit** toont het opnieuw. Op een computer zijn de stappen pictogrammen op een pad bovenaan (klik op een ervan om er meteen heen te gaan), elke stap toont met **Ongedaan maken** wat je hebt veranderd, en Terug en Volgende blijven in beeld. Op een tablet is het één scherm om alles snel na te lopen, op een telefoon één groep per scherm. **Vraag voordat je afsluit** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst vragen.

## Wat het doet

- **Het scherm met specificaties:** je apparaat als banner met de belangrijkste onderdelen en een totaalscore; in een breed computervenster ook **Nu** (hoe druk de processor, de grafische kaart en het geheugen zijn en hoe vol de systeemschijf is, elke 3 seconden van deze pc gelezen zolang het scherm open is) en een kaart per hoofdonderdeel met de score ervan.
- **Vier niveaus:** Minimaal, Algemeen, Gedetailleerd en Zeer gedetailleerd.
- **Een kaart per onderdeel:** systeem, processor, grafische kaart, geheugen, moederbord, schijven, beeldschermen, netwerk, audio, batterij, camera's, besturingssysteem…
- **Vier extra tabbladen (Windows en Linux):**
  - **Configurator:** je onderdelen links; kies er een en kies een ander uit de volledige lijst (zoeken, sorteren, **Alleen wat past**) om te zien welke score de aangepaste pc zou halen voor games, werk en dagelijks gebruik, de controles van **Voordat je koopt** (socket en moederbord, soort geheugen, voeding, de lengte van de kaart ten opzichte van je behuizing, een processor die de kaart zou afremmen) en een fps-schatting voor 12 games. Windows kan de voeding, behuizing en koeler niet uitlezen, dus die vul je één keer in. **Opslaan als configuratie**, **Deelcode ophalen**, **Vergelijk met mijn pc**, **Terug naar mijn pc**.
  - **Vergelijken:** je opgeslagen configuraties (hernoemen, verwijderen) en deelcodes. Een code (zoals `AGS1-0400-800N-…`) bevat alleen de onderdelen: geen namen en geen serienummers. Beide scores naast elkaar, per onderdeel en per gebruik.
  - **Ranglijst:** waar je pc staat tussen 5.000 typische pc's, met zoeken en filters, je zwakste onderdeel en waar een vervanging je zou brengen. De typische pc's zijn samengesteld op basis van hoe gangbaar elk onderdeel is (aandelen uit de Steam Hardware Survey, opgeslagen in de app): het zijn geen pc's van echte mensen.
  - **Controles:** waarschuwingen (schijven die vol raken, schijfgezondheid, geheugen onder zijn nominale snelheid of één enkele geheugenmodule, een oud BIOS, harde schijven, batterijslijtage), **Wat er nog bij kan** (geheugensleuven, schijven, schermen, USB, voeding), **Gewijzigd sinds** een eerdere scan (één scan per dag wordt bewaard, de nieuwste 30) en **Kan hij deze game draaien?** (zie *Wat het via het internet verstuurt*).
  - De scores komen uit een onderdelenlijst in de app (`web/parts.js`); **Opnieuw ophalen** haalt de nieuwste kopie van dat bestand uit deze repository.
- **Opslaan als JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) of `~/aGolden/aGoldenSpecs/Files` (Linux), of de map die je kiest (zie *Waar het dingen bewaart*); `Documents/aGoldenApps/aGoldenSpecs` op Android: een afbeelding van alle hardware en dezelfde lijst als tekst.
- **Snelle samenvattingsafbeelding:** één afbeelding om te delen. Op een breed venster staat hij naast het rapport, precies zoals hij wordt opgeslagen, met **Afbeelding opslaan** en **Afbeelding kopiëren** (kopieert het naar het klembord, alleen wanneer je erop drukt). Bovenin staan de vier niveaus als vier kleine afbeeldingen: druk op er een om het niveau te kiezen. Op een smal venster slaat de knop **Snelle samenvattingsafbeelding** het op. Het volgt het gekozen niveau en houdt bij wat het rapport op dat niveau bevat: Minimaal toont de zes hoofdonderdelen met elk item alleen met de naam; de andere niveaus tonen elk onderdeel en elk item (elke schijf, elk scherm) met de bijbehorende feiten. Niets wordt afgekapt of samengevat, dus de afbeelding groeit met het niveau. Het niveau staat onderaan de afbeelding.
- **Veilig om te delen:** de naam die je aan het apparaat hebt gegeven (bijvoorbeeld "Alex's PC") en de namen van Bluetooth-apparaten worden weggelaten uit de pagina, de opgeslagen bestanden, hun bestandsnamen en de samenvattingsafbeelding; de fabrikant en het model worden in plaats daarvan weergegeven. Ze blijven verborgen totdat je op **Persoonlijke info weergeven** op het Scherm met specificaties drukt of **Instellingen → Privacy → Persoonlijke info weergeven (apparaat-, gebruiker- en Bluetooth-namen)** inschakelt, standaard uit.
- **Voeg een "Gemaakt met" link toe (optioneel, uit):** een selectievakje op het Scherm met specificaties. Aangevinkt, eindigen de opgeslagen afbeelding en tekst met een link naar deze repository; niet aangevinkt, noemen ze de app en de versie, maar bevatten geen link.
- **Zoeken ↗:** naast elk onderdeel: een zoekopdracht ernaar (op de website van de fabrikant zelf wanneer de fabrikant bekend is), in je browser.
- **✨ Leg het uit (optioneel, AI begint op Uit):** waar het apparaat goed en zwak in is, en wat je eerst moet upgraden, van de AI die je kiest.
- **Internet staat eerst uit.** Instellingen → AI/Internet → **Internet** staat uit de eerste keer dat je de app opent: **Opnieuw ophalen** is niet zichtbaar en **Kan hij deze game draaien?** meldt *Internet staat uit in deze app* totdat je het aanzet. Als je het weer uitzet, zie je eerst een lijst van alles wat daardoor stopt. Niet gestopt door deze schakelaar: *Controleer op updates* (eigen schakelaars onder Updates).
- **AI begint op Uit.** Instellingen → AI/Internet → **Wie beantwoordt ✨** begint op **Uit**: de ✨-knop is niet zichtbaar en er wordt nooit iets naar een AI gestuurd. De keuzes: **Claude** (je eigen Claude API-sleutel), **OpenRouter** (je eigen OpenRouter-sleutel; gratis of betaalde modellen), **Andere dienst** (elk OpenAI-compatibel adres met sleutel dat je invult) en **Op deze pc (Ollama)** (een model op deze computer: er verlaat niets de computer). Met internet uit kan alleen Ollama antwoorden.
- **Back-up (optioneel, uit, Windows en Linux):** het opslagpictogram naast Instellingen. Een kopie van de instellingen van de app (je sleutels alleen in een kopie die met een wachtwoord is vergrendeld) gaat naar de plekken die je kiest: **een map** (OneDrive-, Google Drive- of Dropbox-mappen werken ook), **een USB-stick** (gekopieerd wanneer hij is aangesloten) of **WebDAV / Nextcloud** (een adres dat je invult; alleen zolang internet aan staat). **Bij elke wijziging**, **Eén keer per dag** of **Alleen als ik erop druk**; de laatste 10 kopieën worden op elke plek bewaard, en elke kopie wordt ook bewaard in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Vergrendelen met een wachtwoord**: de kopie wordt versleuteld (AES-256-GCM, met een sleutel die met scrypt uit je wachtwoord wordt gemaakt); het wachtwoord kan niet worden hersteld. **Vergelijken** toont wat een kopie zou veranderen en **Terugzetten** zet hem terug (eerst wordt een kopie van de huidige stand gemaakt). Elke kopie noemt het apparaat met een verzonnen label (zoals *PC 4F2A*), nooit met de naam van je pc.
- **Instellingen in een breed venster:** elke groep is een kaart, in 2 of 3 kolommen, met één zoekveld bovenaan, en Updates en het Gevaarlijk gebied over de hele breedte onderaan.
- **Touchscreens:** veeg naar links of rechts om van tabblad te wisselen.
- **Geen serienummers, geen MAC-adressen, geen IP-adressen, geen Wi-Fi-namen:** ze worden nooit verzameld. Een netwerkadapter waarvan Windows de snelheid niet rapporteert, toont **Onbekend** in plaats van een verzonnen nummer.
- **Rapport apart opslaan (optioneel, uit):** slaat een nieuw rapport op wanneer er iets is veranderd. Uit: rapporten worden alleen opgeslagen wanneer je op Opslaan drukt.
- **Updates:** *Controleer op updates* (bovenaan en in Instellingen → Updates; Android: omlaag trekken) opent een scherm met elke stap; geïnstalleerd alleen wanneer je op Bijwerken drukt. *Controleer op updates wanneer de app opent* is optioneel. *Installeer direct wanneer ik op Controleer op updates druk* (Instellingen → Updates, uit) installeert een versie die een door jou gestarte controle vindt.
- **Jouw uiterlijk:** Licht, Donker en AMOLED-thema's, tekstgrootte, systeemvakopties en *Start met Windows* (Linux: *Start wanneer ik inlog*), allemaal uit. Op Linux heeft het systeemvak-icoon AppIndicator-ondersteuning nodig (op GNOME, een extensie).

**Alles staat in eerste instantie uit.** Elke schakelaar in Instellingen staat uit de eerste keer dat je het opent (Internet ook, en AI op Uit), en de app gaat niet online totdat je Internet aanzet en op iets drukt (of op *Controleer op updates* drukt). Het thema volgt de licht/donkerinstelling van je apparaat totdat je er een kiest.

## Downloaden en uitvoeren

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenSpecs.exe`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Voer het uit. Er hoeft niets te worden geïnstalleerd.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan zeggen *"Windows heeft je PC beschermd"*: klik op **Meer informatie → Toch uitvoeren**. Om er zeker van te zijn dat het bestand echt is gebouwd van deze code, zie [Het zelf controleren](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenSpecs.AppImage`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Maak het uitvoerbaar: rechtsklik → Eigenschappen → *Sta toe dat het bestand als programma wordt uitgevoerd*, of `chmod +x aGoldenSpecs.AppImage`.
3. Open het. Er is niets te installeren, geen beheerdersrechten nodig. Als het niet opent, start het dan vanaf een terminal om te zien waarom; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

### Android 10 of nieuwer (telefoons, tablets, tv's)
1. Download **`aGoldenSpecs.apk`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) op je telefoon.
2. Open het en sta je browser toe apps te installeren wanneer Android dit vraagt.
3. Installeer. Updates komen alleen van deze repo.

Of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), die elke aGolden app installeert en bijwerkt.

De .exe en de AppImage draaien vanaf elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van uw Windows-account, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (de instellingen, vensterpositie, uw sleutels als u die toevoegt, uw opgeslagen configuraties en de onderdelen die u hebt ingevuld, één scan per dag voor Controles (de nieuwste 30, alleen onderdelen), de games die u hebt gecontroleerd, en de onderdelenlijst als u op *Opnieuw ophalen* drukt), `Files` (de rapporten die u opslaat, tenzij u een andere map kiest), `Backups` (alleen als u Back-up gebruikt) en, indien de app een hulpprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen uw account kan het openen, dus elk account
  op een gedeelde pc heeft een eigen map.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenSpecs`.
- **Android:** instellingen en sleutels blijven binnen de app; opgeslagen bestanden gaan naar `Documents/aGoldenApps/aGoldenSpecs` (oudere mappen worden hier één keer naartoe verplaatst; een bestand dat Android niet toestaat te verplaatsen, blijft waar het is).
- **De .exe (of AppImage) kan in elke map staan** en u kunt hem op elk moment verplaatsen: er hangt niets af van de locatie. Hij verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden hier één keer naartoe verplaatst vanuit `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en nog bestanden bevat, blijft in gebruik (er wordt niets automatisch verplaatst).
- **Sleutels en wachtwoorden (uw AI-sleutels, en de wachtwoorden voor WebDAV en Back-up) worden versleuteld opgeslagen:** op Windows met de eigen beveiliging van Windows voor uw account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen tijdens het uitvoeren van de app, dus u moet deze de volgende keer opnieuw invoeren), op Android in de Android Keystore.
  Een sleutel die een eerdere versie in platte tekst bewaarde, wordt de eerste keer dat deze wordt gelezen versleuteld.

**Instellingen → Waar bestanden worden opgeslagen → Wijzigen…** kiest een andere map; **Standaard gebruiken** keert terug. Wanneer u het wijzigt, vraagt de app of de reeds opgeslagen bestanden verplaatst moeten worden: er wordt niets verplaatst vanuit een map die u hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van de app zelf in staat, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** toont waar de app zelf staat.

## Wat het op uw PC aanraakt

### Windows
| | |
|---|---|
| **Leest** | Hardware en Windows informatie, via de open-source `systeminformation` bibliotheek (die Windows zelf bevraagt, bijvoorbeeld met WMI). Niets wordt gewijzigd. Zolang het scherm met specificaties **Nu** toont, elke 3 seconden de belasting van de processor, het geheugen en de systeemschijf. |
| **Voert uit** | Alleen voor de grafische meter van **Nu**, en alleen als er een NVIDIA-kaart is: `nvidia-smi` (NVIDIA's eigen tool, geïnstalleerd met het stuurprogramma) elke 3 seconden zolang dat scherm open is, om te lezen hoe druk de kaart is. Geen venster, er wordt niets gewijzigd; zonder deze tool meldt de meter dat het niet bekend is. |
| **Notities van aGoldenHub** | Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij bijwerkt, de-installeert of de app sluit, of door een tweede kopie van deze app wanneer je daar **Geforceerd sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je daar op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets uit; hij verwijdert ook een achtergebleven notitie bij het opstarten. Niets gaat online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (de rapporten die je opslaat) en `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (instellingen, vensterpositie, je sleutels als je die toevoegt, versleuteld, opgeslagen configuraties, ingevulde onderdelen, één scan per dag voor Controles, gecontroleerde games). Alleen met Back-up aan: de kopieën ervan in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` en in de map of op de USB-stick die je kiest. |
| **Wijzigingen aan Windows** | Alleen als je *Opstarten met Windows* inschakelt: één item in de opstartlijst van je gebruiker (Taakbeheer → Opstartapps), verwijderd wanneer je het uitschakelt. |
| **Administratorrechten** | Nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | Hardware- en systeem informatie, via de open-source `systeminformation` bibliotheek (die Linux' eigen bestanden en tools raadpleegt, zoals `/proc`, `/sys` en `lsblk`). Niets wordt gewijzigd. Enkele details (geheugenmodules, moederbord en BIOS) zijn alleen leesbaar door de systeembeheerder, dus deze kunnen ontbreken; de app vraagt nooit om administratorrechten. **Nu** leest de belasting elke 3 seconden zolang het zichtbaar is, en voert `nvidia-smi` uit voor de grafische meter als een NVIDIA-kaart die heeft (net als op Windows). |
| **Schrijft** | `~/aGolden/aGoldenSpecs/Settings` (instellingen, vensterpositie, je sleutels als je die toevoegt, versleuteld, opgeslagen configuraties, ingevulde onderdelen, één scan per dag voor Controles, gecontroleerde games), en `~/aGolden/aGoldenSpecs/Files` (de rapporten die je opslaat). Alleen met Back-up aan: de kopieën ervan in `~/aGolden/aGoldenSpecs/Backups` en in de map of op de USB-stick die je kiest. Tijdens een update die je kiest: de nieuwe `.AppImage` wordt naast de huidige gedownload en overschrijft deze. |
| **Wijzigingen aan je systeem** | Alleen als je *Starten bij inloggen* inschakelt: één bestand in `~/.config/autostart`, verwijderd wanneer je het uitschakelt. |
| **Administratorrechten** | Nooit gevraagd. |

### Android
| | |
|---|---|
| **Leest** | Android's hardware- en systeem informatie. |
| **Schrijft** | `Documents/aGoldenApps/aGoldenSpecs` (de rapporten die je opslaat) en zijn eigen privéopslag. |
| **Toestemmingen** | Internet; Wi-Fi-status (de details van de Wi-Fi-adapter); installeer eigen updates (Android vraagt). |
| **Root (optioneel)** | Alleen als je het toestaat: voegt details toe die Android alleen aan root toont (zoals de grootte van de opslagpartities), uitgelezen met `cat` / `blockdev`. Niets wordt gewijzigd. |

## Wat het via het internet verstuurt

**Op zichzelf:** niets. **Internet** (Instellingen → AI/Internet) staat eerst uit: totdat je het aanzet, gaan *Opnieuw ophalen*, *Kan hij deze game draaien?*, WebDAV-back-ups en de online AI-keuzes niet online. Updates hebben hun eigen schakelaars: het controleert alleen op updates wanneer je op *Controleer op updates* drukt (Windows en Linux; of omlaag trekt op Android), of elke keer dat het opent als je *Controleer op updates bij het openen van de app* inschakelt. Het installeert nooit automatisch: je drukt op Bijwerken, tenzij je *Direct installeren wanneer ik op Controleer op updates druk* inschakelt (dan installeert een controle die je start wat het vindt).

- **Op Windows** is de ingebouwde spellingcontrole uitgeschakeld, dus wordt er geen spellingwoordenboek gedownload wanneer de app opent.

Alles anders gebeurt alleen wanneer je de functie gebruikt:

- **Updatecontroles:** Windows en Linux vragen `github.com`: waar het adres van de "nieuwste release" van deze repo naar verwijst (dat is de nieuwste versie), en de directe downloadlink van het bestand wanneer je op Bijwerken drukt. Android vraagt `api.github.com` naar de nieuwste release van deze repo. Op Windows en Linux telt GitHub geen van beide mee voor de uurgrens; als het ooit "te veel" zegt, laat de app je weten wanneer je het opnieuw kunt proberen.
- **✨ Leg het uit (optioneel, AI begint op Uit):** het rapport als tekst (zonder serienummers of MAC-adressen) naar de AI die je hebt gekozen: `api.anthropic.com` (Claude, je sleutel), `openrouter.ai` (OpenRouter, je sleutel), het adres dat je hebt ingevuld (Andere dienst, je sleutel) of `127.0.0.1:11434` (Ollama op deze computer: er verlaat niets de computer).
- **Opnieuw ophalen (Configurator, Vergelijken, Ranglijst; Internet aan):** downloadt de nieuwste onderdelenlijst, `web/parts.js` van deze repository, van `raw.githubusercontent.com`. Er wordt niets over je pc verstuurd.
- **Kan hij deze game draaien? (Controles; Internet aan):** wanneer je op **Controleer** drukt, gaat de naam die je hebt ingevuld naar de zoekfunctie van de Steam-winkel (`store.steampowered.com`), daarna worden de vereisten van die game gelezen uit de gegevens die de winkel erover heeft. Er wordt niets over je pc verstuurd: de vergelijking gebeurt in de app.
- **Back-up naar WebDAV / Nextcloud (optioneel, uit):** elke kopie gaat naar het adres dat je hebt ingevuld, met je gebruikersnaam en wachtwoord, alleen zolang internet aan staat.
- **Zoeken ↗:** opent `duckduckgo.com` of de website van de fabrikant van het onderdeel in je browser, alleen wanneer je erop klikt.

- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden-apps, met een link naar [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub-balk onderaan de app** (standaard uitgeschakeld) voegt een balk toe die erdoorheen gaat. Beide zijn gewone links: er wordt niets geladen of verzonden totdat je op een ervan klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analyses en geen logserver. Een AI-sleutel, als je die toevoegt, blijft op je apparaat en gaat alleen naar de dienst waar hij bij hoort (met Claude kost elk antwoord een paar cent op je eigen Claude Console-account).

## Pop-ups en opdrachtvensters

Elke vraag en bericht is een eigen pop-up van de app, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een in-app pop-up kondigt dit eerst aan, met wat het doet: tijdens de installatie van een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**: de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset de app** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al een open staat): als het open exemplaar als administrator wordt uitgevoerd en Windows weigert het te sluiten, geeft een pop-up dit aan en vraagt het eerst. Pas na **Ja** start de app één keer Windows PowerShell zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert vragen elke keer.

## Controleer het zelf

- **De code:** alles waar de app op draait bevindt zich in deze repository (`desktop/` en `web/` voor Windows en Linux, `android/` voor Android).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub; er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 en VirusTotal:** bij elke release staat de SHA-256 van elk bestand vermeld en een link naar de VirusTotal scan (ongeveer 70 antivirus engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.
- **De Android signing key** behoort uitsluitend tot de aGolden publieke edities; het certificaat vermeldt geen persoon (`CN=aGolden public edition`).
- **Zelf bouwen:** fork de repo en voer de *Build apps* workflow uit, of op je PC:

  Windows (Node.js 22):

  ```
  cd desktop
  xcopy /E /I ..\web web
  npm install
  npm run dist
  ```

Linux (Node.js 22):

  ```
  cd desktop
  cp -r ../web web
  npm install
  npm run dist:linux
  ```

Android (JDK 17, Android SDK, Gradle 8.9):

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Removing it

> ⚠️ **Reset the app** en **Verwijderen** kunnen niet ongedaan gemaakt worden: ze verwijderen de instellingen, je sleutels, opgeslagen configuraties en bewaarde scans. **Bestanden die je hebt opgeslagen blijven behouden** tenzij je de onderstaande vakje aanvinkt, en dat geldt ook voor de kopieën van Back-up (`Backups`, en de plekken die je hebt gekozen): verwijder die zelf als je ze kwijt wilt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, opgevouwen totdat je het opent). Druk 3 keer op een knop, dan vraagt de app nog een keer en toont precies wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset the app** leegt de `Settings` map en opent deze opnieuw.
- **Uninstall** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en start met Windows (Linux: bij het inloggen), en vertelt je
  waar de .exe zich bevindt (deze wordt ook verwijderd als hij zich in de map van de app bevindt; anders moet je hem zelf verwijderen).
  **Rapporten die je hebt opgeslagen blijven behouden**, tenzij je **Ook mijn opgeslagen bestanden verwijderen (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd behouden. De map van de app verdwijnt alleen als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook van het systeemvak) en verwijder `aGoldenSpecs.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenSpecs`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je hem wilt behouden). Als je *Start met Windows* hebt ingeschakeld, schakel het dan eerst uit.

**Linux:** Sluit het (ook van het systeemvak) en verwijder `aGoldenSpecs.AppImage`, en vervolgens `~/aGolden/aGoldenSpecs`. Als je *Start bij inloggen* hebt ingeschakeld,
schakel het dan eerst uit (of verwijder het bestand in `~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar totdat je
hem verwijdert met de keyring-app van je desktopomgeving.

**Android:** Instellingen → Gevaarlijke zone → **Uninstall** (met hetzelfde vakje: wanneer aangevinkt, worden je opgeslagen bestanden in
`Documents/aGoldenApps/aGoldenSpecs` direct verwijderd, zelfs als je vervolgens de eigen verwijdering van Android annuleert), of verwijder het zoals elke app (houd het pictogram ingedrukt → Verwijderen): de instellingen en sleutels verdwijnen hiermee; bestanden die je hebt opgeslagen in
`Documents/aGoldenApps/aGoldenSpecs` blijven behouden.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 of nieuwer, Android TV / Google TV.
- Sommige details zijn afhankelijk van wat de hardware rapporteert (laptops, virtuele machines en tv's rapporteren minder).
- Een hobbyproject, geleverd zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Bekijk [SECURITY.md](.github/SECURITY.md).

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de gewijzigde bestanden sinds de vorige versie, met een link naar de regel-voor-regel vergelijking.

## Licence

[MIT](LICENSE).

## About

Een specificatierapport van het apparaat waarop het draait (Windows- en Linux-pc's, Android-telefoons, -tablets en -tv's), opgeslagen als een afbeelding en een tekstbestand. Geen account, geen tracking.
