# What changed in aGoldenSpecs

Newest first. Each release on GitHub also lists the files changed since the one before.

## 2.8.0

- **New window (Windows and Linux).** The app draws its own window now: the name, the menu and the window buttons hang from the frame, in place of the plain title bar. Moving it, resizing it and dragging it to an edge of the screen work as before. The one difference on Windows 11: resting the mouse on the maximize button no longer shows its layout choices; **Win + Z** still does.
- **New: Motion** (**Settings → Display → Motion**): Full, Calm or Off. Buttons light up as the mouse comes near, pages slide the way you go, and pop-ups open from the button you pressed. It starts **Off**, and stays off while your system's own animations are off.
- **New: Settings → Suggest or report a bug.** Two buttons open this app's page on GitHub in your browser, where you write and send it yourself. The app itself sends nothing.
- **Explain it: prices in your own currency.** The upgrade tip used one fixed currency; now it uses the money of the country set on your device.
- **Fixed on Android: the version number.** The phone app carried a wrong one, so *Check for updates* could offer the version you already had. Update from the app as usual.
- **Fixed: "Danger zone" in Settings can be read in the Light look** in a narrow window.
- **Windows' firewall keeps its answer after an update** (from this version on): every version unpacks to the same folder, so it's asked at most once more.
- **Version numbers have three parts now:** a new last number is a small update, the middle one a medium update, the first one a big update.
- **Clean-up:** code nothing used any more is gone.

## 2.7

- **Fixed on Android: a black page on phones whose Android System WebView is old** (version 114 or before), and sometimes after Android restarted the screen. If yours is black now, the app can't update itself: install this version by hand once.
- **Fixed (Windows): the taskbar icon no longer goes blank after an update.** Windows took the icon from a Start menu entry that pointed at the old version's temporary folder. The entry now follows the .exe you keep, and starts the app again when you click it.
- **A new version opens as the new version (Windows),** also when an older one is still open. Before, it started the old one again; now the app asks to close the older one first.
- **New on Android: Backup, off.** Copies of this app's settings in the app itself, in a folder you pick, or on your own server (WebDAV / Nextcloud). **Compare** shows what's different; **Bring back** puts a copy back.
- **Backup on your own server (WebDAV / Nextcloud): your computer and your phone list each other's copies.** Any of them can be compared or brought back. It also keeps only the number of copies you chose there.
- **Backup:** one button per copy; Bring back shows first what would change.
- **Easier to read:** in the Light theme every button can be read, the open tab and the Danger zone too.
- **Settings say things once:** doubled rows, buttons and lines are gone.
- **Speed test** says so when Internet is off, in all 15 languages.
- **Android:** the ✕ to clear a search box only shows when there is something to clear.

No new internet connections, and every new setting starts off.

## 2.6

- **New: Speed test.** Its own tab, on Windows, Linux, phones and tablets: ping, download and upload of this connection, with the curve of both, how steady the ping is and how much it rises while the line is busy. **What it's good for** puts it in plain words (video calls, 4K films, online games, how long a 100 GB game takes). Your earlier tests are kept on this device (the newest 100), as a list or a chart with your usual speed. Share a test as a picture or as text: only the numbers and the date are in it. `web/speed.js`, `web/xtabs.css`.
- **One new internet connection, only when you press Start test:** `speed.cloudflare.com`, Cloudflare's speed test. Cloudflare sees your internet address, like any site you open; the app never reads, keeps or shares your address, your provider or where you are. It needs **Internet** on (Settings → AI/Internet, off at first). A test uses up to 40 MB (Small, picked by itself on a phone plan), 260 MB (Normal) or 650 MB (Long), and says how much it used. When a result can be too low (the PC was busy, or the test server was holding back) it says so. `web/speed.js`, `web/app.js`.
- **Android: a new look.** Flat panels and line icons, with the tabs at the bottom of the screen on a phone and down the left side on a tablet. `web/index.html`.
- **Android: messages in the app's language.** The questions and messages Android shows (reset, uninstall, choosing a folder, moving files) were in English only. `Tl.java`, `Danger.java`, `SaveDirActivity.java`, `MainActivity.java`.
- **Fixed: the main button of a pop-up can be read.** Its text was gold on gold. `web/xtabs.css`.
- **Fixed: Light theme.** The Quick summary panel follows it (Copy picture and the picked level couldn't be read), and so do the picked rows of the other tabs. `web/index.html`, `web/xtabs.css`.
- **Fixed: big text sizes.** In the Build editor the parts list always has room at 150% and 200%: the page scrolls instead of squeezing it. `web/xtabs.js`, `web/xtabs.css`.
- **Fixed: the app's name** was partly translated in some languages. It is aGoldenSpecs everywhere now. `web/app.js`, `web/index.html`.
- **Phones:** the hint under the text size no longer mentions the Ctrl key and the mouse wheel. `web/index.html`.
- **Languages:** the new texts are in all 15 languages, the shared picture and text too. `web/lang/`.
- **Translated pages corrected:** the German, Spanish, Italian, Dutch and Japanese pages gave the settings folder a translated name (it is `Settings` in every language), and the Spanish page left out that Internet starts off.

Every setting stays off, and nothing goes online by itself.

## 2.5

- **Fixed: Settings can be scrolled again.** In a window 1200 wide or more, Settings stayed fixed, so everything below the first screen couldn't be reached. The empty strip under Settings is gone too. Thanks to the user who reported it. `web/app.js`, `web/index.html`.
- **New: laptop parts in the Build editor.** Processor, Graphics and Memory have a choice **Desktop parts**, **Laptop parts** or **Desktop and laptop** (on a laptop it starts with laptop parts). The list has 128 more processors and 84 more graphics chips: Intel and Ryzen laptop processors, GeForce Laptop GPU, Max-Q and M models, Radeon M and S models, Arc, and the graphics built into processors. Laptop memory (SODIMM) is there too. A laptop part says **laptop only**, because it can't be put in a desktop PC. The scores of the new parts are estimates, placed between the parts that were already in the list. Asked for by a user. `web/parts.js`, `web/xtabs.js`, `desktop/collect.js`.
- **An older laptop's graphics card is matched better.** Windows calls many of them the same as the desktop card (GeForce GTX 1650, RTX 2060); on a laptop they now count as the laptop chip, so the scores and the ranking can go down a little. `web/xtabs.js`.
- **Share codes** can hold laptop parts and laptop memory; version 2.4 opens them as well. `web/xtabs.js`.
- **Languages:** the new lines are in all 15 languages. `web/lang/`.

No new internet connections, and every setting stays off.

## 2.4

- **Fixed: Check for updates works while Internet is off.** Internet (Settings → AI/Internet) starts off, and while it was off the update check was refused too, though the app says update checks still work.
- **Phone and tablet:** the report in two even columns on a tablet or a sideways phone; on a small phone at big text the levels go two by two, each reading's name sits over its value, and a long device name wraps.
- **Clean-up:** the app's files no longer carry the private build's own look-check tool, two code notes that named another app of the author's, or two unused text lines ("Sign in", "Username") left from a feature that isn't in this app.
- **Languages:** many messages, tooltips and settings that still showed in English are now translated in all 14 other languages (with a local AI model, then checked).

No new internet connections, and every setting stays off.

## 2.3

- **The device's own name is never shown.** The name Windows or Android gives the device (for example "Alex's PC") isn't read at all now. The top of the report shows the maker and model instead, or "Custom-built desktop" for a PC built from parts. **Show personal info** is only about Bluetooth device names now.
- **No System card on a desktop PC:** it only repeated what the top of the report says. Laptops, phones and tablets keep theirs, and so does a virtual machine.

No new internet connections and no new settings. Every setting stays off.

## 2.2

- **Fixed: screen resolution with Windows display scaling.** A screen set to 125% (or any scaling) showed its scaled size, for example 2752 × 1152 instead of 3440 × 1440. The resolution now comes from Windows' own display list, in real pixels, like the refresh rate already did. Thanks to the tester who reported it.
- **The page in 14 languages** uses the app's own names for its tabs and buttons.

No new internet connections and no new settings. Every setting stays off.

## 2.1

- **Right now is lighter:** memory and the system drive are read without starting Windows PowerShell, and `nvidia-smi` runs only while the screen shows the graphics gauge.
- **Fetch again works on the computer** (Ranking, or Settings → AI/Internet): it was never wired there. The parts list it brings is read as plain data and checked, never run as code. On a phone, where the scores aren't shown yet, Settings says so and has no Fetch again button.
- **Open and Show** only open files inside your save folder.
- **Internet off means off everywhere:** the switch now covers every way out of the app, including programs the app starts.
- **Safer updates and restores:** an update download that is cut off or isn't a program is refused; restoring a backup only writes the app's own setting names.
- **Big text:** the top row stays on one line (the app's own things shorten first, then Check for updates and Settings become icons; with room again the words come back); the top row, the start setup and the hub bar fit a narrow window or a small phone at 200% text; the line after the platform name no longer sticks out past a narrow window.
- **Start setup:** its way back to Settings works again.
- **AI list:** a click anywhere on a choice's card turns it on or off, and the cards stack in a narrow window; phones and tablets no longer offer On this PC (Ollama), which can't run there.
- **Phone:** the parts list stops waiting for the scores after 5 seconds (it kept asking every 200 ms while the app was open).
- **New: Settings → Logs (Windows and Linux).** The app keeps a short list of its own errors on this computer only; nothing is sent. **Export my logs** saves a copy with personal details taken out and shows it to you first.
- **Where the app is** (Settings, Windows and Linux): shows the .exe (AppImage) with **Show** and **Move…**; Start with Windows and the shortcuts follow it.
- **Settings search** also finds near matches.
- **Pictures:** press a picture preview to see it bigger.
- **Big text and narrow windows:** pop-ups stay inside the window, the Settings group chips no longer cover the page, and the summary picture sits above the report instead of running past the window.
- **Force update** on Linux and phones no longer mentions the Windows command window.
- **Danger zone:** Uninstall's "These stay" lists your backups when there are some; the Reset and Uninstall texts are in all 15 languages.

## 2.0

**Version 2.0: the new look.**

- **New Specs screen:** your device as a banner with its main parts and an overall score. On a wide computer window: **Right now** (four gauges for the processor, graphics card, memory and system drive, read from this PC every 3 seconds while the screen is open), a card per main part with its score, and on the right the summary picture with the four levels as small pictures (press one to pick the level), **Save picture** and **Copy picture**.
- **New tabs on Windows and Linux: Build editor, Compare, Ranking and Checks.** Try other parts and see the score change, the **Before you buy** checks and an fps estimate for 12 games; save builds and share them as codes that hold only the parts; see where your PC stands among 5,000 typical PCs (made up from Steam Hardware Survey shares); and get warnings, what your PC can still take, what changed since an earlier scan and **Can it run this game?**
- **The summary picture lists everything** at the level you pick: every item of every part under its own name with its own facts, nothing cut or summed up ("+3 more").
- **Read right:** a PC built from parts is a "Custom-built desktop" (never the firmware's "System Product Name"); each screen keeps its own name and real refresh rate; a graphics card with its own memory is no longer marked "(shared)"; processor caches show real sizes (16 MB, not 17 MB); the memory title shows what is installed.
- **New: Settings → AI/Internet** (replaces *Show AI features*). **Internet** starts off: while it's off, nothing in the app goes online except update checks (their own switches). **Who answers ✨** starts at **Off**; the choices are Claude, OpenRouter, Other service (any OpenAI-compatible address) and On this PC (Ollama), each with your own key where it needs one.
- **New: Backup (off at first, Windows and Linux).** The save icon next to Settings: copies of the app's settings in a folder, on a USB key or on WebDAV / Nextcloud (only while Internet is on), each change, once a day or only when you press; the last 10 kept; a copy can be locked with a password (AES-256-GCM); **Compare** and **Bring back**. Each copy names the device with a made-up label, never your PC's name.
- **Settings on a wide window:** every group is a card, in 2 or 3 columns, with one search on top, and Updates and the Danger zone across the bottom.
- **Start setup:** on a computer, the steps are icons on a path (jump to any), each step shows what you changed with **Undo**, Back and Next always in view.
- **Check for updates** opens a screen with each step; what's happening now stays at the top.
- **Touch screens:** swipe left or right to change tabs.
- **Settings → Sharing → Add a "Made with" link** (off), the same as the tick box beside the save buttons; the line on the picture is drawn in the app's own look.
- **Languages:** every new line is in all 15 languages.
- **Fixed:** the name bar said Windows on a Linux computer; a Settings card that was empty at first stayed hidden after the app filled it.

New internet addresses, only with Internet on and only when you use the feature: `raw.githubusercontent.com` (**Fetch again**: the newest parts list of this repository), `store.steampowered.com` (**Can it run this game?**: the game's requirements; nothing about your PC is sent), and the AI service or WebDAV address you pick. New on your PC: **Right now** runs NVIDIA's own `nvidia-smi` to read the graphics card's load, only on a PC that has it and only while that screen is open. Every setting starts off.

## 1.9

- **New layout: nothing folds any more.** Every group of Settings and every card with a title is always open: no fold arrows, no Expand all / Collapse all. Two things stay folded on purpose: the Danger zone and the language list. Cards sit in columns, as many as fit (one on a narrow window, up to four on a wide one, never more columns than cards), and Settings uses the same columns, with its search box. Text and search boxes now have the app's own look instead of the system's.
- **New: Settings → Show AI features (off at first).** Until you turn it on, nothing about AI shows anywhere in the app, every AI setting is off and nothing is sent to an AI; the start setup shows only this switch.
- **The app can be asked to close itself.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) updates, uninstalls or closes this app while it is open, it leaves a small note file (`quit.txt`) in this app's own `Settings` folder; the app sees it within half a second, deletes it and quits the normal way. **Force close**, when you open a second copy, uses the same note first, so it also works when the open copy runs as administrator. Nothing is read from the note and nothing goes online.
- **Update checks no longer count against GitHub's hourly limit.** The newest version is read from where this repo's plain "newest release" address on `github.com` points, and the download uses the file's plain link (before: `api.github.com`). If GitHub ever answers "too many", the app tells you the time to try again.
- **Removed:** unused code: the error-log calls, and code that handled the names of the developer's own copies of the apps. None of it did anything in this public copy.

No new internet connections (the update check now asks `github.com` instead of `api.github.com`), and every setting stays off.

## 1.8

- **Settings: search, Expand all, Collapse all.** Under the Settings title, a search box keeps only the groups of settings that hold the words you type (what you type stays in the app: nothing is saved or sent), and two buttons open or fold every group at once. While you search, a matching group is shown open even if it was folded.
- **Fixed: the aGoldenHub bar sat over the start setup.** With the bar turned on, it covered the setup's own buttons at the bottom. The bar now stays hidden until the start setup is closed.
- **Fixed: on a wide window, a start-setup step could squeeze into a narrow column,** with a second "Settings" title above it. In the start setup there is one column now, and no extra title or search row.
- **Fixed: on a wide window, Settings could leave a column almost empty.** A group of cards that the page keeps together counted as one block, so it all went to one column. Each card is placed by itself now.
- **(Windows) The open app can be asked to come to the front.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) is used and you click this app there while it is already open, and Windows won't let the Hub bring the window up itself (the app sits in the tray, for example), the Hub leaves a small note file, `raise.txt`, in this app's own settings folder; the app sees it within half a second, deletes it, and brings its window up. No second copy is started for it. Nothing is read from the note and nothing goes online.

No new internet connections, and every setting stays off.

## 1.7

- **The app uses the window's whole width** and adapts when you resize it, on every tab. Settings shows its cards in two or three columns on a wide window and in one on a narrow one.
- **Pop-ups are easier to read:** a line under the app's name, a bigger title and bigger buttons; files and folders are shown in their own boxes; a short text no longer gets a scroll bar.
- **Fixed: an empty tick box in pop-ups** that have no tick box.
- **The Quit question has a tick box: Don't ask again.** Ticking it and pressing Quit turns **Ask before quitting** off; Settings turns it back on. No other pop-up has it.
- **Fixed: Settings could show a group meant for another device** (a phone-only group on the PC).

No new internet connections, and every setting stays off.

## 1.6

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
