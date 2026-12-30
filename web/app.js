/* aGoldenSpecs — shows the device's specs at three levels and saves them as a JPEG (a picture of the hardware)
 * and a TXT (with a link to each part on its maker's official website). */
"use strict";

/* ---------------------------------------------------------------- icons (24×24 line drawings, used in the page and the JPEG) */
const ICONS = {
  system: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M8 7h8 M8 10h8 M12 17.5a.6.6 0 1 0 0 .01",
  cpu: "M7 7h10v10H7z M10 10h4v4h-4z M9 3v4 M12 3v4 M15 3v4 M9 17v4 M12 17v4 M15 17v4 M3 9h4 M3 12h4 M3 15h4 M17 9h4 M17 12h4 M17 15h4",
  gpu: "M2 6h18v11H2z M20 9h2 M20 13h2 M5 17v3 M8.5 11.5a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M11.5 11.5h.01 M16.5 9v5",
  ram: "M2 7h20v9H2z M5 10h3v3H5z M10.5 10h3v3h-3z M16 10h3v3h-3z M4 16v3 M7 16v3 M10 16v3 M14 16v3 M17 16v3 M20 16v3",
  board: "M3 3h18v18H3z M6 6h5v5H6z M14 6h4v2h-4z M14 10h4v2h-4z M6 14h12 M6 17h12 M13 6v5",
  disk: "M3 5h18v14H3z M15 12a3 3 0 1 0-6 0a3 3 0 1 0 6 0 M12 12h.01 M6 16h2",
  display: "M2 4h20v13H2z M8 21h8 M12 17v4",
  net: "M2 9a15 15 0 0 1 20 0 M5 12.5a10 10 0 0 1 14 0 M8.5 16a5 5 0 0 1 7 0 M12 19.5h.01",
  audio: "M4 9h4l5-4v14l-5-4H4z M16.5 8.5a5 5 0 0 1 0 7 M19 6a8.5 8.5 0 0 1 0 12",
  battery: "M2 7h17v10H2z M19 10h2v4h-2 M5 10h4v4H5z M10 10h4v4h-4z",
  usb: "M12 2v14 M12 2l-2 3h4z M12 16a2 2 0 1 0 0 4a2 2 0 1 0 0-4 M12 13l-5-3V8 M12 11l5-2V7 M6 6h2v2H6z M16.5 5.5a1 1 0 1 0 0 2",
  bt: "M7 7l10 10-5 4V3l5 4L7 17",
  os: "M3 5l8-1v7.5H3z M13 3.8l8-1.3v9H13z M3 13h8v7.5l-8-1z M13 13h8v8.7l-8-1.3z",
  android: "M6 9h12v9a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z M6 8a6 6 0 0 1 12 0z M9.5 5.5h.01 M14.5 5.5h.01 M8 3l1.3 2 M16 3l-1.3 2 M3.5 10v6 M20.5 10v6 M10 19v3 M14 19v3",
  camera: "M3 7h4l2-3h6l2 3h4v13H3z M12 9.5a4 4 0 1 0 0 8a4 4 0 1 0 0-8",
  sensor: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7v5l3 3 M12 3v2 M21 12h-2 M12 21v-2 M3 12h2",
  media: "M3 5h18v14H3z M10 9l5 3-5 3z M3 9h3 M3 15h3 M18 9h3 M18 15h3",
  phone: "M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z M10 5h4 M12 18.5h.01",
  tv: "M2 5h20v13H2z M7 21h10 M8 2l4 3 4-3",
};
const svgIcon = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + (ICONS[k] || ICONS.system) + '"/></svg>';

/* ---------------------------------------------------------------- official websites */
const MAKERS = [
  [/\bintel\b|killer/i, "Intel", "intel.com"], [/\bamd\b|advanced micro|radeon|ryzen/i, "AMD", "amd.com"],
  [/nvidia|geforce|quadro/i, "NVIDIA", "nvidia.com"], [/qualcomm|snapdragon|adreno/i, "Qualcomm", "qualcomm.com"],
  [/mediatek|\bmt\d{4}|dimensity|helio/i, "MediaTek", "mediatek.com"], [/samsung|exynos/i, "Samsung", "samsung.com"],
  [/kingston|hyperx/i, "Kingston", "kingston.com"], [/corsair/i, "Corsair", "corsair.com"], [/g\.?skill/i, "G.Skill", "gskill.com"],
  [/crucial/i, "Crucial", "crucial.com"], [/micron/i, "Micron", "micron.com"], [/hynix/i, "SK hynix", "skhynix.com"],
  [/team ?group|t-?force/i, "TeamGroup", "teamgroupinc.com"], [/adata|\bxpg\b/i, "ADATA", "adata.com"], [/patriot/i, "Patriot", "patriotmemory.com"],
  [/western digital|\bwdc?\b|wd_?black|sandisk/i, "Western Digital", "westerndigital.com"], [/seagate|barracuda|ironwolf/i, "Seagate", "seagate.com"],
  [/kioxia/i, "Kioxia", "kioxia.com"], [/toshiba/i, "Toshiba", "toshiba.com"], [/sabrent/i, "Sabrent", "sabrent.com"], [/\bpny\b/i, "PNY", "pny.com"],
  [/asus|asustek|\brog\b/i, "ASUS", "asus.com"], [/\bmsi\b|micro-star/i, "MSI", "msi.com"], [/gigabyte|aorus/i, "GIGABYTE", "gigabyte.com"],
  [/asrock/i, "ASRock", "asrock.com"], [/evga/i, "EVGA", "evga.com"], [/zotac/i, "ZOTAC", "zotac.com"], [/sapphire/i, "Sapphire", "sapphiretech.com"],
  [/\bxfx\b/i, "XFX", "xfxforce.com"], [/palit/i, "Palit", "palit.com"], [/realtek/i, "Realtek", "realtek.com"], [/broadcom/i, "Broadcom", "broadcom.com"],
  [/\blg\b|goldstar/i, "LG", "lg.com"], [/dell|alienware/i, "Dell", "dell.com"], [/\bhp\b|hewlett/i, "HP", "hp.com"], [/lenovo|thinkpad|legion/i, "Lenovo", "lenovo.com"],
  [/\bacer\b|predator/i, "Acer", "acer.com"], [/benq|zowie/i, "BenQ", "benq.com"], [/\baoc\b/i, "AOC", "aoc.com"], [/viewsonic/i, "ViewSonic", "viewsonic.com"],
  [/logitech|logi\b/i, "Logitech", "logitech.com"], [/razer/i, "Razer", "razer.com"], [/steelseries/i, "SteelSeries", "steelseries.com"],
  [/hyperx/i, "HyperX", "hyperx.com"], [/focusrite/i, "Focusrite", "focusrite.com"], [/creative|sound ?blaster/i, "Creative", "creative.com"],
  [/microsoft|xbox|surface/i, "Microsoft", "microsoft.com"], [/apple|iphone|macbook/i, "Apple", "apple.com"], [/google|pixel|tensor|chromecast/i, "Google", "store.google.com"],
  [/ulefone/i, "Ulefone", "ulefone.com"], [/xiaomi|redmi|poco/i, "Xiaomi", "mi.com"], [/oneplus/i, "OnePlus", "oneplus.com"], [/motorola|moto\b/i, "Motorola", "motorola.com"],
  [/\bsony\b|bravia|playstation|dualsense/i, "Sony", "sony.com"], [/\btcl\b/i, "TCL", "tcl.com"], [/hisense/i, "Hisense", "hisense.com"], [/nokia/i, "Nokia", "nokia.com"],
  [/amlogic/i, "Amlogic", "amlogic.com"], [/rockchip/i, "Rockchip", "rock-chips.com"], [/unisoc|spreadtrum/i, "Unisoc", "unisoc.com"],
  [/\bmali\b|\barm\b/i, "Arm", "arm.com"], [/powervr|imagination/i, "Imagination", "imaginationtech.com"], [/nzxt/i, "NZXT", "nzxt.com"],
  [/cooler ?master/i, "Cooler Master", "coolermaster.com"], [/8bitdo/i, "8BitDo", "8bitdo.com"], [/elgato/i, "Elgato", "elgato.com"],
  [/nintendo/i, "Nintendo", "nintendo.com"], [/valve|steam deck/i, "Valve", "steampowered.com"], [/nothing phone/i, "Nothing", "nothing.tech"],
  [/\boppo\b/i, "OPPO", "oppo.com"], [/vivo\b/i, "vivo", "vivo.com"], [/realme/i, "realme", "realme.com"], [/huawei|kirin/i, "Huawei", "huawei.com"],
  [/honor\b/i, "HONOR", "honor.com"], [/\bzte\b/i, "ZTE", "zte.com"], [/walton|onn\b/i, "onn", "onntvsupport.com"], [/nvidia shield/i, "NVIDIA", "nvidia.com"],
];
/** {name, domain} of the maker, from the vendor first, then from the part's own name. */
function makerOf(vendor, name) {
  for (const s of [vendor, name]) {
    if (!s) continue;
    for (const [re, n, d] of MAKERS) if (re.test(s)) return { name: n, domain: d };
  }
  return null;
}
/** A link that lands straight on the part's page on its maker's site (DuckDuckGo's "first result" jump, kept to that site). */
function officialLink(it) {
  const m = makerOf(it.vendor, it.name);
  const q = it.name.replace(/Micro-Star International/i, "MSI").replace(/ASUSTeK Computer/i, "ASUS").replace(/,?\s*\b(Co\.?,?\s*Ltd|Corporation|Corp|Inc|LLC|Technology|Technologies|International)\b\.?/gi, "").replace(/\s{2,}/g, " ").trim();
  if (!m) return { url: "https://duckduckgo.com/?q=" + encodeURIComponent(q), maker: "", official: false };
  return { url: "https://duckduckgo.com/?q=" + encodeURIComponent("\\" + q + " site:" + m.domain), maker: m.name, official: true, home: "https://www." + m.domain.replace(/^www\./, "") };
}
/** Parts worth a link (not "Drive C:", "Wi-Fi" summaries, totals…). */
const linkable = (sec, it) => sec.id !== "min" && (!/^(Bluetooth (device|audio) \d+$|Drive |Built-in screen|Monitor$|Battery$|Unknown|Wi-Fi$|Ethernet$|\d+(\.\d+)? GB .*memory$)/.test(it.name) && !["os"].includes(sec.id) || (sec.id === "os" && /windows|android/i.test(it.name)));

/* ---------------------------------------------------------------- when opened in a plain browser (preview only) */
async function browserScan() {
  let gpu = "";
  try { const g = document.createElement("canvas").getContext("webgl"); const x = g.getExtension("WEBGL_debug_renderer_info"); gpu = x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER); } catch (e) {}
  const F = (k, v, l) => [k, String(v), l || 1];
  return { device: { name: "This browser", kind: "Browser preview", os: navigator.platform || "" }, sections: [
    { id: "cpu", title: "Processor", icon: "cpu", items: [{ name: "Processor", vendor: "", lvl: 1, fields: [F("Threads", navigator.hardwareConcurrency || "?")] }] },
    gpu ? { id: "gpu", title: "Graphics", icon: "gpu", items: [{ name: gpu.replace(/^ANGLE \((.*)\)$/, "$1").split(",").slice(-2, -1)[0] || gpu, vendor: "", lvl: 1, fields: [F("Renderer", gpu, 3)] }] } : null,
    { id: "display", title: "Displays", icon: "display", items: [{ name: "Screen", vendor: "", lvl: 1, fields: [F("Resolution", screen.width * devicePixelRatio + " × " + screen.height * devicePixelRatio)] }] },
  ].filter(Boolean) };
}

/* ---------------------------------------------------------------- state */
const LEVELS = ["Minimal", "General", "Detailed", "Highly detailed"];
/* Languages: the page's texts are swapped by the shared language block as they appear. What is drawn or written outside the
   page (the pictures, the .txt report, what gets copied) goes through these: LK = one text (a title, a label, a value like
   "16 cores · 32 threads"; a model name has no translation and stays as it is), TX = a whole text line by line, TL = a
   sentence with parts. The report itself stays in English inside the app, so the code that reads it doesn't change. */
const LK = (x) => { try { const I = window.agI18n; if (!I || I.code === "en" || x == null) return x; const r = I.look(String(x)); return r == null ? x : r; } catch (e) { return x; } };
const TX = (x) => { try { const I = window.agI18n; return I && I.code !== "en" ? I.text(x) : x; } catch (e) { return x; } };
const TL = (k, ...a) => { try { if (window.agI18n) return window.agI18n.t(k, ...a); } catch (e) {} return k.replace(/\{(\d)\}/g, (m, n) => a[n - 1]); };
const trSecs = (secs) => secs.map((s) => ({ ...s, title: LK(s.title), items: s.items.map((it) => ({ ...it, name: LK(it.name), fields: it.fields.map((f) => [LK(f[0]), LK(f[1]), f[2]]) })) }));
const LOCALE = () => { try { return window.agI18n && window.agI18n.code !== "en" ? window.agI18n.code : undefined; } catch (e) { return undefined; } };
const LVKEY = ["minimal", "general", "detailed", "highly-detailed"];

/* Minimal: the whole machine in a few lines, the way you'd paste it into a forum post or a chat.
 *   Windows 11 Pro (build 26300), 5120x1440 @ 240 Hz (32:9 super ultrawide)
 *   CPU: AMD Ryzen 9 9950X3D (16 cores / 32 threads) … */
function minimalLines(r) {
  const sec = (id) => (r.sections.find((x) => x.id === id) || { items: [] }).items;
  const fld = (it, ...labels) => { if (!it) return ""; for (const l of labels) { const f = it.fields.find((x) => x[0] === l); if (f && f[1]) return String(f[1]); } return ""; };
  const out = [];
  // the device itself, when it isn't just "Desktop PC" (phones, laptops, TVs)
  const sys = sec("system")[0];
  if (sys && !/^(desktop pc|desktop)$/i.test(sys.name) && !/windows pc/i.test(r.device.kind || "")) out.push(sys.name);
  // system + main screen
  const osIt = sec("os")[0], disp = sec("display"), main = disp.find((d) => /yes/i.test(fld(d, "Main display"))) || disp[0];
  let osTxt = osIt ? osIt.name : (r.device.os || "");
  const build = /build\s*(\d+)/i.exec(fld(osIt, "Version") || ""); if (build && !osTxt.includes(build[1])) osTxt += " (build " + build[1] + ")";
  if (osIt && !/windows/i.test(osTxt)) { const v = fld(osIt, "Version", "Android version"); if (v && !osTxt.includes(v)) osTxt += " " + v; }
  let scr = "";
  if (main) {
    const m = /(\d{3,5})\s*[×x]\s*(\d{3,5})/.exec(fld(main, "Resolution"));
    if (m) {
      const w = +m[1], h = +m[2], a = Math.max(w, h) / Math.min(w, h), g = (x, y) => (y ? g(y, x % y) : x), d = g(w, h);
      const ratio = a >= 3.4 ? "32:9 super ultrawide" : a >= 2.3 && a < 2.45 && w > h ? "21:9 ultrawide" : (w / d <= 32 && h / d <= 32 ? w / d + ":" + h / d : "");
      const hz = /(\d+(?:\.\d+)?)\s*Hz/.exec(fld(main, "Refresh rate"));
      scr = w + "x" + h + (hz ? " @ " + hz[1] + " Hz" : "") + (ratio ? " (" + ratio + ")" : "");
    }
  }
  if (osTxt || scr) out.push([osTxt, scr].filter(Boolean).join(", "));
  // processor
  const cpu = sec("cpu")[0];
  if (cpu) {
    const ct = fld(cpu, "Cores / threads", "Cores"); const c = /(\d+)\s*cores?/i.exec(ct), t = /(\d+)\s*threads?/i.exec(ct);
    out.push("CPU: " + cpu.name.replace(/\((R|TM)\)/gi, "").replace(/\s+\d+-Core Processor$|\s+Processor$|\s+CPU$/i, "").replace(/\s+/g, " ").trim() + (c ? " (" + c[1] + " cores" + (t ? " / " + t[1] + " threads" : "") + ")" : ""));
  }
  // graphics: the main card, and a note about integrated graphics
  const gpus = sec("gpu"), integ = (g) => /radeon\(tm\) graphics$|radeon graphics$|uhd graphics|iris|intel\(r\) graphics|vega \d+ graphics/i.test(g.name.trim()) || /\(shared\)/.test(fld(g, "Video memory"));
  if (gpus.length) {
    const mainG = gpus.find((g) => !integ(g)) || gpus[0], others = gpus.filter((g) => g !== mainG);
    const vram = fld(mainG, "Video memory").replace(/\s*\(shared\)/, "");
    const also = others.map((g) => integ(g) ? (/amd|radeon/i.test(g.name + g.vendor) ? "AMD" : /intel/i.test(g.name + g.vendor) ? "Intel" : "") + " integrated graphics" : g.name).map((x) => x.trim());
    out.push("GPU: " + mainG.name + (vram && !/^0/.test(vram) ? " " + vram : "") + (also.length ? " (" + also.join(", ") + " also present)" : ""));
  }
  // memory: 64 GB Corsair DDR5-6400 (2x32 GB)
  const mem = sec("ram"), all = mem[0];
  if (all) {
    const inst = fld(all, "Installed") || (/^[\d.]+ ?[GM]B/.exec(all.name) || [""])[0];
    const type = (/(LPDDR\d\w*|DDR\d)/i.exec(all.name + " " + mem.map((m) => fld(m, "Type")).join(" ")) || [""])[0];
    const sp = (/(\d{3,5})\s*MT\/s/.exec(fld(all, "Speed")) || [])[1];
    const maker = (mem.slice(1).map((m) => m.vendor).find(Boolean) || "");
    const sticks = /(\d+)\s*×\s*(.+?)(\s*\(|$)/.exec(fld(all, "Sticks"));
    out.push("RAM: " + [inst, maker, type ? type.toUpperCase() + (sp ? "-" + sp : "") : sp ? sp + " MT/s" : ""].filter(Boolean).join(" ") + (sticks ? " (" + sticks[1] + "x" + sticks[2] + ")" : ""));
  }
  // motherboard + BIOS version
  const bd = sec("board")[0];
  if (bd && r.device.kind && /pc|laptop|mac|linux/i.test(r.device.kind)) {
    const bios = fld(bd, "BIOS").trim().split(/\s+/).pop();
    const nice = bd.name.replace(/^ASUSTeK( COMPUTER INC\.?)?/i, "ASUS").replace(/^Micro-Star International Co\.?,? ?Ltd\.?/i, "MSI").replace(/^Gigabyte Technology Co\.?,? ?Ltd\.?/i, "Gigabyte")
      .split(" ").map((w) => /^WI-?FI$/i.test(w) ? "WiFi" : /^[A-Z]{4,}$/.test(w) && !/^(ASUS|AORUS|ASROCK)$/.test(w) ? w[0] + w.slice(1).toLowerCase() : w).join(" ");
    out.push("Motherboard: " + nice + (bios ? ", BIOS " + bios : ""));
  }
  return out;
}
try { const x = document.getElementById("oAutoSave"); x.checked = store.get("autoSave", false) === true; x.onchange = () => store.set("autoSave", x.checked); } catch (e) {}
let report = null, level = Math.max(0, Math.min(3, store.get("level", 2))), lastSaved = null;

/* the picture shows the values without their labels: the ones that would be unclear on their own get a short word
   ("16 MB L2", "62 GB usable"), and a value that only repeats the name above it is left out */
const PICW = { "L2 cache": "{1} L2", "L3 cache": "{1} L3", "Installed": "{1} installed", "Usable": "{1} usable", "BIOS": "BIOS {1}", "BIOS date": "BIOS of {1}" };
const picFact = (f, name) => {
  const v = String(f[1] == null ? "" : f[1]); if (!v) return "";
  if (name && v.length > 3 && String(name).toLowerCase().indexOf(v.toLowerCase()) >= 0) return "";
  const k = Object.keys(PICW).find((x) => f[0] === x || f[0] === LK(x));
  return k ? TL(PICW[k], v) : v;
};
const visible = (sec) => sec.items.filter((it) => (it.lvl || 1) <= level).map((it) => ({ ...it, fields: it.fields.filter((f) => (f[2] || 1) <= level) }));
/* Privacy (Settings → Privacy, off at first): the names people give their devices ("Alex's PC", "Alex's AirPods") stay out of
   the page, the saved files and their file names unless "Show the names you gave your devices" is on; the model is shown instead. */
/* "Made with" line (owner 12-06): pictures and texts made to share can carry a small line saying which app made them, with
   its public page. Chosen before sharing with the "Add a 'Made with' link" tick box beside the share buttons (remembered).
   Your copy: ticked at first; public copies: not ticked (MADE_DEFAULT false). */
const MADE = { app: "aGoldenSpecs", link: "github.com/SirGoldenTaco/agoldenspecs-public" }, MADE_DEFAULT = false;
const madeOn = () => { try { const v = localStorage.getItem("agMadeWith"); return v == null ? MADE_DEFAULT : v === "1"; } catch (e) { return MADE_DEFAULT; } };
const madeSet = (on) => { try { localStorage.setItem("agMadeWith", on ? "1" : "0"); } catch (e) {}      // Settings → Sharing and the tick box stay the same
  const s = document.getElementById("sMadeWith"); if (s) s.checked = on; const bx = document.querySelector("#agMadeBox input"); if (bx) bx.checked = on;
  try { render(); } catch (e) {} };
const madeLine = () => "Made with " + MADE.app + " · " + MADE.link;
const madeText = (t) => madeOn() ? String(t).replace(/\s+$/, "") + "\n\n" + madeLine() : t;
/* the line on a small plate in the bottom-right corner of a picture, in the app's own look */
/* the tick box, put after a row of share buttons */
function madeBox(after) {
  if (!after) return; const old = document.getElementById("agMadeBox"); if (old) old.remove();
  const l = document.createElement("label"); l.id = "agMadeBox"; l.title = "Adds \"" + madeLine() + "\" to what you save, copy or share";
  l.style.cssText = "display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--dim,#9aa1ad);cursor:pointer;user-select:none;margin:0 4px";
  l.innerHTML = '<input type="checkbox" style="accent-color:#e3b341;width:15px;height:15px;margin:0"> Add a "Made with" link';
  const i = l.querySelector("input"); i.checked = madeOn(); i.onchange = () => madeSet(i.checked);
  after.insertAdjacentElement("afterend", l);
}
const HOME_LINK = MADE.link;
const SHOW_DEFAULT = false;      // "Show personal info": your own copy on at first; public copies off (names hidden until the user turns it on)
const showNames = () => store.get("showNames", SHOW_DEFAULT) === true;
const setShowNames = (on) => { store.set("showNames", !!on); const c = document.getElementById("showNames"); if (c) c.checked = !!on; render(); $("saveMsg").textContent = ""; $("savedActs").hidden = true; };
// (owner 12-19) the name Windows/Android gives the device is never shown or kept: its maker and model (or its kind) are
const devName = () => ([report.device.maker, report.device.model].filter((x) => x && !/to be filled|system product name|system manufacturer|default string|^unknown$/i.test(x)).join(" ")
  || (((report.sections || []).find((s) => s.id === "system") || { items: [] }).items[0] || {}).name || report.device.kind || "This device");   // "Custom-built desktop"
const isBtAudio = (it) => it.fields.some((f) => f[0] === "Kind" && /bluetooth/i.test(f[1]));
const hideNames = (secs) => showNames() ? secs : secs.map((s) => {
  if (s.id === "bt") return { ...s, items: s.items.map((it, i) => ({ ...it, name: "Bluetooth device " + (i + 1), vendor: "", fields: it.fields.filter((f) => f[0] !== "Name") })) };
  if (s.id === "audio") { let n = 0; return { ...s, items: s.items.map((it) => isBtAudio(it) ? { ...it, name: "Bluetooth audio " + (++n), vendor: "" } : it) }; }
  return s;
});
const noDeskSys = (secs) => !report || !/^(windows|linux) pc$/i.test(report.device.kind || "") ? secs
  : secs.filter((s) => s.id !== "system" || s.items.some((it) => it.fields.some((f) => f[0] === "Virtual machine" && f[1])));
const sectionsAt = () => level === 0 ? [{ id: "min", title: "Minimal", icon: "system", items: minimalLines(report).map((l) => ({ name: l, vendor: "", fields: [] })) }]
  : noDeskSys(hideNames(report.sections.map((s) => ({ ...s, items: visible(s) })).filter((s) => s.items.length)));
const stamp = (d) => { const z = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); };
const fileBase = () => (devName() || "device").replace(/[^\w.-]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + "-" + stamp(report.at) + "-" + LVKEY[level];
const fingerprint = (r) => r.sections.map((s) => s.id + ":" + s.items.filter((i) => (i.lvl || 1) === 1).map((i) => i.name).join("|")).join("/");

/* ---------------------------------------------------------------- page */
/* the quick summary picture beside the report (wide windows): the very picture Save picture writes, drawn again whenever
 * the report or Show personal info changes */
function drawSummary() {
  const pane = $("sumPane"), wrap = pane && pane.parentNode; if (!pane) return;
  let ok = false;
  if (report) { try { $("sumImg").src = "data:image/jpeg;base64," + makeInfographic(); ok = true; } catch (e) { } }
  pane.hidden = !ok; wrap.classList.toggle("has", ok);
  // mock-up pick K (owner 12-07): the four levels are four small pictures above the summary picture; pressing one picks
  // the level. Each small picture is the real summary at that level, redrawn when the report or the names switch changes.
  const th = $("lvThumbs"); if (!th) return; th.hidden = !ok; if (!ok) return;
  const key = fingerprint(report) + "|" + showNames() + "|" + madeOn() + "|" + LOCALE();
  if (th.__key !== key || th.children.length !== LEVELS.length) {
    th.__key = key; th.innerHTML = ""; const keep = level;
    for (let i = 0; i < LEVELS.length; i++) {
      const b = el("button"); b.type = "button"; b.dataset.l = i;
      try { level = i; const im = el("img"); im.alt = ""; im.src = "data:image/jpeg;base64," + makeInfographic(); const fr = el("i", "th"); fr.appendChild(im); b.appendChild(fr); } catch (e) {} finally { level = keep; }
      b.appendChild(el("span", null, LEVELS[i]));
      b.onclick = () => { level = i; store.set("level", level); render(); $("saveMsg").textContent = ""; $("savedActs").hidden = true; };
      th.appendChild(b);
    }
  }
  for (const b of th.children) { const on = +b.dataset.l === level; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
}
async function copySummary(b) {
  const say = (t) => { b.textContent = t; setTimeout(() => (b.textContent = "Copy picture"), 1800); };
  try {
    const img = $("sumImg"), cv = document.createElement("canvas"); cv.width = img.naturalWidth; cv.height = img.naturalHeight; cv.getContext("2d").drawImage(img, 0, 0);
    const blob = await new Promise((res) => cv.toBlob(res, "image/png"));          // the clipboard takes PNG
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); say("Copied");
  } catch (e) { say("Couldn't copy"); }
}
function render() {
  const box = $("report"); box.innerHTML = "";
  drawSummary();
  if (!report) return;
  $("devName").textContent = LK(devName());
  { const d = report.at, now = new Date(), hm = d.toLocaleTimeString(LOCALE(), { hour: "numeric", minute: "2-digit" });
    $("scanAt").textContent = d.toDateString() === now.toDateString() ? TL("scanned today {1}", hm) : TL("scanned {1}", d.toLocaleDateString(LOCALE(), { month: "short", day: "numeric" }) + " " + hm);
    const sw = $("showSw"); if (sw) sw.checked = showNames(); }
  const hb = $("hideBtn"); hb.setAttribute("aria-pressed", "false"); hb.classList.toggle("ghost", showNames());
  hb.textContent = showNames() ? "Hide personal info" : "Show personal info";
  hb.title = showNames() ? "Before you share: hides the names of Bluetooth devices on the page, in the saved picture and text, and in their file names" : "Shows the names of Bluetooth devices (same as Settings → Privacy → Show personal info)";
  $("devSub").textContent = [LK(report.device.kind), report.device.os, [report.device.maker, report.device.model].filter(Boolean).join(" ")].filter(Boolean).join(" · ");
  $("devIcon").innerHTML = svgIcon(/tv/i.test(report.device.kind) ? "tv" : /android|phone|tablet/i.test(report.device.kind) ? "phone" : "system");
  for (const b of $("levels").children) b.classList.toggle("on", +b.dataset.l === level);
  if (level === 0) {
    const lines = TX(minimalLines(report).join("\n")).split("\n"), c = el("section", "card spec");
    c.style.gridColumn = "1 / -1";
    const h = el("div", "sh"); h.innerHTML = svgIcon("system"); h.appendChild(el("span", null, "Minimal")); 
    const cp = el("button", "small", "Copy"); cp.type = "button"; cp.style.marginLeft = "auto";
    cp.onclick = async () => { try { await navigator.clipboard.writeText(madeText(lines.join("\n"))); cp.textContent = "Copied"; } catch (e) { cp.textContent = "Couldn't copy"; } setTimeout(() => (cp.textContent = "Copy"), 1800); };
    h.appendChild(cp); c.appendChild(h);
    const pre = el("pre", "minimal"); pre.textContent = lines.join("\n");
    pre.style.cssText = "margin:4px 0 0;white-space:pre-wrap;font:14px/1.7 ui-monospace,Consolas,monospace;user-select:text";
    c.appendChild(pre); box.appendChild(c);
    return;
  }
  for (const sec of sectionsAt()) {
    const c = el("section", "card spec");
    const h = el("div", "sh"); h.innerHTML = svgIcon(sec.icon); h.appendChild(el("span", null, sec.title)); c.appendChild(h);
    for (const it of sec.items) {
      const d = el("div", "part");
      const top = el("div", "pn");
      top.appendChild(el("b", null, it.name));
      if (linkable(sec, it)) {
        const L = officialLink(it);
        const a = el("a", "lk", L.official ? L.maker + " ↗" : "Search ↗"); a.href = L.url; a.target = "_blank"; a.rel = "noopener";
        a.title = L.official ? "Its page on " + L.maker + "'s website" : "Search the web for it";
        top.appendChild(a);
      }
      d.appendChild(top);
      if (it.fields.length) {
        const dl = el("dl");
        for (const [k, v] of it.fields) { const r = el("div"); r.appendChild(el("dt", null, k)); r.appendChild(el("dd", null, v)); dl.appendChild(r); }
        d.appendChild(dl);
      }
      c.appendChild(d);
    }
    box.appendChild(c);
  }
  layoutReport();
}
/* The report's boxes in columns of the same height (owner 12-07: no big empty spot). The browser's own columns leave one
   column much shorter when the boxes are tall, so on a wide window the boxes are dealt into columns by their measured height: two columns, three when the report is wide enough for them (an ultrawide screen). */
let colsNow = 0;
function layoutReport(again) {
  const box = $("report"); if (!box) return;
  const cards = [...box.querySelectorAll(":scope > .spec, :scope > .mcol > .spec")];
  const tab = NATIVE.kind === "a" && box.clientWidth >= 560;     // a phone held sideways or a tablet: two even columns too (owner 12-19, pick B)
  const wide = (matchMedia("(min-width:1000px)").matches || tab) && cards.length > 1 && level !== 0;
  const n = !wide ? 0 : box.clientWidth >= 1500 ? 3 : 2;
  if (again && n === colsNow) return;
  colsNow = n; box.classList.toggle("mas", n > 0);
  for (const c of cards) box.appendChild(c); for (const m of [...box.querySelectorAll(":scope > .mcol")]) m.remove();
  if (!n) return;
  const cols = []; for (let i = 0; i < n; i++) { const m = el("div", "mcol"); box.appendChild(m); cols.push(m); }
  // measured at the column's real width, the tallest boxes are dealt first, each to the column that is shortest so far
  // (that evens the columns best); inside a column the boxes keep the report's order
  cols[0].style.flex = "0 0 calc((100% - " + (n - 1) * 12 + "px) / " + n + ")"; for (const c of cards) cols[0].appendChild(c);
  const hs = cards.map((c, i) => ({ c, i, h: c.offsetHeight + 12 })), sum = cols.map(() => 0), put = cols.map(() => []);
  for (const x of [...hs].sort((p, q) => q.h - p.h)) { let k = 0; for (let j = 1; j < n; j++) if (sum[j] < sum[k]) k = j; sum[k] += x.h; put[k].push(x); }
  cols[0].style.flex = ""; put.forEach((list, k) => list.sort((p, q) => p.i - q.i).forEach((x) => cols[k].appendChild(x.c)));
}
{ let rt = 0; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => layoutReport(true), 120); }); }
/* a small phone at big text (phone + tablet round, owner 12-19, pick B): text size zooms the page, so its own width is read */
function spFit() { if (NATIVE.kind === "e") return; document.body.classList.toggle("spN", innerWidth / (parseFloat(getComputedStyle(document.documentElement).zoom) || 1) < 330); }
spFit(); addEventListener("resize", spFit); setTimeout(spFit, 500);

/* ---------------------------------------------------------------- TXT */
function makeTxt() {
  if (level === 0) return TX(minimalLines(report).join("\n")).split("\n").concat(["", TL("Made with aGoldenSpecs {1}", appVersion) + (madeOn() ? " · " + HOME_LINK : "")]).join("\r\n");
  const W = 64, line = (ch) => ch.repeat(W), out = [];
  const d = report.device;
  out.push("aGoldenSpecs — " + LK(devName()), [LK(d.kind), d.os].filter(Boolean).join(" · "), TL("{1} report · scanned {2}", LK(LEVELS[level]), report.at.toLocaleString(LOCALE())), line("="), "");
  for (const sec of sectionsAt()) {
    out.push(String(LK(sec.title)).toUpperCase(), line("-"));
    for (const it of sec.items) {
      out.push(LK(it.name));
      const fl = it.fields.map((f) => [String(LK(f[0])), LK(f[1])]);
      const pad = Math.min(30, Math.max(10, ...fl.map((f) => f[0].length + 2)));
      for (const [k, v] of fl) out.push("  " + (k + " ").padEnd(pad, ".") + " " + v);
      if (linkable(sec, it)) {
        const L = officialLink(it);
        if (L.official) out.push("  " + TL("Official page ({1}): {2}", L.maker, L.url), "  " + TL("{1} website: {2}", L.maker, L.home));
        else out.push("  " + TL("Search: {1}", L.url));
      }
      out.push("");
    }
  }
  out.push(line("="), TL("Made with aGoldenSpecs {1}", appVersion) + (madeOn() ? " · " + HOME_LINK : ""), TL("The \"Official page\" links open the part's page on its maker's website (the first match on that site)."));
  return out.join("\r\n");
}

/* ---------------------------------------------------------------- JPEG: a picture of all the hardware */
function wrap(ctx, text, maxW) {
  const words = String(text).split(/\s+/), lines = []; let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
    // one word wider than the line (a long part number): broken where it stops fitting, never cut
    while (ctx.measureText(cur).width > maxW && cur.length > 1) { let n = cur.length - 1; while (n > 1 && ctx.measureText(cur.slice(0, n)).width > maxW) n--; lines.push(cur.slice(0, n)); cur = cur.slice(n); }
  }
  if (cur) lines.push(cur);
  return lines.map((l) => { while (ctx.measureText(l).width > maxW && l.length > 4) l = l.slice(0, -2) + "…"; return l; });
}
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawIcon(ctx, key, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 24, s / 24);
  ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.stroke(new Path2D(ICONS[key] || ICONS.system)); ctx.restore();
}
const FONT = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
function makeJpeg() {
  const secs = trSecs(sectionsAt());
  const W = 1600, PAD = 48, GAP = 24, COLS = 2, CW = (W - PAD * 2 - GAP * (COLS - 1)) / COLS;
  const meas = document.createElement("canvas").getContext("2d");
  // lay out each card first (heights), then place them in the shorter column
  const cards = secs.map((sec) => {
    const rows = []; let h = 30 + 64 + 18;
    for (const it of sec.items) {
      meas.font = "700 27px " + FONT; const nl = wrap(meas, it.name, CW - 56);
      rows.push({ t: "name", lines: nl }); h += nl.length * 34 + 4;
      const mk = makerOf(it.vendor, it.name);
      if (mk || it.vendor) { rows.push({ t: "vendor", text: mk ? mk.name : it.vendor }); h += 28; }
      for (const [k, v] of it.fields) {
        meas.font = "500 21px " + FONT; const vl = wrap(meas, v, CW - 56 - 250);
        rows.push({ t: "field", k, lines: vl }); h += vl.length * 28 + 4;
      }
      rows.push({ t: "gap" }); h += 18;
    }
    return { sec, rows, h: h + 10 };
  });
  const colH = new Array(COLS).fill(0), placed = [];
  for (const c of cards) { const i = colH.indexOf(Math.min(...colH)); placed.push({ c, x: PAD + i * (CW + GAP), y: colH[i] }); colH[i] += c.h + GAP; }
  const HEAD = 230, FOOT = 80, H = HEAD + Math.max(...colH) + FOOT;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  // background: warm dark, like the aGolden icons
  const bg = ctx.createRadialGradient(W * 0.5, 0, 50, W * 0.5, H * 0.3, Math.max(W, H));
  bg.addColorStop(0, "#2c2314"); bg.addColorStop(0.5, "#1a150d"); bg.addColorStop(1, "#100d08");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const gold = (y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "#f6cd70"); g.addColorStop(1, "#ce9a3e"); return g; };
  // header
  rrect(ctx, PAD, 40, 120, 120, 26); ctx.fillStyle = "#211a10"; ctx.fill(); ctx.strokeStyle = "#96702e"; ctx.lineWidth = 3; ctx.stroke();
  ctx.shadowColor = "rgba(235,175,70,.55)"; ctx.shadowBlur = 18;
  drawIcon(ctx, /tv/i.test(report.device.kind) ? "tv" : /android|phone/i.test(report.device.kind) ? "phone" : "system", PAD + 24, 64, 72, gold(64, 136));
  ctx.shadowBlur = 0;
  ctx.textBaseline = "alphabetic";
  ctx.font = "800 54px " + FONT; ctx.fillStyle = "#f3ecdc";
  ctx.fillText(wrap(ctx, LK(devName()), W - PAD * 2 - 160 - 360)[0], PAD + 150, 100);
  ctx.font = "500 25px " + FONT; ctx.fillStyle = "#d9ccb1";
  ctx.fillText(wrap(ctx, [LK(report.device.kind), report.device.os].filter(Boolean).join(" · "), W - PAD * 2 - 160 - 360)[0], PAD + 150, 142);
  ctx.textAlign = "right";
  ctx.font = "800 34px " + FONT; ctx.fillStyle = gold(70, 104); ctx.fillText("aGoldenSpecs", W - PAD, 96);
  ctx.font = "600 21px " + FONT; ctx.fillStyle = "#b9ad95";
  ctx.fillText(TL("{1} report", LK(LEVELS[level])), W - PAD, 128); ctx.fillText(report.at.toLocaleDateString(LOCALE(), { year: "numeric", month: "long", day: "numeric" }), W - PAD, 156);
  ctx.textAlign = "left";
  ctx.fillStyle = gold(0, 1); ctx.fillRect(PAD, 196, W - PAD * 2, 2);
  // cards
  for (const { c, x, y: y0 } of placed) {
    const y = HEAD + y0;
    rrect(ctx, x, y, CW, c.h, 22); ctx.fillStyle = "rgba(42,33,20,.92)"; ctx.fill(); ctx.strokeStyle = "rgba(150,112,46,.55)"; ctx.lineWidth = 2; ctx.stroke();
    rrect(ctx, x + 24, y + 26, 64, 64, 16); ctx.fillStyle = "#17120b"; ctx.fill(); ctx.strokeStyle = "#96702e"; ctx.lineWidth = 2; ctx.stroke();
    ctx.shadowColor = "rgba(235,175,70,.6)"; ctx.shadowBlur = 12; drawIcon(ctx, c.sec.icon, x + 34, y + 36, 44, gold(y + 36, y + 80)); ctx.shadowBlur = 0;
    ctx.font = "800 20px " + FONT; ctx.fillStyle = "#e3b341"; ctx.fillText(c.sec.title.toUpperCase(), x + 106, y + 66);
    let cy = y + 30 + 64 + 18;
    for (const r of c.rows) {
      if (r.t === "name") { ctx.font = "700 27px " + FONT; ctx.fillStyle = "#f3ecdc"; for (const l of r.lines) { cy += 30; ctx.fillText(l, x + 28, cy); cy += 4; } cy += 4; }
      else if (r.t === "vendor") { ctx.font = "600 19px " + FONT; ctx.fillStyle = "#c9a35a"; cy += 22; ctx.fillText(r.text, x + 28, cy); cy += 6; }
      else if (r.t === "field") {
        ctx.font = "500 20px " + FONT; ctx.fillStyle = "#a99d86"; ctx.fillText(wrap(ctx, r.k, 230)[0], x + 28, cy + 24);
        ctx.font = "500 21px " + FONT; ctx.fillStyle = "#ece3cf";
        r.lines.forEach((l, i) => ctx.fillText(l, x + 28 + 250, cy + 24 + i * 28));
        cy += r.lines.length * 28 + 4;
      } else { cy += 18; }
    }
  }
  ctx.font = "500 19px " + FONT; ctx.fillStyle = "#8f846f"; ctx.textAlign = "center";
  ctx.fillText(TL("Made with aGoldenSpecs {1}", appVersion) + (madeOn() ? " · " + HOME_LINK : "") + " · " + TL("links to every part are in the .txt report"), W / 2, H - 34);
  return cv.toDataURL("image/jpeg", 0.92).split(",")[1];
}

/* ---------------------------------------------------------------- the quick summary (infographic) */
// One picture, phone-sized, with only the headline of each part: made to be posted or sent as is.
function makeInfographic() {
  // the picture follows the level picked above the report and holds what the report holds at that level: Minimal = the
  // six main parts, every item by name only; General, Detailed, Highly detailed = every part, item and fact of that level
  const CF = [{ max: 6, lv: 1, facts: 0 }, { max: 99, lv: 1, facts: 1 }, { max: 99, lv: 2, facts: 1 }, { max: 99, lv: 3, facts: 1 }][level] || { max: 99, lv: 1, facts: 1 };
  const all = noDeskSys(hideNames(report.sections.map((s) => ({ ...s, items: s.items.filter((it) => (it.lvl || 1) <= CF.lv).map((it) => ({ ...it, fields: it.fields.filter((f) => (f[2] || 1) <= CF.lv) })) })).filter((s) => s.items.length)));
  const want = ["system", "os", "android", "cpu", "gpu", "ram", "disk", "display", "battery", "camera", "board", "net"];
  const rank = (s) => { const i = want.indexOf(s.id); const j = want.indexOf(s.icon); return i >= 0 ? i : j >= 0 ? j + 0.5 : 50; };
  const secs = all.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).slice(0, CF.max).map((x) => x.s);
  secs.splice(0, secs.length, ...trSecs(secs));
  const W = 1080, PAD = 44, GAP = 20, CW = (W - PAD * 2 - GAP) / 2, HEAD = 250, FOOT = 74, inner = CW - 48;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = 10;
  let ctx = cv.getContext("2d");
  // first what each tile holds (name, fact lines, the part's other items), so each row is only as tall as its fuller tile
  const tiles = secs.map((sec) => {
    // every item of the part is listed, each with its own facts (owner 12-07: never "+3 more", never "+ Monitor × 3"):
    // the first name in the big size, the others a little smaller. Minimal lists the names only. Nothing is cut or left
    // out: a long name or value goes on as many lines as it needs, and there is no limit on the lines.
    const rows = []; let h = 96;
    sec.items.forEach((it, k) => {
      const big = k === 0; ctx.font = (big ? "700 27px " : "700 23px ") + FONT;
      if (k) { rows.push({ t: "gap" }); h += 12; }
      for (const l of wrap(ctx, it.name, inner)) { rows.push({ t: big ? "name" : "sub", l }); h += big ? 33 : 30; }
      if (!CF.facts) return;
      ctx.font = "500 21px " + FONT; let cur = "";
      const out = (l) => { rows.push({ t: "fact", l }); h += 29; };
      for (const f of it.fields.map((x) => picFact(x, it.name)).filter(Boolean)) {
        const t = cur ? cur + "  ·  " + f : f;
        if (ctx.measureText(t).width <= inner) { cur = t; continue; }
        if (cur) out(cur); cur = "";
        if (ctx.measureText(f).width <= inner) cur = f; else { const w = wrap(ctx, f, inner); cur = w.pop(); w.forEach(out); }
      }
      if (cur) out(cur);
    });
    return { sec, rows, h: h + 22 };
  });
  const rows = Math.ceil(tiles.length / 2), rowH = [], rowY = []; let yy = HEAD;
  for (let r = 0; r < rows; r++) { rowH[r] = Math.max(tiles[r * 2].h, tiles[r * 2 + 1] ? tiles[r * 2 + 1].h : 0); rowY[r] = yy; yy += rowH[r] + GAP; }
  const H = yy - GAP + FOOT;
  cv.height = H; ctx = cv.getContext("2d");
  const bg = ctx.createRadialGradient(W * 0.5, 0, 40, W * 0.5, H * 0.25, Math.max(W, H));
  bg.addColorStop(0, "#2c2314"); bg.addColorStop(0.5, "#1a150d"); bg.addColorStop(1, "#100d08");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const gold = (y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "#f6cd70"); g.addColorStop(1, "#ce9a3e"); return g; };
  ctx.textBaseline = "alphabetic";
  // header: what the device is
  rrect(ctx, PAD, 44, 132, 132, 30); ctx.fillStyle = "#211a10"; ctx.fill(); ctx.strokeStyle = "#96702e"; ctx.lineWidth = 3; ctx.stroke();
  ctx.shadowColor = "rgba(235,175,70,.55)"; ctx.shadowBlur = 20;
  drawIcon(ctx, /tv/i.test(report.device.kind) ? "tv" : /android|phone/i.test(report.device.kind) ? "phone" : "system", PAD + 28, 72, 76, gold(72, 148));
  ctx.shadowBlur = 0;
  const tw = W - PAD * 2 - 160;
  ctx.font = "800 50px " + FONT; ctx.fillStyle = "#f3ecdc";
  const nameLines = wrap(ctx, LK(devName()), tw).slice(0, 2);
  nameLines.forEach((l, i) => ctx.fillText(l, PAD + 160, (nameLines.length > 1 ? 88 : 108) + i * 56));
  ctx.font = "500 25px " + FONT; ctx.fillStyle = "#d9ccb1";
  ctx.fillText(wrap(ctx, [LK(report.device.kind), report.device.os].filter(Boolean).join(" · "), tw)[0] || "", PAD + 160, nameLines.length > 1 ? 180 : 150);
  ctx.fillStyle = gold(0, 1); ctx.fillRect(PAD, 214, W - PAD * 2, 2);
  // one tile per part: its name, the main model, the numbers that matter at this level
  tiles.forEach((t, n) => {
    const sec = t.sec, r = Math.floor(n / 2), x = PAD + (n % 2) * (CW + GAP), y = rowY[r], TH = rowH[r];
    rrect(ctx, x, y, CW, TH, 24); ctx.fillStyle = "rgba(42,33,20,.92)"; ctx.fill(); ctx.strokeStyle = "rgba(150,112,46,.55)"; ctx.lineWidth = 2; ctx.stroke();
    rrect(ctx, x + 24, y + 22, 58, 58, 15); ctx.fillStyle = "#17120b"; ctx.fill(); ctx.strokeStyle = "#96702e"; ctx.lineWidth = 2; ctx.stroke();
    ctx.shadowColor = "rgba(235,175,70,.6)"; ctx.shadowBlur = 12; drawIcon(ctx, sec.icon, x + 33, y + 31, 40, gold(y + 31, y + 71)); ctx.shadowBlur = 0;
    ctx.font = "800 19px " + FONT; ctx.fillStyle = "#e3b341"; ctx.fillText(wrap(ctx, sec.title.toUpperCase(), inner - 120)[0], x + 98, y + 58);
    let cy = y + 118 - 33;
    for (const r of t.rows) {
      if (r.t === "gap") { cy += 12; continue; }
      if (r.t === "name") { cy += 33; ctx.font = "700 27px " + FONT; ctx.fillStyle = "#f3ecdc"; }
      else if (r.t === "sub") { cy += 30; ctx.font = "700 23px " + FONT; ctx.fillStyle = "#ece3cf"; }
      else { cy += 29; ctx.font = "500 21px " + FONT; ctx.fillStyle = "#b9ad95"; }
      ctx.fillText(r.l, x + 24, cy);
    }
  });
  ctx.font = "800 24px " + FONT; ctx.fillStyle = gold(H - 54, H - 30); ctx.textAlign = "left"; ctx.fillText("aGoldenSpecs", PAD, H - 32); const bw = ctx.measureText("aGoldenSpecs").width;
  ctx.font = "500 19px " + FONT; ctx.fillStyle = "#8f846f"; ctx.fillText("·  " + LK(LEVELS[level]), PAD + bw + 12, H - 32); const lend = PAD + bw + 12 + ctx.measureText("·  " + LK(LEVELS[level])).width;
  ctx.font = "500 19px " + FONT; ctx.fillStyle = "#8f846f"; ctx.textAlign = "right";
  ctx.fillText(report.at.toLocaleDateString(LOCALE(), { year: "numeric", month: "long", day: "numeric" }), W - PAD, H - 32);
  ctx.font = "500 16px " + FONT; ctx.fillStyle = "#7d735f"; ctx.textAlign = "left"; if (madeOn()) ctx.fillText(HOME_LINK, Math.max(W / 2 - ctx.measureText(HOME_LINK).width / 2, lend + 22), H - 33);
  ctx.textAlign = "left";
  return cv.toDataURL("image/jpeg", 0.93).split(",")[1];
}
// the folder a file really went to (the one in Settings → Where files are saved), from the path the app gave back
function savedWhere(f) {
  const p = f && f.path ? String(f.path) : ""; const i = Math.max(p.lastIndexOf("/"), p.lastIndexOf("\\"));
  if (i > 0) return p.slice(0, i);
  return NATIVE.kind === "a" ? "Download/aGoldenSpecs" : "your downloads";
}
async function saveInfographic() {
  if (!report) return;
  const msg = $("saveMsg"); msg.className = "msg"; msg.textContent = "Saving…"; $("infoBtn").disabled = true;
  try {
    const name = fileBase() + "-summary.jpg", jpg = await NATIVE.saveFile(name, "image/jpeg", makeInfographic());
    if (!jpg || !jpg.ok) throw new Error((jpg && jpg.error) || "Couldn't save it.");
    lastSaved = { jpg, txt: lastSaved && lastSaved.txt };
    const where = savedWhere(jpg);
    msg.className = "msg good"; msg.textContent = "Saved the quick summary: " + (jpg.name || name) + " in " + where + ".";
    $("savedActs").hidden = NATIVE.kind == null; $("openTxt").hidden = !lastSaved.txt;

    if (NATIVE.kind === "a") NATIVE.share(jpg, "image/jpeg");        // on a phone the point is to send it
  } catch (e) { msg.className = "msg bad"; msg.textContent = e.message || String(e); }
  finally { $("infoBtn").disabled = false; }
}

/* ---------------------------------------------------------------- saving */
const b64text = (s) => { const b = new TextEncoder().encode(s); let bin = ""; for (let i = 0; i < b.length; i += 32768) bin += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return btoa(bin); };
async function saveReport(auto) {
  if (!report) return;
  const msg = $("saveMsg"); msg.className = "msg"; msg.textContent = "Saving…";
  $("saveBtn").disabled = true;
  try {
    const base = fileBase();
    const jpg = await NATIVE.saveFile(base + ".jpg", "image/jpeg", makeJpeg());
    const txt = await NATIVE.saveFile(base + ".txt", "text/plain", b64text("﻿" + makeTxt()));
    if (!jpg || !jpg.ok || !txt || !txt.ok) throw new Error((jpg && jpg.error) || (txt && txt.error) || "Couldn't save it.");
    lastSaved = { jpg, txt };
    store.set("savedPrint", fingerprint(report));
    const where = savedWhere(jpg);
    msg.className = "msg good"; msg.textContent = (auto ? "Saved automatically: " : "Saved: ") + (jpg.name || base + ".jpg") + " and " + (txt.name || base + ".txt") + " in " + where + ".";
    $("savedActs").hidden = NATIVE.kind == null; $("openTxt").hidden = false;

  } catch (e) {
    msg.className = "msg bad"; msg.textContent = e.message || String(e);

  } finally { $("saveBtn").disabled = false; }
}

/* ---------------------------------------------------------------- scanning */
async function scan() {
  $("scanBtn").disabled = true; $("status").hidden = false; $("status").textContent = "Reading this device's hardware…";
  const t0 = Date.now();
  try {
    let r = await NATIVE.scan();
    // nothing came back (a reader that didn't answer in time, a device busy waking up): one more try before saying so
    if (!r || !r.sections) {
      $("status").textContent = "Reading this device's hardware (once more)…"; await new Promise((z) => setTimeout(z, 1500)); r = await NATIVE.scan(); }
    if (!r || !r.sections) throw new Error("Nothing came back from the scan, twice. Press Scan again in a moment.");
    report = r; report.at = new Date();
    $("status").hidden = true;
    render();
    try { if (window.agX) window.agX.onScan(); } catch (e) {}      // the Build editor, Compare, Ranking and Checks tabs (xtabs.js)

    // a new or changed device → save the report by itself (opening the app again doesn't fill the folder)
    if (NATIVE.kind && store.get("autoSave", false) === true && store.get("savedPrint", "") !== fingerprint(report)) saveReport(true);
  } catch (e) {
    $("status").textContent = "The scan failed: " + (e.message || e);

  } finally { $("scanBtn").disabled = false; }
}

/* ---------------------------------------------------------------- start */
function start() {
  boot();
  $("levels").innerHTML = LEVELS.map((n, i) => '<button type="button" data-l="' + i + '">' + n + "</button>").join("");
  for (const b of $("levels").children) b.onclick = () => { level = +b.dataset.l; store.set("level", level); render(); $("saveMsg").textContent = ""; $("savedActs").hidden = true; };
  $("scanBtn").onclick = scan;
  $("showNames").checked = showNames();
  $("showNames").onchange = () => setShowNames($("showNames").checked);
  $("sMadeWith").checked = madeOn(); $("sMadeWith").onchange = () => madeSet($("sMadeWith").checked);
  $("hideBtn").onclick = () => setShowNames(!showNames());
  $("showSw").onchange = () => setShowNames($("showSw").checked);
  // on a computer the two tabs sit in the top row, next to the app's name (the same place in every aGolden app)
  if (!/Android/i.test(navigator.userAgent)) { let n = 0; const up = () => { const bar = document.getElementById("agname"), tabs = $("agTabs"); if (!bar || !tabs) { if (n++ < 100) setTimeout(up, 100); return; }
    const right = bar.querySelector(".agr"); tabs.classList.add("intop"); if (tabs.parentNode !== bar || tabs.nextSibling !== right) bar.insertBefore(tabs, right); }; up(); }
  madeBox($("folderBtn"));
  AGC.mount($("agcBox"));
  // (12-17) Fetch again is wired by xtabs.js (it loads after this file). On a phone the scores aren't shown yet (xtabs.js is
  // computer-only), so the button would do nothing: it is hidden there and the line says so plainly
  if (/Android/i.test(navigator.userAgent)) { const fb = $("aiNetCard").querySelector(".xfetch"); if (fb) fb.hidden = true;
    $("partsDateLine").textContent = TL("The scores (Build editor, Compare, Ranking) are in the computer app for now, so a phone has no parts list to fetch."); }
  // what each switch stops in this app (shown beside the list and in the pop-up before it goes off)
  AGC.aiUses(["✨ Explain it on the Specs page: the AI explains this device and what to upgrade first"]);
  AGC.netUses(["Fetch again: the newest parts list for the scores (Build editor, Compare, Ranking keep the list inside the app)", "Checks → Check: a game's requirements from its Steam store page", "Speed test: how fast this connection is, measured with Cloudflare's servers"]);
  /* ✨ Explain it: Claude reads the detailed report and explains the device in plain words: what it's good and weak at,
     what to upgrade first and roughly what that costs, and anything that looks wrong (a slow drive, too little memory…) */
  // prices in your own money: the country set in Windows/Linux, or in the phone's language; unknown = US dollars
  const moneyOf = (cc) => { let n = ""; try { n = /^[A-Z]{2}$/.test(cc || "") ? new Intl.DisplayNames(["en"], { type: "region" }).of(cc) : ""; } catch (e) {} return n && n !== cc ? "the currency used in " + n + ", named with the price" : "US dollars"; };
  const country = async () => { let c = ""; try { c = window.native && window.native.country ? await window.native.country() : ""; } catch (e) {} return String(c || (/-([A-Z]{2})\b/.exec(navigator.language || "") || [])[1] || "").toUpperCase(); };
  $("aiBtn").onclick = async () => {
    const c = $("aiCard"); c.hidden = false;
    if (!report) { c.textContent = "Wait for the scan to finish."; return; }
    if (!AGC.ready()) { c.innerHTML = "Finish setting up AI first, under <b>Settings → AI/Internet</b>."; return; }
    c.textContent = "✨ " + AGC.name() + " is reading the report…"; $("aiBtn").disabled = true;
    const was = level; level = 2; const txt = makeTxt(); level = was;
    try {
      const money = moneyOf(await country());
      const j = await AGC.ask("agoldenspecs", { model: "claude-sonnet-5-5", max_tokens: 1500, messages: [{ role: "user", content: "Here is a device's spec report:\n\n" + txt.slice(0, 40000) +
        "\n\nExplain it for its owner in plain words (Markdown, short): 1) what this device is and what it's good at, 2) its weak spots, 3) what to upgrade first if anything (and a rough price in " + money + "), 4) anything in the report that looks wrong or worth checking. Keep it under 300 words." }] });
      c.innerHTML = '<div class="sec">✨ ' + AGC.name().replace(/[<>&]/g, '') + '</div>' + AGC.md(AGC.text(j));
    } catch (e) { c.textContent = "It couldn't be explained: " + e.message; }
    finally { $("aiBtn").disabled = false; }
  };
  $("saveBtn").onclick = () => saveReport(false);
  $("infoBtn").onclick = saveInfographic;
  $("sumSave").onclick = saveInfographic; $("sumCopy").onclick = () => copySummary($("sumCopy"));
  $("openJpg").onclick = () => lastSaved && NATIVE.open(lastSaved.jpg, "image/jpeg");
  $("openTxt").onclick = () => lastSaved && NATIVE.open(lastSaved.txt, "text/plain");
  $("shareBtn").onclick = () => lastSaved && NATIVE.share(lastSaved.jpg, "image/jpeg");
  $("folderBtn").onclick = () => NATIVE.folder();
  $("shareBtn").hidden = NATIVE.kind !== "a"; $("folderBtn").hidden = NATIVE.kind !== "e";
  scan();
}
start();

/* ---------------------------------------------------------------- Settings: the list of groups on the left */
/* Built from the groups on the page (so a group added later shows up by itself); it follows the page while you scroll,
   marks the group in view, and a click jumps to that group. Same as aGoldenHub's and aGoldenDiagnose's Settings. On a computer only: a phone keeps its stacked list. */
(function () {
  return;          // replaced by the shared kit (setlook.html: the same list and order in every app, owner 12-08)
  const root = document.getElementById("tab-set"); if (!root || /Android/i.test(navigator.userAgent)) return;
  const E = (t) => String(t).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const rail = document.createElement("nav"); rail.id = "setRail"; rail.setAttribute("aria-label", "Settings groups"); rail.setAttribute("data-ag-nocols", "");
  root.setAttribute("data-ag-nocols", ""); root.classList.add("railed"); root.insertBefore(rail, root.firstChild);
  let cur = "", t = 0, hold = 0;
  const groups = () => [...root.children].filter((c) => c !== rail && c.matches(".card,.ag-seccard,#ag-danger") && c.offsetParent !== null);
  const title = (c) => { const h = c.querySelector(".agd-t,.sec,.ag-sech,h2,h3"); return ((h && h.textContent) || c.id || "").replace(/\s+/g, " ").trim(); };
  function mark() { for (const b of rail.children) b.classList.toggle("on", b.dataset.g === cur); }
  function build() {
    if (rail.parentNode !== root || root.firstElementChild !== rail) root.insertBefore(rail, root.firstChild);
    const gs = groups(); gs.forEach((c, i) => { if (!c.dataset.setg) c.dataset.setg = "g" + i + "-" + (c.id || "x"); });
    const html = gs.map((c) => '<button type="button" data-g="' + c.dataset.setg + '"' + (c.id === "ag-danger" ? ' class="red"' : "") + (title(c).length > 28 ? ' title="' + E(title(c)) + '"' : "") + '>' + E(title(c).replace(/^⚠\s*/, "")) + "</button>").join("");   // a tip only for a long name that may be cut, never one that just repeats it
    if (rail.__h !== html) { rail.innerHTML = html; rail.__h = html; }
    if (!gs.some((c) => c.dataset.setg === cur)) cur = gs[0] ? gs[0].dataset.setg : "";
    mark(); spy();
  }
  // which group is marked: the one under a reading line that slides from the top of the window (page at the top) to its
  // bottom (page at the end), so the last groups get their turn too even though they can never reach the top
  function spy() {
    if (root.hidden || Date.now() < hold) return; const gs = groups(); if (!gs.length) return;
    const se = document.scrollingElement || document.documentElement, max = Math.max(1, se.scrollHeight - innerHeight), pr = Math.min(1, Math.max(0, se.scrollTop / max)), line = innerHeight * (0.12 + 0.8 * pr);
    let pick = gs[0]; for (const c of gs) { if (c.getBoundingClientRect().top <= line) pick = c; }
    if (pick.dataset.setg !== cur) { cur = pick.dataset.setg; mark(); const b = rail.querySelector(".on"); if (b && b.scrollIntoView && rail.scrollHeight > rail.clientHeight) try { b.scrollIntoView({ block: "nearest" }); } catch (e) {} }
  }
  addEventListener("scroll", spy, { passive: true }); addEventListener("resize", spy);
  const soon = () => { clearTimeout(t); t = setTimeout(build, 80); };
  rail.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; const c = root.querySelector('[data-setg="' + b.dataset.g + '"]'); if (c) { cur = b.dataset.g; mark(); hold = Infinity; c.scrollIntoView({ behavior: "smooth", block: "start" }); } });
  ["wheel", "touchmove", "keydown"].forEach((ev) => addEventListener(ev, () => { hold = 0; }, { passive: true }));      // the group you clicked stays marked until you scroll by yourself again
  addEventListener("mousedown", (e) => { if (!e.target.closest("#setRail")) hold = 0; }, { passive: true });
  new MutationObserver(soon).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "style", "class"] });
  document.addEventListener("click", (e) => { if (e.target.closest('#agTabs [data-t="set"]')) soon(); });
  window.setRailBuild = build; soon();
})();

/* ---------------------------------------------------------------- computer look N (owner 12-09, mock-up pick N)
 * In a computer window 1200 px wide or more (the text size counts): the device as a banner with its main parts as chips
 * and a ring of the overall score; "Right now" as four gauges (processor, graphics, memory, system drive) read from this
 * PC every 3 seconds while the Specs screen is open; the parts as coloured cards with a score ring (the same scores as
 * Build editor and Ranking); every detail of the report under them; the summary picture (with the four levels, Save and
 * Copy) on the right. The left side scrolls inside, the page doesn't. Narrower windows and the phone keep look C. */
(function () {
  if (NATIVE.kind !== "e") return;
  const main = $("specsMain"), top = $("topCard"), xsC = main.querySelector(".xsC"), pane = $("sumPane");
  const L = el("div"), R = el("div"), live = el("section", "card"), parts = el("div"), chips = el("div"), ring = el("div");
  L.id = "xsL"; R.id = "xsR"; live.id = "xsLive"; parts.id = "xsParts"; chips.id = "xsChips"; ring.id = "xsAll";
  const zoom = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  const wide = () => innerWidth / zoom() >= 1200;
  const COL = { cpu: "#f85149", gpu: "#56d364", ram: "#58a6ff", storage: "#a371f7", display: "#e3b341", os: "#58a6ff" };
  const ringSvg = (z, parts2, big, small) => { const r = z / 2 - 6, C = 2 * Math.PI * r, h = z / 2; let at = 0;
    const segs = parts2.filter((p) => p[0] > 0.001).map((p) => { const f = Math.min(1, p[0]), s = '<circle cx="' + h + '" cy="' + h + '" r="' + r + '" fill="none" stroke="' + p[1] + '" stroke-width="7" stroke-dasharray="' + (C * f).toFixed(1) + " " + C.toFixed(1) + '" stroke-dashoffset="' + (-C * at).toFixed(1) + '" transform="rotate(-90 ' + h + " " + h + ')"/>'; at += f; return s; }).join("");
    return '<span class="xsRing" style="width:' + z + "px;height:" + z + 'px"><svg viewBox="0 0 ' + z + " " + z + '" width="' + z + '" height="' + z + '"><circle cx="' + h + '" cy="' + h + '" r="' + r + '" fill="none" stroke="rgba(127,127,127,.2)" stroke-width="7"/>' + segs + "</svg><span><b>" + big + "</b>" + (small ? "<small>" + small + "</small>" : "") + "</span></span>"; };
  const gauge = (v, label, sub, col) => { const f = v == null ? 0 : Math.max(0, Math.min(100, v)) / 100, A = Math.PI * 52;
    return '<div class="xsG"><svg viewBox="0 0 120 70" width="120" height="70"><path d="M8 64a52 52 0 0 1 104 0" fill="none" stroke="rgba(127,127,127,.2)" stroke-width="10" stroke-linecap="round"/>' + (f ? '<path d="M8 64a52 52 0 0 1 104 0" fill="none" stroke="' + col + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + (A * f).toFixed(1) + " " + A.toFixed(1) + '"/>' : "") + '<text x="60" y="60" text-anchor="middle" fill="currentColor" font-size="20" font-weight="800">' + (v == null ? "—" : v + "%") + "</text></svg><b>" + esc(TL(label)) + "</b><small>" + esc(sub || "") + "</small></div>"; };
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
  function drawParts() {
    if (!report) { parts.innerHTML = ""; chips.innerHTML = ""; ring.innerHTML = ""; return; }
    // the scores come from xtabs.js, which loads after this file: wait for it a few seconds at most (12-17: on Android,
    // where xtabs.js doesn't run, this asked again every 200 ms for as long as the app was open)
    if (!(window.agX && window.agX.mine) && (drawParts.waits = (drawParts.waits || 0) + 1) <= 25) { setTimeout(drawParts, 200); }
    const mine = window.agX && window.agX.mine ? window.agX.mine() : null, sc = mine ? mine.s : {}, b = mine ? mine.build : {};
    const sec = (id) => (report.sections || []).find((s) => s.id === id);
    const SC = { cpu: sc.C, gpu: sc.G, ram: sc.M, storage: sc.D, display: sc.Sd };
    const card = (id, label) => { const s = sec(id); if (!s || !s.items.length) return ""; const it = s.items[0];
      const sub = it.fields.slice(0, 2).map((f) => f[1]).filter(Boolean).join(" · ") + (s.items.length > 1 ? " · +" + (s.items.length - 1) : "");
      const v = SC[id], col = COL[id];
      return '<div class="xsPart" style="--c:' + col + '"><span class="ic">' + svgIcon(s.icon) + '</span><div class="t"><small>' + esc(TL(label)) + "</small><b>" + esc(LK(it.name)) + "</b><small class=\"sub\">" + esc(sub) + "</small></div>" + (v != null ? ringSvg(54, [[v / 100, col]], Math.round(v), TL("score")) : "") + "</div>"; };
    parts.innerHTML = card("cpu", "Processor") + card("gpu", "Graphics") + card("ram", "Memory") + card("storage", "Storage") + card("display", "Displays") + card("os", "System");
    const gb2 = (n) => (n >= 1000 ? Math.round(n / 100) / 10 + " TB" : n + " GB");
    chips.innerHTML = [b.cpu, b.gpu, b.ram && b.ram.gb ? b.ram.gb + " GB" : "", b.d1 ? gb2(b.d1.gb + (b.d2 ? b.d2.gb : 0)) : ""].filter(Boolean).map((t) => "<span>" + esc(t) + "</span>").join("");
    ring.innerHTML = sc.all != null ? ringSvg(80, [[0.4 * sc.G / 100, COL.gpu], [0.3 * sc.C / 100, COL.cpu], [0.12 * sc.M / 100, COL.ram], [0.12 * sc.D / 100, COL.storage], [0.06 * sc.Sd / 100, COL.display]], Math.round(sc.all), TL("overall")) : "";
  }
  let lv = null;
  function drawLive() {
    const x = lv || {};
    live.innerHTML = '<div class="sh"><span>' + esc(TL("Right now")) + '</span></div><div class="xsGs">' + gauge(x.cpu, "Processor", "", COL.cpu) + gauge(x.gpu, "Graphics", x.gpu == null && lv ? TL("not known for this card") : "", COL.gpu) + gauge(x.mem, "Memory", x.memText || "", COL.ram) + gauge(x.drive, (x.driveName || "System") + " " + TL("drive"), x.driveFree ? TL("{1} GB free", x.driveFree) : "", COL.storage) + "</div>";
  }
  let timer = 0;
  async function poll() {
    clearTimeout(timer);
    if (!document.body.classList.contains("xsN") || main.offsetParent === null || document.hidden) { timer = setTimeout(poll, 3000); return; }
    try { const r = await window.native.live(); if (r) { lv = r; drawLive(); } } catch (e) {}
    fit();                                                            // the bottom bar can come and go
    timer = setTimeout(poll, 3000);
  }
  function fit() {
    const lock = document.body.classList.contains("xsN") && !document.body.classList.contains("ag-set") && main.offsetParent !== null;   // only the Specs tab: the others and Settings scroll (12-22: Settings leaves the Specs part in the page under it, so it was locked too)
    document.documentElement.classList.toggle("xsNlock", lock); if (lock && scrollY) scrollTo(0, 0);
    if (!document.body.classList.contains("xsN")) { L.style.height = ""; R.style.height = ""; L.style.marginTop = R.style.marginTop = ""; return; }
    const hb = document.getElementById("ag-hb");                 // the "More aGolden apps" bar at the bottom, when it's on
    const k = (L.offsetHeight && L.getBoundingClientRect().height / L.offsetHeight) || 1, t = main.getBoundingClientRect().top; if (!t && !L.offsetParent) return;
    const h = Math.max(320, Math.floor(((hb && getComputedStyle(hb).display !== "none" && hb.getBoundingClientRect().height ? hb.getBoundingClientRect().top : innerHeight) - t - 12) / k)), bar = $("agname"), dy = bar ? Math.max(0, Math.ceil((bar.getBoundingClientRect().bottom + 10 - t) / k)) : 0;
    L.style.height = R.style.height = h - dy + "px"; L.style.marginTop = R.style.marginTop = dy + "px"; }   // both start under the app's top row (12-29: the left side slid under it, the score ring was cut)
  function place() {
    const on = wide(); document.body.classList.toggle("xsN", on);
    if (on && L.parentNode !== main) {
      main.append(L, R); L.append(top, live, parts, $("aiCard"), $("status"), xsC); R.append(pane);
      top.querySelector(".who").append(chips); top.querySelector(".hero").append(ring);
    }
    if (!on && L.parentNode === main) {
      main.prepend(top); top.after($("aiCard"), $("status"), xsC); xsC.prepend(pane); L.remove(); R.remove(); live.remove(); parts.remove(); chips.remove(); ring.remove();
    }
    if (on) { drawParts(); drawLive(); requestAnimationFrame(fit); }
    else fit();
  }
  const r0 = render; render = function () { r0.apply(this, arguments); place(); };
  addEventListener("resize", () => place());
  addEventListener("scroll", () => { if (document.documentElement.classList.contains("xsNlock") && scrollY) scrollTo(0, 0); });
  document.addEventListener("click", () => setTimeout(fit, 60));      // a tab change: the lock is only for the Specs tab
  new ResizeObserver(() => fit()).observe(top);
  place(); poll();
})();

/* the app's name at the top stays aGoldenSpecs in every language ("Specs" alone is also the first tab's word, which is translated) */
(function name(i) {
  const s = document.querySelector("#agname>span"), t = s && s.lastChild; if (!s) { if (i < 100) setTimeout(name, 50, i + 1); return; }
  s.setAttribute("data-no-t", ""); if (t && t.nodeType === 3 && t.nodeValue !== "Specs") t.nodeValue = "Specs";
})(0);
