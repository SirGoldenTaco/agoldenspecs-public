# What changed in aGoldenSpecs

Newest first. Each release on GitHub also lists the files changed since the one before.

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
