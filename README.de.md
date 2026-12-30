<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

Ein Spezifikationsbericht des Geräts, auf dem es ausgeführt wird: Windows- und Linux-PCs, Android-Handys und -Tablets sowie Android TV / Google TV.

Frei und Open Source. Die Downloads werden von GitHub aus dem Code in diesem Repository erstellt, und Sie können das selbst überprüfen (siehe [Selbst überprüfen](#checking-it-yourself)).

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Französisch wurde von Hand erstellt; die anderen wurden mit KI-
Modellen übersetzt (ein lokales Modell und Claude für die seit 2.0 neu hinzugekommenen Zeilen) und anschließend geprüft: Einige Zeilen
können etwas steif klingen. Korrekturen sind willkommen (Issue eröffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einer Suchbox, in der jede Sprache in ihrem eigenen Namen geschrieben steht. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen. Der Bericht auf dem Bildschirm, beide Bilder und der .txt-Bericht folgen der Sprache (Titel, Beschriftungen und Werte; Modellnamen bleiben unverändert). Auf Android können einige Werte, die aus mehreren Teilen bestehen, weiterhin auf Englisch angezeigt werden.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Der Spezifikationen-Bildschirm"></a><br><b>Der Spezifikationen-Bildschirm</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Build-Editor"></a><br><b>Build-Editor</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Sehr detailliert (light)"></a><br><b>Sehr detailliert (light)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Einstellungen"></a><br><b>Einstellungen</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Speedtest"></a><br><b>Speedtest</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Handyansicht (AMOLED)"></a><br><b>Handyansicht (AMOLED)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigenen Bildschirme der App mit einem fiktiven PC und einem fiktiven Telefon (echte Bauteilnamen, niemandes Gerät): Es wurde nichts davon von einem echten Computer gelesen. Das Telefonbild ist dieselbe Seite in der Größe eines Telefons.</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Start setup** durch jede Einstellung. Es ändert sich nichts, es sei denn, Sie ändern etwas; **Keep everything and start** lässt alles so, wie es ist, und Einstellungen → Start setup → **Run the start setup again** zeigt es erneut an. Auf einem Computer sind die Schritte Symbole auf einem Pfad über der oberen Leiste (klicken Sie auf eines, um dorthin zu springen), jeder Schritt zeigt mit **Undo** an, was Sie geändert haben, und Zurück und Weiter bleiben sichtbar. Auf einem Tablet ist es ein einzelner Bildschirm zur schnellen Überprüfung, auf einem Handy eine Gruppe pro Bildschirm. **Ask before quitting** (Einstellungen, aus) lässt das X und Beenden zuerst fragen.

## Was sie macht

- **Der Spezifikationen-Bildschirm:** Ihr Gerät als Banner mit seinen Hauptkomponenten und einer Gesamtbewertung; in einem breiten Computerfenster zusätzlich **Gerade jetzt** (wie ausgelastet Prozessor, Grafikkarte und Speicher sind und wie voll der Systemlaufwerk ist, alle 3 Sekunden von diesem PC gelesen, während der Bildschirm geöffnet ist) und eine Karte pro Hauptkomponente mit ihrer Bewertung.
- **Vier Stufen:** Minimal, Allgemein, Detailliert und Sehr detailliert.
- **Eine Karte pro Komponente:** System, Prozessor, Grafik, Speicher, Mainboard, Laufwerke, Displays, Netzwerk, Audio, Akku, Kameras, Betriebssystem…
- **Vier weitere Tabs (Windows und Linux):**
  - **Build-Editor:** Ihre Komponenten links; wählen Sie eine aus und wählen Sie eine andere aus der vollständigen Liste (Suchen, sortieren, **Nur das, was passt**), um zu sehen, welche Bewertung der bearbeitete PC für Spiele, Arbeit und den Alltag erhalten würde, die **Vor dem Kauf**-Prüfungen (Sockel und Board, Art des Speichers, Netzteil, die Länge der Karte im Verhältnis zu Ihrem Gehäuse, ein Prozessor, der die Karte bremsen würde) und eine fps-Schätzung für 12 Spiele. Windows kann das Netzteil, das Gehäuse oder den Kühler nicht lesen, also geben Sie diese einmal ein. **Als Build speichern**, **Seinen Share-Code erhalten**, **Mit meinem PC vergleichen**, **Auf meinen PC zurücksetzen**. Bei Prozessoren, Grafik und Speicher gibt es die Wahl **Desktop-Teile**, **Laptop-Teile** oder **Desktop und Laptop**: Laptop-Chips (Laptop GPU, Max-Q und M-Modelle) und Laptop-Speicher (SODIMM) stehen auch in der Liste, als nur für Laptops markiert.
  - **Vergleichen:** Ihre gespeicherten Builds (umbenennen, entfernen) und Share-Codes. Ein Code (wie `AGS1-0400-800N-…`) enthält nur die Komponenten: keine Namen und keine Seriennummern. Beide Bewertungen nebeneinander, Komponente für Komponente und nach Verwendungszweck.
  - **Rangliste:** Wo Ihr PC unter 5.000 typischen PCs steht, mit Suche und Filtern, Ihrer schwächsten Komponente und wo ein Tausch Sie hinstellen würde. Die typischen PCs werden aus der Häufigkeit jeder Komponente zusammengestellt (Steam Hardware Survey-Anteile, in der App gespeichert): Es sind keine PCs echter Personen.
  - **Prüfungen:** Warnungen (laufende Laufwerke, Laufwerksgesundheit, Speicher unter seiner Nennrate oder ein einzelner Riegel, altes BIOS, Festplatten, Akkuverschleiß), **Was es noch aufnehmen kann** (Speicherslots, Laufwerke, Bildschirme, USB, Strom), **Geändert seit** einem früheren Scan (ein Scan pro Tag wird gespeichert, die neuesten 30) und **Kann es dieses Spiel ausführen?** (siehe *Was es über das Internet sendet*).
  - Die Bewertungen stammen aus einer Komponentenliste in der App (`web/parts.js`); **Erneut abrufen** holt die neueste Kopie dieser Datei aus diesem Repository.
- **Speedtest (eigener Tab, auch auf Handys und Tablets):** Ping, Download und Upload dieser Verbindung, wofür sie reicht (Videoanrufe, 4K-Filme, Online-Spiele, wie lange ein Spiel mit 100 GB dauert), Ihre früheren Tests als Liste oder Diagramm und ein Bild oder Text zum Teilen. Er läuft nur, wenn Sie **Test starten** drücken, und braucht Internet an (anfangs aus); solange es aus ist, öffnet der Knopf stattdessen diese Einstellung.
- **Als JPEG + TXT speichern:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) oder `~/aGolden/aGoldenSpecs/Files` (Linux), oder der Ordner, den Sie auswählen (siehe *Wo es Dinge aufbewahrt*); `Documents/aGoldenApps/aGoldenSpecs` auf Android: ein Bild aller Hardware und dieselbe Liste als Text.
- **Schnellübersichtsbild:** ein Bild zum Teilen. In einem breiten Fenster befindet es sich neben dem Bericht, genau so, wie es gespeichert wird, mit **Bild speichern** und **Bild kopieren** (kopiert es in die Zwischenablage, nur wenn Sie darauf drücken). Darüber sind die vier Stufen vier kleine Bilder: Drücken Sie eines, um die Stufe auszuwählen. In einem schmalen Fenster speichert der **Schnellübersichtsbild**-Button es. Es folgt der Stufe, die Sie auswählen, und enthält das, was der Bericht auf dieser Stufe enthält: Minimal zeigt die sechs Hauptkomponenten mit jedem Eintrag nur nach Name; die anderen Stufen zeigen jede Komponente und jeden Eintrag (jedes Laufwerk, jeder Bildschirm) mit seinen eigenen Fakten. Nichts wird gekürzt oder zusammengefasst, daher wächst das Bild mit der Stufe. Die Stufe ist unten auf dem Bild geschrieben.
- **Sicher zu teilen:** Der eigene Name des Geräts (zum Beispiel „Alexs PC“) wird nie angezeigt oder gespeichert: Stattdessen werden Hersteller und Modell angezeigt. Die Namen der Bluetooth-Geräte bleiben von der Seite, den gespeicherten Dateien, deren Dateinamen und dem Übersichtsbild ausgeschlossen, bis Sie **Persönliche Informationen anzeigen** auf dem Bildschirm **Spezifikationen** drücken oder **Einstellungen → Datenschutz → Persönliche Informationen anzeigen (Namen von Bluetooth-Geräten)** einschalten (anfangs aus).
- **„Erstellt mit“-Link hinzufügen (optional, aus):** ein Häkchenfeld auf dem Spezifikationen-Bildschirm. Angehakt, enden das gespeicherte Bild und der Text mit einem Link zu diesem Repository; nicht angehakt, nennen sie die App und ihre Version, enthalten aber keinen Link.
- **Suchen ↗:** neben jeder Komponente: eine Suche dafür (auf der eigenen Website des Herstellers, wenn der Hersteller bekannt ist), in Ihrem Browser.
- **✨ Erkläre es (optional, KI startet auf Aus):** Wofür das Gerät gut und schwach ist und was zuerst aktualisiert werden sollte, von der KI, die Sie auswählen.
- **Internet startet aus.** Einstellungen → KI/Internet → **Internet** ist beim ersten Öffnen der App aus: **Erneut abrufen** ist unsichtbar und **Kann es dieses Spiel ausführen?** sagt *Internet ist in dieser App aus*, bis Sie es einschalten. Wenn Sie es wieder ausschalten, listet es zuerst alles auf, was es stoppt. Nicht dadurch gestoppt: *Beim Start nach Updates suchen* (seine eigenen Schalter unter Updates).
- **KI startet auf Aus.** Einstellungen → KI/Internet → **Wer antwortet ✨** startet auf **Aus**: der ✨-Button ist unsichtbar und nichts wird jemals an eine KI gesendet. Die Optionen: **Claude** (Ihr eigener Claude API-Schlüssel), **OpenRouter** (Ihr eigener OpenRouter-Schlüssel; kostenlose oder bezahlte Modelle), **Anderer Dienst** (jede OpenAI-kompatible Adresse und jeder Schlüssel, den Sie eingeben) und **Auf diesem PC (Ollama)** (ein Modell auf diesem Computer: nichts verlässt es). Bei Internet aus kann nur Ollama antworten.
- **Sicherung (optional, aus, Windows, Linux und Android):** das Speichern-Symbol neben Einstellungen. Eine Kopie der App-Einstellungen (Ihre Schlüssel nur in einer mit einem Passwort gesperrten Kopie) geht an die Orte, die Sie auswählen: **ein Ordner** (OneDrive-, Google Drive- oder Dropbox-Ordner funktionieren auch), **ein USB-Stick** (kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (eine Adresse, die Sie eingeben; nur wenn Internet an ist). **Bei jeder Änderung**, **Einmal am Tag** oder **Nur wenn ich drücke**; die letzten 10 Kopien werden an jedem Ort aufbewahrt, und jede Kopie wird auch in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` aufbewahrt. **Mit einem Passwort sperren**: Die Kopie wird verschlüsselt (AES-256-GCM, mit einem Schlüssel, der aus Ihrem Passwort durch scrypt erstellt wird); das Passwort kann nicht wiederhergestellt werden. **Vergleichen** zeigt, was eine Kopie ändern würde, und **Zurückbringen** stellt sie wieder her (eine Kopie des aktuellen Zustands wird zuerst erstellt). Jede Kopie benennt das Gerät mit einem erfundenen Label (wie *PC 4F2A*), niemals den Namen Ihres PCs.
- **Einstellungen → Protokolle (Windows und Linux):** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, maximal 512 KB, eine ältere Datei aufbewahrt; Zurücksetzen leert sie). Nichts wird gesendet. **Meine Protokolle exportieren** speichert eine Kopie, aus der zuerst persönliche Details entfernt wurden (Ihr Benutzername, der Name dieses Computers, Ihr Home-Ordner, E-Mail- und Internetadressen, Schlüssel) und zeigt sie an, bevor Sie sie speichern.
- **Einstellungen in einem breiten Fenster:** Jede Gruppe ist eine Karte, in 2 oder 3 Spalten, mit einer Suche oben (sie findet auch ähnliche Treffer), und Updates und die Gefahrenzone unten quer. **Wo die App ist** zeigt die .exe (AppImage) mit **Anzeigen** und **Verschieben…**.
- **Touchscreens:** Wischen Sie nach links oder rechts, um Tabs zu wechseln. Eine Bildvorschau öffnet sich größer, wenn Sie darauf drücken.
- **Keine Seriennummern, keine MAC-Adressen, keine IP-Adressen, keine Wi-Fi-Namen:** Sie werden nie gesammelt. Ein Netzwerkadapter, dessen Geschwindigkeit Windows nicht meldet, zeigt **Unbekannt** anstelle einer erfundenen Zahl.
- **Einen Bericht allein speichern (optional, aus):** Speichert einen neuen Bericht, wenn sich etwas geändert hat. Aus: Berichte werden nur gespeichert, wenn Sie Speichern drücken.
- **Updates:** *Beim Start nach Updates suchen* (oben und in Einstellungen → Updates; Android: nach unten ziehen) öffnet einen Bildschirm mit jedem Schritt; installiert nur, wenn Sie Aktualisieren drücken. *Beim Start nach Updates suchen* ist optional. *Sofort installieren, wenn ich Beim Start nach Updates suchen drücke* (Einstellungen → Updates, aus) installiert eine Version, die eine von Ihnen gestartete Prüfung findet.
- **Ihr Look:** Light-, Dark- und AMOLED-Themen, Textgröße, Bewegung, Tray-Optionen und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alle aus. Auf Linux benötigt das Tray-Symbol AppIndicator-Unterstützung (auf GNOME eine Erweiterung).

**Alles startet ausgeschaltet.** Jeder Schalter in Einstellungen ist beim ersten Öffnen deaktiviert (auch Internet sowie KI auf Off), und die App geht nicht online, bis Sie Internet aktivieren und etwas antippen (oder auf *Nach Updates suchen* tippen). Das Thema folgt der Hell-/Dunkel-Einstellung Ihres Geräts, bis Sie eines auswählen.

## Herunterladen und starten

### Windows 10 / 11 (64-Bit)
1. Lade **`aGoldenSpecs.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) herunter.
2. Führe es aus. Es muss nichts installiert werden.
3. Die Datei ist nicht kodiertechnisch signiert (das kostet jedes Jahr Geld), daher kann Windows die Meldung anzeigen: *„Windows hat deinen PC geschützt“*: Klicke auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei tatsächlich aus diesem Code erstellt wurde, siehe [Selbst prüfen](#checking-it-yourself).

### Linux (64-Bit)
1. Laden Sie **`aGoldenSpecs.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) herunter.
2. Machen Sie es ausführbar: Rechtsklick → Eigenschaften → *Als Programm ausführen erlauben*, oder `chmod +x aGoldenSpecs.AppImage`.
3. Öffnen Sie es. Es muss nichts installiert werden, keine Administratorrechte erforderlich. Falls es sich nicht öffnet, starten Sie es aus einem Terminal, um den Grund zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

### Android 10 oder neuer (Handys, Tablets, TVs)
1. Lade **`aGoldenSpecs.apk`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) auf dein Handy herunter.
2. Öffne es und erlaube deinem Browser, Apps zu installieren, wenn Android danach fragt.
3. Installiere. Updates stammen ausschließlich aus diesem Repo.

Oder installiere es über [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), das jede aGolden-App installiert und aktualisiert.

Die .exe- und die AppImage-Datei können aus jedem beliebigen Ordner ausgeführt werden, in den du sie legst, und du kannst sie jederzeit verschieben: Was die App speichert, befindet sich in
eigenem Ordner (siehe [Wo die App Dinge speichert](#where-it-keeps-things)), nie daneben.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner Ihres eigenen Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (deren Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, Ihre gespeicherten Builds und die von Ihnen eingegebenen Teile, ein Scan pro Tag für Checks (die neuesten 30, nur Teile), die von Ihnen geprüften Spiele, Ihre Speedtests (die neuesten 100) und die Teileliste, wenn Sie auf *Fetch again* klicken, sowie `logs` mit deren eigenen Fehlern), `Files` (die von Ihnen gespeicherten Berichte, sofern Sie keinen anderen Ordner auswählen), `Backups` (nur, wenn Sie Backup verwenden) und, falls die App ein Hilfsprogramm benötigt, `bin` (wird vor jedem Start anhand seines
  SHA-256-Werts überprüft; es wird nichts aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann ihn öffnen, sodass jedes Konto
  auf einem geteilten PC über einen eigenen verfügt.
- **Linux:** dasselbe, in `~/aGolden/aGoldenSpecs`.
- **Android:** Einstellungen und Schlüssel bleiben innerhalb der App; gespeicherte Dateien werden in `Documents/aGoldenApps/aGoldenSpecs` abgelegt (ältere Ordner werden einmalig dorthin verschoben; eine Datei, die Android nicht verschieben lässt, bleibt an ihrem Ort).
- **Die .exe (oder AppImage) kann sich in jedem beliebigen Ordner befinden** und kann jederzeit verschoben werden: nichts hängt davon ab, wo sie sich befindet. Sie verschiebt sich nie von selbst.
- **Kommen Sie von einer früheren Version:** deren Einstellungen werden einmalig von `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`) hierher verschoben;
  der alte Ordner wird erst entfernt, nachdem die Kopie überprüft wurde. Ein Dateienordner, der von einer früheren Version verwendet wurde und noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben).
- **Schlüssel und Passwörter (Ihre KI-Schlüssel sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), auf Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur, während die App läuft, sodass Sie ihn beim nächsten Mal erneut eingeben), auf Android im Android Keystore.
  Ein Schlüssel, der von einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Where files are saved → Change…** wählt einen anderen Ordner; **Use the default** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob bereits Gespeichertes verschoben werden soll: nichts wird aus einem von Ihnen gewählten Ordner verschoben (nur aus dem eigenen Files-Ordner); alles andere in diesem Ordner bleibt an seinem Ort, und falls sich nichts Eigenes darin befindet, wird nicht gefragt. Einstellungen → **This app's folder** → **Open** zeigt an, wo sich die App selbst befindet.

## Was sie auf deinem PC anfasst

### Windows
| | |
|---|---|
| **Reads** | Hardware- und Windows-Informationen über die Open-Source-Bibliothek `systeminformation` (die Windows selbst abfragt, beispielsweise über WMI). Es wird nichts geändert. Während der Bildschirm **Right now** die Auslastung von Prozessor, Speicher und Systemlaufwerk alle 3 Sekunden anzeigt. |
| **Runs** | Nur für den Grafik-Indikator von **Right now** und nur, wenn eine NVIDIA-Grafikkarte vorhanden ist: `nvidia-smi` (NVIDIAs eigenes Tool, installiert mit dem Treiber) alle 3 Sekunden, während dieser Bildschirm geöffnet ist, um die Auslastung der Karte zu lesen. Kein Fenster, es wird nichts geändert; ohne dieses Tool zeigt der Indikator an, dass der Wert unbekannt ist. |
| **Notes from aGoldenHub** | Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen Ordner `Einstellungen`: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App hinterlassen wird, oder von einer zweiten Kopie dieser App, wenn Sie deren **Force close** wählen (die geöffnete Kopie wird dann auf die übliche Weise beendet), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie die App dort anklicken, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbliebene Notiz beim Start. Nichts wird online gesendet. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (die gespeicherten Berichte) und `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, verschlüsselt, gespeicherte Builds, eingegebene Teile, ein Scan pro Tag für Checks, geprüfte Spiele, Speedtests). Nur bei aktiviertem Backup: seine Kopien in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` und im Ordner oder USB-Stick, den Sie auswählen. |
| **Startmenü-Eintrag** | Windows bekommt einen für die App, wenn sie zum ersten Mal eine Meldung zeigt. Bei jedem Start prüft die App, ob dieser Eintrag (und eine an die Taskleiste angeheftete Kopie) die `.exe` öffnet, die Sie behalten, damit Symbol und Eintrag auch nach einem Update funktionieren. Sonst wird im Startmenü nichts angefasst. |
| **Changes to Windows** | Nur, wenn Sie *Start with Windows* aktivieren: Ein Eintrag in der Autostart-Liste Ihres Benutzers (Task-Manager → Startprogramme), der entfernt wird, wenn Sie es deaktivieren. |
| **Administrator rights** | Wird nie angefordert. |

### Linux
| | |
|---|---|
| **Reads** | Hardware- und Systeminformationen, über die Open-Source-Bibliothek `systeminformation` (die die eigenen Dateien und Tools von Linux liest, wie z. B. `/proc`, `/sys` und `lsblk`). Es wird nichts geändert. Einige Details (Speichermodule, Mainboard und BIOS) sind nur für den Systemadministrator lesbar, daher können sie fehlen; die App fordert nie Administratorrechte an. **Right now** liest die Last alle 3 Sekunden, während sie angezeigt wird, und führt `nvidia-smi` für den Grafik-Indikator aus, wenn eine NVIDIA-Karte dies unterstützt (wie unter Windows). |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings` (Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, verschlüsselt, gespeicherte Builds, eingegebene Teile, ein Scan pro Tag für Checks, geprüfte Spiele, Speedtests) und `~/aGolden/aGoldenSpecs/Files` (die gespeicherten Berichte). Nur bei aktiviertem Backup: seine Kopien in `~/aGolden/aGoldenSpecs/Backups` und im Ordner oder USB-Stick, den Sie auswählen. Während die von Ihnen gewählte Installation eines Updates läuft: Das neue `.AppImage` wird neben dem ausgeführten heruntergeladen und darüber umbenannt. |
| **Changes to your system** | Nur, wenn Sie *Start when I sign in* aktivieren: eine Datei in `~/.config/autostart`, die entfernt wird, wenn Sie es deaktivieren. |
| **Administrator rights** | Nie angefordert. |

### Android
| | |
|---|---|
| **Liest** | Hardware- und Systeminformationen von Android. |
| **Schreibt** | `Documents/aGoldenApps/aGoldenSpecs` (die gespeicherten Berichte) und in den eigenen privaten Speicher. Nur bei eingeschalteter Sicherung: Kopien der Einstellungen in dem Ordner, den Sie wählen. |
| **Berechtigungen** | Internet; WLAN-Status (Details des WLAN-Adapters); Installation eigener Updates (Android fragt ab). |
| **Root (optional)** | Nur wenn Sie es erlauben: Fügt Details hinzu, die Android nur für Root-Anwendungen anzeigt (wie z. B. die Größen der Speicherpartitionen), gelesen mit `cat` / `blockdev`. Es wird nichts geändert. |

## Was es über das Internet sendet

**Von selbst:** nichts. **Internet** (Einstellungen → KI/Internet) ist standardmäßig aus: Solange du es nicht aktivierst, gehen *Erneut abrufen*, *Kann es dieses Spiel ausführen?*, *Speedtest*, WebDAV-Backups und die Online-KI-Optionen nicht online. Updates haben eigene Schalter: Es sucht nur nach Updates, wenn du auf *Nach Updates suchen* drückst (Windows und Linux; oder auf Android nach unten wischen), oder jedes Mal beim Öffnen, wenn du *Beim Start nach Updates suchen* aktivierst. Es installiert nie von selbst: Du drückst Aktualisieren, es sei denn, du aktivierst *Sofort installieren, wenn ich auf Nach Updates suche drücke* (dann installiert eine von dir gestartete Prüfung, was sie findet).

- **Auf Windows** ist der eingebaute Rechtschreibprüfer aus, daher wird beim Öffnen der App kein Rechtschreibwörterbuch heruntergeladen.

Alles andere passiert nur, wenn du die Funktion nutzt:

- **Update-Prüfungen:** Windows und Linux fragen `github.com`: die Adresse der „neuesten Veröffentlichung“ dieses Repos (das ist die neueste Version) und den einfachen Download-Link der Datei, wenn du auf Aktualisieren drückst. Android fragt `api.github.com` nach der neuesten Veröffentlichung dieses Repos. Auf Windows und Linux zählt GitHub weder das eine noch das andere gegen das stündliche Limit; wenn es jemals „zu viele“ sagt, teilt dir die App die Zeit mit, zu der du es erneut versuchen kannst.
- **✨ Erkläre es (optional, KI startet auf Aus):** Der Bericht als Text (keine Seriennummern oder MAC-Adressen) an die von dir gewählte KI: `api.anthropic.com` (Claude, dein Schlüssel), `openrouter.ai` (OpenRouter, dein Schlüssel), die Adresse, die du eingegeben hast (Andere Dienst, dein Schlüssel) oder `127.0.0.1:11434` (Ollama auf diesem Computer: nichts verlässt es).
- **Erneut abrufen (Build-Editor, Vergleich, Ranking; Internet an):** Lädt die neueste Teileliste, `web/parts.js` dieses Repositories, von `raw.githubusercontent.com` herunter. Es wird nichts über deinen PC gesendet.
- **Kann es dieses Spiel ausführen? (Prüfungen; Internet an):** Wenn du auf **Prüfen** drückst, geht der von dir eingegebene Name an die Suche des Steam-Stores (`store.steampowered.com`), dann werden die Anforderungen dieses Spiels aus den Store-Details dafür gelesen. Es wird nichts über deinen PC gesendet: Der Vergleich wird in der App durchgeführt.
- **Speedtest (Internet an):** Wenn Sie **Test starten** drücken, lädt die App Testdaten ohne Bedeutung herunter und hoch, mit den Speedtest-Servern von Cloudflare (`speed.cloudflare.com`): bis zu 40 MB (Klein), 260 MB (Normal) oder 650 MB (Lang). Cloudflare sieht Ihre Internetadresse, wie jede Website, die Sie öffnen; die App fügt nichts über Ihr Gerät hinzu. Sie liest, behält oder teilt nie Ihre Adresse, Ihren Anbieter oder Ihren Standort. **Stopp** beendet ihn sofort.
- **Backup auf WebDAV / Nextcloud (optional, aus):** Jede Kopie geht an die Adresse, die du eingegeben hast, mit deinem Benutzernamen und Passwort, nur während Internet aktiviert ist.
- **Suchen ↗:** Öffnet `duckduckgo.com` oder die Website des Teileherstellers in deinem Browser, nur wenn du darauf klickst.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps, mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese Apps navigiert. Beide sind
  einfache Links: Es wird nichts geladen oder gesendet, bis Sie auf einen klicken.

Das ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analysen und keinen Log-Server. Ein KI-Schlüssel, falls Sie einen hinzufügen, bleibt auf Ihrem Gerät und wird nur an den zugehörigen Dienst gesendet (bei Claude kostet jede Antwort einige Cent auf Ihrem eigenen Claude-Console-Konto).

## Pop-ups und Befehlfenster

Jede Frage und jede Meldung ist ein eigenes Pop-up der App mit eigenem Design. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up innerhalb der App kündigt dies vorher an und erklärt, was es tut: während eine Installation läuft (**Update to v…**, **Force update** oder **Install right away when I press Check for updates**: Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, ersetzt die alte .exe durch die neue Version, öffnet die App erneut und schließt sich selbst) und für **Reset the app** / **Uninstall** im Bereich Danger zone (die Aufgabe wird abgeschlossen, sobald die App geschlossen ist).

**Erzwungenes Beenden** (wird angeboten, wenn eine zweite Kopie geöffnet wird, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Beenden verweigert, erscheint ein Popup, das dies mitteilt und zunächst fragt. Erst nach **Ja** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Abfrage) und diese Kopie zu beenden; es wird nichts anderes ausgeführt. **Nein** lässt alles unverändert.

Die **Beenden …?**-Frage (wird angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein **Nicht erneut fragen**-Kästchen: Wenn dieses angekreuzt und **Beenden** gedrückt wird, wird **Vor dem Beenden fragen** deaktiviert, und Einstellungen aktiviert es wieder. Kein anderes Pop-up hat ein solches Kästchen; die Gefahrenzone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/` für Windows und Linux, `android/` für Android).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf den eigenen Maschinen von GitHub; nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt auf den exakten Build.
- **Signierte Attestationen:** GitHub signiert einen Datensatz darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 und VirusTotal:** Jede Veröffentlichung listet den SHA-256-Hash jeder Datei auf und verlinkt deren VirusTotal-Scan (ca. 70 Antivirus-Engines).
- **Kein Log-Server:** Die App verfügt über keine Adresse, an die Logs oder Berichte gesendet werden.
- **Der Android-Signierungsschlüssel** gehört ausschließlich zu den öffentlichen Editionen von aGolden; sein Zertifikat benennt keine Person (`CN=aGolden public edition`).
- **Selbst bauen:** Fork das Repository und führe den *Build apps*-Workflow aus, oder auf deinem PC:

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

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** sind nicht rückgängig zu machen: Sie löschen die Einstellungen, Ihre Schlüssel, gespeicherte Builds, Speedtests, aufbewahrte Scans und das Fehlerprotokoll. **Von Ihnen gespeicherte Dateien bleiben erhalten**, es sei denn, Sie aktivieren das Kästchen unten. Gleiches gilt für die Kopien in Backup (`Backups` und die von Ihnen gewählten Speicherorte): Löschen Sie diese selbst, wenn Sie sie entfernen möchten.

**Über die App:** Einstellungen → **Gefahrenzone** (dunkelrot, eingeklappt, bis Sie sie öffnen). Drücken Sie eine Schaltfläche 3-mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, solange Sie nicht Ja sagen.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen und das Starten mit Windows (Linux: bei der Anmeldung), und teilt Ihnen dann mit, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im App-Ordner befindet; andernfalls löschen Sie sie selbst).
  **Von Ihnen gespeicherte Berichte bleiben erhalten**, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein von Ihnen selbst gewählter Ordner bleibt immer erhalten. Der App-Ordner wird nur gelöscht, wenn nichts mehr darin enthalten ist.

**Manuell:**

**Windows:** Schließen Sie die App (auch aus der Systemleiste) und löschen Sie `aGoldenSpecs.exe`, wo auch immer Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenSpecs`
(der `Files`-Ordner enthält Ihre gespeicherten Dateien: Bewahren Sie ihn auf, wenn Sie ihn behalten möchten). Wenn Sie *Mit Windows starten* aktiviert haben, deaktivieren Sie dies zuerst.

**Linux:** Schließen Sie die App (auch aus der Systemleiste) und löschen Sie `aGoldenSpecs.AppImage`, dann `~/aGolden/aGoldenSpecs`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie dies zuerst (oder löschen Sie die entsprechende Datei in `~/.config/autostart`). Ein in Ihrem System-Schlüsselbund aufbewahrter Schlüssel bleibt dort, bis Sie ihn
mit der Schlüsselbund-App Ihres Desktops entfernen.

**Android:** Einstellungen → Gefahrenzone → **Deinstallieren** (mit demselben Kästchen: Wenn aktiviert, werden Ihre gespeicherten Dateien in
`Documents/aGoldenApps/aGoldenSpecs` sofort gelöscht, auch wenn Sie die Android-eigene Deinstallation anschließend abbrechen), oder deinstallieren Sie die App
wie jede andere (Icon lange drücken → Deinstallieren): Ihre Einstellungen und Schlüssel werden mitgelöscht; Dateien, die Sie in
`Documents/aGoldenApps/aGoldenSpecs` gespeichert haben, bleiben erhalten.

## Hinweise

- Windows 10 / 11 (64-Bit), Linux (64-Bit), Android 10 oder neuer, Android TV / Google TV.
- Einige Details hängen davon ab, was die Hardware meldet (Laptops, virtuelle Maschinen und TVs melden weniger).
- Ein Hobbyprojekt, das ohne Gewährleistung bereitgestellt wird.
- Einen Fehler gefunden? [Ein Issue eröffnen](../../issues/new/choose) (persönliche Daten bitte weglassen). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet außerdem die seit der vorherigen Version geänderten Dateien auf, mit einem Link zum zeilenweisen Vergleich.

## Lizenz

[MIT](LICENSE).

## Über die App

Ein Spezifikationsbericht des Geräts, auf dem sie läuft (Windows- und Linux-PCs, Android-Handys, Tablets und Fernsehgeräte), gespeichert als Bild und Textdatei. Kein Konto, keine Verfolgung.
