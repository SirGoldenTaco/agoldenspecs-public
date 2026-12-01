# aGoldenSpecs

A spec report of whatever device it runs on: Windows and Linux PCs, Android phones and tablets, and Android TV / Google TV.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

## Special thanks

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): human brain, testing & ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): human brain, testing & ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): human brain, testing & ideas

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-specs-dark.png"><img src="docs/screenshots/specs-specs-dark.png" width="420" alt="A report"></a><br><b>A report</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-specs-light.png"><img src="docs/screenshots/specs-specs-light.png" width="420" alt="Highly detailed"></a><br><b>Highly detailed</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/specs-settings-dark.png"><img src="docs/screenshots/specs-settings-dark.png" width="420" alt="Settings"></a><br><b>Settings</b></td><td align="center" valign="top"><a href="docs/screenshots/specs-phone-amoled.png"><img src="docs/screenshots/specs-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>On Android (AMOLED)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* / *Android* label next to its name is the preview mode they were taken in). The report shown is a real scan made by this app's code on a cloud test machine (`test-machine`, a virtual machine), not anyone's PC.</sub>

## First start

The first time you open it (and once after an update), a short **Start setup** goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is, and Settings → Start setup → **Run the start setup again** shows it again. **Ask before quitting** (Settings, off) makes the X and Quit ask first.

## What it does

- **Four levels:** Minimal, General, Detailed and Highly detailed.
- **A card per part:** system, processor, graphics, memory, motherboard, drives, displays, network, audio, battery, cameras, operating system…
- **Save as JPEG + TXT:** `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Windows) or `~/aGolden/aGoldenSpecs/Files` (Linux), or the folder you pick (see *Where your files go*); `Documents/aGoldenSpecs` on Android: a picture of all the hardware and the same list as text.
- **Quick summary picture:** one image to share.
- **Search ↗:** next to each part: a search for it (on its maker's own website when the maker is known), in your browser.
- **✨ Explain it (optional):** with your own Claude API key: what the device is good and weak at, and what to upgrade first.
- **No serial numbers, no MAC addresses:** they're never collected.
- **Save a report by itself (optional, off):** saves a new report when something changed. Off: reports are saved only when you press Save.
- **Updates:** *Check for updates* (Settings → Updates; Android: pull down); installed only when you press Update. *Check for updates when the app opens* is optional. *Install right away when I press Check for updates* (Settings → Updates, off) installs a version that a check you started finds.
- **Your look:** Light, Dark and AMOLED themes, text size, tray options and *Start with Windows* (Linux: *Start when I sign in*), all off. On Linux the tray icon needs AppIndicator support (on GNOME, an extension).

**Everything starts off.** Every switch in Settings is off the first time you open it, and the app doesn't go online until you press something. The theme follows your device's light / dark setting until you pick one.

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

## Where your files go

Your reports go in your own Windows account's folder, `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Linux: `~/aGolden/aGoldenSpecs/Files`), made when the first one is saved. Only your account can open it, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used (nothing moves by itself). **Settings → Where files are saved → Change…** picks another folder; **Use the default** goes back. When you change it, the app asks whether to move what's already saved: nothing moves from a folder you picked (only from its own Files folder); anything else in that folder stays, and if there's nothing of its own, nothing is asked. Settings → **This app's folder** → **Open** shows where the app itself is.

## What it touches on your PC

### Windows
| | |
|---|---|
| **Reads** | Hardware and Windows information, through the open-source `systeminformation` library (which asks Windows itself, for example with WMI). Nothing is changed. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (the reports you save) and `%APPDATA%\aGoldenSpecs` (settings, window position, your Claude key if you add one). |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your user's startup list (Task Manager → Startup apps), removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Linux
| | |
|---|---|
| **Reads** | Hardware and system information, through the open-source `systeminformation` library (which reads Linux's own files and tools, such as `/proc`, `/sys` and `lsblk`). Nothing is changed. A few details (memory modules, motherboard and BIOS) are only readable by the system administrator, so they may be missing; the app never asks for administrator rights. |
| **Writes** | `~/.config/aGoldenSpecs` (settings, window position, your Claude key if you add one), and `~/aGolden/aGoldenSpecs/Files` (the reports you save). While an update you chose installs: the new `.AppImage` is downloaded next to the one you run and renamed over it. |
| **Changes to your system** | Only if you turn on *Start when I sign in*: one file in `~/.config/autostart`, removed when you turn it off. |
| **Administrator rights** | Never asked for. |

### Android
| | |
|---|---|
| **Reads** | Android's hardware and system information. |
| **Writes** | `Documents/aGoldenSpecs` (the reports you save) and its own private storage. |
| **Permissions** | Internet; Wi-Fi state (the Wi-Fi adapter's details); install its own updates (Android asks). |
| **Root (optional)** | Only if you allow it: adds details Android only shows to root (such as storage partition sizes), read with `cat` / `blockdev`. Nothing is changed. |

## What it sends over the internet

**By itself:** nothing. It only checks for updates when you press *Check for updates* (Windows and Linux; or pull down on Android), or each time it opens if you turn on *Check for updates when the app opens*. It never installs by itself: you press Update, unless you turn on *Install right away when I press Check for updates* (then a check you start installs what it finds).

- **On Windows,** the built-in spell checker is off, so no spelling dictionary is downloaded when the app opens.

Everything else happens only when you use the feature:

- **Update checks:** `api.github.com`: this repo's newest release, and its download when you press Update.
- **✨ Explain it (optional):** the report as text (no serial numbers or MAC addresses) to `api.anthropic.com` with your own Claude API key.
- **Search ↗:** opens `duckduckgo.com` or the part maker's website in your browser, only when you click it.

That's the complete list of addresses in the code. There's no account, no ads, no analytics and no log server. A Claude API key, if you add one, stays on your device and goes only to `api.anthropic.com` (each answer costs a few cents on your own Claude Console account).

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

> ⚠️ **Reset the app** and **Uninstall and delete its settings** can't be undone: they delete its settings and your Claude key if you added one (reports you saved stay). Plain **Uninstall** keeps them, so you get them back if you install the app again.

**From the app:** Settings → **Danger zone** (dark red, folded until you open it). Press a button 3 times, then the app asks once more and shows what will be deleted; nothing happens unless you say Yes. **Reset the app** deletes its settings and opens it again; **Uninstall** removes the app's own file (or, in an unzipped copy, only the files on its own list that are still exactly as built: same name, size and SHA-256), its Start menu shortcuts and starting with Windows; **Uninstall and delete its settings** does both. Folders go only if nothing else is left in them. One plain, visible command window does what only works once the app has closed. Files you saved with it always stay. On Android, Uninstall opens Android's own uninstall screen.

**By hand:**

**Windows:** Close it (also from the tray) and delete `aGoldenSpecs.exe`, then `%APPDATA%\aGoldenSpecs` and, if you want, the reports in `C:\Users\<you>\aGolden\aGoldenSpecs\Files`.

**Linux:** Close it (also from the tray) and delete `aGoldenSpecs.AppImage`, then `~/.config/aGoldenSpecs` and, if you want, the reports in `~/aGolden/aGoldenSpecs/Files`. If you turned on *Start when I sign in*, turn it off first (or delete its file in `~/.config/autostart`).

**Android:** uninstall it like any app (long-press its icon → Uninstall); its data goes with it.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit), Android 10 or newer, Android TV / Google TV.
- Some details depend on what the hardware reports (laptops, virtual machines and TVs report less).
- A hobby project, provided as is, without warranty.
- Found a bug? [Open an issue](../../issues/new/choose) (keep personal details out of it). A security problem? See [SECURITY.md](.github/SECURITY.md).

## What changed

See [CHANGELOG.md](CHANGELOG.md). Each release also lists the files changed since the one before, with a link to the line-by-line comparison.

## Licence

[MIT](LICENSE).

## About

A spec report of the device it runs on (Windows and Linux PCs, Android phones, tablets and TVs), saved as a picture and a text file. No account, no tracking.
