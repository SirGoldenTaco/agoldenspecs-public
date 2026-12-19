const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("native", {
  version: () => ipcRenderer.invoke("app-version"),
  checkUpdate: () => ipcRenderer.invoke("update-check"),
  installUpdate: () => ipcRenderer.invoke("update-install"),
  onUpdateProgress: (cb) => ipcRenderer.on("update-progress", (_e, pct) => cb(pct)),
  scan: () => ipcRenderer.invoke("scan"),
  live: () => ipcRenderer.invoke("live"),
  saveFile: (name, b64) => ipcRenderer.invoke("save-file", name, b64),
  openPath: (p) => ipcRenderer.invoke("open-path", p),
  showPath: (p) => ipcRenderer.invoke("show-path", p),
  openFolder: () => ipcRenderer.invoke("open-folder"),
  gameSearch: (t) => ipcRenderer.invoke("game-search", t),
  gameReqs: (id) => ipcRenderer.invoke("game-reqs", id),
  partsFetch: () => ipcRenderer.invoke("parts-fetch"),
});
contextBridge.exposeInMainWorld("trayOpt", (v) => ipcRenderer.invoke("tray-opt", v));
contextBridge.exposeInMainWorld("agVault", { get: (k) => ipcRenderer.sendSync("ag-vault", "get", String(k)), set: (k, v) => ipcRenderer.sendSync("ag-vault", "set", String(k), v == null ? "" : String(v)), safe: () => ipcRenderer.sendSync("ag-vault", "safe") });      // secrets, kept encrypted (home.js)
/* Backup (kit backup.js): the save icon next to Settings */
try { const { contextBridge: cbBk, ipcRenderer: irBk } = require("electron"); cbBk.exposeInMainWorld("agBackup", { view: () => irBk.invoke("ag-backup-view"), set: (o) => irBk.invoke("ag-backup-set", o), run: (p, w) => irBk.invoke("ag-backup-run", p, w), list: () => irBk.invoke("ag-backup-list"), compare: (id, p) => irBk.invoke("ag-backup-compare", id, p), restore: (id, g, p) => irBk.invoke("ag-backup-restore", id, g, p), pick: (w) => irBk.invoke("ag-backup-pick", w), openHere: () => irBk.invoke("ag-backup-open"), onChange: (cb) => irBk.on("ag-backup-change", () => cb()) }); } catch (e) {}
/* Settings → Text size (kit zoom-preload.txt, 12-19): the window's real zoom, so the page lays out like a smaller window and
   its rules for narrow windows see the bigger text; without this the page falls back to CSS zoom */
try { const { contextBridge: cbZm, webFrame: wfZm } = require("electron"); cbZm.exposeInMainWorld("agPageZoom", (z) => { const n = Number(z); if (!(n >= 0.5 && n <= 3)) return false; wfZm.setZoomFactor(n); return true; }); } catch (e) {}
