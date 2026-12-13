<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenSpecs

Ein Spezifikationsbericht des Geräts, auf dem es ausgeführt wird: Windows- und Linux-PCs, Android-Telefone und -Tablets sowie Android TV / Google TV.

Frei und Open Source. Die Downloads werden aus dem Code in diesem Repository von GitHub erstellt, und Sie können das selbst überprüfen (siehe [Checking it yourself](#checking-it-yourself)).

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Französisch ist von Hand geschrieben; die anderen wurden mit KI-Modellen übersetzt
(einem lokalen und Claude für die in 2.0 neuen Zeilen) und dann überprüft: Einige Zeilen können etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls verfügbar, andernfalls auf Englisch. **Einstellungen → Sprache** ändert diese jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`web/lang/`): Es werden keine Inhalte online übersetzt und nichts heruntergeladen. Der Bericht auf dem Bildschirm, sowohl Bilder als auch die .txt-Datei, folgen der Sprache (Titel, Beschriftungen und Werte; Modellnamen bleiben unverändert). Auf Android können einige Werte, die aus mehreren Teilen bestehen, möglicherweise noch auf Englisch angezeigt werden.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Der Bildschirm „Spezifikationen“"></a><br><b>Der Bildschirm „Spezifikationen“</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Konfigurator"></a><br><b>Konfigurator</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Sehr detailliert (hell)"></a><br><b>Sehr detailliert (hell)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Einstellungen"></a><br><b>Einstellungen</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Handy-Ansicht (AMOLED)"></a><br><b>Handy-Ansicht (AMOLED)</b></td></tr>
</table>

<sub>Die Screenshots zeigen die eigenen Bildschirme der App mit einem erfundenen PC und einem erfundenen Handy (echte Teilenamen, nicht das Gerät einer echten Person): Nichts darin wurde von einem echten Computer gelesen. Das Handybild ist dieselbe Seite in Handygröße.</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzer **Ersteinrichtung** Sie durch jede Einstellung. Nichts ändert sich, es sei denn, Sie ändern es; **Alles behalten und starten** belässt alles wie es ist, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. Auf einem Computer sind die Schritte Symbole auf einem Pfad am oberen Rand (klicken Sie auf eines, um direkt dorthin zu springen), jeder Schritt zeigt mit **Rückgängig**, was Sie geändert haben, und Zurück und Nächster bleiben sichtbar. Auf einem Tablet ist es ein einziger Übersichtsbildschirm, auf einem Handy eine Gruppe pro Bildschirm. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) lässt das X und Beenden zuerst fragen.

## Was es tut

- **Der Bildschirm „Spezifikationen“:** Ihr Gerät als Banner mit seinen Hauptteilen und einer Gesamtpunktzahl; in einem breiten Computerfenster außerdem **Gerade jetzt** (wie ausgelastet Prozessor, Grafikkarte und Speicher sind und wie voll das Systemlaufwerk ist, alle 3 Sekunden von diesem PC gelesen, solange der Bildschirm geöffnet ist) und eine Karte pro Hauptteil mit seiner Punktzahl.
- **Vier Stufen:** Minimal, Allgemein, Detailliert und Sehr detailliert.
- **Eine Karte pro Teil:** System, Prozessor, Grafik, Speicher, Mainboard, Laufwerke, Displays, Netzwerk, Audio, Batterie, Kameras, Betriebssystem…
- **Vier weitere Tabs (Windows und Linux):**
  - **Konfigurator:** Ihre Teile links; wählen Sie eines aus und wählen Sie ein anderes aus der vollständigen Liste (Suche, Sortierung, **Nur was passt**), um zu sehen, welche Punktzahl der geänderte PC für Spiele, Arbeit und den Alltag erreichen würde, die Prüfungen **Vor dem Kauf** (Sockel und Mainboard, Speichertyp, Netzteil, die Länge der Karte im Vergleich zu Ihrem Gehäuse, ein Prozessor, der die Karte ausbremsen würde) und eine FPS-Schätzung für 12 Spiele. Windows kann Netzteil, Gehäuse und Kühler nicht auslesen, daher geben Sie diese einmal ein. **Als Konfiguration speichern**, **Code zum Teilen abrufen**, **Mit meinem PC vergleichen**, **Auf meinen PC zurücksetzen**.
  - **Vergleichen:** Ihre gespeicherten Konfigurationen (umbenennen, entfernen) und Codes zum Teilen. Ein Code (wie `AGS1-0400-800N-…`) enthält nur die Teile: keine Namen und keine Seriennummern. Beide Punktzahlen nebeneinander, Teil für Teil und nach Verwendung.
  - **Rangliste:** wo Ihr PC unter 5.000 typischen PCs steht, mit Suche und Filtern, Ihrem schwächsten Teil und der Position, auf die Sie ein Tausch bringen würde. Die typischen PCs sind danach zusammengestellt, wie verbreitet jedes Teil ist (Anteile aus der Steam Hardware Survey, in der App gespeichert): Es sind nicht die PCs echter Menschen.
  - **Prüfungen:** Warnungen (Laufwerke, die voll werden, Zustand der Laufwerke, Speicher unter seiner Nenngeschwindigkeit oder ein einzelnes Modul, ein altes BIOS, Festplatten, Akkuverschleiß), **Was noch hineinpasst** (Speicherplätze, Laufwerke, Bildschirme, USB, Strom), **Geändert seit** einem früheren Scan (ein Scan pro Tag wird behalten, die neuesten 30) und **Läuft dieses Spiel?** (siehe *Was es über das Internet sendet*).
  - Die Punktzahlen stammen aus einer Teileliste in der App (`web/parts.js`); **Erneut abrufen** holt die neueste Kopie dieser Datei aus diesem Repository.
- **Speichern als JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) oder `~/aGolden/aGoldenSpecs/Files` (Linux), oder der von Ihnen gewählte Ordner (siehe *Wo es die Dinge speichert*); `Documents/aGoldenApps/aGoldenSpecs` auf Android: ein Bild aller Hardware und die gleiche Liste als Text.
- **Schnappschuss:** ein Bild zum Teilen. Bei einem breiten Fenster befindet es sich neben dem Bericht, genau wie es gespeichert wird, mit **Bild speichern** und **Bild kopieren** (kopiert es in die Zwischenablage, nur bei Betätigung). Darüber befinden sich die vier Stufen als vier kleine Bilder: drücken Sie eines, um die Stufe auszuwählen. Bei einem schmalen Fenster speichert die Schaltfläche **Schnappschuss** es. Es folgt der von Ihnen gewählten Stufe und enthält das, was der Bericht auf dieser Stufe enthält: Minimal zeigt die sechs Hauptteile mit jedem Element nur mit dem Namen; die anderen Stufen zeigen jedes Teil und jedes Element (jedes Laufwerk, jeder Bildschirm) mit seinen eigenen Fakten. Nichts wird gekürzt oder zusammengefasst, sodass das Bild mit der Stufe wächst. Die Stufe wird am unteren Rand des Bildes geschrieben.
- **Sicher zum Teilen:** Der von Ihnen vergebene Gerätename (z. B. „Alex‘ PC“) und die Namen von Bluetooth-Geräten werden von der Seite, den gespeicherten Dateien, deren Dateinamen und dem Schnappschuss ausgeschlossen; Hersteller und Modell werden stattdessen angezeigt. Sie bleiben verborgen, bis Sie auf **Persönliche Informationen anzeigen** auf dem Bildschirm „Spezifikationen“ klicken oder **Einstellungen → Datenschutz → Persönliche Informationen anzeigen (Gerät, Benutzer und Bluetooth-Namen)** aktivieren, standardmäßig deaktiviert.
- **„Erstellt mit“-Link hinzufügen (optional, deaktiviert):** eine Checkbox auf dem Bildschirm „Spezifikationen“. Angekreuzt, enden das gespeicherte Bild und der Text mit einem Link zu diesem Repository; nicht angekreuzt, nennen sie die App und ihre Version, enthalten aber keinen Link.
- **↗ Suchen:** neben jedem Teil: eine Suche danach (auf der Website des Herstellers, wenn der Hersteller bekannt ist), in Ihrem Browser.
- **✨ Erklären Sie es (optional, KI startet auf Aus):** was das Gerät gut und schlecht kann und was Sie zuerst aufrüsten sollten, von der KI, die Sie wählen.
- **Internet ist zu Beginn aus.** Einstellungen → KI/Internet → **Internet** ist beim ersten Öffnen der App aus: **Erneut abrufen** ist ausgeblendet und **Läuft dieses Spiel?** meldet *Internet ist in dieser App aus*, bis Sie es einschalten. Wenn Sie es wieder ausschalten, wird zuerst alles aufgelistet, was dadurch gestoppt wird. Nicht davon gestoppt: *Nach Updates suchen* (eigene Schalter unter Updates).
- **KI startet auf Aus.** Einstellungen → KI/Internet → **Wer ✨ beantwortet** startet auf **Aus**: Die ✨-Schaltfläche ist ausgeblendet und nichts wird jemals an eine KI gesendet. Die Auswahl: **Claude** (Ihr eigener Claude API-Schlüssel), **OpenRouter** (Ihr eigener OpenRouter-Schlüssel; kostenlose oder kostenpflichtige Modelle), **Anderer Dienst** (eine beliebige OpenAI-kompatible Adresse und ein Schlüssel, die Sie eingeben) und **Auf diesem PC (Ollama)** (ein Modell auf diesem Computer: Nichts verlässt ihn). Bei ausgeschaltetem Internet kann nur Ollama antworten.
- **Sicherung (optional, aus, Windows und Linux):** das Speichersymbol neben den Einstellungen. Eine Kopie der Einstellungen der App (Ihre Schlüssel nur in einer mit Passwort gesperrten Kopie) geht an die Orte, die Sie wählen: **einen Ordner** (OneDrive-, Google-Drive- oder Dropbox-Ordner funktionieren auch), **einen USB-Stick** (kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (eine Adresse, die Sie eingeben; nur solange das Internet eingeschaltet ist). **Bei jeder Änderung**, **Einmal täglich** oder **Nur auf Knopfdruck**; die letzten 10 Kopien werden an jedem Ort behalten, und jede Kopie wird außerdem in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` behalten. **Mit Passwort sperren**: Die Kopie wird verschlüsselt (AES-256-GCM, mit einem Schlüssel, der per scrypt aus Ihrem Passwort erzeugt wird); das Passwort lässt sich nicht wiederherstellen. **Vergleichen** zeigt, was eine Kopie ändern würde, und **Wiederherstellen** stellt sie wieder her (zuvor wird eine Kopie des aktuellen Stands erstellt). Jede Kopie benennt das Gerät mit einer erfundenen Bezeichnung (wie *PC 4F2A*), nie mit dem Namen Ihres PCs.
- **Einstellungen in einem breiten Fenster:** Jede Gruppe ist eine Karte, in 2 oder 3 Spalten, mit einer Suche oben, und Updates und der Gefahrenbereich erstrecken sich über die ganze Breite unten.
- **Touchscreens:** Wischen Sie nach links oder rechts, um den Tab zu wechseln.
- **Keine Seriennummern, keine MAC-Adressen, keine IP-Adressen, keine Wi-Fi-Namen:** sie werden niemals erfasst. Ein Netzwerkadapter, dessen Geschwindigkeit Windows nicht meldet, zeigt **Unbekannt** anstelle einer erfundenen Zahl an.
- **Bericht separat speichern (optional, deaktiviert):** speichert einen neuen Bericht, wenn sich etwas geändert hat. Deaktiviert: Berichte werden nur gespeichert, wenn Sie Speichern drücken.
- **Updates:** *Nach Updates suchen* (oben und unter Einstellungen → Updates; Android: herunterziehen) öffnet einen Bildschirm mit jedem Schritt; nur installiert, wenn Sie Aktualisieren drücken. *Beim Öffnen der App nach Updates suchen* ist optional. *Version sofort installieren, wenn ich nach Updates suche* (Einstellungen → Updates, deaktiviert) installiert eine Version, die von einer von Ihnen gestarteten Überprüfung gefunden wurde.
- **Ihr Aussehen:** Helle, dunkle und AMOLED-Designs, Textgröße, Tray-Optionen und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alles deaktiviert. Unter Linux benötigt das Tray-Symbol Unterstützung für AppIndicator (auf GNOME eine Erweiterung).

**Alles ist standardmäßig deaktiviert.** Jeder Schalter in den Einstellungen ist beim ersten Öffnen deaktiviert (auch Internet, und KI steht auf Aus), und die App geht erst online, wenn Sie Internet einschalten und etwas drücken (oder *Nach Updates suchen* drücken). Das Theme folgt der Licht-/Dunkel-Einstellung Ihres Geräts, bis Sie eines auswählen.

## Herunterladen und ausführen

### Windows 10 / 11 (64-Bit)
1. Laden Sie **`aGoldenSpecs.exe`** von [der neuesten Version](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) herunter.
2. Führen Sie es aus. Es muss nichts installiert werden.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows melden *"Windows hat Ihren PC geschützt"*: klicken Sie auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei wirklich aus diesem Code erstellt wurde, siehe [Überprüfen Sie es selbst](#checking-it-yourself).

### Linux (64-bit)
1. Lade **`aGoldenSpecs.AppImage`** vom [neuesten Release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) herunter.
2. Mache es ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführbar erlauben*, oder `chmod +x aGoldenSpecs.AppImage`.
3. Öffne es. Es muss nichts installiert werden, keine Administratorrechte erforderlich. Wenn es sich nicht öffnet, starte es von einem Terminal aus, um die Ursache zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

### Android 10 oder neuer (Handys, Tablets, Fernseher)
1. Lade **`aGoldenSpecs.apk`** vom [neuesten Release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) auf dein Handy herunter.
2. Öffne es und erlaube deinem Browser, Apps zu installieren, wenn Android dich dazu auffordert.
3. Installiere es. Updates erfolgen nur von diesem Repo.

Oder installiere es von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), welches jede aGolden App installiert und aktualisiert.

Die .exe und die AppImage laufen von jedem Ordner, in den du sie legst, und du kannst sie jederzeit verschieben: Was die App speichert, befindet sich in
ihrem eigenen Ordner (siehe [Where it keeps things](#where-it-keeps-things)), niemals daneben.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos: `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (seine Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, Ihre gespeicherten Konfigurationen und die von Ihnen eingegebenen Teile, ein Scan pro Tag für Prüfungen (die neuesten 30, nur Teile), die von Ihnen geprüften Spiele und die Teileliste, wenn Sie *Erneut abrufen* drücken), `Files` (die Berichte, die Sie speichern, es sei denn, Sie wählen einen anderen Ordner), `Backups` (nur wenn Sie die Sicherung verwenden) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256-Werts überprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC seine eigenen Daten hat.
- **Linux:** Das Gleiche, in `~/aGolden/aGoldenSpecs`.
- **Android:** Einstellungen und Schlüssel bleiben innerhalb der App; die von Ihnen gespeicherten Dateien werden nach `Documents/aGoldenApps/aGoldenSpecs` verschoben (ältere Ordner werden einmalig dorthin verschoben; eine Datei, die Android nicht verschieben lässt, bleibt dort, wo sie ist).
- **Die .exe (oder AppImage) kann sich in jedem Ordner befinden** und Sie können sie jederzeit verschieben: Nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Beim Wechsel von einer älteren Version:** Ihre Einstellungen werden einmalig von `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`) hierher verschoben;
  der alte Ordner wird erst nach der Überprüfung der Kopie entfernt. Ein Ordner für Dateien, der von einer älteren Version verwendet wurde und noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).
- **Schlüssel und Passwörter (Ihre KI-Schlüssel sowie die Passwörter für WebDAV und die Sicherung) werden verschlüsselt gespeichert:** Unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen), unter Android im Android Keystore.
  Ein Schlüssel, der in einer älteren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

**Einstellungen → Speicherort der Dateien → Ändern…** wählt einen anderen Ordner aus; **Standard verwenden** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob die bereits gespeicherten Daten verschoben werden sollen: Nichts wird aus einem Ordner verschoben, den Sie ausgewählt haben (nur aus ihrem eigenen Ordner "Files"); alles andere in diesem Ordner bleibt dort, und wenn sich nichts von ihr dort befindet, wird nichts abgefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was sie auf Ihrem PC berührt

### Windows
| | |
|---|---|
| **Liest** | Hardware- und Windows-Informationen über die Open-Source-Bibliothek `systeminformation` (die Windows selbst abfragt, beispielsweise mit WMI). Nichts wird verändert. Während der Bildschirm „Spezifikationen“ **Gerade jetzt** zeigt, alle 3 Sekunden die Auslastung von Prozessor, Speicher und Systemlaufwerk. |
| **Führt aus** | Nur für die Grafikanzeige von **Gerade jetzt** und nur, wenn eine NVIDIA-Karte vorhanden ist: `nvidia-smi` (NVIDIAs eigenes Tool, das mit dem Treiber installiert wird) alle 3 Sekunden, solange dieser Bildschirm geöffnet ist, um zu lesen, wie ausgelastet die Karte ist. Kein Fenster, nichts wird verändert; ohne das Tool zeigt die Anzeige, dass der Wert nicht bekannt ist. |
| **Hinweise von aGoldenHub** | Während die App ausgeführt wird, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor Updates, Deinstallationen oder dem Schließen der App hinterlassen wird, oder von einer zweiten Kopie dieser App, wenn Sie dort **Erzwungenes Schließen** wählen (die geöffnete Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie dort auf die App klicken, während sie bereits geöffnet ist (sie wird dann in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts wird online übertragen. |
| **Schreibt** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (die von Ihnen gespeicherten Berichte) und `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, verschlüsselt, gespeicherte Konfigurationen, eingegebene Teile, ein Scan pro Tag für Prüfungen, geprüfte Spiele). Nur bei eingeschalteter Sicherung: ihre Kopien in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` und in dem Ordner oder auf dem USB-Stick, den Sie wählen. |
| **Änderungen an Windows** | Nur wenn Sie *Beim Windows-Start starten* aktivieren: ein Eintrag in der Startliste Ihres Benutzers (Task-Manager → Autostart-Apps), der entfernt wird, wenn Sie ihn deaktivieren. |
| **Administratorrechte** | Werden niemals angefordert. |

### Linux
| | |
|---|---|
| **Liest** | Hardware- und Systeminformationen über die Open-Source-Bibliothek `systeminformation` (die die eigenen Dateien und Tools von Linux ausliest, wie z. B. `/proc`, `/sys` und `lsblk`). Nichts wird verändert. Einige Details (Speichermodule, Motherboard und BIOS) sind nur für den Systemadministrator lesbar, daher können sie fehlen; die App fragt niemals nach Administratorrechten. **Gerade jetzt** liest die Auslastung alle 3 Sekunden, solange es angezeigt wird, und führt `nvidia-smi` für die Grafikanzeige aus, wenn eine NVIDIA-Karte es mitbringt (wie unter Windows). |
| **Schreibt** | `~/aGolden/aGoldenSpecs/Settings` (Einstellungen, Fensterposition, Ihre Schlüssel, falls Sie welche hinzufügen, verschlüsselt, gespeicherte Konfigurationen, eingegebene Teile, ein Scan pro Tag für Prüfungen, geprüfte Spiele) und `~/aGolden/aGoldenSpecs/Files` (die von Ihnen gespeicherten Berichte). Nur bei eingeschalteter Sicherung: ihre Kopien in `~/aGolden/aGoldenSpecs/Backups` und in dem Ordner oder auf dem USB-Stick, den Sie wählen. Während ein von Ihnen ausgewähltes Update installiert wird: Die neue `.AppImage` wird neben der aktuell ausgeführten heruntergeladen und darübergeschrieben. |
| **Änderungen an Ihrem System** | Nur wenn Sie *Beim Anmelden starten* aktivieren: eine Datei in `~/.config/autostart`, die beim Deaktivieren entfernt wird. |
| **Administratorrechte** | Werden niemals angefordert. |

### Android
| | |
|---|---|
| **Liest** | Hardware- und Systeminformationen von Android. |
| **Schreibt** | `Documents/aGoldenApps/aGoldenSpecs` (die von Ihnen gespeicherten Berichte) und seinen eigenen privaten Speicher. |
| **Berechtigungen** | Internet; WLAN-Status (Details des WLAN-Adapters); Installation eigener Updates (Android fragt). |
| **Root (optional)** | Nur wenn Sie es zulassen: Fügt Details hinzu, die Android nur Root-Benutzern anzeigt (z. B. Größen von Speicherpartitionen), gelesen mit `cat` / `blockdev`. Nichts wird verändert. |

## Was es über das Internet sendet

**Von selbst:** nichts. **Internet** (Einstellungen → KI/Internet) ist zu Beginn aus: Bis Sie es einschalten, gehen *Erneut abrufen*, *Läuft dieses Spiel?*, WebDAV-Sicherungen und die Online-KI-Optionen nicht online. Updates haben eigene Schalter: Es überprüft nur auf Aktualisierungen, wenn Sie *Nach Aktualisierungen suchen* (Windows und Linux; oder nach unten ziehen auf Android) drücken, oder jedes Mal, wenn es sich öffnet, wenn Sie *Beim Öffnen der App nach Aktualisierungen suchen* aktivieren. Es installiert niemals von selbst: Sie drücken Aktualisieren, es sei denn, Sie aktivieren *Sofort installieren, wenn ich Nach Aktualisierungen suchen drücke* (dann installiert eine von Ihnen gestartete Überprüfung, was sie findet).

- **Unter Windows** ist die integrierte Rechtschreibprüfung deaktiviert, sodass beim Öffnen der App kein Rechtschreibwörterbuch heruntergeladen wird.

Alles andere geschieht nur, wenn Sie die Funktion verwenden:

- **Aktualisierungsüberprüfungen:** Windows und Linux fragen `github.com`: wohin die Adresse der "neuesten Version" dieses Repositories zeigt (das ist die neueste Version) und der direkte Download-Link der Datei, wenn Sie Aktualisieren drücken. Android fragt `api.github.com` nach der neuesten Version dieses Repositorys. Unter Windows und Linux zählt GitHub keines von beidem gegen sein stündliches Limit; wenn es jemals "zu viele" anzeigt, teilt die App Ihnen die Zeit mit, zu der Sie es erneut versuchen können.
- **✨ Erkläre es (optional, KI startet auf Aus):** den Bericht als Text (ohne Seriennummern oder MAC-Adressen) an die KI, die Sie gewählt haben: `api.anthropic.com` (Claude, Ihr Schlüssel), `openrouter.ai` (OpenRouter, Ihr Schlüssel), die Adresse, die Sie eingegeben haben (Anderer Dienst, Ihr Schlüssel) oder `127.0.0.1:11434` (Ollama auf diesem Computer: Nichts verlässt ihn).
- **Erneut abrufen (Konfigurator, Vergleichen, Rangliste; Internet an):** lädt die neueste Teileliste, `web/parts.js` dieses Repositorys, von `raw.githubusercontent.com` herunter. Nichts über Ihren PC wird gesendet.
- **Läuft dieses Spiel? (Prüfungen; Internet an):** Wenn Sie auf **Prüfen** drücken, geht der eingegebene Name an die Suche des Steam-Shops (`store.steampowered.com`), dann werden die Anforderungen dieses Spiels aus den Shop-Details dazu gelesen. Nichts über Ihren PC wird gesendet: Der Vergleich erfolgt in der App.
- **Sicherung auf WebDAV / Nextcloud (optional, aus):** Jede Kopie geht an die Adresse, die Sie eingegeben haben, mit Ihrem Benutzernamen und Passwort, nur solange das Internet eingeschaltet ist.
- **Suche ↗:** öffnet `duckduckgo.com` oder die Website des Teileherstellers in Ihrem Browser, nur wenn Sie darauf klicken.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Zeige die aGoldenHub-Leiste am unteren Rand der App** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch sie führt. Beide sind einfache Links: nichts wird geladen oder gesendet, bis Sie auf einen klicken.

Dies ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analyse und keinen Log-Server. Ein KI-Schlüssel, falls Sie einen hinzufügen, verbleibt auf Ihrem Gerät und geht nur an den Dienst, zu dem er gehört (bei Claude kostet jede Antwort ein paar Cent auf Ihrem eigenen Claude Console-Konto).

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster im Look der App. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up-Fenster innerhalb der App informiert Sie vorher darüber, was es tut: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf Nach Updates suchen drücke**): die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich dann. Und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während eine bereits geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows nach Administratorrechten zu fragen (Windows zeigt seine eigene Frage an) und schließt diese Kopie; nichts anderes wird ausgeführt. **Nein** lässt alles unverändert.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) hat eine Kontrollkästke **Nicht erneut fragen**: Wenn Sie diese aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können sie wieder aktivieren. Kein anderes Pop-up-Fenster hat eine solche Kontrollkästke; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Überprüfen Sie es selbst

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/` für Windows und Linux, `android/` für Android).
- **Von GitHub erstellt:** Jede Veröffentlichung wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub erstellt; nichts wird manuell hochgeladen. Jede Veröffentlichung nennt den Commit und verlinkt zum genauen Build.
- **Signierte Bestätigungen:** GitHub signiert einen Datensatz, der angibt, welche Build-Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden.
- **Der Android-Signierschlüssel** gehört ausschließlich den öffentlichen aGolden-Editionen; sein Zertifikat nennt keine Person (`CN=aGolden public edition`).
- **Selbst erstellen:** Forken Sie das Repository und führen Sie den Workflow *Apps erstellen* aus oder auf Ihrem PC:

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

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen ihre Einstellungen, Ihre Schlüssel, gespeicherte Konfigurationen und behaltene Scans. **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren das Kontrollkästchen unten, und ebenso die Kopien der Sicherung (`Backups` und die Orte, die Sie gewählt haben): Löschen Sie diese selbst, wenn Sie sie nicht mehr möchten.

**In der App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis Sie sie öffnen). Drücken Sie dreimal auf eine Schaltfläche, dann fragt die App noch einmal nach und zeigt genau, was gelöscht und was erhalten bleibt; nichts passiert, es sei denn, Sie sagen Ja.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und startet mit Windows (Linux: bei der Anmeldung), dann wird Ihnen mitgeteilt,
  wo sich die .exe befindet (sie wird ebenfalls gelöscht, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **Gespeicherte Berichte bleiben** erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig nicht aktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenSpecs.exe` dort, wo Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenSpecs`
(ihr `Files`-Ordner enthält, was Sie gespeichert haben: behalten Sie ihn, wenn Sie ihn möchten). Wenn Sie *Starten mit Windows* aktiviert haben, deaktivieren Sie es zuerst.

**Linux:** Schließen Sie sie (auch aus dem Infobereich) und löschen Sie `aGoldenSpecs.AppImage`, dann `~/aGolden/aGoldenSpecs`. Wenn Sie *Starten bei der Anmeldung* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie seine Datei in `~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen.

**Android:** Einstellungen → Gefahrenzone → **Deinstallieren** (mit demselben Kontrollkästchen: wenn aktiviert, werden Ihre gespeicherten Dateien in
`Documents/aGoldenApps/aGoldenSpecs` sofort gelöscht, auch wenn Sie dann die Deinstallation durch Android abbrechen), oder deinstallieren Sie sie
wie jede andere App (langes Drücken auf das Symbol → Deinstallieren): ihre Einstellungen und Schlüssel gehen dabei verloren; Dateien, die Sie in
`Documents/aGoldenApps/aGoldenSpecs` gespeichert haben, bleiben erhalten.

## Notes

- Windows 10 / 11 (64-Bit), Linux (64-Bit), Android 10 oder neuer, Android TV / Google TV.
- Einige Details hängen davon ab, was die Hardware meldet (Laptops, virtuelle Maschinen und Fernseher melden weniger).
- Ein Hobbyprojekt, wie es ist, ohne Garantie.
- Einen Fehler gefunden? [Eröffnen Sie ein Issue](../../issues/new/choose) (halten Sie persönliche Daten davon fern). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet auch die geänderten Dateien seit der vorherigen Version auf, mit einem Link zum zeilenweisen Vergleich.

## Licence

[MIT](LICENSE).

## About

Ein Geräte-Spezifikationsbericht (Windows- und Linux-PCs, Android-Handys, -Tablets und -Fernseher), gespeichert als Bild und Textdatei. Keine Kontoanmeldung, keine Nachverfolgung.
