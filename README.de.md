<!-- source-sha256: 05af193cb4327428872611c39d2f78653d6b1b92d0fbcb31272176a6cd3aefd3 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenSpecs

Ein Spezifikationsbericht des Geräts, auf dem es ausgeführt wird: Windows- und Linux-PCs, Android-Smartphones und -Tablets sowie Android TV / Google TV.

Kostenlos und Open Source. Die Downloads werden von GitHub aus dem Code in diesem Repository erstellt, und Sie können das selbst überprüfen (siehe [Selbst überprüfen](#checking-it-yourself)).

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Französisch wurde von Hand erstellt; die anderen wurden mit KI-
Modellen übersetzt (ein lokales Modell und Claude für die in 2.0 neu hinzugekommenen Zeilen) und anschließend geprüft: Einige
Zeilen mögen etwas steif klingen. Korrekturen sind willkommen (Issue eröffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** kann jederzeit geändert werden: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrer eigenen Bezeichnung angezeigt wird. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen. Der Bericht auf dem Bildschirm, beide Bilder und der .txt-Bericht folgen der Sprache (Titel, Beschriftungen und Werte; Modellnamen bleiben unverändert). Auf Android können einige Werte, die aus mehreren Teilen bestehen, weiterhin auf Englisch angezeigt werden.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Der Bildschirm „Spezifikationen“"></a><br><b>Der Bildschirm „Spezifikationen“</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Build-Editor"></a><br><b>Build-Editor</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Sehr detailliert (hell)"></a><br><b>Sehr detailliert (hell)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Einstellungen"></a><br><b>Einstellungen</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Telefonansicht (AMOLED)"></a><br><b>Telefonansicht (AMOLED)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigenen Bildschirme der App mit einem fiktiven PC und einem fiktiven Telefon (echte Bezeichnungen der Komponenten, aber kein echtes Gerät): Es wurde nichts von einem echten Computer gelesen. Das Telefonbild ist dieselbe Seite in der Größe eines Telefons.</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Start setup** durch alle Einstellungen. Es ändert sich nichts, es sei denn, Sie ändern etwas; **Keep everything and start** lässt alles so, wie es ist, und Einstellungen → Start setup → **Run the start setup again** zeigt es erneut an. Auf einem Computer sind die Schritte Symbole auf einem Pfad über der oberen Leiste (klicken Sie auf eines, um dorthin zu springen), jeder Schritt zeigt mit **Undo** an, was Sie geändert haben, und Zurück und Weiter bleiben sichtbar. Auf einem Tablet ist es ein einzelner Bildschirm für eine schnelle Überprüfung, auf einem Handy eine Gruppe pro Bildschirm. **Ask before quitting** (Einstellungen, aus) lässt das X und Beenden zuerst fragen.

## Was sie macht

- **Der Specs-Bildschirm:** Ihr Gerät als Banner mit seinen Hauptkomponenten und einer Gesamtwertung; in einem breiten Computerfenster zusätzlich **Gerade jetzt** (wie ausgelastet Prozessor, Grafikkarte und Speicher sind und wie voll die Systemfestplatte ist, alle 3 Sekunden von diesem PC gelesen, während der Bildschirm geöffnet ist) und eine Karte pro Hauptkomponente mit ihrer Wertung.
- **Vier Stufen:** Minimal, Allgemein, Detailliert und Sehr detailliert.
- **Eine Karte pro Komponente:** System, Prozessor, Grafik, Speicher, Mainboard, Laufwerke, Displays, Netzwerk, Audio, Akku, Kameras, Betriebssystem…
- **Vier weitere Tabs (Windows und Linux):**
  - **Build-Editor:** Ihre Komponenten links; wählen Sie eine aus und wählen Sie eine andere aus der vollständigen Liste (Suche, Sortierung, **Nur das, was passt**), um zu sehen, welche Wertung der bearbeitete PC für Spiele, Arbeit und den Alltag erhalten würde, die **Vor dem Kauf**-Prüfungen (Sockel und Board, Speichertyp, Netzteil, Länge der Karte im Verhältnis zu Ihrem Gehäuse, ein Prozessor, der die Karte bremsen würde) und eine fps-Schätzung für 12 Spiele. Windows kann das Netzteil, das Gehäuse oder den Kühler nicht lesen, daher geben Sie diese einmal ein. **Als Build speichern**, **Seinen Share-Code erhalten**, **Mit meinem PC vergleichen**, **Auf meinen PC zurücksetzen**.
  - **Vergleichen:** Ihre gespeicherten Builds (umbenennen, entfernen) und Share-Codes. Ein Code (wie `AGS1-0400-800N-…`) enthält nur die Komponenten: keine Namen und keine Seriennummern. Beide Wertungen nebeneinander, Komponente für Komponente und nach Verwendungszweck.
  - **Ranking:** Wo Ihr PC unter 5.000 typischen PCs steht, mit Suche und Filtern, Ihrer schwächsten Komponente und wo ein Tausch Sie hinstellen würde. Die typischen PCs werden aus der Häufigkeit jeder Komponente zusammengestellt (Steam Hardware Survey-Anteile, in der App gespeichert): Es handelt sich nicht um PCs realer Personen.
  - **Prüfungen:** Warnungen (laufende Füllung der Laufwerke, Laufwerksgesundheit, Speicher unter seiner Nennfrequenz oder ein einzelner Riegel, altes BIOS, Festplatten, Akkuverschleiß), **Was es noch aufnehmen kann** (Speicherslots, Laufwerke, Bildschirme, USB, Leistung), **Geändert seit** einem früheren Scan (ein Scan pro Tag wird gespeichert, die neuesten 30) und **Kann es dieses Spiel ausführen?** (siehe *Was es über das Internet sendet*).
  - Die Wertungen stammen aus einer Komponentenliste innerhalb der App (`web/parts.js`); **Erneut abrufen** holt die neueste Kopie dieser Datei aus diesem Repository.
- **Als JPEG + TXT speichern:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) oder `~/aGolden/aGoldenSpecs/Files` (Linux), oder den Ordner, den Sie auswählen (siehe *Wo es Dinge speichert*); `Documents/aGoldenApps/aGoldenSpecs` auf Android: ein Bild aller Hardware und dieselbe Liste als Text.
- **Schnellübersichtsbild:** Ein Bild zum Teilen. In einem breiten Fenster befindet es sich neben dem Bericht, genau so, wie es gespeichert wird, mit **Bild speichern** und **Bild kopieren** (kopiert es in die Zwischenablage, nur wenn Sie darauf drücken). Darüber sind die vier Stufen vier kleine Bilder: Drücken Sie eines, um die Stufe auszuwählen. In einem schmalen Fenster speichert der **Schnellübersichtsbild**-Button es. Es folgt der von Ihnen gewählten Stufe und enthält das, was der Bericht auf dieser Stufe enthält: Minimal zeigt die sechs Hauptkomponenten mit jedem Eintrag nur nach Name; die anderen Stufen zeigen jede Komponente und jeden Eintrag (jedes Laufwerk, jeder Bildschirm) mit seinen eigenen Fakten. Nichts wird gekürzt oder zusammengefasst, daher wächst das Bild mit der Stufe. Die Stufe ist unten auf dem Bild angegeben.
- **Sicher zum Teilen:** Der Name, den Sie dem Gerät gegeben haben (zum Beispiel "Alexs PC") und die Namen von Bluetooth-Geräten werden von der Seite, den gespeicherten Dateien, deren Dateinamen und dem Übersichtsbild ausgeschlossen; stattdessen werden Hersteller und Modell angezeigt. Sie bleiben verborgen, bis Sie auf dem Specs-Bildschirm **Persönliche Informationen anzeigen** drücken oder **Einstellungen → Datenschutz → Persönliche Informationen anzeigen (Gerät, Benutzer und Bluetooth-Namen)** aktivieren, standardmäßig aus.
- **Einen „Made with“-Link hinzufügen (optional, aus):** Ein Kontrollkästchen auf dem Specs-Bildschirm. Angehakt, enden das gespeicherte Bild und der Text mit einem Link zu diesem Repository; nicht angehakt, nennen sie die App und ihre Version, enthalten aber keinen Link.
- **Suche ↗:** Neben jeder Komponente: eine Suche dafür (auf der eigenen Website des Herstellers, wenn der Hersteller bekannt ist), in Ihrem Browser.
- **✨ Erklären (optional, KI startet auf Aus):** Wofür das Gerät gut und schwach ist und was zuerst aktualisiert werden sollte, von der KI, die Sie auswählen.
- **Internet startet aus.** Einstellungen → KI/Internet → **Internet** ist beim ersten Öffnen der App aus: **Erneut abrufen** ist unsichtbar und **Kann es dieses Spiel ausführen?** sagt *Internet ist in dieser App aus*, bis Sie es einschalten. Wenn Sie es wieder ausschalten, listet es zuerst alles auf, was es stoppt. Nicht dadurch gestoppt: *Nach Updates suchen* (seine eigenen Schalter unter Updates).
- **KI startet auf Aus.** Einstellungen → KI/Internet → **Wer antwortet ✨** startet auf **Aus**: Der ✨-Button ist unsichtbar und nichts wird jemals an eine KI gesendet. Die Optionen: **Claude** (Ihr eigener Claude-API-Schlüssel), **OpenRouter** (Ihr eigener OpenRouter-Schlüssel; kostenlose oder bezahlte Modelle), **Anderer Dienst** (jede OpenAI-kompatible Adresse und jeder Schlüssel, den Sie eingeben) und **Auf diesem PC (Ollama)** (ein Modell auf diesem Computer: nichts verlässt es). Bei ausgeschaltetem Internet kann nur Ollama antworten.
- **Backup (optional, aus, Windows und Linux):** Das Speichern-Symbol neben Einstellungen. Eine Kopie der App-Einstellungen (Ihre Schlüssel nur in einer mit einem Passwort gesperrten Kopie) geht an die Orte, die Sie auswählen: **ein Ordner** (OneDrive-, Google Drive- oder Dropbox-Ordner funktionieren auch), **ein USB-Stick** (kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (eine Adresse, die Sie eingeben; nur wenn Internet an ist). **Bei jeder Änderung**, **Einmal am Tag** oder **Nur wenn ich drücke**; die letzten 10 Kopien werden an jedem Ort aufbewahrt, und jede Kopie wird auch in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` aufbewahrt. **Mit Passwort sperren**: Die Kopie wird verschlüsselt (AES-256-GCM, mit einem aus Ihrem Passwort durch scrypt erstellten Schlüssel); das Passwort kann nicht wiederhergestellt werden. **Vergleichen** zeigt, was eine Kopie ändern würde, und **Zurückbringen** stellt sie wieder her (zuerst wird eine Kopie des aktuellen Zustands erstellt). Jede Kopie benennt das Gerät mit einem erfundenen Label (wie *PC 4F2A*), nie mit dem Namen Ihres PCs.
- **Einstellungen → Protokolle (Windows und Linux):** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, maximal 512 KB, eine ältere Datei aufbewahrt; Zurücksetzen leert sie). Nichts wird gesendet. **Meine Protokolle exportieren** speichert eine Kopie, aus der zuerst persönliche Details entfernt wurden (Ihr Benutzername, der Name dieses Computers, Ihr Home-Ordner, E-Mail- und Internetadressen, Schlüssel) und zeigt sie an, bevor Sie sie speichern.
- **Einstellungen in einem breiten Fenster:** Jede Gruppe ist eine Karte, in 2 oder 3 Spalten, mit einer Suche oben (sie findet auch ähnliche Treffer), und Updates und die Gefahrenzone unten quer. **Wo die App ist** zeigt die .exe (AppImage) mit **Anzeigen** und **Verschieben…**.
- **Touchscreens:** Wischen Sie nach links oder rechts, um Tabs zu wechseln. Eine Bildvorschau öffnet sich größer, wenn Sie darauf drücken.
- **Keine Seriennummern, keine MAC-Adressen, keine IP-Adressen, keine Wi-Fi-Namen:** Sie werden nie erfasst. Ein Netzwerkadapter, dessen Geschwindigkeit Windows nicht meldet, zeigt **Unbekannt** anstelle einer erfundenen Zahl.
- **Einen Bericht allein speichern (optional, aus):** Speichert einen neuen Bericht, wenn sich etwas geändert hat. Aus: Berichte werden nur gespeichert, wenn Sie auf Speichern drücken.
- **Updates:** *Nach Updates suchen* (oben und in Einstellungen → Updates; Android: nach unten ziehen) öffnet einen Bildschirm mit jedem Schritt; nur installiert, wenn Sie auf Aktualisieren drücken. *Nach Updates suchen, wenn die App geöffnet wird* ist optional. *Sofort installieren, wenn ich auf Nach Updates suchen drücke* (Einstellungen → Updates, aus) installiert eine Version, die eine von Ihnen gestartete Prüfung findet.
- **Ihr Look:** Light-, Dark- und AMOLED-Themen, Textgröße, Tray-Optionen und *Mit Windows starten* (Linux: *Starten, wenn ich mich anmelde*), alle aus. Auf Linux benötigt das Tray-Symbol AppIndicator-Unterstützung (auf GNOME eine Erweiterung).

**Alles startet deaktiviert.** Jeder Schalter in den Einstellungen ist beim ersten Öffnen deaktiviert (auch Internet und KI auf „Aus“), und die App geht nicht online, bis Sie Internet aktivieren und etwas antippen (oder auf *Nach Updates suchen* tippen). Das Design folgt der Hell-/Dunkelmodus-Einstellung Ihres Geräts, bis Sie eines auswählen.

## Herunterladen und starten

### Windows 10 / 11 (64-bit)
1. Lade **`aGoldenSpecs.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) herunter.
2. Führe es aus. Es muss nichts installiert werden.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows die Meldung *"Windows hat deinen PC geschützt"* anzeigen: Klicke auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei tatsächlich aus diesem Code erstellt wurde, siehe [Selbst prüfen](#checking-it-yourself).

### Linux (64-Bit)
1. Laden Sie **`aGoldenSpecs.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) herunter.
2. Machen Sie es ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführen erlauben*, oder `chmod +x aGoldenSpecs.AppImage`.
3. Öffnen Sie es. Es muss nichts installiert werden, keine Administratorrechte erforderlich. Falls es sich nicht öffnet, starten Sie es aus einem Terminal, um den Grund zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

### Android 10 oder neuer (Handys, Tablets, TVs)
1. Lade **`aGoldenSpecs.apk`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) auf dein Handy herunter.
2. Öffne die Datei und erlaube deinem Browser, Apps zu installieren, wenn Android danach fragt.
3. Installiere die App. Updates werden ausschließlich aus diesem Repository bezogen.

Oder installiere sie über [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), der jede aGolden-App installiert und aktualisiert.

Die .exe- und die AppImage-Datei können aus jedem beliebigen Ordner ausgeführt werden, in den du sie legst, und können jederzeit verschoben werden: Was die App speichert, befindet sich in
eigenem Ordner (siehe [Wo die App Daten speichert](#where-it-keeps-things)), niemals daneben.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem einzigen Ordner Ihres eigenen Windows-Kontos: `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (deren Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, Ihre gespeicherten Builds und die von Ihnen eingegebenen Teile, ein Scan pro Tag für Checks (die neuesten 30, nur Teile), die von Ihnen geprüften Spiele und die Teileliste, wenn Sie auf *Fetch again* klicken, sowie `logs` mit deren eigenen Fehlern), `Files` (die von Ihnen gespeicherten Berichte, sofern Sie keinen anderen Ordner auswählen), `Backups` (nur, wenn Sie Backup verwenden) und, falls die App ein Hilfsprogramm benötigt, `bin` (wird vor jedem Start anhand des
  SHA-256-Werts geprüft; es wird nichts aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem geteilten PC seinen eigenen Ordner hat.
- **Linux:** Gleiches gilt, unter `~/aGolden/aGoldenSpecs`.
- **Android:** Einstellungen und Schlüssel bleiben innerhalb der App; gespeicherte Dateien werden in `Documents/aGoldenApps/aGoldenSpecs` abgelegt (ältere Ordner werden einmalig dorthin verschoben; eine Datei, die Android nicht verschieben lässt, bleibt an ihrem Ort).
- **Die .exe (oder AppImage) kann sich in jedem beliebigen Ordner befinden** und jederzeit verschoben werden: nichts hängt davon ab, wo sie sich befindet. Sie verschiebt sich nie von selbst.
- **Übergang von einer früheren Version:** deren Einstellungen werden einmalig von `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`) hierher verschoben;
  der alte Ordner wird erst entfernt, nachdem die Kopie überprüft wurde. Ein Dateienordner, der von einer früheren Version verwendet wurde und noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben).
- **Schlüssel und Passwörter (Ihre KI-Schlüssel sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutzmechanismus für Ihr Konto (DPAPI), auf Linux im
  System-Keyring (ohne Keyring: nur, während die App läuft, sodass Sie ihn beim nächsten Mal erneut eingeben müssen), auf Android im Android Keystore.
  Ein Schlüssel, der von einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Speicherort für Dateien → Ändern…** wählt einen anderen Ordner; **Standard verwenden** kehrt zurück. Wenn Sie dies ändern, fragt die App, ob bereits Gespeichertes verschoben werden soll: nichts wird aus einem von Ihnen gewählten Ordner verschoben (nur aus dem eigenen Files-Ordner); alles andere in diesem Ordner bleibt an seinem Ort, und wenn es nichts Eigenes gibt, wird nicht gefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt an, wo sich die App selbst befindet.

## Was sie auf deinem PC anfasst

### Windows
| | |
|---|---|
| **Liest** | Hardware- und Windows-Informationen über die Open-Source-Bibliothek `systeminformation` (die Windows selbst abfragt, beispielsweise über WMI). Es wird nichts geändert. Während der Bildschirm **Aktuell** angezeigt wird, werden die Auslastung von Prozessor, Speicher und Systemlaufwerk alle 3 Sekunden aktualisiert. |
| **Führt aus** | Nur für den Grafik-Indikator von **Aktuell** und nur, wenn eine NVIDIA-Grafikkarte vorhanden ist: `nvidia-smi` (NVIDIAs eigenes Tool, das mit dem Treiber installiert wird) alle 3 Sekunden, solange dieser Bildschirm geöffnet ist, um die Auslastung der Karte zu lesen. Kein Fenster, es wird nichts geändert; ohne dieses Tool zeigt der Indikator an, dass der Status unbekannt ist. |
| **Hinweise von aGoldenHub** | Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App hinterlassen wird, oder von einer zweiten Instanz dieser App, wenn Sie deren **Erzwungenes Schließen** wählen (die offene Instanz wird dann auf die normale Weise beendet), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie die App dort anklicken, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbliebene Notiz beim Start. Es wird nichts online gesendet. |
| **Schreibt** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (die gespeicherten Berichte) und `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, verschlüsselt, gespeicherte Builds, eingegebene Teile, ein Scan pro Tag für Prüfungen, geprüfte Spiele). Nur bei aktivierter Sicherung: deren Kopien in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` und im Ordner oder USB-Stick, den Sie auswählen. |
| **Änderungen an Windows** | Nur, wenn Sie *Mit Windows starten* aktivieren: Ein Eintrag in der Autostart-Liste Ihres Benutzers (Task-Manager → Startprogramme), der entfernt wird, wenn Sie die Option deaktivieren. |
| **Administratorrechte** | Werden nie angefordert. |

### Linux
| | |
|---|---|
| **Liest** | Hardware- und Systeminformationen über die Open-Source-Bibliothek `systeminformation` (die die eigenen Dateien und Tools von Linux liest, wie z. B. `/proc`, `/sys` und `lsblk`). Es wird nichts geändert. Einige Details (Speichermodule, Mainboard und BIOS) sind nur für den Systemadministrator lesbar und können daher fehlen; die App fordert niemals Administratorrechte an. **Gerade jetzt** liest die App die Auslastung alle 3 Sekunden, während sie angezeigt wird, und führt `nvidia-smi` für den Grafik-Indikator aus, wenn eine NVIDIA-Karte dies unterstützt (wie unter Windows). |
| **Schreibt** | `~/aGolden/aGoldenSpecs/Settings` (Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, verschlüsselt, gespeicherte Builds, eingegebene Teile, ein Scan pro Tag für Checks, geprüfte Spiele) und `~/aGolden/aGoldenSpecs/Files` (die gespeicherten Berichte). Nur bei aktiviertem Backup: seine Kopien in `~/aGolden/aGoldenSpecs/Backups` und im von Ihnen gewählten Ordner oder USB-Stick. Während die von Ihnen gewählte Aktualisierung installiert wird: Das neue `.AppImage` wird neben dem laufenden heruntergeladen und darüber umbenannt. |
| **Änderungen an Ihrem System** | Nur, wenn Sie *Beim Anmelden starten* aktivieren: eine Datei in `~/.config/autostart`, die entfernt wird, wenn Sie es deaktivieren. |
| **Administratorrechte** | Niemals angefordert. |

### Android
| | |
|---|---|
| **Liest** | Hardware- und Systeminformationen von Android. |
| **Schreibt** | `Documents/aGoldenApps/aGoldenSpecs` (die gespeicherten Berichte) und den eigenen privaten Speicher. |
| **Berechtigungen** | Internet; WLAN-Status (Details des WLAN-Adapters); Installation eigener Updates (Android fragt ab). |
| **Root (optional)** | Nur wenn Sie es erlauben: fügt Details hinzu, die Android nur für Root-Anwender anzeigt (wie z. B. die Größen der Speicherpartitionen), gelesen mit `cat` / `blockdev`. Es wird nichts geändert. |

## Was über das Internet gesendet wird

**Von selbst:** nichts. **Internet** (Einstellungen → KI/Internet) ist standardmäßig: bis du es aktivierst, gehen *Erneut abrufen*, *Kann dieses Spiel laufen?*, WebDAV-Backups und die Online-KI-Optionen nicht online. Updates haben eigene Schalter: Es wird nur nach Updates gesucht, wenn du auf *Nach Updates suchen* drückst (Windows und Linux; oder auf Android nach unten ziehen), oder jedes Mal beim Öffnen, wenn du *Nach Updates suchen, wenn die App geöffnet wird* aktivierst. Es installiert nie von selbst: Du drückst Aktualisieren, es sei denn, du aktivierst *Sofort installieren, wenn ich auf Nach Updates suche drücke* (dann installiert ein von dir gestarteter Check das, was er findet).

- **Auf Windows** ist der eingebaute Rechtschreibprüfer deaktiviert, sodass beim Öffnen der App kein Rechtschreibwörterbuch heruntergeladen wird.

Alles andere passiert nur, wenn du die Funktion nutzt:

- **Update-Checks:** Windows und Linux fragen `github.com`: die Adresse der „neuesten Veröffentlichung“ dieses Repos (das ist die neueste Version) und den einfachen Download-Link der Datei, wenn du auf Aktualisieren drückst. Android fragt `api.github.com` nach der neuesten Veröffentlichung dieses Repos. Auf Windows und Linux zählt GitHub weder das eine noch das andere gegen das stündliche Limit; falls es je „zu viele“ meldet, teilt dir die App die Zeit mit, zu der du es erneut versuchen kannst.
- **✨ Erkläre es (optional, KI startet auf Aus):** der Bericht als Text (keine Seriennummern oder MAC-Adressen) an die von dir gewählte KI: `api.anthropic.com` (Claude, dein Schlüssel), `openrouter.ai` (OpenRouter, dein Schlüssel), die Adresse, die du eingegeben hast (Andere Dienst, dein Schlüssel) oder `127.0.0.1:11434` (Ollama auf diesem Computer: nichts verlässt es).
- **Erneut abrufen (Build-Editor, Vergleich, Ranking; Internet an):** lädt die neueste Teileliste, `web/parts.js` dieses Repositories, von `raw.githubusercontent.com`. Nichts über deinen PC wird gesendet.
- **Kann dieses Spiel laufen? (Prüfungen; Internet an):** Wenn du auf **Prüfen** drückst, geht der von dir eingegebene Name an die Suche im Steam-Store (`store.steampowered.com`), dann werden die Anforderungen dieses Spiels aus den Store-Details dafür gelesen. Nichts über deinen PC wird gesendet: Der Vergleich erfolgt in der App.
- **Backup auf WebDAV / Nextcloud (optional, aus):** Jede Kopie geht an die Adresse, die du eingegeben hast, mit deinem Benutzernamen und Passwort, nur während Internet aktiviert ist.
- **Suche ↗:** öffnet `duckduckgo.com` oder die Website des Teileherstellers in deinem Browser, nur wenn du darauf klickst.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps, mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese Apps blätter. Beide sind
  einfache Links: Es wird nichts geladen oder gesendet, bis Sie auf einen klicken.

Das ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analysen und keinen Protokollierungsserver. Ein KI-Schlüssel, falls Sie einen hinzufügen, bleibt auf Ihrem Gerät und wird nur an den zugehörigen Dienst gesendet (bei Claude kostet jede Antwort einige Cent auf Ihrem eigenen Claude-Console-Konto).

## Pop-ups und Befehlsfenster

Jede Frage und jede Meldung ist ein eigenes Pop-up der App mit eigenem Erscheinungsbild. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up innerhalb der App kündigt dies vorher an und erklärt, was es tut: während eine Installation läuft (**Auf v… aktualisieren**, **Erzwungene Aktualisierung** oder **Sofort installieren, wenn ich auf „Nach Updates suchen“ klicke**): Die eigene Eingabeaufforderung von Windows wartet darauf, dass die App geschlossen wird, ersetzt die alte .exe durch die neue Version, öffnet die App erneut und schließt sich selbst, sowie für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es schließt die Aufgabe ab, sobald die App geschlossen wurde).

**Erzwungenes Beenden** (wird angeboten, wenn eine zweite Kopie geöffnet wird, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Beenden verweigert, erscheint ein Popup, das dies mitteilt und zunächst fragt. Erst nach **Ja** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Abfrage) und diese Kopie zu beenden; es wird nichts anderes ausgeführt. **Nein** lässt alles unverändert.

Die **Beenden …?**-Frage (wird angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein **Nicht mehr fragen**-Kästchen: Wenn dieses angekreuzt und **Beenden** gedrückt wird, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen aktivieren es wieder. Kein anderes Pop-up-Fenster bietet ein solches Kästchen; die Gefahrenzone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/` für Windows und Linux, `android/` für Android).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub erstellt; nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt auf den exakten Build.
- **Signierte Attestationen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 und VirusTotal:** Jede Version listet den SHA-256-Hash jeder Datei auf und verlinkt deren VirusTotal-Scan (ca. 70 Antivirus-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Logs oder Berichte gesendet werden.
- **Der Android-Signierungsschlüssel** gehört ausschließlich zu den öffentlichen Editionen von aGolden; sein Zertifikat nennt keine Person (`CN=aGolden public edition`).
- **Selbst bauen:** Fork das Repo und führe den *Build apps*-Workflow aus, oder auf deinem PC:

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

> ⚠️ **App zurücksetzen** und **Deinstallieren** sind nicht rückgängig zu machen: Sie löschen die Einstellungen, deine Schlüssel, gespeicherte Builds, aufbewahrte Scans und das Fehlerprotokoll. **Von dir gespeicherte Dateien bleiben erhalten**, es sei denn, du aktivierst das Kästchen unten. Gleiches gilt für die Kopien der Sicherungen (`Backups` und die von dir gewählten Speicherorte): Lösche sie selbst, wenn du sie entfernen möchtest.

**Über die App:** Einstellungen → **Gefahrenzone** (dunkelrot, eingeklappt, bis du sie öffnest). Drücke einen Button 3-mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, solange du nicht Ja sagst.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen und das Starten mit Windows (Linux: bei der Anmeldung), und zeigt dir dann an, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im App-Ordner befindet; andernfalls musst du sie selbst löschen).
  **Von dir gespeicherte Berichte bleiben erhalten**, es sei denn, du aktivierst **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein von dir selbst gewählter Ordner bleibt immer erhalten. Der App-Ordner wird nur gelöscht, wenn nichts mehr darin enthalten ist.

**Manuell:**

**Windows:** Schließe die App (auch aus der Systemleiste) und lösche `aGoldenSpecs.exe`, wo immer du sie abgelegt hast, dann `C:\Users\<you>\aGolden\aGoldenSpecs`
(der `Files`-Ordner enthält deine gespeicherten Dateien: Behalte ihn, wenn du ihn brauchst). Falls du *Mit Windows starten* aktiviert hast, deaktiviere es zuerst.

**Linux:** Schließe die App (auch aus der Systemleiste) und lösche `aGoldenSpecs.AppImage`, dann `~/aGolden/aGoldenSpecs`. Falls du *Beim Anmelden starten* aktiviert hast,
deaktiviere es zuerst (oder lösche die zugehörige Datei in `~/.config/autostart`). Ein Schlüssel, der in deinem System-Schlüsselbund gespeichert ist, bleibt dort, bis du ihn
mit der Schlüsselbund-App deines Desktops entfernst.

**Android:** Einstellungen → Gefahrenzone → **Deinstallieren** (mit demselben Kästchen: Wenn aktiviert, werden deine gespeicherten Dateien in
`Documents/aGoldenApps/aGoldenSpecs` sofort gelöscht, selbst wenn du die Android-eigene Deinstallation anschließend abbrichst), oder deinstalliere die App
wie jede andere (Icon lange drücken → Deinstallieren): Einstellungen und Schlüssel werden mit entfernt; Dateien, die du in
`Documents/aGoldenApps/aGoldenSpecs` gespeichert hast, bleiben erhalten.

## Hinweise

- Windows 10 / 11 (64-Bit), Linux (64-Bit), Android 10 oder neuer, Android TV / Google TV.
- Einige Details hängen davon ab, was die Hardware meldet (Laptops, virtuelle Maschinen und TVs melden weniger).
- Ein Hobbyprojekt, das ohne Gewährleistung bereitgestellt wird.
- Einen Fehler gefunden? [Ein Issue öffnen](../../issues/new/choose) (persönliche Daten bitte weglassen). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Veröffentlichung listet außerdem die seit der vorherigen Version geänderten Dateien auf, mit einem Link zum zeilenweisen Vergleich.

## Lizenz

[MIT](LICENSE).

## Über die App

Ein Spezifikationsbericht des Geräts, auf dem sie ausgeführt wird (Windows- und Linux-PCs, Android-Handys, Tablets und TVs), gespeichert als Bild und Textdatei. Kein Konto, keine Verfolgung.
