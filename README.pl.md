<!-- source-sha256: 23c2b5531302c3e9dd777c647f5c9e52c701721ee2558e6fc43ca2b1fed642ce -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

Raport ze specyfikacją urządzenia, na którym działa: komputery PC z systemem Windows i Linux, telefony i tablety z Androidem oraz Android TV / Google TV.

Wolne i open source. Pobrania są budowane z kodu w tym repozytorium przez GitHub, a możesz to sam sprawdzić (zobacz [Sprawdzenie samodzielnie](#checking-it-yourself)).

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wersja francuska została napisana ręcznie; pozostałe zostały przetłumaczone za pomocą modeli AI
(lokalnego modelu oraz Claude dla wierszy nowych od wersji 2.0), a następnie zweryfikowane: niektóre wiersze mogą brzmieć nieco sztywno.
Zapraszamy do zgłaszania poprawek (otwórz problem).

Aplikacja otwiera się w języku urządzenia, jeśli go obsługuje, w przeciwnym razie w języku angielskim. **Ustawienia → Język** pozwala go zmienić w dowolnym momencie: to menu, które można zwijać, z polem wyszukiwania, a każdy język jest zapisany własną nazwą. Wszystkie teksty znajdują się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane. Raport na ekranie, zarówno obrazy, jak i raport .txt, dostosowują się do języka (tytuły, etykiety i wartości; nazwy modeli pozostają bez zmian). Na Androidzie niektóre wartości składające się z kilku części mogą nadal być wyświetlane po angielsku.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Ekran Specyfikacje"></a><br><b>Ekran Specyfikacje</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Edytor wersji"></a><br><b>Edytor wersji</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Bardzo szczegółowe (lekki)"></a><br><b>Bardzo szczegółowe (lekki)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Ustawienia"></a><br><b>Ustawienia</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Test szybkości"></a><br><b>Test szybkości</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Wygląd telefonu (AMOLED)"></a><br><b>Wygląd telefonu (AMOLED)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają własne ekrany aplikacji z fikcyjnym komputerem i fikcyjnym telefonem (prawdziwe nazwy części, urządzenie nikogo): nic z nich nie zostało odczytane z rzeczywistego komputera. Zdjęcie telefonu to ta sama strona w rozmiarze telefonu.</sub>

## Pierwsze uruchomienie

Przy pierwszym otwarciu (oraz raz po aktualizacji) krótkie **Start setup** przeprowadza przez wszystkie ustawienia. Nic się nie zmienia, dopóki tego nie zmienisz; **Keep everything and start** pozostawia wszystko bez zmian, a Ustawienia → Start setup → **Run the start setup again** wyświetla je ponownie. Na komputerze kroki to ikony na ścieżce u góry (kliknij dowolną, aby do niej przejść), każdy krok pokazuje, co zmieniłeś, z opcją **Undo**, a przyciski Back i Next pozostają widoczne. Na tablecie jest to jeden szybki ekran podsumowania, a na telefonie jedna grupa na ekran. **Ask before quitting** (Ustawienia, wyłączona) sprawia, że X i Quit najpierw pytają.

## Co robi

- **Ekran Specyfikacje:** Twój komputer jako baner z głównymi podzespołami i ogólną oceną; na szerokim oknie komputera również **Teraz** (jak obciążony jest procesor, karta graficzna i pamięć oraz jak pełny jest dysk systemowy, odczytywane z tego PC co 3 sekundy, gdy ekran jest otwarty) oraz karta dla każdego głównego podzespołu z jego oceną.
- **Cztery poziomy:** Minimalne, Ogólne, Szczegółowe i Bardzo szczegółowe.
- **Karta dla każdego podzespołu:** system, procesor, grafika, pamięć, płyta główna, dyski, wyświetlacze, sieć, audio, bateria, kamery, system operacyjny…
- **Cztery dodatkowe zakładki (Windows i Linux):**
  - **Edytor wersji:** Twoje podzespoły po lewej; wybierz jeden i wybierz inny z pełnej listy (wyszukiwanie, sortowanie, **Tylko to, co pasuje**), aby zobaczyć, jaką ocenę dla gier, pracy i codziennego użytku uzyskałby edytowany PC, sprawdzenia **Przed zakupem** (gniazdo i płyta, rodzaj pamięci, zasilacz, długość karty w stosunku do obudowy, procesor, który ograniczałby kartę) oraz szacunkowa liczba klatek na sekundę dla 12 gier. Windows nie może odczytać zasilacza, obudowy ani chłodzenia, więc wpisujesz je raz. **Zapisz jako wersję**, **Pobierz kod udostępniania**, **Porównaj z moim PC**, **Resetuj do mojego PC**. Dla procesorów, grafiki i pamięci jest wybór **Części do komputera stacjonarnego**, **Części do laptopa** lub **Stacjonarny i laptop**: układy do laptopów (Laptop GPU, Max-Q i modele M) oraz pamięć do laptopów (SODIMM) też są na liście, oznaczone jako tylko do laptopa.
  - **Porównanie:** Twoje zapisane wersje (zmiana nazwy, usuwanie) i kody udostępniania. Kod (np. `AGS1-0400-800N-…`) zawiera tylko podzespoły: bez nazw i bez numerów seryjnych. Obie oceny obok siebie, podzespoł po podzespoł i według zastosowania.
  - **Ranking:** gdzie Twój PC plasuje się wśród 5 000 typowych PC, z wyszukiwaniem i filtrami, Twój najsłabszy podzespoł i gdzie wymiana by Cię umieściła. Typowe PC są składane na podstawie tego, jak powszechny jest każdy podzespoł (udziały z Steam Hardware Survey, przechowywane wewnątrz aplikacji): to nie są PC prawdziwych ludzi.
  - **Sprawdzenia:** ostrzeżenia (dyski napełniające się, stan dysków, pamięć poniżej jej nominalnej prędkości lub pojedyncza kość, stary BIOS, dyski twarde, zużycie baterii), **Co jeszcze może przyjąć** (sloty pamięci, dyski, ekrany, USB, zasilanie), **Zmieniło się od** wcześniejszego skanu (jeden skan dziennie jest przechowywany, najnowsze 30) i **Czy może uruchomić tę grę?** (zobacz *Co wysyła przez internet*).
  - Oceny pochodzą z listy podzespołów wewnątrz aplikacji (`web/parts.js`); **Pobierz ponownie** pobiera najnowszy plik z tego repozytorium.
- **Test szybkości (osobna karta, także na telefonach i tabletach):** ping, pobieranie i wysyłanie tego połączenia, do czego wystarczy (rozmowy wideo, filmy 4K, gry online, ile trwa pobranie gry 100 GB), wcześniejsze testy jako lista lub wykres oraz obraz albo tekst do udostępnienia. Zaczyna się tylko po naciśnięciu **Rozpocznij test** i wymaga włączonego Internetu (na początku wyłączony); gdy jest wyłączony, przycisk otwiera to ustawienie.
- **Zapisz jako JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) lub `~/aGolden/aGoldenSpecs/Files` (Linux), lub folder, który wybierzesz (zobacz *Gdzie to przechowuje*); `Documents/aGoldenApps/aGoldenSpecs` na Androidzie: obrazek całego sprzętu i ta sama lista jako tekst.
- **Szybki obraz podsumowujący:** jeden obrazek do udostępnienia. Na szerokim oknie znajduje się obok raportu, dokładnie tak, jak zostanie zapisany, z przyciskami **Zapisz obraz** i **Kopiuj obraz** (kopiuje go do schowka, tylko gdy go naciśniesz). Nad nim cztery poziomy to cztery małe obrazki: naciśnij jeden, aby wybrać poziom. Na wąskim oknie przycisk **Szybki obraz podsumowujący** go zapisuje. Podąża za wybranym poziomem i zawiera to, co zawiera raport na tym poziomie: Minimalne pokazuje sześć głównych podzespołów z każdym elementem tylko pod nazwą; inne poziomy pokazują każdy podzespoł i każdy element (każdy dysk, każdy ekran) z jego własnymi danymi. Nic nie jest wycinane ani sumowane, więc obrazek rośnie wraz z poziomem. Poziom jest zapisany na dole obrazka.
- **Bezpieczne do udostępnienia:** własna nazwa urządzenia (np. „Komputer Alexa”) nigdy nie jest wyświetlana ani zapisywana: zamiast niej widać producenta i model. Nazwy urządzeń Bluetooth są pomijane na stronie, w zapisanych plikach, ich nazwach i obrazie podsumowania, dopóki nie naciśniesz **Pokaż dane osobowe** na ekranie **Specyfikacje** lub nie włączysz **Ustawienia → Prywatność → Pokaż dane osobowe (nazwy urządzeń Bluetooth)**, na początku wyłączone.
- **Dodaj link "Wykonano z" (opcjonalnie, wyłączone):** pole wyboru na ekranie Specyfikacje. Gdy zaznaczone, zapisany obrazek i tekst kończą się linkiem do tego repozytorium; gdy niezaznaczone, podają nazwę aplikacji i jej wersję, ale nie zawierają linku.
- **Wyszukaj ↗:** obok każdego podzespołu: wyszukiwanie dla niego (na własnej stronie internetowej producenta, gdy producent jest znany), w Twojej przeglądarce.
- **✨ Wyjaśnij to (opcjonalnie, AI startuje na Wyłączone):** w czym urządzenie jest dobre i słabe oraz co najpierw ulepszyć, od wybranego przez Ciebie AI.
- **Internet startuje na Wyłączonym.** Ustawienia → AI/Internet → **Internet** jest wyłączony przy pierwszym otwarciu aplikacji: **Pobierz ponownie** jest niewidoczne, a **Czy może uruchomić tę grę?** wyświetla *Internet jest wyłączony w tej aplikacji*, dopóki go nie włączysz. Wyłączenie go ponownie najpierw wypisuje wszystko, co przestaje działać. Nie zatrzymywane przez to: *Sprawdzaj aktualizacje* (jego własne przełączniki pod Aktualizacje).
- **AI startuje na Wyłączonym.** Ustawienia → AI/Internet → **Kto odpowiada ✨** startuje na **Wyłączone**: przycisk ✨ jest niewidoczny i nic nigdy nie jest wysyłane do AI. Opcje: **Claude** (Twoje własne klucz API Claude), **OpenRouter** (Twój własny klucz OpenRouter; modele darmowe lub płatne), **Inna usługa** (dowolny adres i klucz zgodny z OpenAI, które wpiszesz) i **Na tym PC (Ollama)** (model na tym komputerze: nic z niego nie wychodzi). Przy wyłączonym Internecie tylko Ollama może odpowiadać.
- **Kopia zapasowa (opcjonalnie, wyłączone, Windows, Linux i Android):** ikona zapisu obok Ustawień. Kopia ustawień aplikacji (Twoje klucze tylko w kopii zablokowanej hasłem) trafia do miejsc, które wybierzesz: **folder** (działają też foldery OneDrive, Google Drive lub Dropbox), **klucz USB** (kopiowany, gdy jest podłączony) lub **WebDAV / Nextcloud** (adres, który wpiszesz; tylko gdy Internet jest włączony). **Przy każdej zmianie**, **Raz dziennie** lub **Tylko gdy naciśnę**; ostatnie 10 kopii jest przechowywanych w każdym miejscu, a każda kopia jest również przechowywana w `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Zablokuj hasłem**: kopia jest szyfrowana (AES-256-GCM, z kluczem wygenerowanym z Twojego hasła przez scrypt); hasła nie można odzyskać. **Porównaj** pokazuje, co zmieni kopia, a **Przywróć** ją przywraca (najpierw tworzona jest kopia obecnego stanu). Każda kopia oznacza urządzenie wymyśloną etykietą (np. *PC 4F2A*), nigdy nazwą Twojego PC.
- **Ustawienia → Dzienniki (Windows i Linux):** aplikacja przechowuje krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB, jeden starszy plik przechowywany; Reset go czyści). Nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z wcześniej usuniętymi danymi osobowymi (Twoja nazwa użytkownika, nazwa tego komputera, Twój folder domowy, adresy e-mail i internetowe, klucze) i wyświetla ją przed zapisaniem.
- **Ustawienia na szerokim oknie:** każda grupa to karta, w 2 lub 3 kolumnach, z jednym wyszukiwaniem na górze (znajduje też podobne dopasowania), a Aktualizacje i Strefa niebezpieczna na dole. **Gdzie jest aplikacja** pokazuje .exe (AppImage) z **Pokaż** i **Przenieś…**.
- **Ekrany dotykowe:** przesuwaj w lewo lub w prawo, aby zmieniać zakładki. Podgląd obrazka otwiera się większy, gdy go naciśniesz.
- **Brak numerów seryjnych, brak adresów MAC, brak adresów IP, brak nazw Wi-Fi:** nigdy nie są zbierane. Adapter sieciowy, którego prędkości Windows nie raportuje, wyświetla **Nieznany** zamiast wymyślonej liczby.
- **Zapisz raport samodzielnie (opcjonalnie, wyłączone):** zapisuje nowy raport, gdy coś się zmieniło. Wyłączone: raporty są zapisywane tylko, gdy naciśniesz Zapisz.
- **Aktualizacje:** *Sprawdzaj aktualizacje* (na górze i w Ustawienia → Aktualizacje; Android: pociągnij w dół) otwiera ekran z każdym krokiem; instalowane tylko, gdy naciśniesz Aktualizuj. *Sprawdzaj aktualizacje przy uruchomieniu* jest opcjonalne. *Instaluj od razu, gdy naciśnę Sprawdź aktualizacje* (Ustawienia → Aktualizacje, wyłączone) instaluje wersję, którą znajdzie sprawdzenie, które rozpocząłeś.
- **Twój wygląd:** motywy Jasny, Ciemny i AMOLED, rozmiar tekstu, ruch, opcje zasobnika i *Uruchamiaj z Windows* (Linux: *Uruchamiaj, gdy się zaloguję*), wszystko wyłączone. Na Linuxie ikona zasobnika wymaga wsparcia AppIndicator (w GNOME, rozszerzenie).

**Wszystko zaczyna się od wyłączenia.** Każdy przełącznik w Ustawieniach jest wyłączony przy pierwszym otwarciu (także Internet oraz AI na Off), a aplikacja nie łączy się z internetem, dopóki nie włączysz Internetu i nie naciśniesz czegoś (albo nie naciśniesz *Check for updates*). Motyw podąża za ustawieniem jasnego / ciemnego trybu urządzenia, dopóki nie wybierzesz własnego.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenSpecs.exe`** z [najnowszego wydania](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Uruchom go. Nie ma nic do instalacji.
3. Plik nie jest podpisany cyfrowo (co wiąże się z rocznymi kosztami), więc Windows może wyświetlić komunikat *„Windows chronił Twój komputer"*: kliknij **Więcej informacji → Uruchom mimo to**. Aby mieć pewność, że plik został naprawdę skompilowany z tego kodu, zobacz [Sprawdzenie samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenSpecs.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Uprawnij do uruchamiania: kliknij prawym przyciskiem myszy → Właściwości → *Zezwól na wykonywanie pliku jako programu*, lub `chmod +x aGoldenSpecs.AppImage`.
3. Otwórz go. Nie wymaga instalacji ani uprawnień administratora. Jeśli się nie otworzy, uruchom go z terminala, aby zobaczyć powód; niektóre systemy wymagają FUSE 2 dla AppImages (Ubuntu 24.04 lub nowszy: `sudo apt install libfuse2t64`).

### Android 10 lub nowszy (telefony, tablety, telewizory)
1. Pobierz **`aGoldenSpecs.apk`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) na swój telefon.
2. Otwórz plik i zezwól przeglądarce na instalowanie aplikacji, gdy Android o to poprosi.
3. Zainstaluj. Aktualizacje pochodzą wyłącznie z tego repozytorium.

Albo zainstaluj go z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), który instaluje i aktualizuje każdą aplikację aGolden.

Pliki .exe i AppImage działają z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje swoje dane we własnym folderze (patrz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (jej ustawienia, pozycja okna, Twoje klucze, jeśli je dodasz, zapisane konfiguracje i wprowadzone przez Ciebie części, jedno skanowanie dziennie dla Checks (najnowsze 30, tylko części), sprawdzone przez Ciebie gry, testy szybkości (najnowsze 100) oraz lista części, jeśli naciśniesz *Fetch again*, oraz `logs` z jej własnymi błędami), `Files` (zapisywane raporty, chyba że wybierzesz inny folder), `Backups` (tylko jeśli używasz Backup) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (weryfikowany pod kątem
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym komputerze ma własny.
- **Linux:** to samo, w `~/aGolden/aGoldenSpecs`.
- **Android:** ustawienia i klucze pozostają wewnątrz aplikacji; zapisywane pliki trafiają do `Documents/aGoldenApps/aGoldenSpecs` (starsze foldery są przenoszone tam jednorazowo; plik, którego Android nie pozwala przenieść, pozostaje w miejscu, w którym się znajduje).
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przesuwa się sam.
- **Przechodzenie z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, jest nadal używany (nic nie przesuwa się samo).
- **Klucze i hasła (Twoje klucze AI oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną konta Windows (DPAPI), na Linux w
  systemowym sejfie kluczy (bez sejfu kluczy: tylko podczas działania aplikacji, więc ponownie je wpiszesz przy następnym uruchomieniu), na Android w Android Keystore.
  Jeden, który wcześniejsza wersja przechowywała w postaci zwykłego tekstu, jest szyfrowany przy pierwszym odczycie.

**Ustawienia → Where files are saved → Change…** wybiera inny folder; **Use the default** wraca do poprzedniego. Gdy go zmienisz, aplikacja zapyta, czy przenieść to, co już jest zapisane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje, a jeśli nie ma niczego własnego, nie ma pytania. Ustawienia → **This app's folder** → **Open** pokazuje, gdzie znajduje się sama aplikacja.

## Czego dotyka na Twoim komputerze

### Windows
| | |
|---|---|
| **Odczyty** | Informacje o Sprzęcie i Windows, za pośrednictwem biblioteki open-source `systeminformation` (która pyta samego Windowsa, na przykład za pomocą WMI). Nic nie jest zmieniane. Podczas gdy ekran Specyfikacje pokazuje **Teraz**, obciążenie procesora, pamięci i dysku systemowego jest odczytywane co 3 sekundy. |
| **Uruchamianie** | Tylko dla wskaźnika grafiki w sekcji **Teraz** i tylko jeśli karta NVIDIA jest obecna: `nvidia-smi` (własne narzędzie NVIDIA, instalowane wraz z jego sterownikiem) co 3 sekundy, podczas gdy ten ekran jest otwarty, aby odczytać, jak zajęta jest karta. Bez okna, nic nie jest zmieniane; bez niego wskaźnik informuje, że wartość jest nieznana. |
| **Uwagi od aGoldenHub** | Podczas działania aplikacji, szuka ona około dwa razy na sekundę dwóch małych plików z notatkami we własnym folderze `Ustawienia`: `quit.txt`, pozostawionego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz jej **Wymuś zamknięcie** (wtedy otwarta kopia zamyka się w normalny sposób), oraz `raise.txt`, pozostawionego przez aGoldenHub, gdy klikniesz aplikację tam, podczas gdy jest już otwarta (przychodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane online. |
| **Zapisy** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (raporty, które zapisujesz) i `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (ustawienia, pozycja okna, Twoje klucze, jeśli dodasz jakieś, zaszyfrowane, zapisane buildy, wpisane części, jeden skan dziennie dla Checks, sprawdzone gry, testy szybkości). Tylko przy włączonym Backup: jego kopie w `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` i w folderze lub na kluczu USB, który wybierzesz. |
| **Wpis w menu Start** | Windows otrzymuje wpis dla aplikacji, gdy po raz pierwszy pokaże ona powiadomienie. Przy każdym uruchomieniu aplikacja sprawdza, czy ten wpis (i kopia przypięta do paska zadań) otwiera zachowany przez Ciebie plik `.exe`, aby ikona i wpis działały także po aktualizacji. Nic innego w menu Start nie jest zmieniane. |
| **Zmiany w Windows** | Tylko jeśli włączysz *Start with Windows*: jeden wpis na liście autostartu użytkownika (Menedżer zadań → Aplikacje uruchamiane przy starcie), usuwany, gdy wyłączysz tę opcję. |
| **Uprawnienia administratora** | Nigdy nie są wymagane. |

### Linux
| | |
|---|---|
| **Reads** | Informacje o Sprzęcie i systemie, za pośrednictwem biblioteki open-source `systeminformation` (która odczytuje własne pliki i narzędzia Linuksa, takie jak `/proc`, `/sys` i `lsblk`). Nic nie jest zmieniane. Kilka szczegółów (moduły pamięci, płyta główna i BIOS) jest odczytywalnych wyłącznie przez administratora systemu, więc mogą być nieobecne; aplikacja nigdy nie prosi o uprawnienia administratora. **Right now** odczytuje obciążenie co 3 sekundy podczas wyświetlania i uruchamia `nvidia-smi` dla wskaźnika grafiki, jeśli karta NVIDIA go obsługuje (tak jak na Windows). |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings` (Ustawienia, pozycja okna, Twoje klucze, jeśli je dodasz, zaszyfrowane, zapisane konfiguracje, wpisane części, jedno skanowanie dziennie dla Checks, sprawdzone gry, testy szybkości) oraz `~/aGolden/aGoldenSpecs/Files` (zapisywane raporty). Tylko przy włączonym Backup: jego kopie w `~/aGolden/aGoldenSpecs/Backups` oraz w wybranym folderze lub na kluczu USB. Podczas instalacji wybranej aktualizacji: nowy `.AppImage` jest pobierany obok tego, którego używasz, i nadpisywany nad nim. |
| **Changes to your system** | Tylko jeśli włączysz *Start when I sign in*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu tej opcji. |
| **Administrator rights** | Nigdy nie są wymagane. |

### Android
| | |
|---|---|
| **Odczyt** | Informacje sprzętowe i systemowe Androida. |
| **Zapis** | `Documents/aGoldenApps/aGoldenSpecs` (zapisywane raporty) oraz własna pamięć prywatna. Tylko przy włączonej kopii zapasowej: kopie ustawień w wybranym folderze. |
| **Uprawnienia** | Internet; stan Wi-Fi (szczegóły adaptera Wi-Fi); instalowanie własnych aktualizacji (Android o to pyta). |
| **Root (opcjonalnie)** | Tylko jeśli na to pozwolisz: dodaje szczegóły, które Android pokazuje wyłącznie użytkownikom z prawami roota (np. rozmiary partycji pamięci), odczytywane za pomocą `cat` / `blockdev`. Nic nie jest zmieniane. |

## Co wysyła przez internet

**Samo z siebie:** nic. **Internet** (Ustawienia → AI/Internet) jest domyślnie wyłączony: dopóki go nie włączysz, *Pobierz ponownie*, *Czy może uruchomić tę grę?*, *Test szybkości*, kopie zapasowe WebDAV i opcje online AI nie łączą się z internetem. Aktualizacje mają własne przełączniki: sprawdza aktualizacje tylko wtedy, gdy naciśniesz *Sprawdź aktualizacje* (Windows i Linux; lub pociągniesz w dół na Androidzie), lub za każdym razem przy uruchomieniu, jeśli włączysz *Sprawdzaj aktualizacje przy uruchomieniu*. Nigdy nie instaluje sam: naciskasz Aktualizuj, chyba że włączysz *Instaluj od razu, gdy naciśniesz Sprawdź aktualizacje* (wtedy sprawdzenie, które uruchomisz, instaluje to, co znajdzie).

- **Na Windows,** wbudowany korektor pisowni jest wyłączony, więc przy uruchamianiu aplikacji nie pobiera się słownika ortograficznego.

Wszystko inne dzieje się tylko wtedy, gdy używasz funkcji:

- **Sprawdzanie aktualizacji:** Windows i Linux pytają `github.com`: o adres „najnowszej wersji” tego repozytorium (czyli najnowszej wersji) oraz o zwykły link do pobrania pliku, gdy naciśniesz Aktualizuj. Android pyta `api.github.com` o najnowszy release tego repozytorium. Na Windows i Linux GitHub nie zalicza żadnego z tych zapytań do limitu godzinowego; jeśli kiedykolwiek powie „za dużo”, aplikacja poda ci czas, kiedy spróbować ponownie.
- **✨ Wyjaśnij to (opcjonalnie, AI domyślnie Wyłączone):** raport jako tekst (bez numerów seryjnych ani adresów MAC) do wybranego przez ciebie AI: `api.anthropic.com` (Claude, twój klucz), `openrouter.ai` (OpenRouter, twój klucz), adres, który wpisałeś (Inna usługa, twój klucz) lub `127.0.0.1:11434` (Ollama na tym komputerze: nic z niego nie wychodzi).
- **Pobierz ponownie (Edytor wersji, Porównanie, Ranking; Internet włączony):** pobiera najnowszy wykaz części, `web/parts.js` z tego repozytorium, z `raw.githubusercontent.com`. Nic o twoim PC nie jest wysyłane.
- **Czy może uruchomić tę grę? (Sprawdzenia; Internet włączony):** gdy naciśniesz **Sprawdź**, nazwa, którą wpisałeś, trafia do wyszukiwania w sklepie Steam (`store.steampowered.com`), a następnie wymagania tej gry są odczytywane ze szczegółów w sklepie. Nic o twoim PC nie jest wysyłane: porównanie jest wykonywane w aplikacji.
- **Test szybkości (Internet włączony):** gdy naciśniesz **Rozpocznij test**, aplikacja pobiera i wysyła dane testowe bez znaczenia, korzystając z serwerów testu szybkości Cloudflare (`speed.cloudflare.com`): do 40 MB (Mały), 260 MB (Normalny) lub 650 MB (Długi). Cloudflare widzi Twój adres internetowy, jak każda otwierana strona; aplikacja nie dodaje niczego o Twoim urządzeniu. Nigdy nie odczytuje, nie przechowuje ani nie udostępnia Twojego adresu, dostawcy ani miejsca, w którym jesteś. **Zatrzymaj** kończy go od razu.
- **Kopia zapasowa do WebDAV / Nextcloud (opcjonalnie, wyłączona):** każda kopia trafia na adres, który wpisałeś, z twoją nazwą użytkownika i hasłem, tylko gdy Internet jest włączony.
- **Wyszukaj ↗:** otwiera `duckduckgo.com` lub stronę internetową producenta części w twojej przeglądarce, tylko gdy na to klikniesz.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który umożliwia przechodzenie między nimi. Oba to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego z nich.

To pełna lista adresów w kodzie. Nie ma konta, reklam, analityki ani serwera logów. Klucz AI, jeśli go dodasz, pozostaje na Twoim urządzeniu i jest wysyłany wyłącznie do usługi, do której należy (w przypadku Claude każda odpowiedź kosztuje kilka centów na Twoim własnym koncie Claude Console).

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno aplikacji, w jej własnym stylu. Okno polecenia pojawia się tylko w dwóch przypadkach, a okno w aplikacji najpierw o tym informuje, podając, co robi: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnięsz Sprawdź aktualizacje**: własne okno poleceń systemu Windows czeka na zamknięcie aplikacji, zastępuje starą wersję .exe nową, ponownie otwiera aplikację i zamyka się) oraz dla **Resetuj aplikację** / **Odinstaluj** w strefie zagrożenia (zakończy zadanie, gdy aplikacja się zamknie).

**Wymuszone zamknięcie** (oferowane, gdy otwierasz drugą kopię, podczas gdy jedna jest już otwarta): jeśli otwarta kopia działa jako administrator, a Windows odmawia jej zamknięcia, pojawi się okno powiadomienia informujące o tym i najpierw zadające pytanie. Dopiero po wybraniu **Tak** aplikacja uruchomi Windows PowerShell jeden raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetli własne pytanie) i zamknąć tę kopię; nie zostanie wykonane nic innego. **Nie** pozostawia wszystko bez zmian.

Pytanie **Wyjść …?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) zawiera pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno wyskakujące nie ma takiego pola; Strefa niebezpieczeństwa oraz wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/` dla Windows i Linux, `android/` dla Android).
- **Tworzone przez GitHub:** każda wersja jest generowana przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub; nic nie jest przesyłane ręcznie. Każda wersja zawiera nazwę commita i link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord wskazujący, który build utworzył każdy plik. Z użyciem [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera SHA-256 każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie ma adresu, na który wysyłałaby logi lub raporty.
- **Klucz podpisu Androida** należy wyłącznie do publicznych wydań aGolden; jego certyfikat nie wskazuje żadnej osoby (`CN=aGolden public edition`).
- **Zbuduj samodzielnie:** utwórz fork repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze:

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

## Usuwanie

> ⚠️ **Reset the app** i **Uninstall** nie można cofnąć: usuwają ustawienia, Twoje klucze, zapisane buildy, testy szybkości, zachowane skany oraz dziennik błędów. **Zapisane pliki pozostają**, chyba że zaznaczysz pole poniżej, tak samo jak kopie w Backup (`Backups` oraz wybrane przez Ciebie miejsca): usuń je samodzielnie, jeśli chcesz, by zniknęły.

**Z aplikacji:** Ustawienia → **Danger zone** (ciemnoczerwona, zwinięta, dopóki jej nie otworzysz). Naciśnij przycisk 3 razy, a następnie aplikacja
zapyta jeszcze raz i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Reset the app** opróżnia folder `Settings` i otwiera go ponownie.
- **Uninstall** usuwa foldery `Settings` i `bin`, skróty oraz start z systemem (Linux: przy logowaniu), a następnie informuje,
  gdzie znajduje się plik .exe (jest on usuwany tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane Raporty pozostają**, chyba że zaznaczysz **Also delete my saved files (N files, X MB)** (domyślnie niezaznaczone). Folder,
  który wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji jest usuwany tylko wtedy, gdy nie ma w nim niczego.

**Ręcznie:**

**Windows:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenSpecs.exe` z miejsca, w którym go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenSpecs`
(folder `Files` zawiera zapisane pliki: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Start with Windows*, najpierw go wyłącz.

**Linux:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenSpecs.AppImage`, a następnie `~/aGolden/aGoldenSpecs`. Jeśli włączyłeś *Start when I sign in*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym skrzynce kluczy pozostaje tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania kluczami w swoim środowisku graficznym.

**Android:** Ustawienia → Danger zone → **Uninstall** (z tym samym polem: gdy zaznaczone, Twoje zapisane pliki w
`Documents/aGoldenApps/aGoldenSpecs` są usuwane natychmiast, nawet jeśli następnie anulujesz własne odinstalowanie Androida), lub odinstaluj ją
jak każdą inną aplikację (przytrzymaj jej ikonę → Uninstall): jej ustawienia i klucze zostaną usunięte; pliki zapisane w
`Documents/aGoldenApps/aGoldenSpecs` pozostają.

## Uwagi

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 lub nowszy, Android TV / Google TV.
- Niektóre szczegóły zależą od tego, co zgłasza sprzęt (laptopy, maszyny wirtualne i telewizory zgłaszają mniej).
- Projekt hobbystyczny, dostarczany „jaki jest”, bez gwarancji.
- Znalazłeś błąd? [Otwórz zgłoszenie](../../issues/new/choose) (nie umieszczaj w nim danych osobowych). Problem bezpieczeństwa? Zobacz [SECURITY.md](.github/SECURITY.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każde wydanie zawiera również listę plików zmienionych od poprzedniego wydania, wraz z linkiem do porównania wiersz po wierszu.

## Licencja

[MIT](LICENSE).

## O aplikacji

Raport specyfikacji urządzenia, na którym działa (komputery z systemem Windows i Linux, telefony, tablety i telewizory z systemem Android), zapisany jako obraz i plik tekstowy. Bez konta, bez śledzenia.
