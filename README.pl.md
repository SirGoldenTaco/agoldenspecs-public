<!-- source-sha256: 241ed2a3ad5c9da6d14244a5ca019924191cb110039c06ab3346427b584075ef -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenSpecs

Raport specyfikacji urządzenia, na którym działa: komputery Windows i Linux, telefony i tablety Android oraz Android TV / Google TV.

Darmowy i otwarty kod źródłowy. Pliki do pobrania są tworzone z kodu w tym repozytorium przez GitHub, i możesz to sprawdzić sam (patrz [Checking it yourself](#checking-it-yourself)).

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wersja francuska jest napisana ręcznie; pozostałe zostały przetłumaczone za pomocą modeli AI
(lokalnego oraz Claude dla linii nowych w 2.0), a następnie sprawdzone: kilka linii może brzmieć nieco sztywno. Poprawki mile widziane (otwórz zgłoszenie).

Aplikacja otwiera się w języku Twojego urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Settings → Language** pozwala zmienić go w dowolnym momencie: jest to menu, które można zwinąć, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Cały tekst znajduje się wewnątrz aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane. Raport wyświetlany na ekranie, zarówno obrazy, jak i plik .txt, podąża za ustawionym językiem (tytuły, etykiety i wartości; nazwy modeli pozostają bez zmian). Na Androidzie niektóre wartości składające się z kilku części mogą nadal być wyświetlane w języku angielskim.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="The Specs screen"></a><br><b>Ekran Specyfikacji</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Build editor"></a><br><b>Edytor zestawu</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Highly detailed (light)"></a><br><b>Bardzo szczegółowy (jasny)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Settings"></a><br><b>Ustawienia</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Phone look (AMOLED)"></a><br><b>Wygląd na telefonie (AMOLED)</b></td></tr>
</table>

<sub>Zrzuty ekranu pokazują własne ekrany aplikacji ze zmyślonym komputerem i zmyślonym telefonem (prawdziwe nazwy części, niczyje urządzenie): nic na nich nie zostało odczytane z prawdziwego komputera. Obraz telefonu to ta sama strona w rozmiarze telefonu.</sub>

## Pierwsze uruchomienie

Za pierwszym razem, gdy go otworzysz (i raz po aktualizacji), krótki **Pierwszy konfigurator** przechodzi przez każde ustawienie. Nic się nie zmienia, chyba że zmienisz to; **Zachowaj wszystko i zacznij** pozostawia wszystko bez zmian, a Ustawienia → Pierwszy konfigurator → **Uruchom pierwszy konfigurator ponownie** pokazuje go ponownie. Na komputerze kroki są ikonami na ścieżce u góry (kliknij dowolną, aby do niej przejść), każdy krok pokazuje, co zmieniłeś, z przyciskiem **Cofnij**, a Wstecz i Następny pozostają widoczne. Na tablecie to jeden ekran szybkiego przeglądu, na telefonie jedna grupa na ekran. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) powoduje, że X i Zamknij najpierw pytają.

## Co robi

- **Ekran Specyfikacji:** Twoje urządzenie jako baner z głównymi częściami i ogólnym wynikiem; w szerokim oknie na komputerze także **Teraz** (jak bardzo obciążone są procesor, karta graficzna i pamięć oraz jak zapełniony jest dysk systemowy, odczytywane z tego komputera co 3 sekundy, gdy ekran jest otwarty) oraz karta dla każdej głównej części z jej wynikiem.
- **Cztery poziomy:** Minimalny, Ogólny, Szczegółowy i Bardzo szczegółowy.
- **Karta dla każdej części:** system, procesor, grafika, pamięć, płyta główna, dyski, wyświetlacze, sieć, audio, bateria, kamery, system operacyjny…
- **Cztery dodatkowe karty (Windows i Linux):**
  - **Edytor zestawu:** Twoje części po lewej; wybierz jedną i wybierz inną z pełnej listy (wyszukiwanie, sortowanie, **Tylko pasujące**), aby zobaczyć, jaki wynik uzyskałby zmieniony komputer w grach, pracy i codziennym użytku, sprawdzenia **Zanim kupisz** (gniazdo i płyta, rodzaj pamięci, zasilacz, długość karty w porównaniu z obudową, procesor, który ograniczałby kartę) oraz szacunkowe fps dla 12 gier. Windows nie odczytuje zasilacza, obudowy ani chłodzenia, więc wpisujesz je raz. **Zapisz jako zestaw**, **Pobierz kod udostępniania**, **Porównaj z moim komputerem**, **Przywróć mój komputer**.
  - **Porównaj:** Twoje zapisane zestawy (zmiana nazwy, usuwanie) i kody udostępniania. Kod (np. `AGS1-0400-800N-…`) zawiera tylko części: bez nazw i bez numerów seryjnych. Oba wyniki obok siebie, część po części i według zastosowania.
  - **Ranking:** gdzie Twój komputer plasuje się wśród 5000 typowych komputerów, z wyszukiwaniem i filtrami, Twoją najsłabszą częścią i miejscem, na które przeniosłaby Cię wymiana. Typowe komputery są złożone na podstawie tego, jak popularna jest każda część (udziały ze Steam Hardware Survey, przechowywane w aplikacji): to nie są komputery prawdziwych ludzi.
  - **Sprawdzenia:** ostrzeżenia (zapełniające się dyski, stan dysków, pamięć poniżej znamionowej prędkości lub pojedyncza kość, stary BIOS, dyski twarde, zużycie baterii), **Co jeszcze można dołożyć** (gniazda pamięci, dyski, ekrany, USB, zasilanie), **Zmiany od** wcześniejszego skanowania (zachowywane jest jedno skanowanie dziennie, najnowsze 30) oraz **Czy uciągnie tę grę?** (zobacz *Co wysyła przez internet*).
  - Wyniki pochodzą z listy części wbudowanej w aplikację (`web/parts.js`); **Pobierz ponownie** pobiera najnowszą kopię tego pliku z tego repozytorium.
- **Zapisz jako JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) lub `~/aGolden/aGoldenSpecs/Files` (Linux), lub wybrany przez Ciebie folder (zobacz *Gdzie to przechowuje*); `Documents/aGoldenApps/aGoldenSpecs` na Androidzie: obraz całego sprzętu i ta sama lista w postaci tekstu.
- **Szybkie podsumowanie w obrazie:** jeden obraz do udostępnienia. W szerokim oknie znajduje się obok raportu, dokładnie tak, jak zostanie zapisany, z przyciskami **Zapisz obraz** i **Skopiuj obraz** (kopiuje go do schowka, tylko po naciśnięciu). Powyżej znajdują się cztery małe obrazy reprezentujące cztery poziomy: naciśnij jeden, aby wybrać poziom. W wąskim oknie przycisk **Szybkie podsumowanie w obrazie** go zapisuje. Podąża za wybranym poziomem i zawiera to, co raport na tym poziomie: Minimalny pokazuje sześć głównych części z każdym elementem tylko nazwą; pozostałe poziomy pokazują każdą część i każdy element (każdy dysk, każdy ekran) z własnymi danymi. Nic nie jest skracane ani podsumowywane, więc obraz rośnie wraz z poziomem. Poziom jest zapisywany na dole obrazu.
- **Bezpieczne do udostępnienia:** nazwa, którą nadałeś urządzeniu (np. „Komputer Alexa”) i nazwy urządzeń Bluetooth są pomijane ze strony, zapisanych plików, ich nazw plików i obrazu podsumowującego; wyświetlane są zamiast tego producent i model. Pozostają ukryte, dopóki nie naciśniesz **Pokaż dane osobowe** na ekranie Specyfikacji lub nie włączysz **Ustawienia → Prywatność → Pokaż dane osobowe (nazwy urządzenia, użytkownika i Bluetooth)**, domyślnie wyłączone.
- **Dodaj link „Wykonane z” (opcjonalne, wyłączone):** pole wyboru na ekranie Specyfikacji. Zaznaczone, zapisany obraz i tekst kończą się linkiem do tego repozytorium; odznaczone, podają nazwę aplikacji i jej wersję, ale nie zawierają linku.
- **Szukaj ↗:** obok każdej części: wyszukiwanie jej (na stronie internetowej producenta, jeśli jest znany) w Twojej przeglądarce.
- **✨ Wyjaśnij to (opcjonalne, AI zaczyna od Wyłączone):** co urządzenie robi dobrze i w czym jest słabe oraz co należy najpierw ulepszyć, według wybranej przez Ciebie AI.
- **Internet jest na początku wyłączony.** Ustawienia → AI/Internet → **Internet** jest wyłączony przy pierwszym uruchomieniu aplikacji: **Pobierz ponownie** jest ukryte, a **Czy uciągnie tę grę?** pokazuje *Internet jest wyłączony w tej aplikacji*, dopóki go nie włączysz. Ponowne wyłączenie najpierw wyświetla listę wszystkiego, co zatrzymuje. Nie zatrzymuje: *Sprawdź dostępność aktualizacji* (własne przełączniki w Aktualizacje).
- **AI zaczyna od Wyłączone.** Ustawienia → AI/Internet → **Kto odpowiada na ✨** zaczyna od **Wyłączone**: przycisk ✨ jest ukryty i nic nigdy nie jest wysyłane do AI. Do wyboru: **Claude** (Twój własny klucz API Claude), **OpenRouter** (Twój własny klucz OpenRouter; darmowe lub płatne modele), **Inna usługa** (dowolny adres zgodny z OpenAI i klucz, które wpiszesz) oraz **Na tym komputerze (Ollama)** (model na tym komputerze: nic go nie opuszcza). Przy wyłączonym internecie odpowiadać może tylko Ollama.
- **Kopia zapasowa (opcjonalna, wyłączona, Windows i Linux):** ikona zapisu obok Ustawień. Kopia ustawień aplikacji (Twoje klucze tylko w kopii zablokowanej hasłem) trafia do wybranych przez Ciebie miejsc: **folder** (foldery OneDrive, Google Drive lub Dropbox też działają), **pendrive USB** (kopiowane po podłączeniu) lub **WebDAV / Nextcloud** (adres, który wpiszesz; tylko gdy internet jest włączony). **Przy każdej zmianie**, **Raz dziennie** lub **Tylko gdy nacisnę**; w każdym miejscu zachowywanych jest 10 ostatnich kopii, a każda kopia jest też przechowywana w `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Zablokuj hasłem**: kopia jest szyfrowana (AES-256-GCM, kluczem utworzonym z Twojego hasła przez scrypt); hasła nie da się odzyskać. **Porównaj** pokazuje, co kopia by zmieniła, a **Przywróć** ją przywraca (najpierw powstaje kopia obecnego stanu). Każda kopia nazywa urządzenie zmyśloną etykietą (np. *PC 4F2A*), nigdy nazwą Twojego komputera.
- **Ustawienia w szerokim oknie:** każda grupa to karta, w 2 lub 3 kolumnach, z jednym wyszukiwaniem u góry, a Aktualizacje i Strefa zagrożenia zajmują całą szerokość na dole.
- **Ekrany dotykowe:** przesuń palcem w lewo lub w prawo, aby zmienić kartę.
- **Brak numerów seryjnych, adresów MAC, adresów IP, nazw Wi-Fi:** nigdy nie są zbierane. Karta sieciowa, której prędkość Windows nie raportuje, wyświetla **Nieznane** zamiast zmyślonej liczby.
- **Zapisz raport samodzielnie (opcjonalne, wyłączone):** zapisuje nowy raport, gdy coś się zmieni. Wyłączone: raporty są zapisywane tylko po naciśnięciu Zapisz.
- **Aktualizacje:** *Sprawdź dostępność aktualizacji* (u góry i w Ustawienia → Aktualizacje; Android: przeciągnij w dół) otwiera ekran z każdym krokiem; instalowane tylko po naciśnięciu Aktualizuj. *Sprawdź dostępność aktualizacji po uruchomieniu aplikacji* jest opcjonalne. *Zainstaluj od razu po naciśnięciu Sprawdź dostępność aktualizacji* (Ustawienia → Aktualizacje, wyłączone) instaluje wersję, którą znaleziono podczas sprawdzenia.
- **Twój wygląd:** Jasny, Ciemny i motyw AMOLED, rozmiar tekstu, opcje tacy systemowej i *Uruchom z Windowsem* (Linux: *Uruchom po zalogowaniu się*), wszystkie wyłączone. Na Linuksie ikona tacy systemowej wymaga obsługi AppIndicator (na GNOME, rozszerzenie).

**Wszystko zaczyna się wyłączone.** Każdy przełącznik w Ustawieniach jest wyłączony za pierwszym uruchomieniem (Internet też, a AI na Wyłączone), a aplikacja nie łączy się z Internetem, dopóki nie włączysz Internetu i czegoś nie naciśniesz (lub nie naciśniesz *Sprawdź dostępność aktualizacji*). Motyw podąża za ustawieniem jasnego/ciemnego Twojego urządzenia, dopóki nie wybierzesz własnego.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenSpecs.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Uruchom go. Nic nie trzeba instalować.
3. Plik nie jest podpisany cyfrowo (to kosztuje pieniądze co roku), więc Windows może wyświetlić komunikat *"Windows chroni Twoje urządzenie"*: kliknij **Więcej informacji → Uruchom mimo to**. Aby upewnić się, że plik został rzeczywiście zbudowany z tego kodu, zobacz [Sprawdź to samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenSpecs.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Uczyń go wykonywalnym: prawy przycisk myszy → Właściwości → *Zezwól na uruchamianie pliku jako programu*, lub `chmod +x aGoldenSpecs.AppImage`.
3. Otwórz go. Nic nie trzeba instalować, nie są wymagane uprawnienia administratora. Jeśli się nie otwiera, uruchom go z terminala, aby zobaczyć przyczynę; niektóre systemy potrzebują FUSE 2 dla AppImages (Ubuntu 24.04 lub nowsze: `sudo apt install libfuse2t64`).

### Android 10 lub nowszy (telefony, tablety, telewizory)
1. Pobierz **`aGoldenSpecs.apk`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) na swój telefon.
2. Otwórz go i pozwól przeglądarce zainstalować aplikacje, gdy Android zapyta.
3. Zainstaluj. Aktualizacje pochodzą tylko z tego repozytorium.

Lub zainstaluj go z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), który instaluje i aktualizuje każdą aplikację aGolden.

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows: `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (jej ustawienia, pozycja okna, Twoje klucze, jeśli je dodasz, Twoje zapisane zestawy i wpisane przez Ciebie części, jedno skanowanie dziennie dla Sprawdzeń (najnowsze 30, tylko części), sprawdzone przez Ciebie gry oraz lista części, jeśli naciśniesz *Pobierz ponownie*), `Files` (zapisane raporty, chyba że wybierzesz inny folder), `Backups` (tylko jeśli używasz Kopii zapasowej) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenSpecs`.
- **Android:** ustawienia i klucze pozostają w aplikacji; zapisane pliki trafiają do `Documents/aGoldenApps/aGoldenSpecs` (starsze foldery są tam przenoszone raz; plik, którego Android nie pozwoli przenieść, pozostaje w miejscu).
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy nie przesuwa się sam.
- **Migracja ze starszej wersji:** jej ustawienia są przenoszone tutaj raz z `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  stary folder jest usuwany dopiero po sprawdzeniu kopiowania. Folder z plikami, którego używała starsza wersja i który nadal zawiera pliki, pozostaje używany (nic nie przesuwa się samoistnie).
- **Klucze i hasła (Twoje klucze AI oraz hasła WebDAV i Kopii zapasowej) są przechowywane w postaci zaszyfrowanej:** w systemie Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w systemie Linux w systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie przy następnym uruchomieniu), na Androidzie w Android Keystore. Klucz ze starszej wersji przechowywany w postaci jawnej jest szyfrowany przy pierwszym odczycie.

**Ustawienia → Gdzie zapisywane są pliki → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzednich ustawień. Po zmianie aplikacja pyta, czy przenieść już zapisane pliki: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje na miejscu, a jeśli nie ma w nim nic jej własnego, nic nie jest pytane. Ustawienia → **Folder aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co modyfikuje na Twoim komputerze

### Windows
| | |
|---|---|
| **Odczytuje** | Informacje o sprzęcie i Windows, za pomocą biblioteki open-source `systeminformation` (która pyta sam Windows, na przykład za pomocą WMI). Nic nie jest zmieniane. Gdy ekran Specyfikacji pokazuje **Teraz**, co 3 sekundy obciążenie procesora, pamięci i dysku systemowego. |
| **Uruchamia** | Tylko dla wskaźnika grafiki w **Teraz** i tylko wtedy, gdy jest karta NVIDIA: `nvidia-smi` (własne narzędzie NVIDIA, instalowane ze sterownikiem) co 3 sekundy, gdy ten ekran jest otwarty, aby odczytać obciążenie karty. Bez okna, nic nie jest zmieniane; bez niego wskaźnik pokazuje, że wartość nie jest znana. |
| **Notatki z aGoldenHub** | Podczas działania aplikacja sprawdza około dwa razy na sekundę obecność dwóch małych plików notatek w swoim folderze `Settings`: `quit.txt`, pozostawionego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Wymuś zamknięcie** (otwarta kopia wtedy zamyka się normalnie), oraz `raise.txt`, pozostawionego przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą przy starcie. Nic nie jest wysyłane online. |
| **Zapisuje** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (zapisane raporty) oraz `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (ustawienia, pozycja okna, Twoje klucze, jeśli je dodasz, zaszyfrowane, zapisane zestawy, wpisane części, jedno skanowanie dziennie dla Sprawdzeń, sprawdzone gry). Tylko z włączoną Kopią zapasową: jej kopie w `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` oraz w wybranym folderze lub na wybranym pendrivie USB. |
| **Zmiany w Windows** | Tylko jeśli włączysz *Uruchom z Windows*: jeden wpis na liście autostartu Twojego użytkownika (Menedżer zadań → Aplikacje uruchamiane przy starcie), usuwany po wyłączeniu. |
| **Prawa administratora** | Nigdy nie są wymagane. |

### Linux
| | |
|---|---|
| **Odczytuje** | Informacje o sprzęcie i systemie, korzystając z biblioteki open-source `systeminformation` (która odczytuje pliki i narzędzia Linuksa, takie jak `/proc`, `/sys` i `lsblk`). Nic nie jest zmieniane. Kilka szczegółów (moduły pamięci, płyta główna i BIOS) jest dostępnych tylko dla administratora systemu, więc mogą być niedostępne; aplikacja nigdy nie prosi o prawa administratora. **Teraz** odczytuje obciążenie co 3 sekundy, gdy jest widoczne, i uruchamia `nvidia-smi` dla wskaźnika grafiki, jeśli karta NVIDIA je ma (jak w Windows). |
| **Zapisuje** | `~/aGolden/aGoldenSpecs/Settings` (ustawienia, pozycja okna, Twoje klucze, jeśli je dodasz, zaszyfrowane, zapisane zestawy, wpisane części, jedno skanowanie dziennie dla Sprawdzeń, sprawdzone gry) oraz `~/aGolden/aGoldenSpecs/Files` (zapisane raporty). Tylko z włączoną Kopią zapasową: jej kopie w `~/aGolden/aGoldenSpecs/Backups` oraz w wybranym folderze lub na wybranym pendrivie USB. Podczas aktualizacji, którą wybierzesz: nowy `.AppImage` jest pobierany obok aktualnie uruchomionego i nadpisuje go. |
| **Zmiany w systemie** | Tylko jeśli włączysz *Uruchamiaj przy logowaniu*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu. |
| **Prawa administratora** | Nigdy nie są wymagane. |

### Android
| | |
|---|---|
| **Odczytuje** | Informacje o sprzęcie i systemie Android. |
| **Zapisuje** | `Documents/aGoldenApps/aGoldenSpecs` (zapisane raporty) i własne prywatne miejsce przechowywania. |
| **Uprawnienia** | Internet; stan Wi-Fi (szczegóły adaptera Wi-Fi); instalacja własnych aktualizacji (Android pyta). |
| **Root (opcjonalnie)** | Tylko jeśli na to pozwolisz: dodaje szczegóły, które Android pokazuje tylko rootowi (np. rozmiary partycji pamięci), odczytywane za pomocą `cat` / `blockdev`. Nic nie jest zmieniane. |

## Co wysyła przez internet

**Samo w sobie:** nic. **Internet** (Ustawienia → AI/Internet) jest na początku wyłączony: dopóki go nie włączysz, *Pobierz ponownie*, *Czy uciągnie tę grę?*, kopie zapasowe WebDAV i opcje AI online nie łączą się z internetem. Aktualizacje mają własne przełączniki: sprawdza dostępność aktualizacji tylko wtedy, gdy naciśniesz *Sprawdź aktualizacje* (Windows i Linux; lub przeciągniesz w dół na Androidzie) lub za każdym razem, gdy się otworzy, jeśli włączysz *Sprawdź aktualizacje przy uruchomieniu aplikacji*. Nigdy nie instaluje się samodzielnie: naciskasz Aktualizuj, chyba że włączysz *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje* (wtedy sprawdzenie, które uruchomisz, zainstaluje to, co znajdzie).

- **Na Windows,** wbudowana korekta pisowni jest wyłączona, więc żaden słownik nie jest pobierany podczas uruchamiania aplikacji.

Wszystko inne dzieje się tylko wtedy, gdy korzystasz z funkcji:

- **Sprawdzanie aktualizacji:** Windows i Linux pytają `github.com`: gdzie wskazuje adres „najnowszej wersji” tego repozytorium (czyli najnowsza wersja) oraz zwykły link do pobrania pliku po naciśnięciu Aktualizuj. Android pyta `api.github.com` o najnowszą wersję tego repozytorium. W Windows i Linux GitHub nie wlicza żadnego z nich do swojego limitu godzinowego; jeśli kiedykolwiek wyświetli się „za dużo”, aplikacja poinformuje Cię, kiedy spróbować ponownie.
- **✨ Wyjaśnij to (opcjonalnie, AI zaczyna od Wyłączone):** raport jako tekst (bez numerów seryjnych ani adresów MAC) do wybranej przez Ciebie AI: `api.anthropic.com` (Claude, Twój klucz), `openrouter.ai` (OpenRouter, Twój klucz), wpisany przez Ciebie adres (Inna usługa, Twój klucz) lub `127.0.0.1:11434` (Ollama na tym komputerze: nic go nie opuszcza).
- **Pobierz ponownie (Edytor zestawu, Porównaj, Ranking; Internet włączony):** pobiera najnowszą listę części, `web/parts.js` z tego repozytorium, z `raw.githubusercontent.com`. Nic o Twoim komputerze nie jest wysyłane.
- **Czy uciągnie tę grę? (Sprawdzenia; Internet włączony):** gdy naciśniesz **Sprawdź**, wpisana nazwa trafia do wyszukiwarki sklepu Steam (`store.steampowered.com`), a następnie wymagania tej gry są odczytywane z jej szczegółów w sklepie. Nic o Twoim komputerze nie jest wysyłane: porównanie odbywa się w aplikacji.
- **Kopia zapasowa na WebDAV / Nextcloud (opcjonalna, wyłączona):** każda kopia trafia pod wpisany przez Ciebie adres, z Twoją nazwą użytkownika i hasłem, tylko gdy internet jest włączony.
- **Szukaj ↗:** otwiera `duckduckgo.com` lub stronę internetową producenta części w Twojej przeglądarce, tylko po kliknięciu.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (wyłączony domyślnie) dodaje pasek, który przechodzi przez nie. Oba to zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego.

To kompletna lista adresów w kodzie. Nie ma konta, reklam, analizy ani serwera logów. Klucz AI, jeśli go dodasz, pozostaje na Twoim urządzeniu i trafia tylko do usługi, do której należy (w przypadku Claude każda odpowiedź kosztuje kilka centów na Twoim koncie Konsoli Claude).

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o unikalnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a najpierw wyświetla się w aplikacji okno wyskakujące informujące o tym, co robi: podczas instalacji aktualizacji (**Aktualizacja do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: własne okno poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (wykonuje zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, wyświetla się okno wyskakujące z informacją o tym i prosi o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Pytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Pytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pytają za każdym razem.

## Sprawdzenie tego samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/` dla Windows i Linux, `android/` dla Androida).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHub; nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje zapis, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu do wysyłania logów ani raportów.
- **Klucz podpisu Android** należy wyłącznie do publicznych edycji aGolden; nazwa jego certyfikatu nie zawiera imienia osoby (`CN=aGolden public edition`).
- **Skompiluj samodzielnie:** rozgałęź repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze:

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

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają jej ustawienia, Twoje klucze, zapisane zestawy i zachowane skanowania. **Zapisane pliki pozostają** chyba że zaznaczysz pole poniżej, podobnie jak kopie z Kopii zapasowej (`Backups` i wybrane przez Ciebie miejsca): usuń je samodzielnie, jeśli chcesz się ich pozbyć.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje jeszcze jedno pytanie i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Zresetuj aplikację** czyści jej folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa jej foldery `Settings` i `bin`, skróty oraz uruchamianie wraz z Windows (Linux: przy logowaniu), a następnie informuje
  o lokalizacji .exe (zostanie usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane raporty pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder wybrany przez Ciebie zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nic w nim nie zostanie.

**Ręcznie:**

**Windows:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenSpecs.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenSpecs`
(jej folder `Files` zawiera zapisane dane: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchom z Windowsem*, wyłącz go najpierw.

**Linux:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenSpecs.AppImage`, a następnie `~/aGolden/aGoldenSpecs`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w menedżerze haseł systemu pozostaje tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania hasłami pulpitu.

**Android:** Ustawienia → Strefa zagrożenia → **Odinstaluj** (z tym samym polem: po zaznaczeniu zapisane pliki w
`Documents/aGoldenApps/aGoldenSpecs` zostaną usunięte natychmiast, nawet jeśli następnie anulujesz odinstalowywanie przez Androida), lub odinstaluj ją
jak każdą inną aplikację (długie naciśnięcie ikony → Odinstaluj): jej ustawienia i klucze zostaną z nią usunięte; zapisane pliki w
`Documents/aGoldenApps/aGoldenSpecs` pozostaną.

## Uwagi

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 lub nowszy, Android TV / Google TV.
- Niektóre szczegóły zależą od tego, co zgłasza sprzęt (laptopy, maszyny wirtualne i telewizory zgłaszają mniej informacji).
- Projekt hobbystyczny, dostarczany w takim stanie, w jakim jest, bez gwarancji.
- Znalazłeś błąd? [Zgłoś problem](../../issues/new/choose) (nie podawaj w nim danych osobowych). Problem z bezpieczeństwem? Zobacz [SECURITY.md](.github/SECURITY.md).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każda wersja zawiera również listę zmienionych plików od poprzedniej, z linkiem do porównania linia po linii.

## Licencja

[MIT](LICENSE).

## O programie

Raport ze specyfikacji urządzenia, na którym działa (komputery Windows i Linux, telefony, tablety i telewizory Android), zapisany jako obraz i plik tekstowy. Bez konta, bez śledzenia.
