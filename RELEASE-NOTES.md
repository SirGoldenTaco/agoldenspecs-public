## What changed

- **Fixed: Settings can be scrolled again.** In a window 1200 wide or more, Settings stayed fixed, so everything below the first screen couldn't be reached. The empty strip under Settings is gone too. Thanks to the user who reported it. `web/app.js`, `web/index.html`.
- **New: laptop parts in the Build editor.** Processor, Graphics and Memory have a choice **Desktop parts**, **Laptop parts** or **Desktop and laptop** (on a laptop it starts with laptop parts). The list has 128 more processors and 84 more graphics chips: Intel and Ryzen laptop processors, GeForce Laptop GPU, Max-Q and M models, Radeon M and S models, Arc, and the graphics built into processors. Laptop memory (SODIMM) is there too. A laptop part says **laptop only**, because it can't be put in a desktop PC. The scores of the new parts are estimates, placed between the parts that were already in the list. Asked for by a user. `web/parts.js`, `web/xtabs.js`, `desktop/collect.js`.
- **An older laptop's graphics card is matched better.** Windows calls many of them the same as the desktop card (GeForce GTX 1650, RTX 2060); on a laptop they now count as the laptop chip, so the scores and the ranking can go down a little. `web/xtabs.js`.
- **Share codes** can hold laptop parts and laptop memory; version 2.4 opens them as well. `web/xtabs.js`.
- **Languages:** the new lines are in all 15 languages. `web/lang/`.

No new internet connections, and every setting stays off.
