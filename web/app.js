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
const linkable = (sec, it) => sec.id !== "min" && (!/^(Drive |Built-in screen|Monitor$|Battery$|Unknown|Wi-Fi$|Ethernet$|\d+(\.\d+)? GB .*memory$)/.test(it.name) && !["os"].includes(sec.id) || (sec.id === "os" && /windows|android/i.test(it.name)));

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

const visible = (sec) => sec.items.filter((it) => (it.lvl || 1) <= level).map((it) => ({ ...it, fields: it.fields.filter((f) => (f[2] || 1) <= level) }));
const sectionsAt = () => level === 0 ? [{ id: "min", title: "Minimal", icon: "system", items: minimalLines(report).map((l) => ({ name: l, vendor: "", fields: [] })) }]
  : report.sections.map((s) => ({ ...s, items: visible(s) })).filter((s) => s.items.length);
const stamp = (d) => { const z = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()); };
const fileBase = () => (report.device.name || "device").replace(/[^\w.-]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + "-" + stamp(report.at) + "-" + LVKEY[level];
const fingerprint = (r) => r.sections.map((s) => s.id + ":" + s.items.filter((i) => (i.lvl || 1) === 1).map((i) => i.name).join("|")).join("/");

/* ---------------------------------------------------------------- page */
function render() {
  const box = $("report"); box.innerHTML = "";
  if (!report) return;
  $("devName").textContent = report.device.name;
  $("devSub").textContent = [report.device.kind, report.device.os, [report.device.maker, report.device.model].filter(Boolean).join(" ")].filter(Boolean).join(" · ");
  $("devIcon").innerHTML = svgIcon(/tv/i.test(report.device.kind) ? "tv" : /android|phone|tablet/i.test(report.device.kind) ? "phone" : "system");
  for (const b of $("levels").children) b.classList.toggle("on", +b.dataset.l === level);
  if (level === 0) {
    const lines = minimalLines(report), c = el("section", "card spec");
    c.style.gridColumn = "1 / -1";
    const h = el("div", "sh"); h.innerHTML = svgIcon("system"); h.appendChild(el("span", null, "Minimal")); 
    const cp = el("button", "small", "Copy"); cp.type = "button"; cp.style.marginLeft = "auto";
    cp.onclick = async () => { try { await navigator.clipboard.writeText(lines.join("\n")); cp.textContent = "Copied"; } catch (e) { cp.textContent = "Couldn't copy"; } setTimeout(() => (cp.textContent = "Copy"), 1800); };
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
        for (const [k, v] of it.fields) { dl.appendChild(el("dt", null, k)); dl.appendChild(el("dd", null, v)); }
        d.appendChild(dl);
      }
      c.appendChild(d);
    }
    box.appendChild(c);
  }
}

/* ---------------------------------------------------------------- TXT */
function makeTxt() {
  if (level === 0) return minimalLines(report).concat(["", "Made with aGoldenSpecs " + appVersion]).join("\r\n");
  const W = 64, line = (ch) => ch.repeat(W), out = [];
  const d = report.device;
  out.push("aGoldenSpecs — " + d.name, [d.kind, d.os].filter(Boolean).join(" · "), LEVELS[level] + " report · scanned " + report.at.toLocaleString(), line("="), "");
  for (const sec of sectionsAt()) {
    out.push(sec.title.toUpperCase(), line("-"));
    for (const it of sec.items) {
      out.push(it.name);
      const pad = Math.min(26, Math.max(10, ...it.fields.map((f) => f[0].length + 2)));
      for (const [k, v] of it.fields) out.push("  " + (k + " ").padEnd(pad, ".") + " " + v);
      if (linkable(sec, it)) {
        const L = officialLink(it);
        if (L.official) out.push("  Official page (" + L.maker + "): " + L.url, "  " + L.maker + " website: " + L.home);
        else out.push("  Search: " + L.url);
      }
      out.push("");
    }
  }
  out.push(line("="), "Made with aGoldenSpecs " + appVersion, "The \"Official page\" links open the part's page on its maker's website (the first match on that site).");
  return out.join("\r\n");
}

/* ---------------------------------------------------------------- JPEG: a picture of all the hardware */
function wrap(ctx, text, maxW) {
  const words = String(text).split(/\s+/), lines = []; let cur = "";
  for (const w of words) {
    const t = cur ? cur + " " + w : w;
    if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t;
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
  const secs = sectionsAt();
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
  ctx.fillText(wrap(ctx, report.device.name, W - PAD * 2 - 160 - 360)[0], PAD + 150, 100);
  ctx.font = "500 25px " + FONT; ctx.fillStyle = "#d9ccb1";
  ctx.fillText(wrap(ctx, [report.device.kind, report.device.os].filter(Boolean).join(" · "), W - PAD * 2 - 160 - 360)[0], PAD + 150, 142);
  ctx.textAlign = "right";
  ctx.font = "800 34px " + FONT; ctx.fillStyle = gold(70, 104); ctx.fillText("aGoldenSpecs", W - PAD, 96);
  ctx.font = "600 21px " + FONT; ctx.fillStyle = "#b9ad95";
  ctx.fillText(LEVELS[level] + " report", W - PAD, 128); ctx.fillText(report.at.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }), W - PAD, 156);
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
  ctx.fillText("Made with aGoldenSpecs " + appVersion + " · links to every part are in the .txt report", W / 2, H - 34);
  return cv.toDataURL("image/jpeg", 0.92).split(",")[1];
}

/* ---------------------------------------------------------------- the quick summary (infographic) */
// One picture, phone-sized, with only the headline of each part: made to be posted or sent as is.
function makeInfographic() {
  const all = report.sections.map((s) => ({ ...s, items: s.items.filter((it) => (it.lvl || 1) === 1).map((it) => ({ ...it, fields: it.fields.filter((f) => (f[2] || 1) === 1) })) })).filter((s) => s.items.length);
  const want = ["system", "os", "android", "cpu", "gpu", "ram", "disk", "display", "battery", "camera", "board", "net"];
  const rank = (s) => { const i = want.indexOf(s.id); const j = want.indexOf(s.icon); return i >= 0 ? i : j >= 0 ? j + 0.5 : 50; };
  const secs = all.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).slice(0, 10).map((x) => x.s);
  const W = 1080, PAD = 44, GAP = 20, CW = (W - PAD * 2 - GAP) / 2, TH = 214, HEAD = 250, FOOT = 74;
  const rows = Math.ceil(secs.length / 2), H = HEAD + rows * TH + (rows - 1) * GAP + FOOT;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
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
  const nameLines = wrap(ctx, report.device.name || "This device", tw).slice(0, 2);
  nameLines.forEach((l, i) => ctx.fillText(l, PAD + 160, (nameLines.length > 1 ? 88 : 108) + i * 56));
  ctx.font = "500 25px " + FONT; ctx.fillStyle = "#d9ccb1";
  ctx.fillText(wrap(ctx, [report.device.kind, report.device.os].filter(Boolean).join(" · "), tw)[0] || "", PAD + 160, nameLines.length > 1 ? 180 : 150);
  ctx.fillStyle = gold(0, 1); ctx.fillRect(PAD, 214, W - PAD * 2, 2);
  // one tile per part: its name, the main model, the two numbers that matter
  secs.forEach((sec, n) => {
    const x = PAD + (n % 2) * (CW + GAP), y = HEAD + Math.floor(n / 2) * (TH + GAP), it = sec.items[0], inner = CW - 48;
    rrect(ctx, x, y, CW, TH, 24); ctx.fillStyle = "rgba(42,33,20,.92)"; ctx.fill(); ctx.strokeStyle = "rgba(150,112,46,.55)"; ctx.lineWidth = 2; ctx.stroke();
    rrect(ctx, x + 24, y + 22, 58, 58, 15); ctx.fillStyle = "#17120b"; ctx.fill(); ctx.strokeStyle = "#96702e"; ctx.lineWidth = 2; ctx.stroke();
    ctx.shadowColor = "rgba(235,175,70,.6)"; ctx.shadowBlur = 12; drawIcon(ctx, sec.icon, x + 33, y + 31, 40, gold(y + 31, y + 71)); ctx.shadowBlur = 0;
    ctx.font = "800 19px " + FONT; ctx.fillStyle = "#e3b341"; ctx.fillText(wrap(ctx, sec.title.toUpperCase(), inner - 120)[0], x + 98, y + 58);
    if (sec.items.length > 1) {
      const more = "+" + (sec.items.length - 1) + " more"; ctx.font = "700 17px " + FONT; const mw = ctx.measureText(more).width + 22;
      rrect(ctx, x + CW - 24 - mw, y + 34, mw, 32, 16); ctx.fillStyle = "#17120b"; ctx.fill(); ctx.strokeStyle = "rgba(150,112,46,.7)"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#d9ccb1"; ctx.fillText(more, x + CW - 24 - mw + 11, y + 56);
    }
    ctx.font = "700 27px " + FONT; ctx.fillStyle = "#f3ecdc";
    const nl = wrap(ctx, it.name, inner); if (nl.length > 2) { nl.length = 2; nl[1] = nl[1].replace(/.{2}$/, "") + "…"; }
    nl.forEach((l, i) => ctx.fillText(l, x + 24, y + 118 + i * 33));
    // the facts under it: as many short ones as fit on one line (two when the name is short)
    const facts = it.fields.map((f) => String(f[1])).filter((v) => v && v.length <= 34);
    ctx.font = "500 21px " + FONT; ctx.fillStyle = "#b9ad95";
    const lines = []; let cur = "";
    for (const f of facts) { const t = cur ? cur + "  ·  " + f : f; if (ctx.measureText(t).width <= inner) cur = t; else { if (cur) lines.push(cur); cur = ctx.measureText(f).width <= inner ? f : ""; if (lines.length >= 2) break; } }
    if (cur && lines.length < 2) lines.push(cur);
    lines.slice(0, nl.length > 1 ? 1 : 2).forEach((l, i) => ctx.fillText(l, x + 24, y + 118 + nl.length * 33 + 2 + i * 29));
  });
  ctx.font = "800 24px " + FONT; ctx.fillStyle = gold(H - 54, H - 30); ctx.textAlign = "left"; ctx.fillText("aGoldenSpecs", PAD, H - 32);
  ctx.font = "500 19px " + FONT; ctx.fillStyle = "#8f846f"; ctx.textAlign = "right";
  ctx.fillText(report.at.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }), W - PAD, H - 32);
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
    alog("saved quick summary");
    if (NATIVE.kind === "a") NATIVE.share(jpg, "image/jpeg");        // on a phone the point is to send it
  } catch (e) { msg.className = "msg bad"; msg.textContent = e.message || String(e); alog("summary save failed: " + (e.message || e), true); }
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
    alog("saved " + LVKEY[level] + " report" + (auto ? " (auto)" : ""));
  } catch (e) {
    msg.className = "msg bad"; msg.textContent = e.message || String(e);
    alog("save failed: " + (e.message || e), true);
  } finally { $("saveBtn").disabled = false; }
}

/* ---------------------------------------------------------------- scanning */
async function scan() {
  $("scanBtn").disabled = true; $("status").hidden = false; $("status").textContent = "Reading this device's hardware…";
  const t0 = Date.now();
  try {
    let r = await NATIVE.scan();
    // nothing came back (a reader that didn't answer in time, a device busy waking up): one more try before saying so
    if (!r || !r.sections) { alog("scan: nothing came back (" + (r == null ? String(r) : "keys " + Object.keys(r).slice(0, 8).join(",")) + "), trying once more", true);
      $("status").textContent = "Reading this device's hardware (once more)…"; await new Promise((z) => setTimeout(z, 1500)); r = await NATIVE.scan(); }
    if (!r || !r.sections) throw new Error("Nothing came back from the scan, twice. Press Scan again in a moment.");
    report = r; report.at = new Date();
    $("status").hidden = true;
    render();
    alog("scanned in " + (Date.now() - t0) + " ms: " + r.sections.map((s) => s.id + "×" + s.items.length).join(" "));
    // a new or changed device → save the report by itself (opening the app again doesn't fill the folder)
    if (NATIVE.kind && store.get("autoSave", false) === true && store.get("savedPrint", "") !== fingerprint(report)) saveReport(true);
  } catch (e) {
    $("status").textContent = "The scan failed: " + (e.message || e);
    alog("scan failed: " + (e.stack || e.message || e), true);
  } finally { $("scanBtn").disabled = false; }
}

/* ---------------------------------------------------------------- start */
function start() {
  boot();
  $("levels").innerHTML = LEVELS.map((n, i) => '<button type="button" data-l="' + i + '">' + n + "</button>").join("");
  for (const b of $("levels").children) b.onclick = () => { level = +b.dataset.l; store.set("level", level); render(); $("saveMsg").textContent = ""; $("savedActs").hidden = true; };
  $("scanBtn").onclick = scan;
  AGC.mount($("agcBox"));
  /* ✨ Explain it: Claude reads the detailed report and explains the device in plain words: what it's good and weak at,
     what to upgrade first and roughly what that costs, and anything that looks wrong (a slow drive, too little memory…) */
  $("aiBtn").onclick = async () => {
    const c = $("aiCard"); c.hidden = false;
    if (!report) { c.textContent = "Wait for the scan to finish."; return; }
    if (!AGC.ready()) { c.innerHTML = "Add your Claude API key first, under <b>Settings → Claude</b>."; return; }
    c.textContent = "✨ Claude is reading the report…"; $("aiBtn").disabled = true;
    const was = level; level = 2; const txt = makeTxt(); level = was;
    try {
      const j = await AGC.ask("agoldenspecs", { model: "claude-sonnet-5-5", max_tokens: 1500, messages: [{ role: "user", content: "Here is a device's spec report:\n\n" + txt.slice(0, 40000) +
        "\n\nExplain it for its owner in plain words (Markdown, short): 1) what this device is and what it's good at, 2) its weak spots, 3) what to upgrade first if anything (and a rough price in Canadian dollars), 4) anything in the report that looks wrong or worth checking. Keep it under 300 words." }] });
      c.innerHTML = '<div class="sec">✨ Claude\'s take</div>' + AGC.md(AGC.text(j));
    } catch (e) { c.textContent = "Claude couldn't explain it: " + e.message; }
    finally { $("aiBtn").disabled = false; }
  };
  $("saveBtn").onclick = () => saveReport(false);
  $("infoBtn").onclick = saveInfographic;
  $("openJpg").onclick = () => lastSaved && NATIVE.open(lastSaved.jpg, "image/jpeg");
  $("openTxt").onclick = () => lastSaved && NATIVE.open(lastSaved.txt, "text/plain");
  $("shareBtn").onclick = () => lastSaved && NATIVE.share(lastSaved.jpg, "image/jpeg");
  $("folderBtn").onclick = () => NATIVE.folder();
  $("shareBtn").hidden = NATIVE.kind !== "a"; $("folderBtn").hidden = NATIVE.kind !== "e";
  scan();
}
start();
