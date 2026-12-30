<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

Een specificatierapport van het apparaat waarop het draait: Windows- en Linux-pc's, Android-telefoons en -tablets, en Android TV / Google TV.

Vrij en open source. De downloads worden gebouwd vanuit de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Zelf controleren](#checking-it-yourself)).

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Het Frans is handmatig geschreven; de overige talen zijn vertaald met AI
modellen (een lokaal model, en Claude voor de nieuwe regels sinds 2.0) en vervolgens gecontroleerd: een paar regels kunnen wat stijf overkomen.
Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst zit in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload. Het rapport op het scherm, zowel de afbeeldingen als het .txt-rapport, volgen de taal (titels, labels en waarden; modelnamen blijven zoals ze zijn). Op Android kunnen enkele waarden die uit meerdere onderdelen bestaan nog steeds in het Engels worden weergegeven.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Het Specificaties-scherm"></a><br><b>Het Specificaties-scherm</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Bouw-editor"></a><br><b>Bouw-editor</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Zeer gedetailleerd (light)"></a><br><b>Zeer gedetailleerd (light)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Instellingen"></a><br><b>Instellingen</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Snelheidstest"></a><br><b>Snelheidstest</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Telefoonweergave (AMOLED)"></a><br><b>Telefoonweergave (AMOLED)</b></td></tr>
</table>

<sub>De schermafbeeldingen tonen de eigen schermen van de app met een verzonnen PC en een verzonnen telefoon (echte componentnamen, niemand's apparaat): er is niets uit een echte computer gelezen. De afbeelding van de telefoon is dezelfde pagina op telefoongrootte.</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), loopt een korte **Start setup** alle instellingen door. Er verandert niets tenzij jij het wijzigt; **Keep everything and start** laat alles zoals het is, en Instellingen → Start setup → **Run the start setup again** toont het opnieuw. Op een computer zijn de stappen iconen op een pad bovenaan (klik op een willekeurige om daar naartoe te springen), elke stap toont wat je hebt gewijzigd met **Undo**, en Back en Next blijven zichtbaar. Op een tablet is het één snel-overzichtsscherm, op een telefoon één groep per scherm. **Ask before quitting** (Instellingen, uit) zorgt ervoor dat X en Quit eerst vragen.

## Wat het doet

- **Het Specificaties-scherm:** je apparaat als banner met de belangrijkste onderdelen en een algehele score; in een breed computervenster ook **Op dit moment** (hoe druk de processor, grafische kaart en het geheugen zijn en hoe vol de systeemdrive is, elke 3 seconden van deze PC gelezen terwijl het scherm open is) en een kaart per belangrijk onderdeel met de score.
- **Vier niveaus:** Minimaal, Algemeen, Gedetailleerd en Zeer gedetailleerd.
- **Een kaart per onderdeel:** systeem, processor, grafisch, geheugen, moederbord, drives, schermen, netwerk, audio, batterij, camera's, besturingssysteem…
- **Vier extra tabs (Windows en Linux):**
  - **Build-editor:** je onderdelen links; kies er één en kies een ander uit de volledige lijst (zoeken, sorteren, **Alleen wat past**) om te zien wat de aangepaste PC zou scoren voor games, werk en dagelijks gebruik, de **Voor je koopt**-controles (socket en board, type geheugen, voeding, de lengte van de kaart ten opzichte van je behuizing, een processor die de kaart zou remmen) en een fps-schatting voor 12 games. Windows kan de voeding, behuizing of koeler niet lezen, dus je typt ze één keer in. **Opslaan als build**, **Deelcode ophalen**, **Vergelijken met mijn PC**, **Resetten naar mijn PC**. Bij processors, grafische kaarten en geheugen kies je **Desktoponderdelen**, **Laptoponderdelen** of **Desktop en laptop**: laptopchips (Laptop GPU, Max-Q en M-modellen) en laptopgeheugen (SODIMM) staan ook in de lijst, gemarkeerd als alleen voor laptops.
  - **Vergelijken:** je opgeslagen builds (hernoemen, verwijderen) en deelcodes. Een code (zoals `AGS1-0400-800N-…`) bevat alleen de onderdelen: geen namen en geen serienummers. Beide scores naast elkaar, onderdeel voor onderdeel en per gebruik.
  - **Rangschikking:** waar je PC staat tussen 5.000 typische PCs, met zoeken en filters, je zwakste onderdeel en waar een wissel je zou plaatsen. De typische PCs worden samengesteld op basis van hoe vaak elk onderdeel voorkomt (aandeel Steam Hardware Survey, opgeslagen in de app): het zijn geen echte PCs van mensen.
  - **Controles:** waarschuwingen (drives die vol raken, drivegezondheid, geheugen onder de gespecificeerde snelheid of een enkele stick, een oude BIOS, harde schijven, batterijverslijting), **Wat het nog kan aan** (geheugenpoorten, drives, schermen, USB, stroom), **Veranderd sinds** een eerdere scan (één scan per dag wordt bewaard, de nieuwste 30) en **Kan het deze game draaien?** (zie *Wat het via internet verstuurt*).
  - De scores komen van een onderdelenlijst in de app (`web/parts.js`); **Opnieuw ophalen** haalt de nieuwste kopie van dat bestand uit deze repository.
- **Snelheidstest (eigen tabblad, ook op telefoons en tablets):** de ping, download en upload van deze verbinding, waar die goed voor is (videogesprekken, 4K-films, online spellen, hoelang een spel van 100 GB duurt), je eerdere tests als lijst of grafiek, en een afbeelding of tekst om te delen. Hij start alleen als je op **Test starten** drukt en heeft Internet aan nodig (staat eerst uit); zolang het uit staat, opent de knop die instelling.
- **Opslaan als JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) of `~/aGolden/aGoldenSpecs/Files` (Linux), of de map die je kiest (zie *Waar het dingen bewaart*); `Documents/aGoldenApps/aGoldenSpecs` op Android: een afbeelding van alle hardware en dezelfde lijst als tekst.
- **Snelle samenvattingsfoto:** één afbeelding om te delen. In een breed venster staat deze naast het rapport, exact zoals deze wordt opgeslagen, met **Foto opslaan** en **Afbeelding kopiëren** (kopieert naar het klembord, alleen als je erop drukt). Bovenop staan de vier niveaus als vier kleine afbeeldingen: druk erop om het niveau te kiezen. In een smal venster slaat de knop **Snelle samenvattingsfoto** deze op. Het volgt het niveau dat je kiest en bevat wat het rapport op dat niveau bevat: Minimaal toont de zes belangrijkste onderdelen met elk item alleen bij naam; de andere niveaus tonen elk onderdeel en elk item (elke drive, elk scherm) met de eigen feiten. Niets wordt afgekapt of samengevat, dus de afbeelding groeit met het niveau. Het niveau staat onderaan de afbeelding.
- **Veilig om te delen:** de eigen naam van het apparaat (bijvoorbeeld "Alex's PC") wordt nooit getoond of opgeslagen: de fabrikant en het model worden in plaats daarvan getoond. De namen van Bluetooth-apparaten blijven buiten de pagina, de opgeslagen bestanden, hun bestandsnamen en de overzichtsafbeelding totdat je op **Toon persoonlijke info** drukt in het scherm **Specificaties** of **Instellingen → Privacy → Toon persoonlijke info (namen van Bluetooth-apparaten)** aanzet, eerst uit.
- **Voeg een "Gemaakt met" link toe (optioneel, uit):** een selectievakje op het Specificaties-scherm. Aangevinkt, eindigen de opgeslagen afbeelding en tekst met een link naar deze repository; niet aangevinkt, noemen ze de app en de versie maar bevatten ze geen link.
- **Zoeken ↗:** naast elk onderdeel: een zoekopdracht voor dit onderdeel (op de eigen website van de maker als de maker bekend is), in je browser.
- **✨ Leg het uit (optioneel, AI start op Uit):** waar het apparaat goed en zwak in is, en wat je eerst moet upgraden, van de AI die je kiest.
- **Internet staat standaard uit.** Instellingen → AI/Internet → **Internet** staat de eerste keer dat je de app opent uit: **Opnieuw ophalen** is onzichtbaar en **Kan het deze game draaien?** zegt *Internet is uit in deze app* totdat je het aanzet. Het uitzetten toont eerst alles wat ermee stopt. Niet gestopt door dit: *Controleer op updates* (de eigen schakelaars onder Updates).
- **AI start op Uit.** Instellingen → AI/Internet → **Wie antwoordt ✨** start op **Uit**: de ✨-knop is onzichtbaar en er wordt nooit iets naar een AI gestuurd. De opties: **Claude** (je eigen Claude API-sleutel), **OpenRouter** (je eigen OpenRouter-sleutel; gratis of betaalde modellen), **Andere dienst** (een OpenAI-compatibel adres en sleutel die je typt) en **Op deze PC (Ollama)** (een model op deze computer: niets verlaat het). Met Internet uit, kan alleen Ollama antwoorden.
- **Back-up (optioneel, uit, Windows, Linux en Android):** het opslaan-icoon naast Instellingen. Een kopie van de app-instellingen (je sleutels alleen in een met een wachtwoord vergrendelde kopie) gaat naar de locaties die je kiest: **een map** (OneDrive-, Google Drive- of Dropbox-mappen werken ook), **een USB-stick** (gekopieerd wanneer deze is aangesloten) of **WebDAV / Nextcloud** (een adres dat je typt; alleen terwijl Internet aan is). **Bij elke wijziging**, **Eén keer per dag** of **Alleen als ik druk**; de laatste 10 kopieën worden op elke locatie bewaard, en elke kopie wordt ook bewaard in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Vergrendel met een wachtwoord**: de kopie is versleuteld (AES-256-GCM, met een sleutel gemaakt van je wachtwoord via scrypt); het wachtwoord kan niet worden hersteld. **Vergelijken** toont wat een kopie zou wijzigen en **Terughalen** herstelt het (eerst wordt een kopie gemaakt van hoe het er nu uitziet). Elke kopie noemt het apparaat met een verzamelde label (zoals *PC 4F2A*), nooit de naam van je PC.
- **Instellingen → Logs (Windows en Linux):** de app bewaart een korte lijst van zijn eigen fouten alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB, één oudere bestand bewaard; Reset leegt het). Er wordt niets verstuurd. **Mijn logs exporteren** slaat een kopie op met eerst persoonlijke details eruit gehaald (je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen, sleutels) en toont deze voordat je deze opslaat.
- **Instellingen in een breed venster:** elke groep is een kaart, in 2 of 3 kolommen, met één zoekbalk bovenaan (vindt ook nabije matches), en Updates en het Gevaarzone onderaan. **Waar de app staat** toont de .exe (AppImage) met **Toon** en **Verplaatsen…**.
- **Touchscreens:** veeg naar links of rechts om van tab te wisselen. Een afbeeldingsvoorschouw opent groter wanneer je erop drukt.
- **Geen serienummers, geen MAC-adressen, geen IP-adressen, geen Wi-Fi-namen:** deze worden nooit verzameld. Een netwerkadapter waarvan de snelheid Windows niet rapporteert, toont **Onbekend** in plaats van een verzamelde nummer.
- **Een rapport op zichzelf opslaan (optioneel, uit):** slaat een nieuw rapport op wanneer er iets is veranderd. Uit: rapporten worden alleen opgeslagen wanneer je op Opslaan drukt.
- **Updates:** *Controleer op updates* (bovenaan en in Instellingen → Updates; Android: naar beneden vegen) opent een scherm met elke stap; geïnstalleerd alleen wanneer je op Bijwerken drukt. *Controleer op updates bij het openen van de app* is optioneel. *Direct installeren wanneer ik op Controleer op updates druk* (Instellingen → Updates, uit) installeert een versie die een controle die je hebt gestart vindt.
- **Je uiterlijk:** Light, Dark en AMOLED-thema's, tekstgrootte, beweging, tray-opties en *Start met Windows* (Linux: *Start wanneer ik inlog*), allemaal uit. Op Linux heeft het tray-icoon AppIndicator-ondersteuning nodig (op GNOME, een extensie).

**Alles begint uitgeschakeld.** Elke schakelaar in Instellingen staat de eerste keer dat je de app opent uit (ook Internet, en AI staat op Off), en de app gaat niet online totdat je Internet aanzet en iets aanraakt (of op *Check for updates* drukt). Het thema volgt de licht/donker-instelling van je apparaat totdat je er zelf een kiest.

## Downloaden en starten

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenSpecs.exe`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Voer het uit. Er hoeft niets geïnstalleerd te worden.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan *"Windows heeft je pc beschermd"* tonen: klik op **Meer info → Alsnog uitvoeren**. Om zeker te zijn dat het bestand echt is gebouwd uit deze code, zie [Zelf controleren](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenSpecs.AppImage`** from de [nieuwste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Maak het uitvoerbaar: rechtermuisknop → Eigenschappen → *Bestand als programma uitvoeren*, of `chmod +x aGoldenSpecs.AppImage`.
3. Open het. Er hoeft niets geïnstalleerd te worden en er zijn geen beheerdersrechten nodig. Als het niet opent, start het dan vanuit een terminal om de reden te zien; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

### Android 10 of nieuwer (telefoons, tablets, TV's)
1. Download **`aGoldenSpecs.apk`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) op je telefoon.
2. Open het en sta je browser toe om apps te installeren wanneer Android dit vraagt.
3. Installeer. Updates komen uitsluitend uit deze repo.

Of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), die elke aGolden-app installeert en bijwerkt.

De .exe en de AppImage worden uitgevoerd vanuit elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het zijn gegevens bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (de instellingen, vensterpositie, je sleutels als je er toevoegt, je opgeslagen builds en de onderdelen die je hebt ingevoerd, één scan per dag voor Checks (de 30 nieuwste, alleen onderdelen), de games die je hebt gecontroleerd, je snelheidstests (de 100 nieuwste), en de onderdelenlijst als je op *Fetch again* drukt, en `logs` met de eigen fouten), `Files` (de rapporten die je opslaat, tenzij je een andere map kiest), `Backups` (alleen als je Backup gebruikt) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd tegen de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde PC heeft het zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenSpecs`.
- **Android:** instellingen en sleutels blijven binnen de app; bestanden die je opslaat gaan naar `Documents/aGoldenApps/aGoldenSpecs` (oudere mappen worden één keer daarheen verplaatst; een bestand dat Android niet verplaatst, blijft waar het is).
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: niets hangt af van waar hij staat. Hij verplaatst
  zich nooit vanzelf.
- **Kom je van een eerdere versie:** de instellingen worden één keer hierheen verplaatst vanuit `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  de oude map wordt alleen verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en nog steeds
  bestanden bevat, blijft in gebruik (niets verplaatst zich vanzelf).
- **Sleutels en wachtwoorden (je AI-sleutels, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert het volgende keer opnieuw in), op Android in de Android Keystore.
  Eén die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat het wordt gelezen.

**Instellingen → Where files are saved → Change…** kiest een andere map; **Use the default** gaat terug. Als je het wijzigt, vraagt de app of wat al is opgeslagen moet worden verplaatst: niets verplaatst zich vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft, en als er niets van de app zelf is, wordt er niets gevraagd. Instellingen → **This app's folder** → **Open** toont waar de app zelf staat.

## Wat het op je pc aanraakt

### Windows
| | |
|---|---|
| **Leest** | Hardware- en Windowsinformatie, via de open-source `systeminformation`-bibliotheek (die Windows zelf vraagt, bijvoorbeeld met WMI). Er wordt niets gewijzigd. Terwijl het Specificaties-scherm **Nu** toont, worden de processor, het geheugen en de belasting van de systeem-schijf elke 3 seconden bijgewerkt. |
| **Voert uit** | Alleen voor de grafische meter van **Nu**, en alleen als er een NVIDIA-kaart aanwezig is: `nvidia-smi` (het eigen tool van NVIDIA, geïnstalleerd met de driver) elke 3 seconden terwijl dat scherm open is, om te lezen hoe druk de kaart is. Geen venster, er wordt niets gewijzigd; zonder dit geeft de meter aan dat het niet bekend is. |
| **Notities van aGoldenHub** | Terwijl de app draait, kijkt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Instellingen`-map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Force close** kiest (de open kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je de app daar klikt terwijl deze al open is (die komt dan naar voren). De app verwijdert de notitie en leest niets ervan; het verwijdert ook een achtergebleven notitie bij het opstarten. Er gaat niets online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (de rapporten die je opslaat) en `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (instellingen, vensterpositie, je sleutels als je er toevoegt, versleuteld, opgeslagen builds, getypte delen, één scan per dag voor Checks, gecontroleerde spellen, snelheidstests). Alleen met Backup aan: de kopieën in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` en in de map of USB-stick die je kiest. |
| **Item in het menu Start** | Windows krijgt er een voor de app zodra die voor het eerst een melding toont. Bij elke start controleert de app of dit item (en een kopie die aan de taakbalk is vastgemaakt) de `.exe` opent die u bewaart, zodat het pictogram en het item ook na een update blijven werken. Verder wordt niets in het menu Start aangeraakt. |
| **Wijzigingen aan Windows** | Alleen als je *Start met Windows* aanzet: één item in de opstartlijst van je gebruiker (Taakbeheer → Opstarttoepassingen), verwijderd wanneer je het uitzet. |
| **Beheerdersrechten** | Worden nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | Hardware- en systeemgegevens, via de open-source `systeminformation`-bibliotheek (die de eigen bestanden en tools van Linux leest, zoals `/proc`, `/sys` en `lsblk`). Er wordt niets gewijzigd. Enkele details (geheugenmodules, moederbord en BIOS) zijn alleen leesbaar door de systeembeheerder, dus ze kunnen ontbreken; de app vraagt nooit om beheerdersrechten. **Op dit moment** leest het de belasting elke 3 seconden terwijl het wordt weergegeven, en voert `nvidia-smi` uit voor de grafische meter als een NVIDIA-kaart die heeft (zoals op Windows). |
| **Schrijft** | `~/aGolden/aGoldenSpecs/Settings` (instellingen, vensterpositie, je sleutels als je er toevoegt, versleuteld, opgeslagen builds, getypte onderdelen, één scan per dag voor Checks, gecontroleerde spellen, snelheidstests) en `~/aGolden/aGoldenSpecs/Files` (de rapporten die je opslaat). Alleen met Backup aan: de kopieën in `~/aGolden/aGoldenSpecs/Backups` en in de map of USB-stick die je kiest. Tijdens een door jou gekozen update: de nieuwe `.AppImage` wordt gedownload naast de one die je uitvoert en daarover hernoemd. |
| **Wijzigingen aan je systeem** | Alleen als je *Start when I sign in* aanzet: één bestand in `~/.config/autostart`, verwijderd als je het uitzet. |
| **Beheerdersrechten** | Nooit gevraagd. |

### Android
| | |
|---|---|
| **Leest** | Hardware- en systeemgegevens van Android. |
| **Schrijft** | `Documents/aGoldenApps/aGoldenSpecs` (de rapporten die je opslaat) en de eigen privé-opslag. Alleen met Back-up aan: kopieën van de instellingen in de map die je kiest. |
| **Machtigingen** | Internet; Wi-Fi-status (details van de Wi-Fi-adapter); eigen updates installeren (Android vraagt hierom). |
| **Root (optioneel)** | Alleen als je dit toestaat: voegt details toe die Android alleen aan root toont (zoals de grootte van opslagpartities), gelezen met `cat` / `blockdev`. Er wordt niets gewijzigd. |

## Wat het via internet verstuurt

**Op zichzelf:** niets. **Internet** (Instellingen → AI/Internet) staat standaard uit: totdat je het aanzet, gaan *Opnieuw ophalen*, *Kan het deze game draaien?*, *Snelheidstest*, WebDAV-backups en de online AI-opties niet online. Updates hebben hun eigen schakelaars: het controleert alleen op updates als je op *Controleer op updates* drukt (Windows en Linux; of naar beneden veegt op Android), of elke keer bij het openen als je *Controleer op updates bij het openen van de app* aanzet. Het installeert nooit vanzelf: je drukt op Bijwerken, tenzij je *Direct installeren als ik op Controleer op updates druk* aanzet (dan installeert een controle die je start wat het vindt).

- **Op Windows** is de ingebouwde spellingscontrole uit, dus er wordt geen spellingswoordenboek gedownload wanneer de app opent.

Alles andere gebeurt alleen als je de functie gebruikt:

- **Updatecontroles:** Windows en Linux vragen `github.com`: waar het adres van de "nieuwste release" van deze repo naar wijst (dat is de nieuwste versie), en de gewone downloadlink van het bestand als je op Bijwerken drukt. Android vraagt `api.github.com` om de nieuwste release van deze repo. Op Windows en Linux telt GitHub geen van beide mee tegen het uurlimiet; als het ooit "te veel" zegt, vertelt de app je het tijdstip om het opnieuw te proberen.
- **✨ Leg het uit (optioneel, AI staat standaard op Uit):** het rapport als tekst (geen serienummers of MAC-adressen) naar de AI die je hebt gekozen: `api.anthropic.com` (Claude, je sleutel), `openrouter.ai` (OpenRouter, je sleutel), het adres dat je hebt ingetypt (Andere service, je sleutel) of `127.0.0.1:11434` (Ollama op deze computer: niets verlaat het).
- **Opnieuw ophalen (Build editor, Compare, Ranking; Internet aan):** downloadt de nieuwste onderdelenlijst, `web/parts.js` van deze repository, van `raw.githubusercontent.com`. Er wordt niets over je PC verstuurd.
- **Kan het deze game draaien? (Checks; Internet aan):** als je op **Check** drukt, gaat de naam die je hebt ingetypt naar de zoekfunctie van de Steam store (`store.steampowered.com`), waarna de systeemvereisten van die game worden gelezen uit de store-details ervan. Er wordt niets over je PC verstuurd: de vergelijking wordt in de app gemaakt.
- **Snelheidstest (Internet aan):** als je op **Test starten** drukt, downloadt en uploadt de app testgegevens zonder betekenis met de snelheidstestservers van Cloudflare (`speed.cloudflare.com`): tot 40 MB (Klein), 260 MB (Normaal) of 650 MB (Lang). Cloudflare ziet je internetadres, zoals elke site die je opent; de app voegt niets over je apparaat toe. Ze leest, bewaart of deelt nooit je adres, je provider of waar je bent. **Stoppen** beëindigt hem meteen.
- **Backup naar WebDAV / Nextcloud (optioneel, uit):** elke kopie gaat naar het adres dat je hebt ingetypt, met je gebruikersnaam en wachtwoord, alleen terwijl Internet aan staat.
- **Zoeken ↗:** opent `duckduckgo.com` of de website van de onderdelenfabrikant in je browser, alleen als je erop klikt.

- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub-balk onderaan de app** (standaard uit) voegt een balk toe die door deze apps bladeren. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analytics en geen logserver. Een AI-sleutel, als je er een toevoegt, blijft op je apparaat en gaat alleen naar de service waartoe deze behoort (met Claude kost elk antwoord een paar cent op je eigen Claude Console-account).

## Pop-ups en commando-vensters

Elke vraag en melding is een eigen pop-up van de app, in de eigen uitstraling ervan. Een commando-venster verschijnt slechts in twee gevallen, en een in-app pop-up geeft dit eerst aan, met wat het doet: terwijl een update wordt geïnstalleerd (**Update to v…**, **Force update**, of **Install right away when I press Check for updates**: het eigen commandoprompt van Windows wacht tot de app is gesloten, plaatst de nieuwe versie ter vervanging van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset the app** / **Uninstall** in de Danger zone (het voltooit de taak zodra de app is gesloten).

**Force close** (biedt zich aan wanneer je een tweede exemplaar opent terwijl er al één open is): als het open exemplaar als beheerder wordt uitgevoerd en Windows het sluiten weigert, verschijnt een pop-up die dit meldt en eerst om bevestiging vraagt. Pas na **Ja** start de app Windows PowerShell een keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont hierbij zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Afsluiten …?** (getoond wanneer **Vragen vóór afsluiten** is ingeschakeld) bevat een **Niet opnieuw vragen**-vakje: als je dit vakje aanvinkt en op **Afsluiten** drukt, wordt **Vragen vóór afsluiten** uitgeschakeld, en schakelt Instellingen het weer in. Geen ander pop-upvenster heeft zo’n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/` voor Windows en Linux, `android/` voor Android).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub; er wordt niets handmatig geüpload. Elke release noemt de commit en bevat een link naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 and VirusTotal:** elke release bevat de SHA-256 van elk bestand en een link naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden verzonden.
- **De Android-ondertekeningsleutel** is uitsluitend bestemd voor de openbare edities van aGolden; het certificaat noemt geen persoon (`CN=aGolden public edition`).
- **Bouw het zelf:** fork de repo en voer de *Build apps*-workflow uit, of op je PC:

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

## Het verwijderen

> ⚠️ **Reset the app** en **Uninstall** kunnen niet ongedaan worden gemaakt: ze verwijderen de instellingen, je sleutels, opgeslagen builds, snelheidstests, bewaarde scans en de foutlog. **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je het vakje hieronder aanvinkt, en ook de kopieën van Backup (`Backups` en de locaties die je hebt gekozen): verwijder deze zelf als je ze kwijt wilt.

**Via de app:** Instellingen → **Danger zone** (donkerrood, ingeklapt totdat je het opent). Druk drie keer op een knop, waarna de app
nog een keer vraagt en precies toont wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset the app** leegt de `Settings`-map en opent deze opnieuw.
- **Uninstall** verwijdert de `Settings`- en `bin`-map, de snelkoppelingen en het opstarten met Windows (Linux: bij inloggen), en geeft daarna aan
  waar de .exe zich bevindt (deze wordt alleen verwijderd als deze zich in de map van de app bevindt; anders verwijder je deze zelf).
  **Rapporten die je hebt opgeslagen blijven behouden**, tenzij je **Also delete my saved files (N files, X MB)** aanvinkt (standaard niet aangevinkt). Een map die
  je zelf hebt gekozen, blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenSpecs.exe` waar je deze ook hebt geplaatst, daarna `C:\Users\<you>\aGolden\aGoldenSpecs`
(de `Files`-map bevat wat je hebt opgeslagen: behoud deze als je dit wilt). Als je *Start with Windows* hebt ingeschakeld, schakel dit eerst uit.

**Linux:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenSpecs.AppImage`, daarna `~/aGolden/aGoldenSpecs`. Als je *Start when I sign in* hebt ingeschakeld,
schakel dit eerst uit (of verwijder het bijbehorende bestand in `~/.config/autostart`). Een sleutel die in je systeemkeyring is opgeslagen, blijft daar totdat je deze
verwijdert met de keyring-app van je desktopomgeving.

**Android:** Instellingen → Danger zone → **Uninstall** (met hetzelfde vakje: als dit is aangevinkt, worden je opgeslagen bestanden in
`Documents/aGoldenApps/aGoldenSpecs` direct verwijderd, zelfs als je de eigen uninstall van Android daarna annuleert), of verwijder de app
zoals elke andere app (lang op het pictogram drukken → Uninstall): de instellingen en sleutels gaan hiermee weg; bestanden die je hebt opgeslagen in
`Documents/aGoldenApps/aGoldenSpecs` blijven behouden.

## Opmerkingen

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 of nieuwer, Android TV / Google TV.
- Sommige details hangen af van wat de hardware rapporteert (laptops, virtuele machines en tv's rapporteren minder).
- Een hobbyproject, geleverd zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Zie [SECURITY.md](.github/SECURITY.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de bestanden die sinds de vorige release zijn gewijzigd, met een link naar de regel-voor-regelvergelijking.

## Licentie

[MIT](LICENSE).

## Over

Een specificatierapport van het apparaat waarop het draait (Windows- en Linux-pc's, Android-telefoons, tablets en tv's), opgeslagen als een afbeelding en een tekstbestand. Geen account, geen tracking.
