/* aGoldenSpecs — the Build editor, Compare, Ranking and Checks tabs (computer; mock-up picks of Dec 8, 2026:
 * Build editor E, Compare E, Ranking I, Checks F). Every pane is as tall as the window; long lists scroll inside their pane.
 * Scores come from parts.js (or the newer copy fetched with Ranking → Fetch again). Nothing leaves the PC except:
 * a game's requirements from its Steam store page when you press Check, and the parts list when you press Fetch again. */
(function () {
  "use strict";
  if (/Android/i.test(navigator.userAgent)) return;        // phone and tablet come later (desktop first)
  const E = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const T = (s, ...a) => (window.tl ? window.tl(s, ...a) : s.replace(/\{(\d)\}/g, (m, n) => a[n - 1]));
  const num = (n) => Number(n || 0).toLocaleString((window.agI18n && agI18n.code !== "en" && agI18n.code) || "en-US");
  const pct = (n) => Math.round(n) + "%";
  const chip = (p) => p > 0.5 ? '<span class="xc up">+' + Math.round(p) + "%</span>" : p < -0.5 ? '<span class="xc dn">' + Math.round(p) + "%</span>" : '<span class="xc eq">same</span>';
  const bar = (w, mark, cls) => '<div class="xbar"><i class="' + (cls || "") + '" style="width:' + Math.max(0, Math.min(100, w)) + '%"></i>' + (mark != null ? '<u style="left:' + Math.max(0, Math.min(100, mark)) + '%"></u>' : "") + "</div>";
  const gb = (n) => (n >= 1000 ? Math.round(n / 100) / 10 + " TB" : n + " GB");

  /* ------------------------------------------------------------------ the parts list */
  let P = window.AGPARTS;
  try { const c = store.get("partsCache", null); if (c && c.date && c.cpus && c.gpus && c.date > P.date) P = c; } catch (e) {}
  const nk = (s, loose) => { let t = String(s || "").toLowerCase().replace(/\((r|tm)\)|®|™/g, " ").replace(/\b\d+-core\b|\bprocessor\b|\bcpu\b|\bwith radeon graphics\b/g, " ");
    if (loose) t = t.replace(/\b(nvidia|amd|intel|geforce|core)\b/g, " ");
    else t = t.replace(/\b(nvidia|amd|intel)\b/g, " ");
    return t.replace(/[^a-z0-9]+/g, " ").trim(); };
  function findIn(list, name, loose) {
    const have = new Set(nk(name, loose).split(" ")); let best = null, bl = 0;
    for (const x of list) { const k = nk(x[0], loose).split(" ").filter(Boolean); if (k.length && k.every((w) => have.has(w)) && k.length > bl) { best = x; bl = k.length; } }
    return best;
  }
  const cpuOf = (n) => findIn(P.cpus, n), gpuOf = (n) => findIn(P.gpus, n);
  /* (12-22) laptop parts: processors by their socket (Laptop, Handheld); graphics with no length are a laptop's, those with no watts are built into a processor */
  const desktopGpus = () => P.gpus.filter((g) => g[5] > 0);
  const lapCpu = (c) => /Laptop|Handheld/.test(c[4]), inCpu = (g) => !g[5] && !g[3], lapGpu = (g) => !g[5] && !!g[3];
  /* a laptop's card: Windows leaves "Laptop GPU" out of the older names (GeForce GTX 1650), so the laptop one is looked for first */
  const lapGpuOf = (n) => { if (/laptop|max-q/i.test(n)) return gpuOf(n); const x = findIn(P.gpus, n + " Laptop GPU"); return x && lapGpu(x) ? x : gpuOf(n); };

  /* part scores, 0-100 */
  const S = {
    gpu: (g) => { const x = gpuOf(g); return x ? 100 * Math.sqrt(x[1] / 100) : 30; },
    cg: (c) => { const x = cpuOf(c); return x ? x[1] : 45; }, cm: (c) => { const x = cpuOf(c); return x ? x[2] : 25; },
    ram: (r) => r ? Math.min(100, (Math.min(r.gb || 0, 32) / 32) * 60 + (Math.min(Math.max((r.gb || 0) - 32, 0), 96) / 96) * 10 + (Math.min(r.mts || 0, 8000) / 8000) * 30) : 20,
    drive: (d) => !d ? 0 : Math.min(100, ({ NVMe: 85, SSD: 45, HDD: 10 }[d.type] || 30) + (Math.min(d.gb || 0, 4000) / 4000) * 15),
    disp: (s) => !s || !s.w ? 30 : Math.min(100, Math.sqrt((s.w * s.h * (s.hz || 60)) / (3840 * 2160 * 240)) * 100),
  };
  function scores(b) {
    const G = S.gpu(b.gpu), Cg = S.cg(b.cpu), Cm = S.cm(b.cpu), M = S.ram(b.ram), D = S.drive(b.d1), Sd = S.disp(b.disp);
    const C = 0.6 * Cg + 0.4 * Cm;
    return { G, Cg, Cm, C, M, D, D2: S.drive(b.d2), Sd,
      all: 0.4 * G + 0.3 * C + 0.12 * M + 0.12 * D + 0.06 * Sd,
      games: 0.55 * G + 0.25 * Cg + 0.08 * M + 0.07 * D + 0.05 * Sd,
      work: 0.45 * Cm + 0.2 * M + 0.2 * G + 0.15 * D,
      every: 0.35 * D + 0.3 * Cg + 0.2 * M + 0.15 * G };
  }

  /* ------------------------------------------------------------------ typical PCs (for "faster than X%" and the world list) */
  /* Built from how common each part is (the "share" in parts.js): the same 5,000 PCs every time (a fixed seed). */
  let POP = null;
  function population() {
    if (POP && POP.date === P.date) return POP;
    let seed = 20261208; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const pick = (list, w) => { let t = 0; for (const x of list) t += w(x); let r = rnd() * t; for (const x of list) { r -= w(x); if (r <= 0) return x; } return list[list.length - 1]; };
    const desk = P.gpus.filter((g) => g[5] > 0), mob = P.gpus.filter((g) => !g[5]);
    // people pair parts of the same class: a graphics card is picked by how common it is AND how close its class is to the processor's
    const tier = (list, i) => { const v = list.map((x) => x[i]).sort((a, b) => a - b); return (x) => below(v, x[i]) / v.length; };
    const cT = tier(P.cpus, 1), dT = tier(desk, 1), mT = tier(mob, 1);
    const near = (a, b) => Math.exp(-((a - b) ** 2) / (2 * 0.2 * 0.2));
    const wt = (pairs) => pick(pairs, (x) => x[1])[0];
    const out = [];
    for (let i = 0; i < 5000; i++) {
      const c = pick(P.cpus, (x) => x[3]); const lap = lapCpu(c);
      const ct = cT(c);
      const g = lap ? pick(mob, (x) => x[2] * near(mT(x), ct)) : rnd() < 0.04 ? pick(mob.filter(inCpu), (x) => x[2]) : pick(desk, (x) => x[2] * near(dT(x), ct));
      const ramGb = ct > 0.7 ? wt([[16, 20], [32, 60], [64, 18], [128, 2]]) : ct > 0.4 ? wt([[16, 50], [32, 40], [64, 10]]) : wt([[8, 25], [16, 60], [32, 15]]);
      const mts = c[7] === "DDR5" ? wt([[4800, 25], [5600, 25], [6000, 40], [6400, 10]]) : c[7] === "DDR3" ? 1600 : wt([[2666, 20], [3200, 60], [3600, 20]]);
      const d1 = { type: wt([["NVMe", 70], ["SSD", 22], ["HDD", 8]]), gb: wt([[500, 30], [1000, 45], [2000, 20], [4000, 5]]) };
      const disp = lap ? (rnd() < 0.5 ? { w: 1920, h: 1080, hz: 144 } : { w: 2560, h: 1600, hz: 165 }) : wt([[{ w: 1920, h: 1080, hz: 60 }, 25], [{ w: 1920, h: 1080, hz: 144 }, 30], [{ w: 2560, h: 1440, hz: 144 }, 25], [{ w: 2560, h: 1440, hz: 165 }, 10], [{ w: 3840, h: 2160, hz: 60 }, 6], [{ w: 3840, h: 2160, hz: 144 }, 4]]);
      const b = { cpu: c[0], gpu: g[0], ram: { gb: ramGb, type: c[7], mts }, d1, disp };
      const s = scores(b);
      out.push({ b, s, price: c[6] && g[7] ? c[6] + g[7] : 0 });
    }
    const sorted = (k) => out.map((x) => x.s[k]).sort((a, b) => a - b);
    POP = { date: P.date, list: out.slice().sort((a, b) => b.s.all - a.s.all), all: sorted("all"), games: sorted("games"), work: sorted("work"), every: sorted("every"),
      G: sorted("G"), Cg: sorted("Cg"), M: sorted("M"), D: sorted("D"), Sd: sorted("Sd") };
    return POP;
  }
  const below = (arr, v) => { let lo = 0, hi = arr.length; while (lo < hi) { const m = (lo + hi) >> 1; if (arr[m] < v) lo = m + 1; else hi = m; } return lo; };
  const faster = (k, v) => { const a = population()[k]; return Math.round((below(a, v) / a.length) * 100); };
  const placeOf = (v) => 1 + population().list.filter((x) => x.s.all > v).length;

  /* ------------------------------------------------------------------ my PC, as a build */
  const R = () => (typeof report !== "undefined" ? report : null);      // the scan (app.js)
  const fld = (it, l) => { const f = it && it.fields.find((x) => x[0] === l); return f ? String(f[1]) : ""; };
  const sec = (id) => ((R() && R().sections) || []).find((s) => s.id === id) || { items: [] };
  const typed = () => store.get("typed", { psu: 0, caseMM: 0, cooler: "", caseName: "" });
  function myBuild() {
    const r = R(); if (!r) return null;
    const hw = r.hw || {};
    const cpuName = (hw.cpu && hw.cpu.name) || (sec("cpu").items[0] || {}).name || "";
    const gpuList = (hw.gpus && hw.gpus.length ? hw.gpus.map((g) => g.name) : sec("gpu").items.map((i) => i.name));
    const gpuName = gpuList.slice().sort((a, b) => S.gpu(b) - S.gpu(a))[0] || "";
    let ram = hw.ram;
    if (!ram) { const m = sec("ram").items[0]; ram = { gb: parseInt(fld(m, "Installed"), 10) || 0, type: (/(DDR\d)/.exec(m ? m.name : "") || [""])[0], mts: parseInt(fld(m, "Speed"), 10) || 0 }; }
    let disks = hw.disks;
    if (!disks) disks = sec("storage").items.filter((i) => fld(i, "Type")).map((i) => ({ name: i.name, type: /nvme/i.test(fld(i, "Type")) ? "NVMe" : /ssd/i.test(fld(i, "Type")) ? "SSD" : "HDD", gb: Math.round(parseFloat(fld(i, "Capacity")) * (/TB/.test(fld(i, "Capacity")) ? 1000 : 1)) || 0 }));
    disks = disks.slice().sort((a, b) => S.drive(b) - S.drive(a));
    let disp = hw.displays && (hw.displays.find((d) => d.main) || hw.displays[0]);
    if (!disp) { const d = sec("display").items[0], m = /(\d+)\s*×\s*(\d+)/.exec(fld(d, "Resolution")); disp = m ? { w: +m[1], h: +m[2], hz: parseInt(fld(d, "Refresh rate"), 10) || 60 } : null; }
    const c = cpuOf(cpuName), gx = hw.laptop ? lapGpuOf(gpuName) : gpuOf(gpuName), ty = typed();
    return { name: "My PC", cpu: c ? c[0] : cpuName, gpu: gx ? gx[0] : gpuName, ram: { gb: ram.gb || 0, type: ram.type || (c ? c[7] : ""), mts: ram.mts || 0, form: ram.form === "SODIMM" ? "SODIMM" : "" }, slots: ram.slots || 0, maxGB: ram.maxGB || 0, sticks: ram.sticks || 0,
      d1: disks[0] ? { type: disks[0].type, gb: disks[0].gb } : null, d2: disks[1] ? { type: disks[1].type, gb: disks[1].gb } : null,
      disp: disp ? { w: disp.w, h: disp.h, hz: disp.hz || 60 } : null, psu: ty.psu || 0, caseMM: ty.caseMM || 0, cooler: ty.cooler || "", caseName: ty.caseName || "",
      board: (hw.board && hw.board.name) || (sec("board").items[0] || {}).name || "", socket: (c && c[4]) || (hw.cpu && hw.cpu.socket) || "", laptop: !!hw.laptop };
  }
  const clone = (b) => JSON.parse(JSON.stringify(b));
  const ramTxt = (r) => r && r.gb ? r.gb + " GB " + (r.type || "") + (r.mts ? " " + r.mts : "") + (r.form === "SODIMM" ? " SODIMM" : "") : "—";
  const drvTxt = (d) => d ? gb(d.gb) + " " + (d.type === "HDD" ? "hard disk" : d.type === "NVMe" ? "NVMe SSD" : "SATA SSD") : "none";
  const dispTxt = (s) => s && s.w ? s.w + " × " + s.h + " · " + s.hz + " Hz" : "—";

  /* ------------------------------------------------------------------ share codes: "AGS1-…" (no names, no serial numbers) */
  /* bytes → Crockford base32 in groups of 4. Parts in the list are written as their place in the list (parts.js only ever
     grows at the end of its lists for that reason); a part that isn't in it goes in by name. */
  const B32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const enc32 = (u8) => { let bits = 0, v = 0, o = ""; for (const x of u8) { v = (v << 8) | x; bits += 8; while (bits >= 5) { o += B32[(v >>> (bits - 5)) & 31]; bits -= 5; } } if (bits) o += B32[(v << (5 - bits)) & 31]; return o; };
  const dec32 = (s) => { let bits = 0, v = 0; const o = []; for (const ch of s.toUpperCase().replace(/O/g, "0").replace(/[IL]/g, "1")) { const i = B32.indexOf(ch); if (i < 0) throw new Error("bad"); v = ((v << 5) | i) & 0xffffff; bits += 5; if (bits >= 8) { o.push((v >>> (bits - 8)) & 255); bits -= 8; } } return Uint8Array.from(o); };
  const DT = ["", "NVMe", "SSD", "HDD"];
  async function toCode(b) {
    const o = [1]; const u16 = (n) => { n = Math.max(0, Math.min(65535, Math.round(n || 0))); o.push(n >> 8, n & 255); };
    const part = (list, name) => { const i = list.findIndex((x) => x[0] === name); if (i >= 0 && i < 100) return u16(i); u16(65535);      // the first 100 by their place, newer ones by name: versions with a shorter list open the code too
      const t = new TextEncoder().encode(String(name || "").slice(0, 60)); o.push(t.length, ...t); };
    part(P.cpus, b.cpu); part(P.gpus, b.gpu);
    u16(b.ram.gb); o.push(({ DDR3: 3, DDR4: 4, DDR5: 5 }[b.ram.type] || 0) + (b.ram.type && b.ram.form === "SODIMM" ? 10 : 0)); u16(b.ram.mts);      // +10: laptop memory (an older version opens the code without the kind)
    for (const d of [b.d1, b.d2]) { o.push(d ? Math.max(0, DT.indexOf(d.type)) : 0); u16(d ? d.gb / 10 : 0); }
    u16(b.disp ? b.disp.w : 0); u16(b.disp ? b.disp.h : 0); u16(b.disp ? b.disp.hz : 0); u16(b.psu);
    let sum = 0; for (const x of o) sum = (sum + x) & 255; o.push(sum);
    return "AGS1-" + enc32(Uint8Array.from(o)).match(/.{1,4}/g).join("-");
  }
  async function fromCode(code) {
    const m = /^\s*AGS1-([0-9A-Za-z\-\s]+)$/.exec(String(code || "")); if (!m) throw new Error("bad");
    const u = dec32(m[1].replace(/[-\s]/g, "")); let i = 0;
    let sum = 0; for (let k = 0; k < u.length - 1; k++) sum = (sum + u[k]) & 255;
    if (u[0] !== 1) throw new Error("bad");
    i = 1; const u8 = () => { if (i >= u.length) throw new Error("bad"); return u[i++]; }, u16 = () => (u8() << 8) | u8();
    const part = (list) => { const n = u16(); if (n !== 65535) { if (!list[n]) throw new Error("bad"); return list[n][0]; } const l = u8(); const t = u.slice(i, i + l); i += l; return new TextDecoder().decode(t); };
    const cpu = part(P.cpus), gpu = part(P.gpus), gbv = u16(), tn = u8(), ty = ["", "", "", "DDR3", "DDR4", "DDR5"][tn % 10] || "", mts = u16();
    const ds = []; for (let k = 0; k < 2; k++) { const t = DT[u8()] || "", g = u16() * 10; ds.push(t ? { type: t, gb: g } : null); }
    const w = u16(), h = u16(), hz = u16(), psu = u16();
    if (u[i] !== sum) throw new Error("bad");
    return { cpu, gpu, ram: { gb: gbv, type: ty, mts, form: tn > 10 ? "SODIMM" : "" }, d1: ds[0], d2: ds[1], disp: w ? { w, h, hz } : null, psu };
  }
  const builds = () => store.get("builds", []);
  const setBuilds = (l) => store.set("builds", l);
  const copy = (t, btn) => { try { navigator.clipboard.writeText(t); if (btn) { const w = btn.textContent; btn.textContent = "Copied ✓"; setTimeout(() => (btn.textContent = w), 1500); } } catch (e) {} };

  /* ------------------------------------------------------------------ tabs */
  const TABS = [["edit", "Build editor"], ["cmp", "Compare"], ["rank", "Ranking"], ["chk", "Checks"], ["speed", "Speed test"]];
  const bar0 = $("agTabs"), setBtn = bar0.querySelector('[data-t="set"]');
  for (const [k, n] of TABS) { const b = el("button", "", n); b.type = "button"; b.dataset.t = k; bar0.insertBefore(b, setBtn); }
  const host = $("specsMain").parentNode;
  const panes = {};
  for (const [k] of TABS) { const s = el("section", "xtab"); s.id = "tab-" + k; s.hidden = true; s.setAttribute("data-ag-nocols", ""); host.insertBefore(s, $("specsMain").nextSibling); panes[k] = s; }
  let cur = "main";
  const prevGo = window.agTab;
  function go(t) {
    if (t === "set") { for (const k in panes) panes[k].hidden = true; $("specsMain").hidden = false; document.body.classList.remove("xon"); prevGo("set"); cur = t; return; }
    prevGo("main");      // leaves Settings
    for (const b of bar0.children) b.classList.toggle("on", b.dataset.t === t);
    $("specsMain").hidden = t !== "main";
    for (const k in panes) panes[k].hidden = k !== t;
    document.body.classList.toggle("xon", t !== "main");
    cur = t; if (t !== "main") { draw(t); fit(); window.scrollTo(0, 0); }
  }
  for (const b of bar0.children) b.onclick = () => go(b.dataset.t);
  window.agTab = go;
  /* each pane as tall as the window (under the top bar) */
  function fit() { const p = panes[cur]; if (!p || p.hidden) { document.body.classList.remove("xstack"); return; }
    // the pane's own width, in the page's own units: a bigger text size (which zooms the page) counts as a narrower window
    const w = (p.parentNode && p.parentNode.clientWidth) || p.offsetWidth, narrow = w < 1150, edit = cur === "edit";
    p.classList.toggle("xmid", edit && narrow); p.classList.toggle("xtiny", edit && w < 700); document.body.classList.toggle("xstack", !edit && narrow);
    if (!edit && narrow) return;
    const r = p.getBoundingClientRect(), k = p.offsetWidth ? r.width / p.offsetWidth : 1, bb = document.documentElement.classList.contains("ag-hb-on") ? 46 : 0, least = edit && narrow ? (w < 700 ? 900 : 340) : 520;      // under 700 the boxes are one over the other: each keeps a proper height and the page scrolls
    let h = Math.max(least, Math.floor((window.innerHeight - (r.top + window.scrollY) - 14 - bb) / (k || 1))); p.style.setProperty("--xh", h + "px");
    const over = document.documentElement.scrollHeight - window.innerHeight;      // anything still below the window (a wrapped top row, the bar at the bottom): taken off
    if (over > 0 && over < h) { h = Math.max(least, h - Math.ceil(over / (k || 1))); p.style.setProperty("--xh", h + "px"); } }
  window.addEventListener("resize", fit);

  const wait = '<div class="xwait">Reading this PC first…</div>';
  function draw(t) { drawIn(t); if (t === cur) fit(); }      // a pane drawn again keeps its narrow-window layout
  function drawIn(t) { if (t === "speed") { panes.speed.classList.add("xspeed"); window.agSpeed.draw(panes.speed); return; }      // speed.js: needs no scan
    const me = myBuild(); if (!me) { panes[t].innerHTML = wait; return; }
    try { ({ edit: drawEdit, cmp: drawCmp, rank: drawRank, chk: drawChk })[t](me); } catch (e) { panes[t].innerHTML = '<div class="xwait bad">' + E(e.message) + "</div>"; try { } catch (x) {} }
    fit(); }
  setTimeout(() => { try { if (R()) remember(); } catch (e) {} }, 0);      // the scan may have finished before this file loaded
  window.agX = { onScan() { try { remember(); } catch (e) {} if (cur !== "main" && cur !== "set" && cur !== "speed") draw(cur); }, wireFetch: (el) => wireFetch(el), partsDate: () => P.date, mine() { const b = myBuild(); return b ? { build: b, s: scores(b) } : null; } };
  // (12-17) the Fetch again in Settings → AI/Internet: app.js runs before this file, so it is wired here
  try { wireFetch(document.getElementById("aiNetCard")); } catch (e) {}

  /* ================================================================== Build editor (E) */
  const KINDS = [["cpu", "Processor"], ["cooler", "Processor cooler"], ["gpu", "Graphics"], ["ram", "Memory"], ["d1", "Drive 1"], ["d2", "Drive 2"], ["board", "Motherboard"], ["disp", "Display"], ["psu", "Power supply"], ["case", "Case"]];
  let kind = "gpu", q = "", sortBy = "fast", onlyFits = false;
  let shelf = "";      // which parts the lists show: "desk", "lap" or "all"; "" = what this device is
  const edited = (me) => { const e = store.get("edited", null); if (!e || !e.cpu) return clone(me); return e; };
  const setEdited = (b) => store.set("edited", b);
  const valOf = (b, k) => k === "cpu" ? b.cpu : k === "gpu" ? b.gpu : k === "ram" ? ramTxt(b.ram) : k === "d1" ? drvTxt(b.d1) : k === "d2" ? drvTxt(b.d2) : k === "disp" ? dispTxt(b.disp)
    : k === "psu" ? (b.psu ? b.psu + " W" : "not typed yet") : k === "case" ? (b.caseMM ? b.caseName ? b.caseName + " · " + b.caseMM + " mm" : b.caseMM + " mm" : "not typed yet") : k === "cooler" ? (b.cooler || "not typed yet") : k === "board" ? (b.board || "—") : "";
  const gainOf = (a, b, k) => { const sa = scores(a), sb = scores(b); const m = { cpu: "C", gpu: "G", ram: "M", d1: "D", d2: "D2", disp: "Sd" }[k]; if (!m || !sa[m]) return 0; return (sb[m] / sa[m] - 1) * 100; };
  function fitsCpu(c, me) { return !me.socket || c[4] === me.socket || /Laptop|Handheld/.test(me.socket) && c[4] === me.socket; }
  const shelfOf = (me) => shelf || (me.laptop ? "lap" : "desk");
  function options(k, me, b) {
    const sh = shelfOf(me), on = (lap) => sh === "all" || lap === (sh === "lap");
    if (k === "cpu") return P.cpus.filter((c) => on(lapCpu(c)) || c[0] === me.cpu).map((c) => ({ name: c[0], score: 0.6 * c[1] + 0.4 * c[2], fits: c[0] === me.cpu ? "fits" : lapCpu(c) ? "laptop only" : me.laptop ? "desktop only" : fitsCpu(c, me) ? "fits" : "needs " + c[4], ok: c[0] === me.cpu || !lapCpu(c) && !me.laptop && fitsCpu(c, me), pick: () => { b.cpu = c[0]; const lap = lapCpu(c); if (c[7] && b.ram && (b.ram.type !== c[7] || lap !== (b.ram.form === "SODIMM"))) b.ram = { gb: b.ram.gb, type: c[7], mts: c[7] === "DDR5" ? (lap ? 5600 : 6000) : c[7] === "DDR4" ? 3200 : 1600, form: lap ? "SODIMM" : "" }; }, common: c[3] }));
    if (k === "gpu") return P.gpus.filter((g) => on(!g[5]) || g[0] === me.gpu).map((g) => {
      const only = g[0] === me.gpu ? "" : inCpu(g) ? "built into the processor" : lapGpu(g) ? "laptop only" : me.laptop ? "desktop only" : "";
      if (only) return { name: g[0], score: S.gpu(g[0]), fits: only, ok: false, pick: () => { b.gpu = g[0]; }, common: g[2] }; const len = g[5], psuNeed = g[4]; const room = b.caseMM && len && len > b.caseMM;
      const pw = b.psu && psuNeed && psuNeed > b.psu; return { name: g[0], score: S.gpu(g[0]), fits: room ? "too long" : pw ? "needs " + psuNeed + " W" : "fits", ok: !room && !pw, pick: () => { b.gpu = g[0]; }, common: g[2] }; });
    if (k === "ram") { const ty = (cpuOf(b.cpu) || [])[7] || b.ram.type || "DDR5", out = [];
      const DESK = { DDR5: [4800, 5600, 6000, 6400, 7200, 8000], DDR4: [2666, 3200, 3600, 4000], DDR3: [1333, 1600, 1866] }, LAP = { DDR5: [4800, 5200, 5600, 6400], DDR4: [2133, 2400, 2666, 3200], DDR3: [1333, 1600] };
      const sets = (sh !== "lap" ? [["", DESK[ty] || DESK.DDR5, [8, 16, 32, 48, 64, 96, 128, 192]]] : []).concat(sh !== "desk" ? [["SODIMM", LAP[ty] || LAP.DDR5, [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]]] : []);
      for (const [form, sp, sizes] of sets) for (const g of sizes) for (const m of sp) { const r = { gb: g, type: ty, mts: m, form }; const big = me.maxGB && g > me.maxGB;
        const other = !!form !== !!me.laptop;
        out.push({ name: ramTxt(r), score: S.ram(r), fits: other ? (form ? "laptop only" : "desktop only") : big ? "over the board's " + me.maxGB + " GB" : "fits", ok: !big && !other, pick: () => { b.ram = r; }, common: g === 32 ? 3 : g === 16 ? 2 : 1 }); } return out; }
    if (k === "d1" || k === "d2") { const out = k === "d2" ? [{ name: "No second drive", score: 0, fits: "fits", ok: true, pick: () => { b.d2 = null; }, common: 0 }] : [];
      for (const t of ["NVMe", "SSD", "HDD"]) for (const g of [500, 1000, 2000, 4000, 8000]) { const d = { type: t, gb: g }; out.push({ name: drvTxt(d), score: S.drive(d), fits: "fits", ok: true, pick: () => { b[k] = d; }, common: t === "NVMe" ? 3 : 1 }); } return out; }
    if (k === "disp") { const L = [[1920, 1080, [60, 144, 165, 240, 360]], [2560, 1440, [60, 144, 165, 240, 360]], [3440, 1440, [100, 144, 175, 240]], [3840, 2160, [60, 144, 160, 240]], [5120, 1440, [240]], [5120, 2160, [165]]];
      const out = []; for (const [w, h, hzs] of L) for (const hz of hzs) { const s = { w, h, hz }; out.push({ name: dispTxt(s), score: S.disp(s), fits: "fits", ok: true, pick: () => { b.disp = s; }, common: w === 1920 ? 3 : w === 2560 ? 2 : 1 }); } return out; }
    if (k === "psu") { const need = (gpuOf(b.gpu) || [])[4] || 0; return [450, 550, 650, 750, 850, 1000, 1200, 1600].map((w) => ({ name: w + " W", score: w / 16, fits: need && w < need ? "too small" : "fits", ok: !need || w >= need, pick: () => { b.psu = w; }, common: 1 })); }
    return [];
  }
  function checksFor(me, b) {
    const out = [], c = cpuOf(b.cpu), g = gpuOf(b.gpu), mine = cpuOf(me.cpu);
    if (me.laptop && (b.cpu !== me.cpu || b.gpu !== me.gpu)) out.push(["bad", "A laptop's processor and graphics can't be changed", "This shows what a PC with them would do."]);
    if (!me.laptop && (c && lapCpu(c) || g && lapGpu(g))) out.push(["bad", "This is a laptop part", "It is soldered into a laptop and can't be put in a desktop PC. This shows how it compares."]);
    if (c && lapCpu(c) !== !!me.laptop || c && lapCpu(c)) { /* said above: no board to compare */ }
    else if (c && me.socket && c[4] !== me.socket && b.cpu !== me.cpu) out.push(["bad", "The processor needs another motherboard", b.cpu + " uses " + c[4] + ", your board is " + me.socket + "." + (c[7] !== me.ram.type ? " New " + c[7] + " memory too." : "")]);
    else if (c && b.cpu !== me.cpu) out.push(["ok", "The processor fits your board", "Same " + c[4] + " socket. A BIOS update may be needed first."]);
    if (c && b.ram.type && c[7] && b.ram.type !== c[7]) out.push(["bad", "Wrong kind of memory", b.cpu + " takes " + c[7] + "."]);
    if (me.maxGB && b.ram.gb > me.maxGB) out.push(["bad", "More memory than the board takes", "Your board takes up to " + me.maxGB + " GB."]);
    if (g && g[4]) { if (!b.psu) out.push(["", "Type your power supply to check it", b.gpu + " asks for " + g[4] + " W. Pick Power supply on the left."]);
      else if (b.psu < g[4]) out.push(["bad", "Power supply too small", b.gpu + " asks for " + g[4] + " W, this build has " + b.psu + " W."]);
      else out.push(["ok", "The power supply is big enough", b.psu + " W, the card asks for " + g[4] + " W."]); }
    if (g && g[5]) { if (b.caseMM) out.push(g[5] > b.caseMM ? ["bad", "The card is too long for the case", g[5] + " mm, your case takes " + b.caseMM + " mm."] : ["ok", "The card fits the case", g[5] + " mm, your case takes " + b.caseMM + " mm."]);
      else if (b.gpu !== me.gpu) out.push(["", "Type your case's room for a card to check it", g[0] + " is about " + g[5] + " mm long. Pick Case on the left."]); }
    const sb = scores(b); if (sb.G > 65 && sb.Cg < 70) out.push(["", "The processor would hold this card back", "Most at 1080p; less at higher resolutions."]);
    if (b.d1 && b.d1.type === "HDD") out.push(["", "Drive 1 is a hard disk", "Windows and games start several times faster from an SSD."]);
    if (!out.length) out.push(["ok", "Nothing to check", "Change a part on the left to see what it needs."]);
    void mine; return out;
  }
  const note = (n) => '<div class="xn ' + (n[0] || "") + '"><b>' + E(n[1]) + "</b><small>" + E(n[2]) + "</small></div>";
  function fps(b, base) {
    const g = gpuOf(b.gpu), c = cpuOf(b.cpu); const gs = g ? g[1] : 10, cs = c ? c[1] : 45;
    const px = b.disp && b.disp.w ? (2560 * 1440) / (b.disp.w * b.disp.h) : 1;
    const gpuF = base * Math.pow(gs / 34, 0.92) * Math.pow(px, 0.75); const cpuF = base * 1.7 * (cs / 90);
    return Math.max(1, Math.round(Math.min(gpuF, cpuF)));
  }
  function drawEdit(me) {
    const b = edited(me), sa = scores(me), sb = scores(b), opts = options(kind, me, b);
    let list = opts.filter((o) => !q || o.name.toLowerCase().includes(q.toLowerCase())).filter((o) => !onlyFits || o.ok);
    list.sort(sortBy === "fast" ? (x, y) => y.score - x.score : sortBy === "slow" ? (x, y) => x.score - y.score : sortBy === "common" ? (x, y) => y.common - x.common : (x, y) => x.name.localeCompare(y.name));
    const curV = valOf(b, kind), mineV = valOf(me, kind), baseScore = (opts.find((o) => o.name === mineV) || {}).score;
    const kn = (KINDS.find((x) => x[0] === kind) || [])[1];
    const left = '<div class="xcard xpane"><h5>Your parts</h5><div class="xsv">' + KINDS.map(([k, n]) => { const g = gainOf(me, b, k), ch = valOf(b, k) !== valOf(me, k);
      return '<button type="button" data-k="' + k + '" class="' + (k === kind ? "on" : "") + '"><span><b>' + n + "</b><small>" + E(valOf(b, k)) + (ch ? ' <em>· was ' + E(valOf(me, k)) + "</em>" : "") + "</small></span>" + (ch && Math.abs(g) > 0.5 ? chip(g) : "") + "</button>"; }).join("") + "</div></div>";
    let mid;
    if (["cpu", "gpu", "ram", "d1", "d2", "disp", "psu"].includes(kind)) {
      mid = '<div class="xcard xpane"><h5>' + (kind === "psu" ? "Pick a power supply" : "Pick " + kn.toLowerCase().replace(/^drive (\d)/, "drive $1")) + '</h5>' +
        (kind === "psu" ? '<div class="xrow2"><span class="dim">What your PC has now:</span><input id="xPsu" class="xin" type="number" min="200" max="3000" step="50" placeholder="Watts, e.g. 750" value="' + (typed().psu || "") + '"><button type="button" class="ghost small" id="xPsuSave">Save</button></div>' : "") +
        '<div class="xrow2"><input id="xQ" class="xin grow" type="search" placeholder="Search ' + list.length + ' ' + (kind === "cpu" ? "processors" : kind === "gpu" ? "graphics cards" : "choices") + '" value="' + E(q) + '">' +
        '<select id="xSort" class="xin"><option value="fast">Fastest first</option><option value="slow">Slowest first</option><option value="common">Most common first</option><option value="az">A to Z</option></select>' +
        (["cpu", "gpu", "ram"].includes(kind) ? '<select id="xShelf" class="xin"><option value="desk">Desktop parts</option><option value="lap">Laptop parts</option><option value="all">Desktop and laptop</option></select>' : "") +
        '<label class="toggle xfit"><input type="checkbox" id="xFits"' + (onlyFits ? " checked" : "") + "> Only what fits</label></div>" +
        '<div class="xr h xcat"><span>' + E(kn) + "</span><span>Score</span><span>Vs yours</span><span>Fits</span></div><div class=\"xscroll\">" +
        list.map((o, i) => '<button type="button" class="xr xcat xpick' + (o.name === curV ? " on" : "") + (o.name === mineV ? " me" : "") + '" data-i="' + opts.indexOf(o) + '"><b>' + E(o.name) + (o.name === mineV ? ' <small class="dim">· yours</small>' : "") + "</b>" + bar(o.score) + (baseScore ? chip((o.score / baseScore - 1) * 100) : "<span></span>") + '<small class="' + (o.ok ? "" : "bad") + '">' + E(o.fits) + "</small></button>").join("") +
        (list.length ? "" : '<div class="empty">Nothing matches.</div>') + "</div>" + srcLine() + "</div>";
    } else {
      const ty = typed();
      mid = '<div class="xcard xpane"><h5>' + E(kn) + "</h5>" + (kind === "board" ? '<div class="xr" style="grid-template-columns:130px minmax(0,1fr)"><small>Your board</small><b>' + E(me.board || "—") + '</b></div><div class="xr" style="grid-template-columns:130px minmax(0,1fr)"><small>Socket</small><b>' + E(me.socket || "—") + "</b></div>" + note(["", "The board follows the processor", "Pick a processor with another socket and the checks on the right say a new board is needed."])
        : kind === "case" ? '<p class="dim">Windows can\'t read the case. Type it once; the checks use the room it has for a graphics card.</p><label class="f">Name (optional)</label><input id="xCaseN" class="xin" type="text" placeholder="e.g. Mid tower" value="' + E(ty.caseName || "") + '"><label class="f">Longest graphics card it takes (mm)</label><input id="xCase" class="xin" type="number" min="150" max="500" placeholder="e.g. 340" value="' + (ty.caseMM || "") + '"><div class="acts"><button type="button" id="xCaseSave">Save</button></div>'
        : '<p class="dim">Windows can\'t read the cooler. Type it if you like; it shows in your builds.</p><label class="f">Cooler</label><input id="xCool" class="xin" type="text" placeholder="e.g. Tower air cooler" value="' + E(ty.cooler || "") + '"><div class="acts"><button type="button" id="xCoolSave">Save</button></div>') + '<span class="xsp"></span></div>';
    }
    const ra = faster("all", sa.all), rb = faster("all", sb.all);
    const right = '<div class="xcol"><div class="xcard"><h5>What it would change</h5><div class="xbigrow"><div class="xbig">' + Math.round(sa.all) + " <small>now</small></div><div class=\"xbig gold\">" + Math.round(sb.all) + " <small>edited</small></div>" + chip((sb.all / sa.all - 1) * 100) + '<span class="grow"></span><small class="dim">faster than ' + ra + "% → " + rb + "%</small></div>" +
      [["Games", "games"], ["Video and 3D work", "work"], ["Everyday use", "every"]].map(([n, k]) => '<div class="xr" style="grid-template-columns:130px minmax(0,1fr) auto"><small>' + n + "</small>" + bar(sb[k], sa[k]) + chip((sb[k] / sa[k] - 1) * 100) + "</div>").join("") + '<small class="dim">The white mark is your PC now.</small></div>' +
      '<div class="xcard"><h5>Before you buy</h5>' + checksFor(me, b).map(note).join("") + "</div>" +
      '<div class="acts xacts"><button type="button" id="xSave">Save as a build</button><button type="button" class="ghost" id="xCode">Get its share code</button><button type="button" class="ghost" id="xToCmp">Compare with my PC</button><button type="button" class="ghost" id="xReset">Reset to my PC</button></div><div class="msg" id="xEditMsg"></div>' +
      '<div class="xcard xgrow"><h5>In games (estimate)</h5><div class="xr h" style="grid-template-columns:minmax(0,1fr) 70px 70px 64px"><span>' + E(b.disp ? b.disp.w + " × " + b.disp.h + " · high" : "1440p high") + "</span><span>Now</span><span>Edited</span><span></span></div><div class=\"xscroll\">" +
      P.games.map((x) => { const a = fps(me, x[1]), z = fps(b, x[1]); return '<div class="xr" style="grid-template-columns:minmax(0,1fr) 70px 70px 64px"><b>' + E(x[0]) + "</b><small>" + a + " fps</small><b>" + z + " fps</b>" + chip((z / a - 1) * 100) + "</div>"; }).join("") +
      "</div><small class=\"dim\">" + (me.disp && me.disp.hz ? "Your screen shows up to " + me.disp.hz + " fps. " : "") + "Estimates from part scores: real games vary.</small></div>" + '</div>';
    const p = panes.edit; p.className = "xtab xg3 xedit"; p.innerHTML = left + mid + right;
    for (const x of p.querySelectorAll(".xsv button")) x.onclick = () => { kind = x.dataset.k; q = ""; draw("edit"); };
    const qi = p.querySelector("#xQ"); if (qi) { qi.oninput = () => { q = qi.value; const pos = qi.selectionStart; draw("edit"); const n = panes.edit.querySelector("#xQ"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} }; }
    const so = p.querySelector("#xSort"); if (so) { so.value = sortBy; so.onchange = () => { sortBy = so.value; draw("edit"); }; }
    const sf = p.querySelector("#xShelf"); if (sf) { sf.value = shelfOf(me); sf.onchange = () => { shelf = sf.value; draw("edit"); }; }
    const fi = p.querySelector("#xFits"); if (fi) fi.onchange = () => { onlyFits = fi.checked; draw("edit"); };
    for (const x of p.querySelectorAll(".xpick")) x.onclick = () => { opts[+x.dataset.i].pick(); setEdited(b); draw("edit"); };
    const saveTyped = (patch) => { store.set("typed", Object.assign(typed(), patch)); const e = store.get("edited", null); if (e) { Object.assign(e, patch); setEdited(e); } draw("edit"); };
    const ps = p.querySelector("#xPsuSave"); if (ps) ps.onclick = () => saveTyped({ psu: parseInt(p.querySelector("#xPsu").value, 10) || 0 });
    const cs = p.querySelector("#xCaseSave"); if (cs) cs.onclick = () => saveTyped({ caseMM: parseInt(p.querySelector("#xCase").value, 10) || 0, caseName: p.querySelector("#xCaseN").value.trim().slice(0, 60) });
    const co = p.querySelector("#xCoolSave"); if (co) co.onclick = () => saveTyped({ cooler: p.querySelector("#xCool").value.trim().slice(0, 80) });
    const msg = (t) => { const m = p.querySelector("#xEditMsg"); if (m) m.textContent = t; };
    p.querySelector("#xReset").onclick = () => { store.set("edited", null); draw("edit"); };
    p.querySelector("#xCode").onclick = async (ev) => { const c = await toCode(b); copy(c, ev.target); msg(T("Share code copied: {1}", c)); };
    p.querySelector("#xSave").onclick = () => { const list = builds(); const n = T("Edited build {1}", list.filter((x) => x.from === "edit").length + 1);
      list.unshift({ id: Date.now(), name: n, from: "edit", at: Date.now(), b: clone(b) }); setBuilds(list); msg(T("Saved as \"{1}\". Rename it in Compare.", n)); };
    p.querySelector("#xToCmp").onclick = () => { cmpWith = "edited"; go("cmp"); };
  }
  window.agXEdit = (b) => { setEdited(b); kind = "gpu"; go("edit"); };

  /* ================================================================== Compare (E) */
  let cmpWith = null, bq = "", renaming = null;
  function other(me) {
    if (cmpWith === "edited") { const e = store.get("edited", null); return e ? Object.assign(clone(e), { name: T("Edited build") }) : null; }
    const x = builds().find((y) => String(y.id) === String(cmpWith)); return x ? Object.assign(clone(x.b), { name: x.name }) : null;
  }
  const PARTROWS = [["Processor", (b) => b.cpu, (s) => s.C], ["Graphics", (b) => b.gpu, (s) => s.G], ["Memory", (b) => ramTxt(b.ram), (s) => s.M], ["Drive 1", (b) => drvTxt(b.d1), (s) => s.D],
    ["Drive 2", (b) => drvTxt(b.d2), (s) => s.D2], ["Display", (b) => dispTxt(b.disp), (s) => s.Sd], ["Power supply", (b) => (b.psu ? b.psu + " W" : "—"), null],
    ["Games", null, (s) => s.games], ["Video and 3D work", null, (s) => s.work], ["Everyday use", null, (s) => s.every]];
  async function drawCmp(me) {
    const list = builds(), ed = store.get("edited", null);
    if (!cmpWith) cmpWith = list[0] ? list[0].id : ed ? "edited" : null;
    const o = other(me), sa = scores(me), sb = o ? scores(o) : null;
    const mine = await toCode(me);
    const shown = list.filter((x) => !bq || x.name.toLowerCase().includes(bq.toLowerCase()));
    const left = '<div class="xcol"><div class="xcard xpane xgrow"><h5>Saved builds · ' + list.length + '</h5><input id="xBq" class="xin" type="search" placeholder="Search the builds" value="' + E(bq) + '"><div class="xsv xscroll">' +
      (ed ? '<button type="button" data-id="edited" class="' + (cmpWith === "edited" ? "on" : "") + '"><span><b>Edited build</b><small>from the Build editor · score ' + Math.round(scores(ed).all) + "</small></span></button>" : "") +
      shown.map((x) => '<div class="xbl ' + (String(cmpWith) === String(x.id) ? "on" : "") + '" data-id="' + x.id + '">' + (renaming === x.id ? '<input class="xin" id="xRen" type="text" value="' + E(x.name) + '" maxlength="60">' : '<span><b>' + E(x.name) + "</b><small>" + (x.from === "code" ? "from a code" : "edited") + " · score " + Math.round(scores(x.b).all) + "</small></span>") +
        '<button type="button" class="link" data-ren="' + x.id + '" title="Rename">✎</button><button type="button" class="link" data-del="' + x.id + '" title="Remove">✕</button></div>').join("") +
      (list.length || ed ? "" : '<div class="empty">No builds yet. Paste a code below, or save one in the Build editor.</div>') + "</div></div>" +
      '<div class="xcard"><h5>Share codes</h5><small class="dim">Your code (names and serial numbers are never in it):</small><div class="xcode">' + E(mine) + '</div><div class="acts"><button type="button" id="xCopyMine">Copy my code</button></div><div class="xrow2"><input id="xPaste" class="xin grow" type="text" placeholder="Paste a code here"><button type="button" class="ghost" id="xLoad">Load</button></div><div class="msg" id="xCodeMsg"></div></div></div>';
    let mid, right;
    if (!o) { mid = '<div class="xcard xpane"><h5>Part by part</h5><div class="empty">Pick a build on the left (or load a code) to compare it with your PC.</div></div>'; right = '<div class="xcard xpane"><h5>In short</h5><div class="empty">Nothing to compare yet.</div></div>'; }
    else {
      const fa = faster("all", sa.all), fb = faster("all", sb.all), d = (sb.all / sa.all - 1) * 100;
      mid = '<div class="xcol"><div class="xduo"><div class="xcard"><small class="dim">My PC</small><div class="xbig">' + Math.round(sa.all) + " <small>faster than " + fa + '%</small></div></div><div class="xcard blue"><small class="dim">' + E(o.name) + '</small><div class="xbig blue">' + Math.round(sb.all) + " <small>faster than " + fb + "%</small></div></div></div>" +
        '<div class="xcard xpane xgrow"><h5>Part by part</h5><div class="xr h xtbl"><span>Part</span><span>My PC</span><span>' + E(o.name) + ' is</span><span>' + E(o.name) + '</span></div><div class="xscroll">' +
        PARTROWS.map(([n, v, s]) => { const p = s && s(sa) ? (s(sb) / s(sa) - 1) * 100 : null; return '<div class="xr xtbl"><small>' + n + "</small><b>" + (v ? E(v(me)) : Math.round(s(sa))) + "</b>" + (p == null ? '<span class="xc eq">—</span>' : p > 0.5 ? '<span class="xc up">' + T("{1}% faster", Math.round(p)) + "</span>" : p < -0.5 ? '<span class="xc dn">' + T("{1}% slower", Math.round(-p)) + "</span>" : '<span class="xc eq">same</span>') + "<b>" + (v ? E(v(o)) : Math.round(s(sb))) + "</b></div>"; }).join("") +
        '</div>' + srcLine() + "</div></div>";
      const parts = [["graphics card", sb.G - sa.G, 0.4], ["processor", sb.C - sa.C, 0.3], ["memory", sb.M - sa.M, 0.12], ["drive", sb.D - sa.D, 0.12], ["screen", sb.Sd - sa.Sd, 0.06]].map((x) => [x[0], x[1] * x[2]]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
      const mineBetter = [["processor", sa.C > sb.C * 1.03], ["graphics card", sa.G > sb.G * 1.03], ["memory", sa.M > sb.M * 1.03], ["drive", sa.D > sb.D * 1.03]].filter((x) => x[1]).map((x) => x[0]);
      right = '<div class="xcol"><div class="xcard"><h5>By use</h5>' + [["Games", "games"], ["Video and 3D work", "work"], ["Everyday use", "every"]].map(([n, k]) => '<div class="xr" style="grid-template-columns:120px minmax(0,1fr) 64px"><small>' + n + '</small><div class="xstack">' + bar(sa[k]) + bar(sb[k], null, "b") + "</div>" + chip((sb[k] / sa[k] - 1) * 100) + "</div>").join("") + '<small class="dim">Gold: My PC · Blue: ' + E(o.name) + "</small></div>" +
        '<div class="xcard"><h5>Where each stands</h5><div class="xcurve"><u style="left:' + fa + '%"></u><em style="left:' + fa + '%">mine ' + fa + '%</em></div><div class="xcurve"><u class="b" style="left:' + fb + '%"></u><em class="b" style="left:' + fb + '%">' + fb + "%</em></div></div>" +
        '<div class="xcard xgrow"><h5>In short</h5>' + note([d >= 0 ? "" : "ok", Math.abs(d) < 1 ? T("{1} is about as fast as your PC", o.name) : d > 0 ? T("{1} is {2}% faster overall", o.name, Math.round(d)) : T("Your PC is {1}% faster overall", Math.round(-d / (1 + d / 100))), parts[0] && Math.abs(parts[0][1]) > 0.5 ? T("Most of it comes from the {1}.", T(parts[0][0])) : T("The parts are close.")]) +
        (mineBetter.length ? note(["ok", T("Your {1} is better", T(mineBetter[0])), mineBetter.length > 1 ? T("Also your {1}.", mineBetter.slice(1).map((x) => T(x)).join(", ")) : T("The rest is theirs.")]) : "") +
        (d > 1 ? note(["", "To match it", "Load it in the Build editor and see what each change does."]) + '<div class="acts"><button type="button" class="ghost" id="xOpenEd">Open it in the Build editor</button></div>' : "") + "</div></div>";
    }
    const p = panes.cmp; p.className = "xtab xg3 xcmp"; p.innerHTML = left + mid + right;
    const bqi = p.querySelector("#xBq"); bqi.oninput = () => { bq = bqi.value; const pos = bqi.selectionStart; drawCmp(me).then(() => { const n = panes.cmp.querySelector("#xBq"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} }); };
    for (const x of p.querySelectorAll(".xsv [data-id]")) x.onclick = (ev) => { if (ev.target.closest("[data-ren],[data-del],input")) return; cmpWith = x.dataset.id; renaming = null; drawCmp(me); };
    for (const x of p.querySelectorAll("[data-ren]")) x.onclick = () => { renaming = +x.dataset.ren; drawCmp(me).then(() => { const i = panes.cmp.querySelector("#xRen"); if (!i) return; i.focus(); i.select();
      const done = (keep) => { if (keep) { const l = builds(); const y = l.find((z) => z.id === renaming); if (y && i.value.trim()) y.name = i.value.trim().slice(0, 60); setBuilds(l); } renaming = null; drawCmp(me); };
      i.onkeydown = (e) => { if (e.key === "Enter") done(true); if (e.key === "Escape") done(false); }; i.onblur = () => done(true); }); };
    for (const x of p.querySelectorAll("[data-del]")) x.onclick = () => { setBuilds(builds().filter((y) => String(y.id) !== x.dataset.del)); if (String(cmpWith) === x.dataset.del) cmpWith = null; drawCmp(me); };
    p.querySelector("#xCopyMine").onclick = (ev) => copy(mine, ev.target);
    p.querySelector("#xLoad").onclick = async () => { const v = p.querySelector("#xPaste").value, m = p.querySelector("#xCodeMsg");
      try { const b = await fromCode(v); const l = builds(); const id = Date.now(); l.unshift({ id, name: T("Build {1}", l.filter((x) => x.from === "code").length + 1), from: "code", at: id, code: v.trim(), b }); setBuilds(l); cmpWith = id; drawCmp(me); }
      catch (e) { m.textContent = T("That isn't an aGoldenSpecs code (they start with AGS1-)."); m.className = "msg bad"; } };
    const oe = p.querySelector("#xOpenEd"); if (oe) oe.onclick = () => { const b = clone(o); delete b.name; window.agXEdit(Object.assign(clone(me), b)); };
    fit();
  }

  /* ================================================================== Ranking (I) */
  let rf = "all", rq = "", rTop = false;
  function steps(me, sa) {
    const out = [], try1 = (label, patch, part) => { const b = Object.assign(clone(me), patch); const s = scores(b); out.push([label, placeOf(s.all), s.all, part]); };
    const g = gpuOf(me.gpu), gs = g ? g[1] : 0;
    const up = desktopGpus().filter((x) => x[1] >= gs * 1.12 && x[2] >= 0.3).sort((a, b) => a[1] - b[1])[0]; if (up && !me.laptop) try1(T("Graphics card → {1}", up[0]), { gpu: up[0] }, "Graphics");
    const c = cpuOf(me.cpu); if (c && !me.laptop) { const cu = P.cpus.filter((x) => x[4] === c[4] && x[1] > c[1] + 3 && x[3] >= 0.2).sort((a, b) => a[1] - b[1])[0]; if (cu) try1(T("Processor → {1}", cu[0]), { cpu: cu[0] }, "Processor"); }
    if (me.d1 && me.d1.type !== "NVMe") try1(T("Drive 1 → an NVMe SSD"), { d1: { type: "NVMe", gb: Math.max(1000, me.d1.gb) } }, "Drive 1");
    if (me.ram.gb && me.ram.gb < 64) try1(T("Memory → {1} GB", me.ram.gb * 2), { ram: Object.assign({}, me.ram, { gb: me.ram.gb * 2 }) }, "Memory");
    if (me.disp && me.disp.w && me.disp.w < 2560) try1(T("Display → 2560 × 1440 · 165 Hz"), { disp: { w: 2560, h: 1440, hz: 165 } }, "Display");
    void sa; return out.sort((a, b) => a[1] - b[1]);
  }
  function drawRank(me) {
    const pop = population(), sa = scores(me), place = placeOf(sa.all), fa = faster("all", sa.all);
    const c = cpuOf(me.cpu), g = gpuOf(me.gpu), price = c && g && c[6] && g[7] ? c[6] + g[7] : 0;
    const flt = (x) => rf === "cpu" ? x.b.cpu === (c && c[0]) : rf === "gpu" ? x.b.gpu === (g && g[0]) : rf === "price" ? price && x.price && Math.abs(x.price - price) <= price * 0.2 : true;
    const mine = { me: true, b: me, s: sa };
    let L = pop.list.filter(flt); L.push(mine); L.sort((a, b) => b.s.all - a.s.all || (a.me ? -1 : 1));
    const at = L.indexOf(mine);
    let rows = rq ? L.filter((x) => x.me || (x.b.cpu + " " + x.b.gpu).toLowerCase().includes(rq.toLowerCase())) : L;
    const ia = rows.indexOf(mine); rows = rq ? rows.slice(0, 300) : rTop ? rows.slice(0, 81).concat(ia > 80 ? [mine] : []) : rows.slice(Math.max(0, ia - 40), ia + 41);
    const pl = (x) => L.indexOf(x) + 1;
    const parts = [["Processor", "Cg", sa.Cg], ["Graphics", "G", sa.G], ["Memory", "M", sa.M], ["Drive 1", "D", sa.D], ["Display", "Sd", sa.Sd]].map((x) => [x[0], faster(x[1], x[2])]);
    const weak = parts.filter((x) => x[0] !== "Display" && (x[0] !== "Drive 1" || (me.d1 && me.d1.type !== "NVMe"))).sort((a, b) => a[1] - b[1])[0];
    const st = steps(me, sa); let stw = null;
    const left = '<div class="xcard xpane"><div class="xrow2"><h5 style="margin:0">The list of typical PCs, around yours</h5><span class="grow"></span><input id="xRq" class="xin" type="search" style="max-width:300px" placeholder="Search a part or a PC" value="' + E(rq) + '"></div>' +
      '<div class="xchips">' + [["all", "All PCs"], ["cpu", "Same processor"], ["gpu", "Same graphics card"], ["price", "Same price range"]].map(([k, n]) => '<button type="button" data-f="' + k + '" class="' + (rf === k ? "on" : "") + '"' + (k === "price" && !price ? " disabled title=\"Laptops and parts without a price can't be matched\"" : "") + ">" + n + "</button>").join("") + "</div>" +
      '<div class="xr h xlb"><span>Place</span><span>Processor</span><span>Graphics</span><span>Memory</span><span>Score</span><span>Faster than</span></div><div class="xscroll" id="xLb">' +
      rows.map((x) => '<div class="xr xlb' + (x.me ? " me" : "") + '"><b>#' + num(pl(x)) + "</b><b>" + E(x.me ? me.cpu : x.b.cpu) + "</b><b>" + E(x.me ? me.gpu : x.b.gpu) + "</b><span>" + (x.b.ram.gb || "?") + " GB</span><b>" + Math.round(x.s.all) + "</b>" +
        (x.me ? "<b>" + T("{1}% · your PC", faster("all", x.s.all)) + "</b>" : bar(faster("all", x.s.all), fa)) + "</div>").join("") + "</div>" +
      '<div class="xrow2"><button type="button" class="ghost small" id="xTop">Jump to the top</button><button type="button" class="ghost small" id="xMe">Jump to my PC</button><span class="grow"></span>' + srcLine(true) + "</div>" +
      '<small class="dim">' + T("{1} typical PCs, made from how common each part is (Steam Hardware Survey). No one's real PC is in this list.", num(pop.list.length)) + "</small></div>";
    const right = '<div class="xcol"><div class="xcard xcenter"><h5>Your PC</h5><div class="xhuge">#' + num(place) + '</div><b>' + T("Faster than {1} of 100 PCs", fa) + '</b><small class="dim">' + T("Score {1} of 100 · {2} typical PCs", Math.round(sa.all), num(pop.list.length)) + "</small>" + (at !== place - 1 && rf !== "all" ? '<small class="dim">' + T("#{1} with this filter", num(at + 1)) + "</small>" : "") + "</div>" +
      '<div class="xcard xpane xgrow"><h5>Your parts</h5>' + parts.map((x) => '<div class="xr" style="grid-template-columns:90px minmax(0,1fr) 44px"><small>' + x[0] + "</small>" + bar(x[1], fa, weak && x[0] === weak[0] ? "red" : "") + '<b class="gold">' + x[1] + "%</b></div>").join("") +
      '<small class="dim">' + T("The white mark is your whole PC ({1}%): parts left of it hold it back.", fa) + "</small>" +
      (st.length ? '<h5 style="margin-top:10px">Where a swap would put you</h5>' + st.map((x) => '<div class="xr" style="grid-template-columns:minmax(0,1fr) auto"><b>' + E(x[0]) + "</b><small>#" + num(place) + " → #" + num(x[1]) + "</small></div>").join("") : "") +
      '<span class="xsp"></span>' + (weak ? note(["", T("Your weakest part is the {1}", T(({ Processor: "processor", Graphics: "graphics card", Memory: "memory", "Drive 1": "first drive" })[weak[0]] || weak[0])), (stw = st.find((x) => x[3] === weak[0]) || st[0]) ? T("{1} would move you to about #{2}.", stw[0], num(stw[1])) : T("Try a swap in the Build editor.")]) : "") +
      '<div class="acts"><button type="button" id="xRankEd">Open in the Build editor</button></div></div></div>';
    const p = panes.rank; p.className = "xtab xg2 xrank"; p.innerHTML = left + right;
    const ri = p.querySelector("#xRq"); ri.oninput = () => { rq = ri.value; const pos = ri.selectionStart; drawRank(me); const n = panes.rank.querySelector("#xRq"); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) {} };
    for (const x of p.querySelectorAll("[data-f]")) x.onclick = () => { rf = x.dataset.f; drawRank(me); };
    const lb = p.querySelector("#xLb"); const meRow = () => lb.querySelector(".me");
    p.querySelector("#xTop").onclick = () => { rTop = true; rq = ""; drawRank(me); panes.rank.querySelector("#xLb").scrollTop = 0; };
    p.querySelector("#xMe").onclick = () => { rTop = false; rq = ""; drawRank(me); };
    p.querySelector("#xRankEd").onclick = () => { store.set("edited", null); kind = weak && weak[0] === "Processor" ? "cpu" : weak && weak[0] === "Memory" ? "ram" : weak && weak[0] === "Drive 1" ? "d1" : "gpu"; go("edit"); };
    wireFetch(p);
    requestAnimationFrame(() => { fit(); const m = meRow(); if (m && !rq && !rTop) lb.scrollTop = m.offsetTop - lb.offsetTop - lb.clientHeight / 2 + m.offsetHeight / 2; });
  }
  function srcLine(fetchable) {
    return '<small class="xsrc">' + T("Scores: parts list of {1}", P.date) + (fetchable !== false ? '<span data-agnet> · <button type="button" class="link xfetch">Fetch again</button></span>' : "") + "</small>";
  }
  function wireFetch(p) {
    for (const b of p.querySelectorAll(".xfetch")) b.onclick = async () => {
      b.disabled = true; b.textContent = T("Fetching…");
      const r = window.native && window.native.partsFetch ? await window.native.partsFetch().catch(() => null) : null;
      if (r && r.ok && r.parts && r.parts.date) { if (r.parts.date >= P.date) { P = r.parts; store.set("partsCache", P); POP = null; } b.textContent = T("Up to date ({1})", P.date); setTimeout(() => draw(cur), 1200); }
      else { b.textContent = T("Couldn't fetch it"); b.title = r && r.error ? r.error : ""; b.disabled = false; }
    };
  }

  /* ================================================================== Checks (F) */
  /* every scan is kept (one per day, the newest 30) so "Changed since" can compare with any of them */
  function facts(r) {
    const hw = r.hw || {}, f = {};
    const add = (k, v) => { if (v != null && v !== "") f[k] = String(v); };
    add("Processor", hw.cpu ? hw.cpu.name : (sec("cpu").items[0] || {}).name);
    (hw.gpus || sec("gpu").items.map((i) => ({ name: i.name, driver: fld(i, "Driver") }))).forEach((g, i) => { add("Graphics" + (i ? " " + (i + 1) : ""), g.name); add("Graphics driver" + (i ? " " + (i + 1) : ""), g.driver); });
    if (hw.ram) { add("Memory", hw.ram.gb + " GB" + (hw.ram.type ? " " + hw.ram.type : "")); add("Memory speed", hw.ram.mts ? hw.ram.mts + " MT/s" : ""); add("Memory sticks", hw.ram.sticks || ""); }
    (hw.disks || []).forEach((d, i) => add("Drive " + (i + 1), (d.name ? d.name + " · " : "") + gb(d.gb) + " " + d.type));
    (hw.displays || []).forEach((d, i) => add("Screen " + (i + 1), d.w + " × " + d.h + " · " + d.hz + " Hz"));
    if (hw.board) { add("Motherboard", hw.board.name); add("BIOS", hw.board.bios); }
    if (hw.os) add("Windows", [hw.os.name, hw.os.release, hw.os.build ? "build " + hw.os.build : ""].filter(Boolean).join(" "));
    return f;
  }
  function remember() {
    const r = R(); if (!r || !r.hw) return;
    const day = new Date().toISOString().slice(0, 10), l = store.get("scans", []).filter((x) => x.day !== day);
    l.unshift({ day, at: Date.now(), f: facts(r) }); store.set("scans", l.slice(0, 30));
  }
  let since = null, gq = "", chkFocus = "warn";
  const dayTxt = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString(LOCALE() || "en-US", { month: "short", day: "numeric", year: d.slice(0, 4) !== String(new Date().getFullYear()) ? "numeric" : undefined }); } catch (e) { return d; } };
  function warnings(me) {
    const hw = (R() && R().hw) || {}, bad = [], fine = [];
    for (const v of hw.vols || []) { const p = v.gb ? v.freeGB / v.gb : 1; const t = T("Drive {1} is almost full", v.mount), s = T("{1} free of {2}", gb(v.freeGB), gb(v.gb));
      if (p < 0.1) bad.push(["bad", t, s]); else if (p < 0.2) bad.push(["", T("Drive {1} is getting full", v.mount), s]); }
    const sick = (hw.disks || []).filter((d) => d.smart && !/^ok$|^unknown$/i.test(d.smart));
    if (sick.length) for (const d of sick) bad.push(["bad", T("A drive reports a health problem"), (d.name || d.type) + " · SMART: " + d.smart]);
    else if ((hw.disks || []).some((d) => /^ok$/i.test(d.smart))) fine.push(["ok", "Drive health is good", T("No drive reports a problem (SMART).")]);
    const r = hw.ram || {};
    if (r.gb && r.gb < 16) bad.push(["", "Not much memory", T("{1} GB: games and browsers like 16 GB or more.", r.gb)]);
    if (r.sticks === 1 && r.slots >= 2) bad.push(["", "One memory stick", T("Memory runs in single channel. Two matching sticks are faster.")]);
    if ((r.type === "DDR5" && r.mts && r.mts <= 4800) || (r.type === "DDR4" && r.mts && r.mts <= 2400)) bad.push(["", "Memory may run below its rated speed", T("{1} MT/s: if your sticks are rated higher, turn on EXPO or XMP in the BIOS.", r.mts)]);
    else if (r.mts) fine.push(["ok", "Memory speed looks right", r.mts + " MT/s " + (r.type || "")]);
    const bd = hw.board && Date.parse(hw.board.biosDate); if (bd) { const m = Math.round((Date.now() - bd) / 2.63e9); if (m > 24) bad.push(["", T("BIOS is {1} months old", m), T("Version {1}: newer ones fix bugs and add support for newer parts.", hw.board.bios || "?")]); else fine.push(["ok", "The BIOS is recent", T("Version {1}", hw.board.bios || "?")]); }
    if (hw.os && /windows 10/i.test(hw.os.name)) bad.push(["bad", "Windows 10 no longer gets security updates", "Its support ended on October 14, 2025."]);
    else if (hw.os && /windows 11/i.test(hw.os.name)) fine.push(["ok", "Windows is supported", [hw.os.release, hw.os.build ? "build " + hw.os.build : ""].filter(Boolean).join(", ")]);
    (hw.disks || []).forEach((d, i) => { if (d.type === "HDD") bad.push(["", T("Drive {1} is a hard disk", i + 1), T("Games on it load slowly; an SSD is several times faster.")]); });
    if (hw.battery != null) (hw.battery < 80 ? bad : fine).push([hw.battery < 80 ? "" : "ok", hw.battery < 80 ? "The battery has worn down" : "The battery is in good shape", T("{1}% of its original capacity", hw.battery)]);
    if (!cpuOf(me.cpu)) bad.push(["", "Your processor isn't in the parts list", T("{1}: its rank is a guess until the list has it.", me.cpu)]);
    if (!gpuOf(me.gpu)) bad.push(["", "Your graphics card isn't in the parts list", T("{1}: its rank is a guess until the list has it.", me.gpu)]);
    return { bad, fine };
  }
  function room(me) {
    const hw = (R() && R().hw) || {}, r = hw.ram || {}, out = [];
    if (r.slots) out.push(["Memory", T("{1} of {2} slots used", r.sticks || "?", r.slots) + (r.maxGB ? " · " + T("board takes up to {1} GB", r.maxGB) : ""), r.sticks / r.slots * 100]);
    const nv = (hw.disks || []).filter((d) => d.type === "NVMe").length, sa = (hw.disks || []).filter((d) => d.type !== "NVMe").length;
    out.push(["Drives", T("{1} NVMe and {2} SATA drives installed", nv, sa), null]);
    const SOCK = { AM5: "AM5: takes newer Ryzen chips (7000, 8000, 9000 series)", AM4: "AM4: the 5800X3D and 5700X3D are the fastest it takes", LGA1700: "LGA1700: 14th-gen Core is the last it takes", LGA1851: "LGA1851: Core Ultra 200 series", LGA1200: "LGA1200: 11th-gen Core is the last it takes", LGA1151: "LGA1151: no newer chips" };
    if (me.socket && SOCK[me.socket]) out.push(["Processor", SOCK[me.socket], null]);
    if (hw.displays) out.push(["Screens", T("{1} connected", hw.displays.length), null]);
    if (hw.usb) out.push(["USB", T("{1} devices plugged in", hw.usb), null]);
    const c = cpuOf(me.cpu), g = gpuOf(me.gpu), load = (c ? c[5] : 100) + (g ? g[3] : 0) + 75;
    out.push(["Power supply", me.psu ? T("{1} W typed · about {2} W used at full load", me.psu, load) : T("About {1} W used at full load · type your power supply in the Build editor", load), me.psu ? Math.min(100, load / me.psu * 100) : null]);
    return out;
  }
  function reqParse(txt) {
    const line = (re) => { const m = String(txt || "").split("\n").find((l) => re.test(l)); return m ? m.replace(/^[^:]*:\s*/, "") : ""; };
    const cl = line(/^\s*(processor|cpu)\s*:/i), gl = line(/^\s*(graphics|video|gpu|video card)\s*:/i), ml = line(/^\s*(memory|ram)\s*:/i);
    const hits = (list, t, cut) => { if (!t) return []; const have = new Set(nk(t, true).split(" ")); return list.filter((x) => { if (cut && cut(x)) return false; const k = nk(x[0], true).split(" ").filter(Boolean); return k.length && k.every((w) => have.has(w)); }); };
    const cpus = hits(P.cpus, cl), gpus = hits(P.gpus, gl, inCpu);
    const memGB = (/(\d+)\s*GB/i.exec(ml) || [])[1];
    return { c: cpus.length ? Math.min(...cpus.map((x) => x[1])) : null, g: gpus.length ? Math.min(...gpus.map((x) => x[1])) : null, ram: memGB ? +memGB : null, cpuTxt: cl, gpuTxt: gl, memTxt: ml };
  }
  function verdict(me, r, k) {
    if (!r) return ["", "not listed"];
    const c = cpuOf(me.cpu), g = gpuOf(me.gpu), cs = c ? c[1] : null, gs = g ? g[1] : null;
    const need = { c: r.c != null ? Math.min(95, r.c * Math.pow(k, 0.3)) : null, g: r.g != null ? r.g * k : null, ram: r.ram };
    const fails = [], close = [];
    const test = (have, want, n) => { if (want == null || have == null) return; if (have >= want) return; if (have >= want * 0.9) close.push(n); else fails.push(n); };
    test(gs, need.g, "graphics card"); test(cs, need.c, "processor"); test(me.ram.gb, need.ram, "memory");
    if (fails.length) return ["bad", fails[0]];
    if (close.length) return ["warn", "close"];
    if (need.c == null && need.g == null && need.ram == null) return ["", "can't tell"];
    return ["ok", "passes"];
  }
  function drawChk(me) {
    const W = warnings(me), RM = room(me), scans = store.get("scans", []), games = store.get("games", []);
    const base = scans.slice(1).find((x) => x.day === since) || scans[1], now = R() && R().hw ? facts(R()) : (scans[0] || {}).f || {};
    const ch = []; if (base) { const a = base.f; for (const k of Object.keys(now)) { if (!(k in a)) ch.push(["Added", k, now[k]]); else if (a[k] !== now[k]) ch.push(["Changed", k, a[k] + " → " + now[k]]); } for (const k of Object.keys(a)) if (!(k in now)) ch.push(["Removed", k, a[k]]); }
    const gl = games.filter((x) => !gq || x.name.toLowerCase().includes(gq.toLowerCase()));
    const nav = [["warn", "Warnings", W.bad.length], ["chg", "Changed since the last scan", ch.length], ["room", "What it can still take", ""], ["game", "Can it run this game?", games.length]];
    const left = '<div class="xcard xpane"><h5>Checks</h5><div class="xsv">' + nav.map((x) => '<button type="button" data-go="' + x[0] + '" class="' + (chkFocus === x[0] ? "on" : "") + '"><span><b>' + x[1] + "</b></span><b>" + x[2] + "</b></button>").join("") + "</div>" +
      '<h5 style="margin-top:14px">' + T("Scans kept · {1}", scans.length) + '</h5><div class="xsv xscroll">' + scans.map((x, i) => '<button type="button" data-day="' + x.day + '" class="' + (base && x.day === base.day && i ? "on" : !i ? "now" : "") + '"><span><b>' + E(dayTxt(x.day)) + (i ? "" : " · " + T("today")) + "</b></span><small>" + (i ? (base && x.day === base.day ? T("compared") : T("compare")) : T("newest")) + "</small></button>").join("") +
      (scans.length ? "" : '<div class="empty">The first scan is kept today; changes show from the next one.</div>') + '</div><small class="dim">One scan a day is kept, the newest 30.</small></div>';
    const mid = '<div class="xcol"><div class="xcard" id="xc-warn"><h5>' + T("Warnings · {1} · fine · {2}", W.bad.length, W.fine.length) + "</h5>" + (W.bad.length ? W.bad.map(note).join("") : note(["ok", "Nothing to fix", "No warnings in this scan."])) + W.fine.map(note).join("") + "</div>" +
      '<div class="xcard xgrow" id="xc-room"><h5>What it can still take</h5>' + RM.map((x) => '<div class="xr" style="grid-template-columns:110px minmax(0,1fr) 90px"><small>' + x[0] + "</small><b>" + E(x[1]) + "</b>" + (x[2] != null ? bar(x[2]) : "<span></span>") + "</div>").join("") + "</div></div>";
    const right = '<div class="xcol"><div class="xcard" id="xc-chg"><h5>' + (base ? T("Changed since {1}", dayTxt(base.day)) : "Changed since the last scan") + '</h5><div class="xscroll xmax">' + (ch.length ? ch.map((x) => '<div class="xr" style="grid-template-columns:76px 130px minmax(0,1fr)"><small class="' + (x[0] === "Added" ? "good" : x[0] === "Removed" ? "bad" : "") + '">' + x[0] + "</small><small>" + E(x[1]) + "</small><b>" + E(x[2]) + "</b></div>").join("") : '<div class="empty">' + (base ? T("Nothing changed.") : T("Nothing to compare with yet.")) + "</div>") + "</div></div>" +
      '<div class="xcard xpane xgrow" id="xc-game"><h5>Can it run this game?</h5><div class="xrow2"><input id="xGq" class="xin grow" type="search" placeholder="Search a game" value="' + E(gq) + '"><button type="button" id="xGcheck">Check</button></div><div id="xGres"></div>' +
      '<div class="xr h xgm"><span>Game</span><span>Minimum</span><span>Recommended</span><span>Highest settings</span><span></span></div><div class="xscroll">' +
      gl.map((x) => { const v = [verdict(me, x.min, 1), verdict(me, x.rec || x.min, 1), verdict(me, x.rec || x.min, x.rec ? 1.8 : 3)]; return '<div class="xr xgm" title="' + E([x.min && x.min.gpuTxt, x.rec && x.rec.gpuTxt].filter(Boolean).join(" | ")) + '"><b>' + E(x.name) + "</b>" + v.map((y) => '<b class="v-' + y[0] + '">' + E(T(y[1])) + "</b>").join("") + '<button type="button" class="link" data-gdel="' + x.id + '" title="Remove">✕</button></div>'; }).join("") +
      (games.length > 4 ? "" : '<div class="xquick"><small class="dim">' + (games.length ? T("Quick check:") : T("Search a game and press Check, or pick one:")) + '</small><div class="xchips">' + P.games.filter((x) => !games.some((y) => y.name.toLowerCase().replace(/[^a-z0-9]/g, "") === x[0].toLowerCase().replace(/[^a-z0-9]/g, ""))).map((x) => '<button type="button" data-qg="' + E(x[0]) + '">' + E(x[0]) + "</button>").join("") + "</div></div>") + '</div><small class="dim">Requirements come from the game\'s Steam store page when you press Check; checked games stay in this list. "Highest settings" is an estimate.</small></div></div>';
    const p = panes.chk; p.className = "xtab xg3 xchk"; p.innerHTML = left + mid + right;
    for (const x of p.querySelectorAll("[data-go]")) x.onclick = () => { chkFocus = x.dataset.go; for (const y of p.querySelectorAll("[data-go]")) y.classList.toggle("on", y === x); const t = p.querySelector("#xc-" + x.dataset.go); if (t) { t.scrollIntoView({ block: "nearest", behavior: "smooth" }); t.classList.add("xflash"); setTimeout(() => t.classList.remove("xflash"), 900); } };
    for (const x of p.querySelectorAll("[data-day]")) x.onclick = () => { if (x.dataset.day === (scans[0] || {}).day) return; since = x.dataset.day; drawChk(me); };
    for (const x of p.querySelectorAll("[data-gdel]")) x.onclick = () => { store.set("games", store.get("games", []).filter((y) => String(y.id) !== x.dataset.gdel)); drawChk(me); };
    const gi = p.querySelector("#xGq"), res = p.querySelector("#xGres");
    gi.oninput = () => { gq = gi.value; };
    gi.onkeydown = (e) => { if (e.key === "Enter") p.querySelector("#xGcheck").click(); };
    for (const x of p.querySelectorAll("[data-qg]")) x.onclick = () => { gi.value = x.dataset.qg; quick = x.dataset.qg; p.querySelector("#xGcheck").click(); };
    let quick = "";
    p.querySelector("#xGcheck").onclick = async () => {
      const term = gi.value.trim(); if (!term) return;
      if (typeof AGC !== "undefined" && !AGC.net()) { res.innerHTML = '<div class="msg bad">' + T("Internet is off in this app (Settings → AI/Internet): checking a game reads its Steam store page.") + "</div>"; return; }
      if (!window.native || !window.native.gameSearch) { res.innerHTML = '<div class="msg bad">Checking a game needs the Windows app.</div>'; return; }
      res.innerHTML = '<div class="msg">' + T("Searching the Steam store…") + "</div>";
      const r = await window.native.gameSearch(term).catch(() => null);
      if (!r || !r.ok) { res.innerHTML = '<div class="msg bad">' + T("Couldn't reach the Steam store. Check the internet and try again.") + "</div>"; return; }
      if (!r.items.length) { res.innerHTML = '<div class="msg">' + T("No game found for \"{1}\".", E(term)) + "</div>"; return; }
      const exact = quick && r.items.find((x) => x.name.toLowerCase().replace(/[^a-z0-9]/g, "") === quick.toLowerCase().replace(/[^a-z0-9]/g, "")); quick = "";
      res.innerHTML = '<div class="xchips">' + r.items.map((x) => '<button type="button" data-app="' + x.id + '">' + E(x.name) + "</button>").join("") + '</div><small class="dim">Pick the game.</small>';
      for (const b of res.querySelectorAll("[data-app]")) b.onclick = async () => {
        res.innerHTML = '<div class="msg">' + T("Reading its requirements…") + "</div>";
        const d = await window.native.gameReqs(b.dataset.app).catch(() => null);
        if (!d || !d.ok) { res.innerHTML = '<div class="msg bad">' + T("Couldn't read its requirements.") + "</div>"; return; }
        const l = store.get("games", []).filter((y) => y.id !== d.id);
        l.unshift({ id: d.id, name: d.name, min: d.min ? reqParse(d.min) : null, rec: d.rec ? reqParse(d.rec) : null, at: Date.now() }); store.set("games", l.slice(0, 100));
        gq = ""; drawChk(me);
      };
      if (exact) { const b = res.querySelector('[data-app="' + exact.id + '"]'); if (b) b.click(); }
    };
  }

  /* the tab bar knows the new tabs when the language changes and the page comes back */
  try { const b = JSON.parse(sessionStorage.getItem("ag-x-back") || "null"); sessionStorage.removeItem("ag-x-back"); if (b && panes[b]) setTimeout(() => go(b), 300); } catch (e) {}
  try { window.agI18n && agI18n.onSet(() => { try { sessionStorage.setItem("ag-x-back", JSON.stringify(cur)); } catch (e) {} }); } catch (e) {}
})();
