## What changed

- **⚠ Fixed: changing the files folder could move files that weren't the app's.** In 1.4, after you had picked a folder of your own in Settings → Where files are saved, changing the folder again offered to move **every** file in that folder, not only this app's. If you pressed **Move them**, those files were moved (never deleted) into the folder you switched to: look there to put them back. Now nothing moves from a folder you picked (everything only from the app's own Files folder); anything else in a folder you picked stays, and if there's nothing of its own, nothing is asked.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed: where your reports go** (Windows and Linux): your own `C:\Users\<you>\aGolden\aGoldenSpecs\Files` (Linux `~/aGolden/aGoldenSpecs/Files`), made when the first one is saved, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used: nothing moves by itself.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.
- **Fixed:** the *Saved…* message named an old folder instead of the one the files went to.
- **Fixed:** a scan that came back empty failed at once; it now tries once more first.

Settings unchanged (all off). No new internet connections.
