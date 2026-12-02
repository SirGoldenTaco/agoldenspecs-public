## What changed

- **Changed: everything the app keeps is in one folder,** `C:\Users\<you>\aGolden\aGoldenSpecs` (Linux `~/aGolden/aGoldenSpecs`): `Settings`, `Files` and, if it needs one, its helper program in `bin` (checked against its SHA-256 before every start). Your settings are moved there once from `%APPDATA%\aGoldenSpecs` (Linux `~/.config/aGoldenSpecs`); the old folder is removed only after the copy is checked.
- **Changed:** the .exe and the AppImage run from any folder, and you can move them any time; the app never moves itself.
- **Changed: your Claude API key is kept encrypted** (Windows: DPAPI; Linux: the system keyring, or only while the app runs if there's none; Android: the Android Keystore). One kept in plain text by an earlier version is encrypted the first time it's read.
- **Changed: Danger zone.** **Uninstall** now also removes the app's settings, and **keeps your saved files** unless you tick **Also delete my saved files (N files, X MB)** (unticked). **Reset the app** empties only its settings. A folder you picked yourself always stays.
- **Changed (Android):** files you save go to `Documents/aGoldenApps/aGoldenSpecs` (older folders are moved there once); on Android, ticking the Uninstall box deletes them right away, even if you then cancel Android's own uninstall.
- **Changed:** every pop-up is the app's own, in its look. A command window (while an update installs, or for Reset / Uninstall) is announced first by a pop-up saying what it does.
- **New: Settings → aGoldenHub:** a card showing one of the other public aGolden apps, with a link to [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), and **Show the aGoldenHub bar at the bottom of the app** (off). Plain links: nothing is loaded or sent.
- **Changed: Settings** is one panel with a card per group; each group's title folds it (remembered on this device).
- **Fixed:** opening the app right after closing it no longer says it's already open: it waits a few seconds and opens.
- **Changed:** moving one saved file to a new folder: the buttons say **Move it** / **Leave it where it is**.
- **Fixed:** saving or removing your Claude key shows or hides **Ask Claude** at once.

No new internet connections, and every setting stays off (the new aGoldenHub bar too).
