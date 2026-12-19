<!-- source-sha256: 05af193cb4327428872611c39d2f78653d6b1b92d0fbcb31272176a6cd3aefd3 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenSpecs

Raport ze specyfikacji urządzenia, na którym jest uruchamiany: komputery PC z systemami Windows i Linux, telefony i tablety z systemem Android oraz Android TV / Google TV.

Darmowy i otwartoźródłowy. Pliki do pobrania są budowane z kodu w tym repozytorium przez GitHub, a możesz to sam zweryfikować (patrz [Sprawdź to samodzielnie](#checking-it-yourself)).

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wersja francuska została napisana ręcznie; pozostałe zostały przetłumaczone za pomocą modeli AI
(lokalnego modelu oraz Claude dla nowych wierszy w wersji 2.0), a następnie zweryfikowane: niektóre wiersze mogą brzmieć nieco sztywno.
Witamy poprawki (otwórz problem).

Aplikacja otwiera się w języku urządzenia, jeśli go obsługuje, w przeciwnym razie w języku angielskim. **Ustawienia → Język** pozwala go zmienić w dowolnym momencie: to menu, które można zwijać, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Wszystkie teksty znajdują się bezpośrednio w aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane. Raport na ekranie, zarówno obrazki, jak i raport .txt, dostosowują się do języka (tytuły, etykiety i wartości; nazwy modeli pozostają bez zmian). Na Androidzie niektóre wartości składające się z kilku części mogą nadal wyświetlać się w języku angielskim.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="Ekran specyfikacji"></a><br><b>Ekran specyfikacji</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Edytor budowania"></a><br><b>Edytor budowania</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Bardzo szczegółowe (jasne)"></a><br><b>Bardzo szczegółowe (jasne)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Ustawienia"></a><br><b>Ustawienia</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Wygląd telefonu (AMOLED)"></a><br><b>Wygląd telefonu (AMOLED)</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają własne ekrany aplikacji z fikcyjnym komputerem i fikcyjnym telefonem (prawdziwe nazwy części, urządzenie nikogo): nic z nich nie zostało odczytane z prawdziwego komputera. Zdjęcie telefonu to ta sama strona w rozmiarze telefonu.</sub>

## Pierwsze uruchomienie

Przy pierwszym uruchomieniu (oraz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez wszystkie ustawienia. Nic się nie zmieni, jeśli tego nie zmienisz; **Keep everything and start** pozostawia wszystko bez zmian, a Ustawienia → Start setup → **Run the start setup again** wyświetla go ponownie. Na komputerze kroki to ikony na ścieżce u góry (kliknij dowolną, aby do niej przejść), każdy krok pokazuje, co zmieniłeś, z opcją **Undo**, a przyciski Back i Next pozostają widoczne. Na tablecie jest to jeden szybki ekran podsumowania, a na telefonie jedna grupa na ekran. **Ask before quitting** (Ustawienia, wyłączona) sprawia, że X i Quit najpierw pytają.

## Co robi

- **Ekran Specyfikacji:** Twoje urządzenie jako baner z jego głównymi komponentami i ogólną oceną; na szerokim oknie komputera również **Teraz** (jak zajęte są procesor, karta graficzna i pamięć oraz jak wypełniony jest dysk systemowy, odczytywane z tego PC co 3 sekundy, gdy ekran jest otwarty) oraz karta dla każdego głównego komponentu z jego oceną.
- **Cztery poziomy:** Minimalny, Ogólny, Szczegółowy i Bardzo szczegółowy.
- **Karta dla każdego komponentu:** system, procesor, grafika, pamięć, płyta główna, dyski, wyświetlacze, sieć, audio, bateria, kamery, system operacyjny…
- **Cztery dodatkowe zakładki (Windows i Linux):**
  - **Edytor konfiguracji:** Twoje komponenty po lewej stronie; wybierz jeden i wybierz inny z pełnej listy (wyszukiwanie, sortowanie, **Tylko to, co pasuje**), aby zobaczyć, jaką ocenę dla gier, pracy i codziennego użytku uzyskałaby edytowana konfiguracja PC, sprawdzenia **Przed zakupem** (gniazdo i płyta, rodzaj pamięci, zasilacz, długość karty w stosunku do obudowy, procesor, który mógłby ograniczać wydajność karty) oraz szacowana liczba klatek na sekundę (fps) dla 12 gier. Windows nie może odczytać zasilacza, obudowy ani chłodzenia, więc wpisujesz je raz. **Zapisz jako konfigurację**, **Pobierz kod udostępniania**, **Porównaj z moim PC**, **Resetuj do mojego PC**.
  - **Porównanie:** Twoje zapisane konfiguracje (zmiana nazwy, usuwanie) i kody udostępniania. Kod (np. `AGS1-0400-800N-…`) zawiera tylko komponenty: bez nazw i bez numerów seryjnych. Obie oceny obok siebie, komponent po komponencie i według zastosowania.
  - **Ranking:** gdzie Twój PC plasuje się wśród 5 000 typowych PC, z wyszukiwaniem i filtrami, Twój najsłabszy komponent i gdzie zamiana go by Cię umieściła. Typowe PC są tworzone na podstawie tego, jak powszechny jest każdy komponent (udziały z Steam Hardware Survey, przechowywane wewnątrz aplikacji): to nie są PC prawdziwych ludzi.
  - **Sprawdzenia:** ostrzeżenia (dyski napełniające się, stan dysków, pamięć poniżej jej nominalnej prędkości lub pojedyncza kość, stary BIOS, dyski twarde, zużycie baterii), **Co jeszcze może przyjąć** (sloty pamięci, dyski, ekrany, USB, zasilanie), **Zmieniło się od** wcześniejszego skanu (zachowywany jest jeden skan dziennie, najnowsze 30) i **Czy może uruchomić tę grę?** (zobacz *Co wysyła przez internet*).
  - Oceny pochodzą z listy komponentów wewnątrz aplikacji (`web/parts.js`); **Pobierz ponownie** pobiera najnowszą kopię tego pliku z tego repozytorium.
- **Zapisz jako JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) lub `~/aGolden/aGoldenSpecs/Files` (Linux), lub folder, który wybierzesz (zobacz *Gdzie to przechowuje*); `Documents/aGoldenApps/aGoldenSpecs` na Androidzie: obrazek całego sprzętu i ta sama lista jako tekst.
- **Szybki obrazek podsumowania:** jeden obrazek do udostępnienia. Na szerokim oknie znajduje się obok raportu, dokładnie tak, jak zostanie zapisany, z przyciskami **Zapisz obrazek** i **Kopiuj obrazek** (kopiuje go do schowka, tylko gdy go naciśniesz). Nad nim cztery poziomy to cztery małe obrazki: naciśnij jeden, aby wybrać poziom. Na wąskim oknie przycisk **Szybki obrazek podsumowania** go zapisuje. Podąża za wybranym poziomem i zawiera to, co zawiera raport na tym poziomie: Minimalny pokazuje sześć głównych komponentów z każdą pozycją tylko pod nazwą; inne poziomy pokazują każdy komponent i każdą pozycję (każdy dysk, każdy ekran) z jego własnymi danymi. Nic nie jest cięte ani sumowane, więc obrazek rośnie wraz z poziomem. Poziom jest zapisany na dole obrazka.
- **Bezpieczne do udostępnienia:** nazwa, którą nadałeś urządzeniu (na przykład „PC Alexa”) i nazwy urządzeń Bluetooth są pomijane na stronie, w zapisanych plikach, ich nazwach plików i obrazku podsumowania; zamiast tego wyświetlane są producent i model. Pozostają ukryte, aż naciśniesz **Pokaż informacje osobiste** na ekranie Specyfikacji lub włączysz **Ustawienia → Prywatność → Pokaż informacje osobiste (nazwy urządzenia, użytkownika i Bluetooth)**, domyślnie wyłączone.
- **Dodaj link „Wykonano z” (opcjonalnie, wyłączone):** pole wyboru na ekranie Specyfikacji. Gdy zaznaczone, zapisany obrazek i tekst kończą się linkiem do tego repozytorium; gdy niezaznaczone, podają nazwę aplikacji i jej wersję, ale nie zawierają linku.
- **Wyszukaj ↗:** obok każdego komponentu: wyszukiwanie dla niego (na własnej stronie internetowej producenta, gdy producent jest znany), w Twojej przeglądarce.
- **✨ Wyjaśnij (opcjonalnie, AI domyślnie Wyłączone):** w czym urządzenie jest dobre i słabe oraz co najpierw ulepszyć, od wybranego przez Ciebie AI.
- **Internet domyślnie wyłączony.** Ustawienia → AI/Internet → **Internet** jest wyłączone przy pierwszym otwarciu aplikacji: **Pobierz ponownie** jest niewidoczne, a **Czy może uruchomić tę grę?** wyświetla *Internet jest wyłączony w tej aplikacji*, aż go włączysz. Wyłączenie go ponownie najpierw wymienia wszystko, co zostaje zatrzymane. Nie zatrzymywane przez to: *Sprawdź aktualizacje* (własne przełączniki pod Aktualizacjami).
- **AI domyślnie Wyłączone.** Ustawienia → AI/Internet → **Kto odpowiada ✨** zaczyna się od **Wyłączone**: przycisk ✨ jest niewidoczny i nic nigdy nie jest wysyłane do AI. Opcje: **Claude** (własny klucz API Claude), **OpenRouter** (własny klucz OpenRouter; modele darmowe lub płatne), **Inna usługa** (dowolny adres i klucz zgodne z OpenAI, które wpiszesz) i **Na tym PC (Ollama)** (model na tym komputerze: nic z niego nie wychodzi). Gdy Internet jest wyłączony, tylko Ollama może odpowiadać.
- **Kopia zapasowa (opcjonalnie, wyłączone, Windows i Linux):** ikona zapisu obok Ustawień. Kopia ustawień aplikacji (Twoje klucze tylko w kopii zablokowanej hasłem) trafia do miejsc, które wybierzesz: **folder** (działają też foldery OneDrive, Google Drive lub Dropbox), **klucz USB** (kopiowany, gdy jest podłączony) lub **WebDAV / Nextcloud** (adres, który wpiszesz; tylko gdy Internet jest włączony). **Przy każdej zmianie**, **Raz dziennie** lub **Tylko gdy naciśnę**; ostatnie 10 kopii jest przechowywanych w każdym miejscu, a każda kopia jest również przechowywana w `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Zablokuj hasłem**: kopia jest szyfrowana (AES-256-GCM, z kluczem wygenerowanym z Twojego hasła przez scrypt); hasła nie można odzyskać. **Porównaj** pokazuje, co zmieni kopia, a **Przywróć** ją przywraca (najpierw tworzona jest kopia obecnego stanu). Każda kopia oznacza urządzenie wygenerowaną etykietą (np. *PC 4F2A*), nigdy nazwą Twojego PC.
- **Ustawienia → Dzienniki (Windows i Linux):** aplikacja przechowuje krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB, zachowywany jeden starszy plik; Reset go czyści). Nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z wcześniej usuniętymi szczegółami osobistymi (Twoja nazwa użytkownika, nazwa tego komputera, Twój folder domowy, adresy e-mail i internetowe, klucze) i wyświetla ją przed zapisaniem.
- **Ustawienia na szerokim oknie:** każda grupa to karta, w 2 lub 3 kolumnach, z jednym wyszukiwarką u góry (znajduje też podobne dopasowania), a Aktualizacje i Strefa niebezpieczna na dole. **Gdzie jest aplikacja** pokazuje .exe (AppImage) z **Pokaż** i **Przenieś…**.
- **Ekrany dotykowe:** przesuwaj w lewo lub w prawo, aby zmieniać zakładki. Podgląd obrazka otwiera się większy, gdy go naciśniesz.
- **Brak numerów seryjnych, brak adresów MAC, brak adresów IP, brak nazw Wi-Fi:** nigdy nie są zbierane. Adapter sieciowy, którego prędkości Windows nie raportuje, wyświetla **Nieznany** zamiast wymyślonej liczby.
- **Zapisz raport samodzielnie (opcjonalnie, wyłączone):** zapisuje nowy raport, gdy coś się zmieniło. Wyłączone: raporty są zapisywane tylko, gdy naciśniesz Zapisz.
- **Aktualizacje:** *Sprawdź aktualizacje* (u góry i w Ustawienia → Aktualizacje; Android: pociągnij w dół) otwiera ekran z każdym krokiem; instalowane tylko, gdy naciśniesz Aktualizuj. *Sprawdź aktualizacje przy otwarciu aplikacji* jest opcjonalne. *Instaluj od razu, gdy naciśnę Sprawdź aktualizacje* (Ustawienia → Aktualizacje, wyłączone) instaluje wersję, którą znajdzie sprawdzenie, które rozpocząłeś.
- **Twój wygląd:** motywy Jasny, Ciemny i AMOLED, rozmiar tekstu, opcje zasobnika i *Uruchamiaj z Windowsem* (Linux: *Uruchamiaj przy logowaniu*), wszystko domyślnie wyłączone. Na Linuxie ikona zasobnika wymaga wsparcia AppIndicator (w GNOME rozszerzenie).

**Wszystko jest początkowo wyłączone.** Każdy przełącznik w Ustawieniach jest wyłączony przy pierwszym otwarciu (także Internet oraz AI ustawione na Off), a aplikacja nie łączy się z internetem, dopóki nie włączysz Internetu i nie naciśniesz czegoś (albo nie naciśniesz *Check for updates*). Motyw podąża za ustawieniem jasnego / ciemnego trybu Twojego urządzenia, dopóki nie wybierzesz własnego.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenSpecs.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Uruchom go. Nie ma nic do instalacji.
3. Plik nie jest podpisany cyfrowo (to kosztuje co roku), więc Windows może wyświetlić komunikat *„Windows chronił Twój komputer"*: kliknij **Więcej informacji → Uruchom mimo to**. Aby mieć pewność, że plik został naprawdę zbudowany z tego kodu, zobacz [Sprawdzenie samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenSpecs.AppImage`** z [najnowszego wydania](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Uprawnij do uruchomienia: kliknij prawym przyciskiem myszy → Właściwości → *Zezwól na wykonywanie pliku jako programu*, lub `chmod +x aGoldenSpecs.AppImage`.
3. Otwórz go. Nie wymaga instalacji ani uprawnień administratora. Jeśli się nie otworzy, uruchom go z terminala, aby zobaczyć powód; niektóre systemy wymagają FUSE 2 dla plików AppImage (Ubuntu 24.04 lub nowszy: `sudo apt install libfuse2t64`).

### Android 10 lub nowszy (telefony, tablety, telewizory)
1. Pobierz **`aGoldenSpecs.apk`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) na swój telefon.
2. Otwórz plik i zezwól przeglądarce na instalowanie aplikacji, gdy Android o to poprosi.
3. Zainstaluj. Aktualizacje pochodzą wyłącznie z tego repozytorium.

Albo zainstaluj ją z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), która instaluje i aktualizuje każdą aplikację aGolden.

Pliki .exe i AppImage działają z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: to, co aplikacja przechowuje, znajduje się w
jej własnym folderze (patrz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim własnym koncie Windows, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (jej ustawienia, pozycja okna, Twoje klucze, jeśli je dodasz, Twoje zapisane buildy i wprowadzone przez Ciebie części, jeden skan dziennie dla Checks (najnowsze 30, tylko części), sprawdzone przez Ciebie gry oraz lista części, jeśli naciśniesz *Fetch again*, oraz `logs` z jej własnymi błędami), `Files` (zapisywane raporty, chyba że wybierzesz inny folder), `Backups` (tylko jeśli używasz Backup) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem zgodności z
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym komputerze ma własny.
- **Linux:** to samo, w `~/aGolden/aGoldenSpecs`.
- **Android:** ustawienia i klucze pozostają wewnątrz aplikacji; zapisywane pliki trafiają do `Documents/aGoldenApps/aGoldenSpecs` (starsze foldery są tam przenoszone jednorazowo; plik, którego Android nie pozwala przenieść, pozostaje w miejscu, w którym się znajduje).
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przenosi się sam.
- **Przechodzenie z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przenosi się samo).
- **Klucze i hasła (Twoje klucze AI oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną konta Windows (DPAPI), na Linux w
  systemowym skrzynce kluczy (bez skrzynki kluczy: tylko podczas działania aplikacji, więc wprowadzisz je ponownie przy następnym uruchomieniu), na Android w Android Keystore.
  Jeden, który wcześniejsza wersja przechowywała w postaci zwykłego tekstu, jest szyfrowany przy pierwszym odczycie.

**Ustawienia → Gdzie są zapisywane pliki → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Gdy to zmienisz, aplikacja zapyta, czy przenieść to, co już jest zapisane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje, a jeśli nie ma niczego własnego, nie zadaje się pytania. Ustawienia → **Folder tej aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Czego dotyka na Twoim komputerze

### Windows
| | |
|---|---|
| **Odczyty** | Informacje o sprzęcie i systemie Windows, za pośrednictwem biblioteki `systeminformation` o otwartym kodzie źródłowym (która pyta sam system Windows, na przykład za pomocą WMI). Nic nie jest zmieniane. Podczas gdy ekran Specyfikacji wyświetla **Teraz**, obciążenie procesora, pamięci i dysku systemowego jest odczytywane co 3 sekundy. |
| **Uruchamia** | Wyłącznie dla wskaźnika grafiki w sekcji **Teraz** i tylko jeśli karta NVIDIA jest obecna: `nvidia-smi` (własne narzędzie NVIDIA, instalowane wraz z jego sterownikiem) co 3 sekundy, podczas gdy ten ekran jest otwarty, aby odczytać, jak zajęta jest karta. Bez okna, nic nie jest zmieniane; bez niego wskaźnik informuje, że wartość jest nieznana. |
| **Uwagi od aGoldenHub** | Podczas działania aplikacji, dwukrotnie na sekundę sprawdza dwa małe pliki notatek w swoim własnym folderze `Settings`: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz jej **Wymuś zamknięcie** (otwarta kopia zamyka się wtedy w normalny sposób), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, podczas gdy jest już otwarta (przychodzi na wierzch). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane do sieci. |
| **Zapisy** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (raporty, które zapisujesz) i `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (ustawienia, pozycja okna, twoje klucze, jeśli dodasz jakieś, zaszyfrowane, zapisane buildy, wpisane fragmenty, jedno skanowanie dziennie dla Kontroli, sprawdzone gry). Tylko przy włączonym Backup: jego kopie w `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` oraz w folderze lub na kluczu USB, który wybierzesz. |
| **Zmiany w Windows** | Tylko jeśli włączysz *Uruchamiaj z Windows*: jeden wpis na liście uruchamiania użytkownika (Menedżer zadań → Aplikacje uruchamiane), usuwany, gdy to wyłączysz. |
| **Uprawnienia administratora** | Nigdy nie są wymagane. |

### Linux
| | |
|---|---|
| **Odczyty** | Informacje o sprzęcie i systemie, za pośrednictwem biblioteki open-source `systeminformation` (która odczytuje własne pliki i narzędzia Linuksa, takie jak `/proc`, `/sys` i `lsblk`). Nic nie jest zmieniane. Niektóre szczegóły (moduły pamięci, płyta główna i BIOS) są odczytywalne wyłącznie przez administratora systemu, więc mogą być brakujące; aplikacja nigdy nie prosi o uprawnienia administratora. **Obecnie** odczytuje obciążenie co 3 sekundy podczas wyświetlania oraz uruchamia `nvidia-smi` dla wskaźnika grafiki, jeśli karta NVIDIA go obsługuje (tak jak na Windows). |
| **Zapisy** | `~/aGolden/aGoldenSpecs/Settings` (ustawienia, pozycja okna, Twoje klucze, jeśli je dodasz, zaszyfrowane, zapisane konfiguracje, wpisane części, jedno skanowanie dziennie dla Checks, sprawdzone gry) oraz `~/aGolden/aGoldenSpecs/Files` (zapisywane raporty). Tylko przy włączonym Backup: jego kopie w `~/aGolden/aGoldenSpecs/Backups` oraz w wybranym przez Ciebie folderze lub na kluczu USB. Podczas instalacji wybranej aktualizacji: nowy `.AppImage` jest pobierany obok tego, który uruchamiasz, i nadpisuje go. |
| **Zmiany w Twoim systemie** | Tylko jeśli włączysz *Uruchamiaj przy logowaniu*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu tej opcji. |
| **Uprawnienia administratora** | Nigdy nie są wymagane. |

### Android
| | |
|---|---|
| **Odczyty** | Informacje sprzętowe i systemowe Androida. |
| **Zapisy** | `Documents/aGoldenApps/aGoldenSpecs` (zapisywane raporty) oraz własne prywatne magazynowanie. |
| **Uprawnienia** | Internet; stan Wi-Fi (szczegóły adaptera Wi-Fi); instalowanie własnych aktualizacji (Android o to pyta). |
| **Root (opcjonalnie)** | Tylko jeśli na to pozwolisz: dodaje szczegóły, które Android pokazuje wyłącznie użytkownikom z prawami roota (np. rozmiary partycji pamięci), odczytywane za pomocą `cat` / `blockdev`. Nic nie jest zmieniane. |

## Co wysyła przez internet

**Samo z siebie:** nic. **Internet** (Ustawienia → AI/Internet) jest domyślnie wyłączony: dopóki go nie włączysz, funkcje *Pobierz ponownie*, *Czy może uruchomić tę grę?*, kopie zapasowe WebDAV oraz opcje online AI nie łączą się z internetem. Aktualizacje mają własne przełączniki: aplikacja sprawdza aktualizacje tylko wtedy, gdy naciśniesz *Sprawdź aktualizacje* (Windows i Linux; lub pociągniesz w dół na Androidzie), lub za każdym razem przy uruchomieniu, jeśli włączysz *Sprawdzaj aktualizacje przy uruchamianiu aplikacji*. Nigdy nie instaluje ich samodzielnie: naciśniesz Aktualizuj, chyba że włączysz *Instaluj od razu, gdy naciśniesz Sprawdź aktualizacje* (wtedy sprawdzenie, które uruchomisz, zainstaluje to, co znajdzie).

- **Na Windows,** wbudowany korektor pisowni jest wyłączony, więc przy uruchamianiu aplikacji nie pobiera się słownika ortograficznego.

Wszystko inne dzieje się tylko wtedy, gdy używasz danej funkcji:

- **Sprawdzanie aktualizacji:** Windows i Linux pytają `github.com`: o adres „najnowszej wersji” tego repozytorium (czyli najnowszej wersji) oraz o zwykły link do pobrania pliku, gdy naciśniesz Aktualizuj. Android pyta `api.github.com` o najnowszą wersję tego repozytorium. Na Windows i Linux GitHub nie zalicza żadnego z tych zapytań do limitu godzinowego; jeśli kiedykolwiek zwróci „za dużo”, aplikacja poda ci czas, po którym możesz spróbować ponownie.
- **✨ Wyjaśnij (opcjonalnie, AI domyślnie Wyłączone):** raport jako tekst (bez numerów seryjnych ani adresów MAC) do wybranego przez ciebie AI: `api.anthropic.com` (Claude, twój klucz), `openrouter.ai` (OpenRouter, twój klucz), adres, który wpisałeś (Inna usługa, twój klucz) lub `127.0.0.1:11434` (Ollama na tym komputerze: nic z niego nie wychodzi).
- **Pobierz ponownie (Edytor zestawów, Porównanie, Ranking; Internet włączony):** pobiera najnowszy wykaz części, `web/parts.js` z tego repozytorium, z `raw.githubusercontent.com`. Nic o twoim PC nie jest wysyłane.
- **Czy może uruchomić tę grę? (Sprawdzenia; Internet włączony):** gdy naciśniesz **Sprawdź**, nazwa, którą wpisałeś, trafia do wyszukiwania w sklepie Steam (`store.steampowered.com`), a następnie wymagania tej gry są odczytywane ze szczegółów gry w sklepie. Nic o twoim PC nie jest wysyłane: porównanie jest wykonywane w aplikacji.
- **Kopia zapasowa do WebDAV / Nextcloud (opcjonalnie, wyłączona):** każda kopia trafia na adres, który wpisałeś, z twoją nazwą użytkownika i hasłem, tylko gdy Internet jest włączony.
- **Wyszukaj ↗:** otwiera `duckduckgo.com` lub stronę internetową producenta części w twojej przeglądarce, tylko gdy w nią klikniesz.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który umożliwia przełączanie się między nimi. Oba elementy to
  zwykłe linki: nic nie jest pobierane ani wysyłane, dopóki nie klikniesz jednego z nich.

To pełna lista adresów w kodzie. Nie ma konta, reklam, analityki ani serwera logów. Klucz AI, jeśli go dodasz, pozostaje na Twoim urządzeniu i jest wysyłany wyłącznie do usługi, do której należy (w przypadku Claude każda odpowiedź kosztuje kilka centów na Twoim własnym koncie Claude Console).

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno wyskakujące aplikacji, w jej własnym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące wewnątrz aplikacji najpierw o tym informuje, podając, co ono robi: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnięczę Sprawdź aktualizacje**: własny wiersz poleceń systemu Windows czeka na zamknięcie aplikacji, zastępuje starą wersję .exe nową, ponownie otwiera aplikację i zamyka się) oraz dla **Resetuj aplikację** / **Odinstaluj** w strefie zagrożenia (zakończa zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane, gdy otwierasz drugi egzemplarz, podczas gdy jeden jest już otwarty): jeśli otwarty egzemplarz działa jako administrator, a system Windows odmawia jego zamknięcia, okno wyskakujące o tym informuje i najpierw pyta. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić system Windows o uprawnienia administratora (system Windows wyświetla własne pytanie) i zamknąć ten egzemplarz; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Wyjść …?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) ma pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno wyskakujące nie ma takiego pola; strefa zagrożenia oraz wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/` dla Windows i Linux, `android/` dla Androida).
- **Tworzone przez GitHub:** każda wersja jest generowana przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHuba; nic nie jest przesyłane ręcznie. Każda wersja zawiera nazwę commita i link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord wskazujący, który build utworzył każdy plik. Z użyciem [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```

- **SHA-256 and VirusTotal:** każda wersja zawiera listę sum kontrolnych SHA-256 dla każdego pliku oraz link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie posiada adresu, na który wysyłałaby dzienniki lub raporty.
- **Klucz podpisu Android** należy wyłącznie do publicznych edycji aGolden; jego certyfikat nie wskazuje żadnej osoby (`CN=aGolden public edition`).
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

> ⚠️ **Resetowanie aplikacji** i **Odinstalowanie** są nieodwracalne: usuwają jej ustawienia, Twoje klucze, zapisane buildy, zachowane skany oraz dziennik błędów. **Zapisane przez Ciebie pliki pozostają**, chyba że zaznaczysz pole wyboru poniżej, podobnie jak kopie w Backupie (`Backups` oraz wybrane przez Ciebie lokalizacje): usuń je samodzielnie, jeśli chcesz, by zniknęły.

**Z aplikacji:** Ustawienia → **Strefa niebezpieczna** (ciemnoczerwona, zwinięta, aż ją rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
poprosi Cię jeszcze raz o potwierdzenie i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Resetowanie aplikacji** opróżnia jej folder `Settings` i otwiera go ponownie.
- **Odinstalowanie** usuwa jej foldery `Settings` i `bin`, jej skróty oraz uruchamianie przy starcie systemu (Linux: przy logowaniu), a następnie informuje Cię,
  gdzie znajduje się plik .exe (jest on usuwany tylko wtedy, gdy znajduje się wewnątrz folderu aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane raporty pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie niezaznaczone). Folder,
  który wybrałeś samodzielnie, zawsze pozostaje. Folder aplikacji jest usuwany tylko wtedy, gdy nie ma w nim niczego innego.

**Ręcznie:**

**Windows:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenSpecs.exe` w miejscu, gdzie go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenSpecs`
(jego folder `Files` zawiera Twoje zapisane dane: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchamiaj z Windows*, najpierw go wyłącz.

**Linux:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenSpecs.AppImage`, a następnie `~/aGolden/aGoldenSpecs`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
najpierw go wyłącz (lub usuń jego plik w `~/.config/autostart`). Klucz przechowywany w systemowym schowku kluczy pozostaje tam, dopóki nie usuniesz
go za pomocą aplikacji do zarządzania schowkiem kluczy w swoim środowisku graficznym.

**Android:** Ustawienia → Strefa niebezpieczna → **Odinstalowanie** (z tym samym polem wyboru: gdy zaznaczone, Twoje zapisane pliki w
`Documents/aGoldenApps/aGoldenSpecs` są usuwane natychmiast, nawet jeśli następnie anulujesz własne odinstalowanie Androida), lub odinstaluj ją
jak każdą inną aplikację (przytrzymaj jej ikonę → Odinstaluj): jej ustawienia i klucze zostaną usunięte razem z nią; pliki, które zapisałeś w
`Documents/aGoldenApps/aGoldenSpecs`, pozostaną.

## Uwagi

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 lub nowszy, Android TV / Google TV.
- Niektóre szczegóły zależą od tego, co zgłasza sprzęt (laptopy, maszyny wirtualne i telewizory zgłaszają mniej).
- Projekt hobbystyczny, dostarczany „jaki jest”, bez gwarancji.
- Znalazłeś błąd? [Otwórz problem](../../issues/new/choose) (nie umieszczaj w nim danych osobowych). Problem bezpieczeństwa? Zobacz [SECURITY.md](.github/SECURITY.md).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każde wydanie zawiera również listę plików zmienionych od poprzedniego wydania, wraz z linkiem do porównania wiersz po wierszu.

## Licencja

[MIT](LICENSE).

## O aplikacji

Raport specyfikacji urządzenia, na którym działa (komputery z systemami Windows i Linux, telefony, tablety i telewizory z Androidem), zapisywany jako obraz i plik tekstowy. Bez konta, bez śledzenia.
