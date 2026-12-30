// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, ipcMain, shell } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once
require("./backup").setup();      // Backup: the save icon next to Settings (kit backup.js)

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const APP = "aGoldenSpecs";
const RELEASES = "https://github.com/SirGoldenTaco/agoldenspecs-public/releases/latest";
const EXE_NAME = process.platform === "linux" ? "aGoldenSpecs.AppImage" : "aGoldenSpecs.exe";          // the file to download from a release

let exeAssetUrl = null;
let win = null;

if (!require("./single").claim(app, "aGoldenSpecs")) return;      // one copy at a time: a second one offers to show or force-close the open one
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });      // also brings it back from the tray

function createWindow() {
  win = new BrowserWindow({ ...require("./frame").opts(),
    width: 1100, height: 980, minWidth: 380, minHeight: 500, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a",
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  // The app never leaves its own page: a dropped file or a link must not replace it
  win.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(win.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault();
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
  });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  require("./tray").attach(win, { name: "aGoldenSpecs", ui: {"row": "card", "spots": [["#tab-set", "append"]]} });   // the "Minimize to the system tray" switch
}

ipcMain.handle("app-version", () => app.getVersion());
ipcMain.handle("country", () => app.getLocaleCountryCode());      // the country set in the system, for prices in its money

/* ---- the scan (systeminformation, in this process) */
const { collect } = require("./collect");
/* Each screen's real refresh rate (and size in pixels) from Windows' own display list: the scan's reader gives one rate for
   the whole graphics card (often 60 Hz), so with several screens every one showed the same, wrong rate. Matched by size.
   (12-19, a tester's 3440 × 1440 screen read as 2752 × 1152) The reader can also give the size after Windows' display
   scaling (125% here): the screen is matched by that size too, and its resolution is the real one in pixels. */
function realScreens(r) {
  try {
    const { screen } = require("electron");
    const live = screen.getAllDisplays().map((d) => ({ w: Math.round(d.size.width * d.scaleFactor), h: Math.round(d.size.height * d.scaleFactor), lw: d.size.width, lh: d.size.height, hz: Math.round(d.displayFrequency || 0), label: String(d.label || "").trim(), used: false }));
    if (!live.length || !r || !r.sections) return r;
    const sec = r.sections.find((s) => s.id === "display"), hw = (r.hw && r.hw.displays) || [];
    const take = (w, h, i) => { let m = live.find((x) => !x.used && x.w === w && x.h === h) || live.find((x) => !x.used && x.w === h && x.h === w)
        || live.find((x) => !x.used && x.lw === w && x.lh === h) || live.find((x) => !x.used && x.lw === h && x.lh === w);
      if (!m && live.length === ((sec && sec.items.length) || hw.length)) m = live[i] && !live[i].used ? live[i] : null; if (m) m.used = true; return m; };
    (sec ? sec.items : []).forEach((it, i) => {
      const rf = it.fields.find((f) => f[0] === "Resolution"), mm = rf && /(\d+)\s*×\s*(\d+)/.exec(rf[1]);
      const m = take(mm ? +mm[1] : 0, mm ? +mm[2] : 0, i); if (!m) return;
      // the screen's own name, as Windows shows it (Settings → Display), when the report only had "Monitor"
      if (m.label && it.name === "Monitor" && !/^(generic|default|pnp)/i.test(m.label)) it.name = m.label;
      // the real size in pixels (the reader's can be the scaled one); a "Native resolution" line that now says the same goes
      if (rf && m.w && m.h && mm && (+mm[1] !== m.w || +mm[2] !== m.h) && (+mm[1] !== m.h || +mm[2] !== m.w)) {
        rf[1] = m.w + " × " + m.h; if (hw[i]) { hw[i].w = m.w; hw[i].h = m.h; }
        const nf = it.fields.find((f) => f[0] === "Native resolution"); if (nf && nf[1] === rf[1]) it.fields.splice(it.fields.indexOf(nf), 1);
      }
      if (!m.hz) return;
      const hzF = it.fields.find((f) => f[0] === "Refresh rate");
      if (hzF) hzF[1] = m.hz + " Hz"; else it.fields.splice(rf ? it.fields.indexOf(rf) + 1 : 0, 0, ["Refresh rate", m.hz + " Hz", 1]);
      if (hw[i]) hw[i].hz = m.hz;
    });
    if (!sec) hw.forEach((d, i) => { const m = take(d.w, d.h, i); if (!m) return; if (m.hz) d.hz = m.hz; if (m.w && m.h) { d.w = m.w; d.h = m.h; } });
  } catch (e) {}
  return r;
}
ipcMain.handle("scan", async () => realScreens(await collect()));
ipcMain.handle("live", () => require("./collect").live().catch(() => null));      // "Right now" on the Specs screen
app.on("will-quit", () => require("./collect").stopLive());                          // its nvidia-smi doesn't outlive the app

/* ---- saving the report: Downloads\\aGoldenSpecs\\name (never over an existing file) */
// Downloads\<App> unless you chose another folder (Settings → Where files are saved; the files already there can move with it)
const saveDir = require("./savedir").setup(() => path.join(app.getPath("downloads"), APP));
function freeName(dir, name) {
  name = String(name || "file").replace(/[\\/:*?"<>|\x00-\x1f]/g, "_").slice(-180) || "file";
  const m = /^(.*?)(\.[^.]+)?$/.exec(name);
  let n = name, i = 2;
  while (fs.existsSync(path.join(dir, n))) n = m[1] + " (" + i++ + ")" + (m[2] || "");
  return path.join(dir, n);
}
ipcMain.handle("save-file", (_e, name, b64) => {
  try {
    const dir = saveDir(); fs.mkdirSync(dir, { recursive: true });
    const target = freeName(dir, name);
    fs.writeFileSync(target, Buffer.from(String(b64), "base64"));
    return { ok: true, path: target, name: path.basename(target) };
  } catch (err) { return { ok: false, error: "Couldn't save it (" + (err.message || err) + ")." }; }
});
// (12-17 sweep) only files inside the save folder: "starts with" let "..\\" past, so the path is resolved and compared
function insideDir(dir, p) {
  if (typeof p !== "string" || !p || p.includes("\0") || !dir) return false;
  const win = process.platform === "win32", fix = (x) => (win ? path.resolve(x).toLowerCase() : path.resolve(x));
  const rel = path.relative(fix(dir), fix(p));
  return rel === "" || (rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel));
}
ipcMain.handle("open-path", (_e, p) => (insideDir(saveDir(), p) ? shell.openPath(path.resolve(p)) : null));
ipcMain.handle("open-folder", () => { fs.mkdirSync(saveDir(), { recursive: true }); return shell.openPath(saveDir()); });

/* ---- Checks → Can it run this game?: the game's requirements from its Steam store page, only when Check is pressed.
   Only the Steam store's own search and app-details addresses can be asked for (nothing else leaves the PC). */
ipcMain.handle("game-search", async (_e, term) => {
  try {
    const q = String(term || "").slice(0, 80).trim(); if (!q) return { ok: true, items: [] };
    const r = await fetch("https://store.steampowered.com/api/storesearch/?l=english&cc=US&term=" + encodeURIComponent(q), { headers: { "User-Agent": APP } });
    if (!r.ok) return { ok: false, error: "http-" + r.status };
    const j = await r.json();
    return { ok: true, items: (j.items || []).filter((x) => x.type === "app").slice(0, 8).map((x) => ({ id: x.id, name: x.name })) };
  } catch (err) { return { ok: false, error: "network" }; }
});
ipcMain.handle("game-reqs", async (_e, id) => {
  try {
    id = parseInt(id, 10); if (!id) return { ok: false, error: "bad-id" };
    const r = await fetch("https://store.steampowered.com/api/appdetails?l=english&filters=basic&appids=" + id, { headers: { "User-Agent": APP } });
    if (!r.ok) return { ok: false, error: "http-" + r.status };
    const d = ((await r.json()) || {})[id]; if (!d || !d.success) return { ok: false, error: "not-found" };
    const pc = d.data.pc_requirements || {};
    const txt = (h) => String(h || "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(li|p|ul)>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\n{2,}/g, "\n").trim();
    return { ok: true, id, name: d.data.name, min: txt(pc.minimum), rec: txt(pc.recommended) };
  } catch (err) { return { ok: false, error: "network" }; }
});
/* ---- Ranking → Fetch again: the newest parts list (scores, how common each part is) from this app's own repository */
ipcMain.handle("parts-fetch", async () => {
  try {
    const r = await fetch("https://raw.githubusercontent.com/SirGoldenTaco/agoldenspecs-public/main/web/parts.js", { headers: { "User-Agent": APP } });
    if (!r.ok) return { ok: false, error: "http-" + r.status };
    const t = await r.text();
    // (12-17 sweep) read as plain data, never run: a changed or swapped file can't run code in the app
    let P; try { P = require("./safeliteral").readParts(t); } catch { return { ok: false, error: "bad-file" }; }
    return { ok: true, parts: JSON.parse(JSON.stringify(P)) };
  } catch (err) { return { ok: false, error: "network" }; }
});

/* ---- updates from the GitHub release */
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }
ipcMain.handle("update-check", async () => {
  const current = app.getVersion(), page = RELEASES;
  // the newest version from where the release page's address points (not counted against GitHub's hourly limit)
  try {
    const res = await fetch(page, { redirect: "manual", headers: { "User-Agent": "aGoldenSpecs" } });
    if (res.status === 429) return { ok: false, error: "rate-limit", reset: Math.floor(Date.now() / 1000) + (Number(res.headers.get("retry-after")) || 3600), current };
    const loc = res.headers.get("location") || "", v = /\/releases\/tag\/v?([^/?#]+)$/.exec(loc);
    if (!v) return { ok: false, error: res.status === 404 || /\/releases\/?$/.test(loc) ? "http-404" : "http-" + res.status, current };
    const latest = v[1];
    exeAssetUrl = page.replace(/\/releases\/latest$/, "/releases/download/v" + latest + "/" + EXE_NAME);          // the plain download link (not counted either)
    return { ok: true, current, latest, available: newer(latest, current) };
  } catch { return { ok: false, error: "network", current }; }
});
ipcMain.handle("update-install", async (e) => {
  const target = require("./self").file();          // the exe (Windows) or the AppImage (Linux) you run
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    let res = await fetch(exeAssetUrl, { headers: { "User-Agent": "aGoldenSpecs" }, redirect: "manual" });          // the plain download link: no key, not counted
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), APP + "-update.exe");
    const out = fs.createWriteStream(tmp);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    if (process.platform === "linux") {           // Linux: a new file next to the AppImage, renamed over it, then started
      const next = target + ".new"; fs.copyFileSync(tmp, next); fs.chmodSync(next, 0o755); fs.renameSync(next, target); try { fs.unlinkSync(tmp); } catch {}
      spawn(target, [], { detached: true, stdio: "ignore" }).unref(); setTimeout(() => app.quit(), 300); return { ok: true };
    }
    // the whole program or nothing (12-17 sweep): a dropped connection must never copy a cut-off file over the app
    { let sz = -1, mz = ""; try { sz = fs.statSync(tmp).size; const fd = fs.openSync(tmp, "r"), b = Buffer.alloc(2); fs.readSync(fd, b, 0, 2, 0); fs.closeSync(fd); mz = b.toString("latin1"); } catch {}
      if (sz <= 0 || (total && sz !== total) || mz !== (process.platform === "linux" ? "\x7fE" : "MZ")) { try { fs.rmSync(tmp, { force: true }); } catch {} return { ok: false, error: "incomplete" }; } }
    if (/[%^&|<>!"]/.test(target) || /[%^&|<>!"]/.test(os.tmpdir())) return { ok: false, error: "odd-path" };      // these break the update script
    const script = path.join(os.tmpdir(), APP + "-update.cmd");
    fs.writeFileSync(script, ["@echo off", "set tries=0", ":wait", "timeout /t 1 /nobreak >nul",
      `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "exit /b 1",
      ":run", `start "" "${target}"`, `del "${tmp}"`, 'del "%~f0"'].join("\r\n"));
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch { return { ok: false, error: "network" }; }
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
