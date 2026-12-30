<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenSpecs" width="100%"></p>

# aGoldenSpecs

A spec report of whatever device it runs on: Windows and Linux PCs, Android phones and tablets, and Android TV / Google TV.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. French is written by hand; the others were translated with AI
models (a local one, and Claude for the lines new since 2.0) and then checked: a few lines may read a little stiffly.
Corrections welcome (open an issue).

The app opens in your device's language when it has it, in English otherwise. **Settings → Language** changes it any
time: a menu you can fold, with a search box, each language written in its own name. Every text is in the app itself
(`web/lang/`): nothing is translated online and nothing is downloaded. The report on screen, both pictures and the .txt report follow the language (titles, labels and values; model names stay as they are). On Android, a few values made of several parts can still show in English.

## Special thanks

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="The Specs screen"></a><br><b>The Specs screen</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-build-dark.png"><img src="docs/screenshots/specs-build-dark.png" width="420" alt="Build editor"></a><br><b>Build editor</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Highly detailed (light)"></a><br><b>Highly detailed (light)</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Settings"></a><br><b>Settings</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-speed-dark.png"><img src="docs/screenshots/specs-speed-dark.png" width="420" alt="Speed test"></a><br><b>Speed test</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="Phone look (AMOLED)"></a><br><b>Phone look (AMOLED)</b></td></tr>
</table>

<sub>The screenshots show the app's own screens with a made-up PC and a made-up phone (real part names, nobody's device): nothing in them was read from a real computer. The phone picture is the same page at phone size.</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting. Nothing changes unless you change it; **Keep everything and start** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. On a computer, the steps are icons on a path across the top (click any one to jump to it), each step shows what you changed with **Undo**, and Back and Next stay in view. On a tablet it is one quick-review screen, on a phone one group per screen. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## What it does

- **The Specs screen:** your device as a banner with its main parts and an overall score; on a wide computer window also **Right now** (how busy the processor, graphics card and memory are and how full the system drive is, read from this PC every 3 seconds while the screen is open) and a card per main part with its score.
- **Four levels:** Minimal, General, Detailed and Highly detailed.
- **A card per part:** system, processor, graphics, memory, motherboard, drives, displays, network, audio, battery, cameras, operating system…
- **Four more tabs (Windows and Linux):**
  - **Build editor:** your parts on the left; pick one and choose another from the full list (search, sort, **Only what fits**) to see what the edited PC would score for games, work and everyday use, the **Before you buy** checks (socket and board, kind of memory, power supply, the card's length against your case, a processor that would hold the card back) and an fps estimate for 12 games. Windows can't read the power supply, case or cooler, so you type them once. **Save as a build**, **Get its share code**, **Compare with my PC**, **Reset to my PC**. Processors, graphics and memory have a choice **Desktop parts**, **Laptop parts** or **Desktop and laptop**: laptop chips (Laptop GPU, Max-Q and M models) and laptop memory (SODIMM) are in the list too, marked as laptop only.
  - **Compare:** your saved builds (rename, remove) and share codes. A code (like `AGS1-0400-800N-…`) holds only the parts: no names and no serial numbers. Both scores side by side, part by part and by use.
  - **Ranking:** where your PC stands among 5,000 typical PCs, with search and filters, your weakest part and where a swap would put you. The typical PCs are made up from how common each part is (Steam Hardware Survey shares, kept inside the app): they are not real people's PCs.
  - **Checks:** warnings (drives getting full, drive health, memory below its rated speed or a single stick, an old BIOS, hard disks, battery wear), **What it can still take** (memory slots, drives, screens, USB, power), **Changed since** an earlier scan (one scan a day is kept, the newest 30) and **Can it run this game?** (see *What it sends over the internet*).
  - The scores come from a parts list inside the app (`web/parts.js`); **Fetch again** gets the newest copy of that file from this repository.
- **Speed test (its own tab, on phones and tablets too):** ping, download and upload of this connection, what it's good for (video calls, 4K films, online games, how long a 100 GB game takes), your earlier tests as a list or a chart, and a picture or a text to share. It runs only when you press **Start test** and needs Internet on (off at first); while it's off, the button opens that setting instead.
- **Save as JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) or `~/aGolden/aGoldenSpecs/Files` (Linux), or the folder you pick (see *Where it keeps things*); `Documents/aGoldenApps/aGoldenSpecs` on Android: a picture of all the hardware and the same list as text.
- **Quick summary picture:** one image to share. On a wide window it sits beside the report, exactly as it will be saved, with **Save picture** and **Copy picture** (copies it to the clipboard, only when you press it). Above it the four levels are four small pictures: press one to pick the level. On a narrow window the **Quick summary picture** button saves it. It follows the level you pick and holds what the report holds at that level: Minimal shows the six main parts with every item by name only; the other levels show every part and every item (each drive, each screen) with its own facts. Nothing is cut or summed up, so the picture grows with the level. The level is written at the bottom of the picture.
- **Safe to share:** the device's own name (for example "Alex's PC") is never shown or saved: the maker and model are shown instead. The names of Bluetooth devices are left out of the page, the saved files, their file names and the summary picture until you press **Show personal info** on the Specs screen or turn on **Settings → Privacy → Show personal info (Bluetooth device names)**, off at first.
- **Add a "Made with" link (optional, off):** a tick box on the Specs screen. Ticked, the saved picture and text end with a link to this repository; unticked, they name the app and its version but carry no link.
- **Search ↗:** next to each part: a search for it (on its maker's own website when the maker is known), in your browser.
- **✨ Explain it (optional, AI starts at Off):** what the device is good and weak at, and what to upgrade first, from the AI you pick.
- **Internet starts off.** Settings → AI/Internet → **Internet** is off the first time you open the app: **Fetch again** is out of sight and **Can it run this game?** says *Internet is off in this app* until you turn it on. Turning it off again first lists everything it stops. Not stopped by it: *Check for updates* (its own switches under Updates).
- **AI starts at Off.** Settings → AI/Internet → **Who answers ✨** starts at **Off**: the ✨ button is out of sight and nothing is ever sent to an AI. The choices: **Claude** (your own Claude API key), **OpenRouter** (your own OpenRouter key; free or paid models), **Other service** (any OpenAI-compatible address and key you type) and **On this PC (Ollama)** (a model on this computer: nothing leaves it). With Internet off, only Ollama can answer.
- **Backup (optional, off, Windows, Linux and Android):** the save icon next to Settings. A copy of the app's settings (your keys only in a copy locked with a password) goes to the places you pick: **a folder** (OneDrive, Google Drive or Dropbox folders work too), **a USB key** (copied when it's plugged in) or **WebDAV / Nextcloud** (an address you type; only while Internet is on). **Each change**, **Once a day** or **Only when I press**; the last 10 copies are kept in each place, and every copy is also kept in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups`. **Lock with a password**: the copy is encrypted (AES-256-GCM, with a key made from your password by scrypt); the password can't be recovered. **Compare** shows what a copy would change and **Bring back** restores it (a copy of how things are now is made first). Each copy names the device with a made-up label (like *PC 4F2A*), never your PC's name.
- **Settings → Logs (Windows and Linux):** the app keeps a short list of its own errors on this computer only (`Settings\logs\errors.txt`, at most 512 KB, one older file kept; Reset empties it). Nothing is sent. **Export my logs** saves a copy with personal details taken out first (your user name, this computer's name, your home folder, e-mail and internet addresses, keys) and shows it before you save it.
- **Settings on a wide window:** every group is a card, in 2 or 3 columns, with one search on top (it also finds near matches), and Updates and the Danger zone across the bottom. **Where the app is** shows the .exe (AppImage) with **Show** and **Move…**.
- **Touch screens:** swipe left or right to change tabs. A picture preview opens bigger when you press it.
- **No serial numbers, no MAC addresses, no IP addresses, no Wi-Fi names:** they're never collected. A network adapter whose speed Windows doesn't report shows **Unknown** instead of a made-up number.
- **Save a report by itself (optional, off):** saves a new report when something changed. Off: reports are saved only when you press Save.
- **Updates:** *Check for updates* (at the top and in Settings → Updates; Android: pull down) opens a screen with each step; installed only when you press Update. *Check for updates when the app opens* is optional. *Install right away when I press Check for updates* (Settings → Updates, off) installs a version that a check you started finds.
- **Your look:** Light, Dark and AMOLED themes, text size, motion, tray options and *Start with Windows* (Linux: *Start when I sign in*), all off. On Linux the tray icon needs AppIndicator support (on GNOME, an extension).

**Everything starts off.** Every switch in Settings is off the first time you open it (Internet too, and AI at Off), and the app doesn't go online until you turn Internet on and press something (or press *Check for updates*). The theme follows your device's light / dark setting until you pick one.

## Download and run

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenSpecs.exe`** from the [latest release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Run it. Nothing to install.
3. The file isn't code-signed (that costs money every year), so Windows may say *"Windows protected your PC"*: click **More info → Run anyway**. To be sure the file is really built from this code, see [Checking it yourself](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenSpecs.AppImage`** from the [latest release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest).
2. Make it runnable: right-click → Properties → *Allow executing file as program*, or `chmod +x aGoldenSpecs.AppImage`.
3. Open it. Nothing to install, no administrator rights. If it doesn't open, start it from a terminal to see why; some systems need FUSE 2 for AppImages (Ubuntu 24.04 or newer: `sudo apt install libfuse2t64`).

### Android 10 or newer (phones, tablets, TVs)
1. Download **`aGoldenSpecs.apk`** from the [latest release](https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest) on your phone.
2. Open it and allow your browser to install apps when Android asks.
3. Install. Updates come from this repo only.

Or install it from [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), which installs and updates every aGolden app.

The .exe and the AppImage run from any folder you put them in, and you can move them any time: what the app keeps is in
its own folder (see [Where it keeps things](#where-it-keeps-things)), never next to it.

## Where it keeps things

- **Windows:** everything the app keeps is in one folder of your own Windows account, `C:\Users\<you>\aGolden\aGoldenSpecs`:
  `Settings` (its settings, window position, your keys if you add any, your saved builds and the parts you typed in, one scan a day for Checks (the newest 30, parts only), the games you checked, your speed tests (the newest 100), and the parts list if you press *Fetch again*, and `logs` with its own errors), `Files` (the reports you save, unless you pick another folder), `Backups` (only if you use Backup) and, if the app needs a helper program, `bin` (checked against its
  SHA-256 before every start; nothing is run from a temporary folder). Only your account can open it, so each account
  on a shared PC has its own.
- **Linux:** the same, in `~/aGolden/aGoldenSpecs`.
- **Android:** settings and keys stay inside the app; files you save go to `Documents/aGoldenApps/aGoldenSpecs` (older folders are moved there once; a file Android won't let it move stays where it is).
- **The .exe (or AppImage) can sit in any folder** and you can move it any time: nothing depends on where it is. It never
  moves by itself.
- **Coming from an earlier version:** its settings are moved here once from `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`);
  the old folder is removed only after the copy is checked. A files folder an earlier version used that still holds
  files keeps being used (nothing moves by itself).
- **Keys and passwords (your AI keys, and the WebDAV and Backup passwords) are kept encrypted:** on Windows with Windows' own protection for your account (DPAPI), on Linux in the
  system keyring (without a keyring: only while the app runs, so you enter it again next time), on Android in the Android Keystore.
  One an earlier version kept in plain text is encrypted the first time it's read.

**Settings → Where files are saved → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it touches on your PC

### Windows
| | |
|---|---|
| **Reads** | Hardware and Windows information, through the open-source `systeminformation` library (which asks Windows itself, for example with WMI). Nothing is changed. While the Specs screen shows **Right now**, the processor, memory and system-drive load every 3 seconds. |
| **Runs** | Only for **Right now**'s graphics gauge, and only if an NVIDIA card is there: `nvidia-smi` (NVIDIA's own tool, installed with its driver) every 3 seconds while that screen is open, to read how busy the card is. No window, nothing is changed; without it the gauge says it isn't known. |
| **Notes from aGoldenHub** | While the app runs, it looks about twice a second for two small note files in its own `Settings` folder: `quit.txt`, left by [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) before it updates, uninstalls or closes the app, or by a second copy of this app when you choose its **Force close** (the open copy then quits the normal way), and `raise.txt`, left by aGoldenHub when you click the app there while it is already open (it comes to the front). The app deletes the note and reads nothing from it; it also deletes a leftover one when it starts. Nothing goes online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (the reports you save) and `C:\Users\<you>\aGolden\aGoldenSpecs\Settings` (settings, window position, your keys if you add any, encrypted, saved builds, typed parts, one scan a day for Checks, checked games, speed tests). Only with Backup on: its copies in `C:\Users\<you>\aGolden\aGoldenSpecs\Backups` and in the folder or USB key you pick. |
| **Start menu entry** | Windows gets one for the app the first time it shows a notice. At each start the app checks that this entry (and a copy pinned to the taskbar) opens the `.exe` you keep, so its icon and the entry still work after an update. Nothing else in the Start menu is touched. |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your user's startup list (Task Manager → Startup apps), removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Linux
| | |
|---|---|
| **Reads** | Hardware and system information, through the open-source `systeminformation` library (which reads Linux's own files and tools, such as `/proc`, `/sys` and `lsblk`). Nothing is changed. A few details (memory modules, motherboard and BIOS) are only readable by the system administrator, so they may be missing; the app never asks for administrator rights. **Right now** reads the load every 3 seconds while it shows, and runs `nvidia-smi` for the graphics gauge if an NVIDIA card has it (as on Windows). |
| **Writes** | `~/aGolden/aGoldenSpecs/Settings` (settings, window position, your keys if you add any, encrypted, saved builds, typed parts, one scan a day for Checks, checked games, speed tests), and `~/aGolden/aGoldenSpecs/Files` (the reports you save). Only with Backup on: its copies in `~/aGolden/aGoldenSpecs/Backups` and in the folder or USB key you pick. While an update you chose installs: the new `.AppImage` is downloaded next to the one you run and renamed over it. |
| **Changes to your system** | Only if you turn on *Start when I sign in*: one file in `~/.config/autostart`, removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Android
| | |
|---|---|
| **Reads** | Android's hardware and system information. |
| **Writes** | `Documents/aGoldenApps/aGoldenSpecs` (the reports you save) and its own private storage. Only with Backup on: copies of its settings in the folder you pick. |
| **Permissions** | Internet; Wi-Fi state (the Wi-Fi adapter's details); install its own updates (Android asks). |
| **Root (optional)** | Only if you allow it: adds details Android only shows to root (such as storage partition sizes), read with `cat` / `blockdev`. Nothing is changed. |

## What it sends over the internet

**By itself:** nothing. **Internet** (Settings → AI/Internet) starts off: until you turn it on, *Fetch again*, *Can it run this game?*, *Speed test*, WebDAV backups and the online AI choices don't go online. Updates have their own switches: it only checks for updates when you press *Check for updates* (Windows and Linux; or pull down on Android), or each time it opens if you turn on *Check for updates when the app opens*. It never installs by itself: you press Update, unless you turn on *Install right away when I press Check for updates* (then a check you start installs what it finds).

- **On Windows,** the built-in spell checker is off, so no spelling dictionary is downloaded when the app opens.

Everything else happens only when you use the feature:

- **Update checks:** Windows and Linux ask `github.com`: where this repo's "newest release" address points (that is the newest version), and the file's plain download link when you press Update. Android asks `api.github.com` for this repo's newest release. On Windows and Linux GitHub doesn't count either one against its hourly limit; if it ever says "too many", the app tells you the time to try again.
- **✨ Explain it (optional, AI starts at Off):** the report as text (no serial numbers or MAC addresses) to the AI you picked: `api.anthropic.com` (Claude, your key), `openrouter.ai` (OpenRouter, your key), the address you typed (Other service, your key) or `127.0.0.1:11434` (Ollama on this computer: nothing leaves it).
- **Fetch again (Build editor, Compare, Ranking; Internet on):** downloads the newest parts list, `web/parts.js` of this repository, from `raw.githubusercontent.com`. Nothing about your PC is sent.
- **Can it run this game? (Checks; Internet on):** when you press **Check**, the name you typed goes to the Steam store's search (`store.steampowered.com`), then that game's requirements are read from the store's details for it. Nothing about your PC is sent: the comparison is made in the app.
- **Speed test (Internet on):** when you press **Start test**, the app downloads and uploads test data without meaning, with Cloudflare's speed test servers (`speed.cloudflare.com`): up to 40 MB (Small), 260 MB (Normal) or 650 MB (Long). Cloudflare sees your internet address, like any site you open; the app adds nothing about your device. It never reads, keeps or shares your address, your provider or where you are. **Stop** ends it at once.
- **Backup to WebDAV / Nextcloud (optional, off):** each copy goes to the address you typed, with your user name and password, only while Internet is on.
- **Search ↗:** opens `duckduckgo.com` or the part maker's website in your browser, only when you click it.

- **The aGoldenHub card and bar** (Settings → aGoldenHub): the card shows one of the other public aGolden apps, with a link to
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Show the aGoldenHub bar at the bottom of the app** (off at first) adds a bar that goes through them. Both are
  plain links: nothing is loaded or sent until you click one.

That's the complete list of addresses in the code. There's no account, no ads, no analytics and no log server. An AI key, if you add one, stays on your device and goes only to the service it belongs to (with Claude, each answer costs a few cents on your own Claude Console account).

## Pop-ups and command windows

Every question and message is the app's own pop-up, in its own look. A command window shows only in two cases, and an
in-app pop-up says so first, with what it does: while an update installs (**Update to v…**, **Force update**, or
**Install right away when I press Check for updates**: Windows' own command prompt waits for the app to close, puts the
new version in place of the old .exe, opens the app again and closes itself), and for **Reset the app** / **Uninstall**
in the Danger zone (it finishes the job once the app has closed).

**Force close** (offered when you open a second copy while one is already open): if the open copy runs as administrator and Windows refuses to close it, a pop-up says so and asks first. Only after **Yes** does the app start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows shows its own question) and close that copy; nothing else is run. **No** leaves everything as it is.

The **Quit …?** question (shown when **Ask before quitting** is on) has a **Don't ask again** box: ticking it and pressing **Quit** turns **Ask before quitting** off, and Settings turns it back on. No other pop-up has such a box; the Danger zone and anything that moves or deletes files ask every time.

## Checking it yourself

- **The code:** everything the app runs is in this repo (`desktop/` and `web/` for Windows and Linux, `android/` for Android).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines; nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenSpecs.exe -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.apk -R SirGoldenTaco/agoldenspecs-public
  gh attestation verify aGoldenSpecs.AppImage -R SirGoldenTaco/agoldenspecs-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to.
- **The Android signing key** belongs to the aGolden public editions only; its certificate names no person (`CN=aGolden public edition`).
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC:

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

> ⚠️ **Reset the app** and **Uninstall** can't be undone: they delete its settings, your keys, saved builds, speed tests, kept scans and its error log. **Files you saved stay** unless you tick the box below, and so do Backup's copies (`Backups`, and the places you picked): delete them yourself if you want them gone.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app
asks once more and shows exactly what goes and what stays; nothing happens unless you say Yes.

- **Reset the app** empties its `Settings` folder and opens it again.
- **Uninstall** removes its `Settings` and `bin`, its shortcuts and starting with Windows (Linux: at sign-in), then tells you
  where the .exe is (it is deleted too only when it sits inside the app's folder; otherwise delete it yourself).
  **Reports you saved stay**, unless you tick **Also delete my saved files (N files, X MB)** (unticked at first). A folder you
  picked yourself always stays. The app's folder goes only if nothing is left in it.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenSpecs.exe` wherever you put it, then `C:\Users\<you>\aGolden\aGoldenSpecs`
(its `Files` folder holds what you saved: keep it if you want it). If you turned on *Start with Windows*, turn it off first.

**Linux:** Close it (also from the tray) and delete `aGoldenSpecs.AppImage`, then `~/aGolden/aGoldenSpecs`. If you turned on *Start when I sign in*,
turn it off first (or delete its file in `~/.config/autostart`). A key kept in your system keyring stays there until you remove
it with your desktop's keyring app.

**Android:** Settings → Danger zone → **Uninstall** (with the same box: when ticked, your saved files in
`Documents/aGoldenApps/aGoldenSpecs` are deleted right away, even if you then cancel Android's own uninstall), or uninstall it
like any app (long-press its icon → Uninstall): its settings and keys go with it; files you saved in
`Documents/aGoldenApps/aGoldenSpecs` stay.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 or newer, Android TV / Google TV.
- Some details depend on what the hardware reports (laptops, virtual machines and TVs report less).
- A hobby project, provided as is, without warranty.
- Found a bug? [Open an issue](../../issues/new/choose) (keep personal details out of it). A security problem? See [SECURITY.md](.github/SECURITY.md). In the app: **Settings → Suggest or report a bug** (it opens this page; the app itself sends nothing).

## What changed

See [CHANGELOG.md](CHANGELOG.md). Each release also lists the files changed since the one before, with a link to the line-by-line comparison.

## Licence

[MIT](LICENSE).

## About

A spec report of the device it runs on (Windows and Linux PCs, Android phones, tablets and TVs), saved as a picture and a text file. No account, no tracking.
