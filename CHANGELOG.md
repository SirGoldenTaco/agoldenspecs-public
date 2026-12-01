# What changed in aGoldenSpecs

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.5

- **⚠ Fixed: changing the files folder could move files that weren't the app's.** In 1.4, after you had picked a folder of your own in Settings → Where files are saved, changing the folder again offered to move **every** file in that folder, not only this app's. If you pressed **Move them**, those files were moved (never deleted) into the folder you switched to: look there to put them back. Now nothing moves from a folder you picked (everything only from the app's own Files folder); anything else in a folder you picked stays, and if there's nothing of its own, nothing is asked.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed: where your reports go** (Windows and Linux): your own `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Linux `~/aGolden/aGoldenSpecs/Files`), made when the first one is saved, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used: nothing moves by itself.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.
- **Fixed:** the *Saved…* message named an old folder instead of the one the files went to.
- **Fixed:** a scan that came back empty failed at once; it now tries once more first.

Settings unchanged (all off). No new internet connections.

## 1.4

- **Fixed:** when opened from another app (for example [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), the app could take that app's file for its own: its Danger zone showed the wrong file, and Uninstall or a self-update could have acted on it. It now always checks and uses its own file.

## 1.3

- **New: Start setup.** The first time you open the app, and once after this update, a short setup goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is. Settings → Start setup → **Run the start setup again** shows it again.
- **New, off: Ask before quitting.** The X (when it doesn't close to the tray) and **Quit** ask first.
- **New: Settings → Danger zone** (folded until you open it): **Reset the app**, **Uninstall** and **Uninstall and delete its settings**. Each button must be pressed 3 times, then the app asks once more and shows what will be deleted. Uninstall removes the app's own file, its own folder in `%LOCALAPPDATA%\Programs` if it was installed there (in an unzipped copy: only the files on the app's own list, written when it was built, that are still exactly as they were: same name, size and SHA-256), its Start menu shortcuts and starting with Windows. Folders go only if nothing else is left in them. What only works once the app has closed is done by one plain, visible command window; no script file, nothing hidden. Files you saved with the app always stay. On Android, Uninstall opens Android's own uninstall screen (the app asks for permission to show it, nothing more).
- **Your files go to `Documents\aGoldenSpecs`** (Linux: `~/Documents/aGoldenSpecs`) unless you pick another folder. A folder used before stays in use while it has files in it. On Android they go to Documents/aGoldenSpecs too.
- **Fixed:** the top bar is readable in the Light theme.

No new internet connections.

## 1.2

- **New: Linux (64-bit).** Download `aGoldenSpecs.AppImage` from the release, make it runnable and open it; nothing to install, no administrator rights. Built by GitHub on its own Linux machine, with its SHA-256, a build attestation and a VirusTotal scan on the release page, like the Windows and Android files. A few details (memory modules, motherboard, BIOS) are only readable by the administrator on Linux, so they may be missing; the app never asks for administrator rights.
- **New, off: Start with Windows** (Linux: **Start when I sign in**). On: it opens hidden when you sign in (in the tray if one of the tray switches is on). Off: nothing is added to your startup list.
- **New, off: Install right away when I press Check for updates** (Settings → Updates). On: a new version found by a check you start installs at once. Off (the default): the app only says what it found and waits for you to press Update.

## 1.1 — first public release

- **First public release:** a spec report of the device it runs on (Windows, Android phones, tablets and TVs) at four levels: Minimal, General, Detailed and Highly detailed.
- **Everything starts off:** nothing is on until you choose it, and the app doesn't go online until you press something.
- **Save and share:** Save as JPEG + TXT, and a quick summary picture; optional: save a report by itself when something changed.
- **Search links:** for each part, on the maker's own site when known, opened only when you click.
- **✨ Explain it (optional):** Claude explains the device in plain words, with your own Claude API key.
- **Privacy:** serial numbers and MAC addresses are never collected; nothing is uploaded.
- **Root on Android (optional):** extra hardware details.
- **Updates:** only when you press Check for updates (or pull down on Android), or when it opens if you turn that on; installed only when you press Update.
- **Your look:** Light, Dark and AMOLED themes (follows your device until you pick one), text size, tray options (Windows). On Windows the spell checker is off.
