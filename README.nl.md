<!-- source-sha256: 05af193cb4327428872611c39d2f78653d6b1b92d0fbcb31272176a6cd3aefd3 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenSpecs

Een specificatierapport van het apparaat waarop het draait: Windows- en Linux-pc's, Android-telefoons en -tablets, en Android TV / Google TV.

Gratis en open source. De downloads worden gebouwd vanuit de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Zelf controleren](#checking-it-yourself)).

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 en 繁體中文. Het Frans is handmatig geschreven; de andere talen zijn vertaald met AI
modellen (een lokaal model en Claude voor de nieuwe regels in 2.0) en vervolgens gecontroleerd: enkele regels kunnen wat stijf overkomen.
Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekveld, waarbij elke taal in de eigen naam wordt weergegeven. Alle tekst zit in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload. Het rapport op het scherm, zowel de afbeeldingen als het .txt-rapport, volgen de taal (titels, labels en waarden; modelnamen blijven zoals ze zijn). Op Android kunnen enkele waarden die uit meerdere onderdelen bestaan nog steeds in het Engels worden weergegeven.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Het specificatiescherm"></a><br><b>Het specificatiescherm</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Bouweditor"></a><br><b>Bouweditor</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Zeer gedetailleerd (licht)"></a><br><b>Zeer gedetailleerd (licht)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Instellingen"></a><br><b>Instellingen</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Telefoonweergave (AMOLED)"></a><br><b>Telefoonweergave (AMOLED)</b></td></tr>
</table>

<sub>De schermafbeeldingen tonen de eigen schermen van de app met een verzonnen pc en een verzonnen telefoon (echte componentnamen, niemand's apparaat): er is niets uit een echte computer gelezen. De afbeelding van de telefoon is dezelfde pagina op telefoonformaat.</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), gaat een korte **Startopstelling** door alle instellingen. Er verandert niets tenzij jij het verandert; **Alles behouden en starten** laat alles zoals het is, en Instellingen → Startopstelling → **Startopstelling opnieuw uitvoeren** toont het opnieuw. Op een computer zijn de stappen pictogrammen op een pad bovenaan (klik op een willekeurige om daar naartoe te springen), elke stap toont wat je hebt gewijzigd met **Ongedaan maken**, en Terug en Volgende blijven zichtbaar. Op een tablet is het één sneloverzichts scherm, op een telefoon één groep per scherm. **Vragen bij afsluiten** (Instellingen, uit) zorgt ervoor dat X en Afsluiten eerst vragen.

## Wat het doet

- **Het specificatiescherm:** je apparaat als banner met de belangrijkste onderdelen en een algehele score; in een breed computervenster ook **Op dit moment** (hoe druk de processor, grafische kaart en het geheugen zijn en hoe vol de systeemdrive is, elke 3 seconden gelezen van deze PC terwijl het scherm open is) en een kaart per belangrijk onderdeel met de score.
- **Vier niveaus:** Minimaal, Algemeen, Gedetailleerd en Zeer gedetailleerd.
- **Een kaart per onderdeel:** systeem, processor, grafisch, geheugen, moederbord, drives, schermen, netwerk, audio, batterij, camera's, besturingssysteem…
- **Vier extra tabs (Windows en Linux):**
  - **Bouwwerker:** je onderdelen links; kies er één en kies een ander uit de volledige lijst (zoeken, sorteren, **Alleen wat past**) om te zien welke score de aangepaste PC zou krijgen voor games, werk en dagelijks gebruik, de **Vóór je koopt**-controles (socket en board, type geheugen, voeding, de lengte van de kaart ten opzichte van je behuizing, een processor die de kaart zou remmen) en een fps-schatting voor 12 games. Windows kan de voeding, behuizing of koeler niet lezen, dus je typt ze één keer in. **Opslaan als build**, **Deelcode ophalen**, **Vergelijken met mijn PC**, **Resetten naar mijn PC**.
  - **Vergelijken:** je opgeslagen builds (hernoemen, verwijderen) en deelcodes. Een code (zoals `AGS1-0400-800N-…`) bevat alleen de onderdelen: geen namen en geen serienummers. Beide scores naast elkaar, onderdeel voor onderdeel en per gebruik.
  - **Rangschikking:** waar je PC staat tussen 5.000 typische PCs, met zoeken en filters, je zwakste onderdeel en waar een vervanging je zou plaatsen. De typische PCs worden samengesteld op basis van hoe vaak elk onderdeel voorkomt (aandeel Steam Hardware Survey, opgeslagen in de app): het zijn geen echte PCs van mensen.
  - **Controles:** waarschuwingen (drives die vol raken, drivegezondheid, geheugen onder de gespecificeerde snelheid of een enkele stick, een oude BIOS, harde schijven, batterijverslijting), **Wat het nog aankan** (geheugenpoorten, drives, schermen, USB, stroom), **Veranderd sinds** een eerdere scan (één scan per dag wordt bewaard, de nieuwste 30) en **Kan dit spel draaien?** (zie *Wat het via internet verstuurt*).
  - De scores komen van een onderdelenlijst in de app (`web/parts.js`); **Opnieuw ophalen** haalt de nieuwste versie van dat bestand uit deze repository.
- **Opslaan als JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) of `~/aGolden/aGoldenSpecs/Files` (Linux), of de map die je kiest (zie *Waar het dingen bewaart*); `Documents/aGoldenApps/aGoldenSpecs` op Android: een afbeelding van alle hardware en dezelfde lijst als tekst.
- **Snelle samenvattingsafbeelding:** één afbeelding om te delen. In een breed venster staat deze naast het rapport, exact zoals deze wordt opgeslagen, met **Afbeelding opslaan** en **Afbeelding kopiëren** (kopieert naar het klembord, alleen als je erop drukt). Bovenop staan de vier niveaus als vier kleine afbeeldingen: druk erop om het niveau te kiezen. In een smal venster slaat de knop **Snelle samenvattingsafbeelding** deze op. Het volgt het niveau dat je kiest en bevat wat het rapport op dat niveau bevat: Minimaal toont de zes belangrijkste onderdelen met elk item alleen bij naam; de andere niveaus tonen elk onderdeel en elk item (elke drive, elk scherm) met de eigen specificaties. Niets wordt afgekapt of samengevat, dus de afbeelding groeit met het niveau. Het niveau staat onderaan de afbeelding.
- **Veilig om te delen:** de naam die je aan het apparaat gaf (bijvoorbeeld "Alex's PC") en de namen van Bluetooth-apparaten worden weggelaten uit de pagina, de opgeslagen bestanden, hun bestandsnamen en de samenvattingsafbeelding; in plaats daarvan worden de fabrikant en het model getoond. Ze blijven verborgen totdat je **Persoonlijke info tonen** indrukt op het specificatiescherm of **Instellingen → Privacy → Persoonlijke info tonen (apparaat, gebruiker en Bluetooth-namen)** inschakelt, standaard uit.
- **Een "Gemaakt met"-link toevoegen (optioneel, uit):** een selectievakje op het specificatiescherm. Aangevinkt, eindigen de opgeslagen afbeelding en tekst met een link naar deze repository; niet aangevinkt, noemen ze de app en de versie maar bevatten ze geen link.
- **Zoeken ↗:** naast elk onderdeel: een zoekopdracht ervoor (op de eigen website van de fabrikant als de fabrikant bekend is), in je browser.
- **✨ Uitleggen (optioneel, AI start op Uit):** waar het apparaat goed en zwak in is, en wat je het beste eerst kunt upgraden, van de AI die je kiest.
- **Internet start op uit.** Instellingen → AI/Internet → **Internet** is de eerste keer dat je de app opent uit: **Opnieuw ophalen** is onzichtbaar en **Kan dit spel draaien?** zegt *Internet is uit in deze app* totdat je het inschakelt. Het opnieuw uitschakelen toont eerst alles wat ermee stopt. Niet gestopt door dit: *Controleer op updates* (de eigen schakelaars onder Updates).
- **AI start op Uit.** Instellingen → AI/Internet → **Wie antwoordt ✨** start op **Uit**: de ✨-knop is onzichtbaar en er wordt nooit iets naar een AI gestuurd. De opties: **Claude** (je eigen Claude API-sleutel), **OpenRouter** (je eigen OpenRouter-sleutel; gratis of betaalde modellen), **Andere dienst** (een OpenAI-compatibel adres en sleutel die je intypt) en **Op deze PC (Ollama)** (een model op deze computer: niets verlaat het). Met Internet uit kan alleen Ollama antwoorden.
- **Back-up (optioneel, uit, Windows en Linux):** het opslaan-icoon naast Instellingen. Een kopie van de app-instellingen (je sleutels alleen in een met een wachtwoord vergrendelde kopie) gaat naar de locaties die je kiest: **een map** (mappen van OneDrive, Google Drive of Dropbox werken ook), **een USB-stick** (gekopieerd wanneer deze is aangesloten) of **WebDAV / Nextcloud** (een adres dat je intypt; alleen terwijl Internet aan is). **Bij elke wijziging**, **Eén keer per dag** of **Alleen als ik druk**; de laatste 10 kopieën worden op elke locatie bewaard, en elke kopie wordt ook bewaard in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Vergrendelen met een wachtwoord**: de kopie wordt versleuteld (AES-256-GCM, met een sleutel gemaakt van je wachtwoord via scrypt); het wachtwoord kan niet worden hersteld. **Vergelijken** toont wat een kopie zou wijzigen en **Terughalen** herstelt het (eerst wordt een kopie van de huidige staat gemaakt). Elke kopie noemt het apparaat met een verzamelde label (zoals *PC 4F2A*), nooit de naam van je PC.
- **Instellingen → Logs (Windows en Linux):** de app bewaart een korte lijst van zijn eigen fouten alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB, één oudere bestand bewaard; Reset leegt het). Er wordt niets verstuurd. **Mijn logs exporteren** slaat een kopie op met eerst persoonlijke details eruit gehaald (je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen, sleutels) en toont deze voordat je het opslaat.
- **Instellingen in een breed venster:** elke groep is een kaart, in 2 of 3 kolommen, met één zoekbalk bovenaan (vindt ook nabije matches), en Updates en het Gevaarzone over de hele breedte onderaan. **Waar de app staat** toont de .exe (AppImage) met **Tonen** en **Verplaatsen…**.
- **Touchscreens:** veeg naar links of rechts om van tab te wisselen. Een afbeeldingspreview opent groter wanneer je erop drukt.
- **Geen serienummers, geen MAC-adressen, geen IP-adressen, geen Wi-Fi-namen:** deze worden nooit verzameld. Een netwerkadapter waarvan de snelheid Windows niet rapporteert, toont **Onbekend** in plaats van een verzamelde waarde.
- **Een rapport op zichzelf opslaan (optioneel, uit):** slaat een nieuw rapport op wanneer er iets is veranderd. Uit: rapporten worden alleen opgeslagen wanneer je Opslaan indrukt.
- **Updates:** *Controleer op updates* (bovenaan en in Instellingen → Updates; Android: omtrekken) opent een scherm met elke stap; geïnstalleerd alleen wanneer je Update indrukt. *Controleer op updates wanneer de app opent* is optioneel. *Direct installeren wanneer ik Controleer op updates indruk* (Instellingen → Updates, uit) installeert een versie die een controle die je start vindt.
- **Jouw uiterlijk:** Lichte, Donkere en AMOLED-thema's, tekstgrootte, tray-opties en *Start met Windows* (Linux: *Start wanneer ik inlog*), allemaal uit. Op Linux heeft het tray-icoon AppIndicator-ondersteuning nodig (op GNOME, een extensie).

**Alles staat standaard uit.** Elke schakelaar in Instellingen staat de eerste keer dat je de app opent uit (ook Internet, en AI staat op Uit), en de app gaat niet online totdat je Internet aanzet en iets doet (of op *Controleer op updates* drukt). Het thema volgt de lichte/donkere instelling van je apparaat totdat je er zelf een kiest.

## Downloaden en starten

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenSpecs.exe`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Voer het uit. Er hoeft niets geïnstalleerd te worden.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan *"Windows heeft uw pc beschermd"* tonen: klik op **Meer info → Alsnog uitvoeren**. Om zeker te zijn dat het bestand echt is gebouwd uit deze code, zie [Zelf controleren](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenSpecs.AppImage`** from de [nieuwste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Maak het uitvoerbaar: rechtermuisknop → Eigenschappen → *Bestand als programma uitvoeren*, of `chmod +x aGoldenSpecs.AppImage`.
3. Open het. Er hoeft niets geïnstalleerd te worden en er zijn geen beheerdersrechten nodig. Als het niet opent, start het dan vanuit een terminal om de reden te zien; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

### Android 10 of nieuwer (telefoons, tablets, TV's)
1. Download **`aGoldenSpecs.apk`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) op je telefoon.
2. Open het en geef je browser toestemming om apps te installeren wanneer Android dit vraagt.
3. Installeer. Updates komen uitsluitend vanuit deze repo.

Of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), die elke aGolden-app installeert en bijwerkt.

De .exe en de AppImage worden uitgevoerd vanuit elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, bevindt zich in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het zijn gegevens bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (de instellingen, vensterpositie, je sleutels als je er enige toevoegt, je opgeslagen builds en de delen die je hebt ingetypt, één scan per dag voor Checks (de 30 nieuwste, alleen delen), de games die je hebt gecontroleerd, en de delenlijst als je op *Opnieuw ophalen* drukt, en `logs` met de eigen fouten), `Files` (de rapporten die je opslaat, tenzij je een andere map kiest), `Backups` (alleen als je Backup gebruikt) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd op de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan deze openen, dus elk account
  op een gedeelde PC heeft de zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenSpecs`.
- **Android:** instellingen en sleutels blijven binnen de app; bestanden die je opslaat gaan naar `Documents/aGoldenApps/aGoldenSpecs` (oudere mappen worden één keer daarheen verplaatst; een bestand dat Android niet laat verplaatsen, blijft waar het is).
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: niets hangt af van waar hij staat. Hij verplaatst
  zichzelf nooit.
- **Kom je van een eerdere versie:** de instellingen worden één keer hierheen verplaatst vanuit `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  de oude map wordt alleen verwijderd nadat de kopie is gecontroleerd. Een bestandenmap die een eerdere versie gebruikte en nog steeds
  bestanden bevat, blijft in gebruik (niets verplaatst zichzelf).
- **Sleutels en wachtwoorden (je AI-sleutels, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert het de volgende keer opnieuw in), op Android in de Android Keystore.
  Eén die een eerdere versie in platte tekst bewaarde, wordt versleuteld de eerste keer dat het wordt gelezen.

**Instellingen → Waar bestanden worden opgeslagen → Wijzigen…** kiest een andere map; **Gebruik de standaard** gaat terug. Als je het wijzigt, vraagt de app of wat al is opgeslagen moet worden verplaatst: er wordt niets verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft, en als er niets van de zijne is, wordt er niets gevraagd. Instellingen → **De map van deze app** → **Openen** toont waar de app zelf staat.

## Wat het op je pc aanraakt

### Windows
| | |
|---|---|
| **Leest** | Hardware- en Windowsinformatie, via de open-source `systeminformation`-bibliotheek (die Windows zelf raadpleegt, bijvoorbeeld met WMI). Er wordt niets gewijzigd. Terwijl het scherm **Op dit moment** wordt weergegeven, worden de processor-, geheugen- en systeemstationbelasting elke 3 seconden bijgewerkt. |
| **Voert uit** | Alleen voor de grafische meter van **Op dit moment**, en alleen als er een NVIDIA-kaart aanwezig is: `nvidia-smi` (het eigen tool van NVIDIA, geïnstalleerd met de driver) elke 3 seconden terwijl dat scherm open is, om te lezen hoe druk de kaart is. Geen venster, er wordt niets gewijzigd; zonder dit tool geeft de meter aan dat het onbekend is. |
| **Notities van aGoldenHub** | Terwijl de app draait, zoekt het ongeveer twee keer per seconde naar twee kleine notitiebestanden in de eigen `Settings`-map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat het de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer u **Force close** kiest (de open kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer u op de app klikt terwijl deze al open is (die komt dan naar voren). De app verwijdert het notitiebestand en leest niets ervan; het verwijdert ook een overgebleven bestand bij het opstarten. Er gaat niets online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (de rapporten die u opslaat) en `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (instellingen, vensterpositie, uw sleutels als u er enige toevoegt, versleuteld, opgeslagen builds, getypte delen, één scan per dag voor Checks, gecontroleerde spellen). Alleen met Backup aan: de kopieën in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` en in de map of USB-stick die u kiest. |
| **Wijzigingen aan Windows** | Alleen als u *Start with Windows* inschakelt: één item in de opstartlijst van uw gebruiker (Taakbeheer → Opstarttoepassingen), verwijderd wanneer u het uitschakelt. |
| **Beheerdersrechten** | Worden nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | Hardware- en systeemgegevens, via de open-source `systeminformation`-bibliotheek (die de eigen bestanden en tools van Linux leest, zoals `/proc`, `/sys` en `lsblk`). Er wordt niets gewijzigd. Enkele details (geheugenmodules, moederbord en BIOS) zijn alleen leesbaar door de systeembeheerder, dus ze kunnen ontbreken; de app vraagt nooit om beheerdersrechten. **Op dit moment** leest het de belasting elke 3 seconden terwijl het wordt weergegeven, en voert `nvidia-smi` uit voor de grafische meter als een NVIDIA-kaart deze heeft (zoals op Windows). |
| **Schrijft** | `~/aGolden/aGoldenSpecs/Settings` (instellingen, vensterpositie, je sleutels als je er enige toevoegt, versleuteld, opgeslagen builds, getypte onderdelen, één scan per dag voor Checks, gecontroleerde spellen) en `~/aGolden/aGoldenSpecs/Files` (de rapporten die je opslaat). Alleen met Back-up ingeschakeld: de kopieën in `~/aGolden/aGoldenSpecs/Backups` en in de map of USB-stick die je kiest. Tijdens een door jou gekozen update: de nieuwe `.AppImage` wordt gedownload naast de versie die je draait en daarover hernoemd. |
| **Wijzigingen aan je systeem** | Alleen als je *Start bij aanmelden* inschakelt: één bestand in `~/.config/autostart`, verwijderd als je het uitschakelt. |
| **Beheerdersrechten** | Nooit gevraagd. |

### Android
| | |
|---|---|
| **Leest** | De hardware- en systeemgegevens van Android. |
| **Schrijft** | `Documents/aGoldenApps/aGoldenSpecs` (de rapporten die je opslaat) en de eigen privé-opslag. |
| **Machtigingen** | Internet; Wi-Fi-status (de details van de Wi-Fi-adapter); installeren van eigen updates (Android vraagt hierom). |
| **Root (optioneel)** | Alleen als je dit toestaat: voegt details toe die Android alleen aan root toont (zoals de grootte van opslagpartities), gelezen met `cat` / `blockdev`. Er wordt niets gewijzigd. |

## Wat het via internet verstuurt

**Op zichzelf:** niets. **Internet** (Instellingen → AI/Internet) staat standaard uit: totdat je het aanzet, gaan *Opnieuw ophalen*, *Kan het deze game draaien?*, WebDAV-backups en de online AI-opties niet online. Updates hebben hun eigen schakelaars: het controleert alleen op updates wanneer je op *Controleer op updates* drukt (Windows en Linux; of naar beneden veegt op Android), of elke keer dat het opent als je *Controleer op updates wanneer de app opent* aanzet. Het installeert nooit vanzelf: je drukt op Update, tenzij je *Direct installeren wanneer ik op Controleer op updates druk* aanzet (dan installeert een controle die je start wat het vindt).

- **Op Windows** is de ingebouwde spellingscontrole uit, dus er wordt geen spellingswoordenboek gedownload wanneer de app opent.

Alles else gebeurt alleen wanneer je de functie gebruikt:

- **Updatecontroles:** Windows en Linux vragen `github.com`: waar het adres van de "nieuwste release" van deze repo naar wijst (dat is de nieuwste versie), en de gewone downloadlink van het bestand wanneer je op Update drukt. Android vraagt `api.github.com` om de nieuwste release van deze repo. Op Windows en Linux telt GitHub geen van beide mee tegen het uurlimiet; als het ooit "te veel" zegt, vertelt de app je het tijdstip om het opnieuw te proberen.
- **✨ Leg het uit (optioneel, AI staat standaard op Uit):** het rapport als tekst (geen serienummers of MAC-adressen) naar de AI die je hebt gekozen: `api.anthropic.com` (Claude, je sleutel), `openrouter.ai` (OpenRouter, je sleutel), het adres dat je hebt ingetypt (Andere service, je sleutel) of `127.0.0.1:11434` (Ollama op deze computer: niets verlaat het).
- **Opnieuw ophalen (Build editor, Vergelijken, Ranking; Internet aan):** downloadt de nieuwste onderdelenlijst, `web/parts.js` van deze repository, van `raw.githubusercontent.com`. Er wordt niets over je PC verstuurd.
- **Kan het deze game draaien? (Controles; Internet aan):** wanneer je op **Controleer** drukt, gaat de naam die je hebt ingetypt naar de zoekfunctie van de Steam-winkel (`store.steampowered.com`), waarna de systeemvereisten van die game worden gelezen uit de details van de winkel voor die game. Er wordt niets over je PC verstuurd: de vergelijking wordt in de app gemaakt.
- **Backup naar WebDAV / Nextcloud (optioneel, uit):** elke kopie gaat naar het adres dat je hebt ingetypt, met je gebruikersnaam en wachtwoord, alleen terwijl Internet aan staat.
- **Zoeken ↗:** opent `duckduckgo.com` of de website van de onderdelenfabrikant in je browser, alleen wanneer je erop klikt.

- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub-balk onderaan de app** (standaard uit) voegt een balk toe die door deze apps bladeren. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analytics en geen logserver. Een AI-sleutel, als je er een toevoegt, blijft op je apparaat en gaat alleen naar de service waartoe deze behoort (met Claude kost elk antwoord enkele cent op je eigen Claude Console-account).

## Pop-ups en commando-vensters

Elke vraag en bericht is een eigen pop-up van de app, met een eigen uiterlijk. Een commando-venster wordt alleen in twee gevallen getoond, en een pop-up in de app geeft dit eerst aan, met wat het doet: terwijl een update wordt geïnstalleerd (**Update to v…**, **Force update**, of **Install right away when I press Check for updates**: het eigen commando-venster van Windows wacht tot de app is gesloten, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset the app** / **Uninstall** in het Gevaarzone-gedeelte (het voltooit de taak zodra de app is gesloten).

**Force close** (aangeboden wanneer je een tweede kopie opent terwijl er al één open is): als de open kopie als beheerder draait en Windows het sluiten weigert, zegt een pop-up dit en vraagt het eerst. Pas na **Yes** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en die kopie te sluiten; er wordt niets anders uitgevoerd. **No** laat alles zoals het is.

De vraag **Quit …?** (getoond wanneer **Ask before quitting** is ingeschakeld) heeft een **Don't ask again**-vakje: als je dit aanvinkt en **Quit** indrukt, wordt **Ask before quitting** uitgeschakeld, en Settings schakelt het weer in. Geen andere pop-up heeft zo'n vakje; het Gevaarzone-gedeelte en alles dat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/` voor Windows en Linux, `android/` voor Android).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op GitHub's eigen machines; er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 and VirusTotal:** elke release bevat de SHA-256 van elk bestand en een link naar de VirusTotal-scan (ongeveer 70 antivirusengines).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden verzonden.
- **De Android-signeringsleutel** is uitsluitend voor de aGolden publieke edities; het certificaat noemt geen persoon (`CN=aGolden public edition`).
- **Zelf bouwen:** fork de repo en voer de *Build apps*-workflow uit, of op je PC:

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

> ⚠️ **App resetten** en **Verwijderen** zijn onomkeerbaar: ze verwijderen de instellingen, je sleutels, opgeslagen builds, bewaarde scans en het foutlogboek. **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je het vakje hieronder aanvinkt, en ook de kopieën van Backup (`Backups`, en de locaties die je hebt gekozen): verwijder deze zelf als je ze niet meer wilt.

**Via de app:** Instellingen → **Gevarenzone** (donkerrood, ingeklapt tot je het opent). Druk drie keer op een knop, waarna de app
nogmaals vraagt en precies toont wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **App resetten** leegt de `Settings`-map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings`- en `bin`-map, de snelkoppelingen en het opstarten met Windows (Linux: bij aanmelden), en geeft daarna aan
  waar het .exe-bestand zich bevindt (dit wordt alleen ook verwijderd als het zich in de map van de app bevindt; anders moet je het zelf verwijderen).
  **Rapporten die je hebt opgeslagen blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je
  zelf hebt gekozen, blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in staat.

**Handmatig:**

**Windows:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenSpecs.exe` waar je deze ook hebt geplaatst, en daarna `C:\Users\<you>\aGolden\aGoldenSpecs`
(de `Files`-map daarin bevat wat je hebt opgeslagen: behoud deze als je dat wilt). Als je *Start met Windows* hebt ingeschakeld, schakel dit dan eerst uit.

**Linux:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenSpecs.AppImage`, en daarna `~/aGolden/aGoldenSpecs`. Als je *Start wanneer ik me aanmeld* hebt ingeschakeld,
schakel dit dan eerst uit (of verwijder het bijbehorende bestand in `~/.config/autostart`). Een sleutel die in je systeemkeyring is opgeslagen, blijft daar totdat je deze
verwijdert met de keyring-app van je desktopomgeving.

**Android:** Instellingen → Gevarenzone → **Verwijderen** (met hetzelfde vakje: als dit is aangevinkt, worden je opgeslagen bestanden in
`Documents/aGoldenApps/aGoldenSpecs` direct verwijderd, zelfs als je de eigen verwijdering van Android daarna annuleert), of verwijder de app
zoals elke andere app (lang op het pictogram drukken → Verwijderen): de instellingen en sleutels gaan hiermee weg; bestanden die je hebt opgeslagen in
`Documents/aGoldenApps/aGoldenSpecs` blijven behouden.

## Opmerkingen

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 of nieuwer, Android TV / Google TV.
- Sommige details hangen af van wat de hardware rapporteert (laptops, virtuele machines en TV's rapporteren minder).
- Een hobbyproject, aangeboden zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Zie [SECURITY.md](.github/SECURITY.md).

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de bestanden die zijn gewijzigd sinds de vorige release, met een link naar de regel-voor-regel-vergelijking.

## Licentie

[MIT](LICENSE).

## Over

Een specificatierapport van het apparaat waarop het draait (Windows- en Linux-pc's, Android-telefoons, tablets en tv's), opgeslagen als een afbeelding en een tekstbestand. Geen account, geen tracking.
