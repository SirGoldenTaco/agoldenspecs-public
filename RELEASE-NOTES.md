## What changed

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
