/* aGoldenSpecs — the Speed test tab (owner 12-24; mock-up pick A on the computer, phone and tablet).
 * Nothing runs until Start test is pressed. The test talks to Cloudflare's speed test (speed.cloudflare.com), which sees this
 * device's internet address like any site does. Its replies also carry the address and the place in their headers: those
 * are never read, kept or shared here (only Server-Timing is: how long their server took itself). Results stay on this device. What is shared (picture, text) holds the numbers and the date only.
 * Loaded before xtabs.js, which shows it as a tab on the computer; on a phone or tablet this file adds the tab itself. */
(function () {
  "use strict";
  const HOST = "https://speed.cloudflare.com", AND = /Android/i.test(navigator.userAgent);
  const E = (t) => String(t == null ? "" : t).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const T = (s, ...a) => TL(s, ...a);
  const BLUE = "#58a6ff", TEAL = "#3fb0a3", STREAMS = 4, TICK = 200;
  /* the sizes their server takes: anything in between can be refused */
  const GET = [1e5, 1e6, 1e7, 2.5e7], PUT = [1e5, 1e6, 1e7];
  /* how long each half may take (ms) and the most data it may use (after about 500 MB their server refuses more for up to an hour) */
  const SIZES = { small: { down: 5000, up: 4000, downMax: 30e6, upMax: 10e6 }, normal: { down: 9000, up: 7000, downMax: 180e6, upMax: 80e6 }, long: { down: 18000, up: 14000, downMax: 450e6, upMax: 200e6 } };
  const SIZETXT = { small: "Small · up to 40 MB", normal: "Normal · 20 seconds", long: "Long · 40 seconds" };
  const mobile = () => { const c = navigator.connection; return !!(c && (c.type === "cellular" || c.saveData)); };      // a phone plan: the small test, unless another was picked
  const sizeNow = () => { const s = store.get("speedSize", ""); return SIZES[s] ? s : mobile() ? "small" : "normal"; };
  const netOff = () => document.documentElement.classList.contains("ag-net-off") || (typeof AGC !== "undefined" && AGC.net && !AGC.net());
  const tests = () => { const l = store.get("speedTests", []); return Array.isArray(l) ? l.filter((x) => x && x.at && x.down > 0) : []; };

  /* ------------------------------------------------------------------ measuring */
  const OPT = { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" };
  const median = (l) => { const s = l.slice().sort((a, b) => a - b), n = s.length; return !n ? null : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  let seq = 0;
  const url = (n) => HOST + "/__down?bytes=" + Math.round(n) + "&n=" + Date.now().toString(36) + (seq++);
  /* a signal that ends with the test, or by itself after ms (their server sometimes sits still for seconds) */
  function limited(signal, ms) { const c = new AbortController(), off = () => c.abort(); signal.addEventListener("abort", off); if (signal.aborted) c.abort(); let t = setTimeout(off, ms);
    return { signal: c.signal, more(m) { clearTimeout(t); t = setTimeout(off, m); }, done() { clearTimeout(t); signal.removeEventListener("abort", off); } }; }
  /* one ping: the time to the first byte, without the time their server says it took itself */
  async function ping(signal) {
    const u = url(0), l = limited(signal, 2500);
    try {
      const s = performance.now(), r = await fetch(u, Object.assign({ signal: l.signal }, OPT)), took = performance.now() - s; await r.text(); if (!r.ok) return null;
      const e = performance.getEntriesByName(u)[0];
      if (e && e.responseStart && e.requestStart) return Math.max(0.5, e.responseStart - e.requestStart - (e.serverTiming || []).reduce((a, x) => a + (/^cfSpeed/i.test(x.name) ? x.duration : 0), 0));
      /* the app's window keeps the exact times to itself (12-24, Electron): the whole request, less what the server says */
      let own = 0; String(r.headers.get("server-timing") || "").replace(/cfSpeed\w*;dur=([\d.]+)/gi, (m, v) => (own += +v)); return Math.max(0.5, took - own);
    } catch (e) { return null; } finally { l.done(); }
  }
  /* bytes counted over time: a point every TICK for the curve; the speed is the average of the faster half without its very top: the start and
     the moments their server sits still are not the line's speed */
  function meter(show) {
    const t0 = performance.now(), pts = []; let bytes = 0, last = 0, lastT = t0;
    const tick = () => { const n = performance.now(), dt = n - lastT; if (dt < 60) return; pts.push([n - t0, ((bytes - last) * 8) / dt / 1000]); last = bytes; lastT = n; show(curve(), rate()); };
    const iv = setInterval(tick, TICK);
    const curve = () => pts.map((p, i) => { const w = pts.slice(Math.max(0, i - 2), i + 1); return w.reduce((a, x) => a + x[1], 0) / w.length; });
    function rate() { if (!pts.length) return 0; const end = pts[pts.length - 1][0]; let l = pts.filter((p) => p[0] > end * 0.25).map((p) => p[1]).sort((a, b) => a - b); if (!l.length) l = [pts[pts.length - 1][1]];
      const a = Math.floor(l.length * 0.5), b = Math.max(a + 1, Math.ceil(l.length * 0.9)); l = l.slice(a, b); return l.reduce((x, y) => x + y, 0) / l.length; }
    return { held: false, add(n) { bytes += n; }, get bytes() { return bytes; }, get ms() { return performance.now() - t0; }, stop() { clearInterval(iv); tick(); return { mbps: rate(), curve: curve(), bytes, held: this.held }; } };
  }
  const refused = () => new Error("The test server asks to wait: too many tests in a short time. Try again in an hour.");
  /* runs `piece(size, signal)` on several connections until the time or the data is used up */
  async function fill(signal, ms, max, m, sizes, piece) {
    const all = new AbortController(), off = () => all.abort(); signal.addEventListener("abort", off); const end = setTimeout(off, ms); let asked = 0, no = 0, bad = 0, err = null, top = sizes.length - 1; const enough = () => m.bytes > 5e6 || m.ms > 2500 && m.bytes > 1e6;
    const line = async () => {
      let k = 1;
      while (!all.signal.aborted) {
        k = Math.min(k, top); while (k > 0 && sizes[k] > max - asked) k--;
        const n = sizes[k]; if (n > max - asked) { off(); break; } asked += n;      // the allowance is used: all stop together, so no slow tail
        const s = performance.now(), before = m.bytes, code = await piece(n, all.signal).catch(() => 0);
        if (all.signal.aborted) break;
        if (code === 200) { bad = no = 0; if (performance.now() - s < 700 && k < top) k++; continue; }
        asked -= n;
        /* refused: a page can't read the refusal itself, only that it came back at once with nothing */
        if (code === 429 || code === 403 || (code === 0 && performance.now() - s < 1500 && m.bytes === before && navigator.onLine)) {
          if (!enough() || m.bytes < 40e6) m.held = true;      // too little measured before that: the number can be too low
          if (k > 0) { top = Math.min(top, k - 1); continue; }      // the big pieces are refused first: go on with smaller ones
          if (++no >= 3) { if (!enough()) err = refused(); off(); break; } } else if (++bad > 12 && m.bytes === before) { err = new Error("The test server doesn't answer. Check your connection, then try again."); off(); break; }
        if (k > 0) k--; await sleep(250);
      } };
    try { await Promise.all(Array.from({ length: STREAMS }, line)); } finally { clearTimeout(end); signal.removeEventListener("abort", off); }
    if (err) throw err;      // refused after enough was measured is no error: the result stands, without the part after it
  }
  async function getPiece(n, signal, m) {
    const l = limited(signal, 3000);
    try { const r = await fetch(url(n), Object.assign({ signal: l.signal }, OPT)); if (!r.ok) return r.status;
      const rd = r.body.getReader(); for (;;) { const x = await rd.read(); if (x.done) return 200; m.add(x.value.length); l.more(4000); }
    } finally { l.done(); }
  }
  let filler = null;
  function sendPiece(n, signal, m) {
    if (!filler) filler = new Blob([new Uint8Array(10e6)], { type: "text/plain;charset=UTF-8" });
    return new Promise((res) => {
      const x = new XMLHttpRequest(), stop = () => x.abort(); let sent = 0, t = setTimeout(stop, 4000);
      const done = (c) => { clearTimeout(t); signal.removeEventListener("abort", stop); if (c === 200) m.add(Math.max(0, n - sent)); res(c); };
      signal.addEventListener("abort", stop);
      x.open("POST", HOST + "/__up?n=" + Date.now().toString(36) + (seq++));
      x.upload.onprogress = (e) => { const k = Math.min(n, e.loaded); if (k > sent) { m.add(k - sent); sent = k; } clearTimeout(t); t = setTimeout(stop, 4000); };
      x.onload = () => done(x.status); x.onerror = () => done(0); x.onabort = () => done(0);
      x.send(filler.slice(0, n, "text/plain;charset=UTF-8"));
    });
  }
  async function measure(size, signal, on) {
    const S = SIZES[size], out = { size }; let ended = false;
    /* how busy the processor is before the line is filled (the test itself takes some of it): the load between two looks */
    const load = () => (!AND && window.native && window.native.live ? Promise.resolve(window.native.live()).then((x) => (x && x.cpu != null ? x.cpu : null)).catch(() => null) : Promise.resolve(null)), first = load();
    on({ step: "ping" });
    const p = []; for (let i = 0; i < 24 && p.length < 14 && !signal.aborted; i++) { const v = await ping(signal); if (v != null) { p.push(v); on({ ping: median(p) }); } else if (!p.length && i >= 5) break; }
    if (signal.aborted) throw new Error("stopped");
    if (p.length < 4) throw new Error("The test server doesn't answer. Check your connection, then try again.");
    p.shift();      // the first one also opened the connection
    out.ping = median(p); const moves = p.slice(1).map((v, i) => Math.abs(v - p[i])); out.steady = moves.reduce((a, b) => a + b, 0) / Math.max(1, moves.length);
    const cpu = await Promise.race([first.then(load), sleep(2500)]); if (cpu >= BUSY) out.load = cpu;      // no answer in time: no note
    on({ ping: out.ping, steady: out.steady });
    /* the ping while the line is full: asked on its own connection during the download */
    const busy = []; const ask = (async () => { await sleep(500); while (!ended && !signal.aborted) { const v = await ping(signal); if (v != null && !ended) { busy.push(v); on({ busy: median(busy) }); } await sleep(200); } })();
    on({ step: "down" });
    const md = meter((c, r) => on({ cd: c, down: r })); let d;
    try { await fill(signal, S.down, S.downMax, md, GET, (n, s) => getPiece(n, s, md)); } finally { d = md.stop(); ended = true; }
    if (signal.aborted) throw new Error("stopped");
    out.down = d.mbps; out.cd = d.curve; out.busy = median(busy); on({ down: out.down, cd: out.cd, busy: out.busy });
    on({ step: "up" });
    const mu = meter((c, r) => on({ cu: c, up: r })); let u;
    try { await fill(signal, S.up, S.upMax, mu, PUT, (n, s) => sendPiece(n, s, mu)); } finally { u = mu.stop(); }
    if (signal.aborted) throw new Error("stopped");
    if (!(out.down > 0) || !(u.mbps > 0)) throw new Error("The test didn't get through. Check your connection, then try again.");
    out.up = u.mbps; out.cu = u.curve; out.held = d.held || u.held; out.mb = Math.max(1, Math.round((d.bytes + u.bytes) / 1e6));
    await ask.catch(() => {});
    return out;
  }

  /* ------------------------------------------------------------------ numbers as text */
  const loc = () => LOCALE();
  const nf = (v, d) => Number(v).toLocaleString(loc(), { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const speed = (v) => (v == null ? "–" : nf(v, v < 10 ? 1 : 0)), ms = (v) => (v == null ? "–" : nf(v, v < 10 ? 1 : 0));
  const when = (at, full) => { const d = new Date(at), o = full ? { year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" } : { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }; return d.toLocaleString(loc(), o); };
  const FACTS = (r) => [["Download", speed(r.down), T("Mbps"), BLUE], ["Upload", speed(r.up), T("Mbps"), TEAL], ["Ping", ms(r.ping), T("ms")], ["Steadiness", ms(r.steady), T("ms")], ["Ping while busy", ms(r.busy), T("ms")]];
  const HELD = "This can be too low: the test server was holding back after many tests in a short time. Try again in an hour.";
  /* the same, short, for the picture and the text */
  const LOW = (r) => (r.held ? T("May be too low: the test server was holding back") : r.load ? T("May be too low: the PC was busy") : "");
  const DOT = (after) => (/^(ja|zh)/.test(loc() || "") ? (after ? "" : "。") : after ? " " : ". ");      // between the sentences of the state line; after = the one before has its own full stop
  const BUSY = 85, PCBUSY = "Your PC was busy during the test ({1}% of the processor), so this can be too low.";
  const TIP = { Ping: "The time to the test server and back. Lower is better.", Steadiness: "How much the ping moves from one time to the next. Lower is better.", "Ping while busy": "The ping while the line is full with a download. Close to the ping is best." };
  function uses(r) {
    const n4 = Math.floor(r.down / 25), s = 800000 / r.down, m = Math.round(s / 60), more = r.busy == null ? null : r.busy - r.ping;
    return [
      ["Video calls", r.up >= 4 && r.down >= 4 && r.ping < 150 ? [T("Smooth, also in a group"), 1] : r.up >= 1.2 && r.down >= 1.2 ? [T("Fine with one person"), 0] : [T("They may freeze"), 0]],
      ["4K films", n4 >= 2 ? [T("About {1} at the same time", nf(n4, 0)), 1] : n4 === 1 ? [T("One at a time"), 1] : r.down >= 6 ? [T("Too slow for 4K, fine for HD"), 0] : [T("Too slow"), 0]],
      ["Online games", r.ping < 30 ? [T("Quick: {1} ms", ms(r.ping)), 1] : r.ping < 60 ? [T("Good: {1} ms", ms(r.ping)), 1] : r.ping < 110 ? [T("Playable: {1} ms", ms(r.ping)), 0] : [T("Slow to react: {1} ms", ms(r.ping)), 0]],
      ["Games while someone downloads", more == null ? [T("Not measured"), 0] : more < 25 ? [T("Hardly changes: {1} ms", ms(r.busy)), 1] : more < 80 ? [T("A little slower: {1} ms", ms(r.busy)), 0] : [T("Much slower: {1} ms", ms(r.busy)), 0]],
      ["A 100 GB game", s < 90 ? [T("About a minute"), 1] : m < 90 ? [T("About {1} minutes", nf(m, 0)), 1] : [T("About {1} hours", nf(m / 60, m < 600 ? 1 : 0)), m < 300 ? 1 : 0]],
    ];
  }

  /* ------------------------------------------------------------------ sharing: a picture and a text, numbers and date only */
  function picture(r) {
    const W = 1080, H = 690, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d"), F = 'system-ui,"Segoe UI",Roboto,sans-serif', P = 56;
    c.fillStyle = "#0d0f12"; c.fillRect(0, 0, W, H); c.strokeStyle = "#2c3038"; c.lineWidth = 2; c.strokeRect(1, 1, W - 2, H - 2);
    const txt = (t, x, y, f, col, al, max) => { c.font = f + " " + F; c.fillStyle = col; c.textAlign = al || "left"; let s = String(t); if (max) { let z = parseFloat(/(\d+)px/.exec(f)[1]); while (z > 14 && c.measureText(s).width > max) { z--; c.font = f.replace(/\d+px/, z + "px") + " " + F; } } c.fillText(s, x, y); return c.measureText(s).width; };
    const dw = txt(when(r.at, true), W - P, 74, "500 24px", "#8d929c", "right", 420);
    txt(T("Internet speed test"), P, 76, "700 34px", "#eceef2", "left", W - 2 * P - dw - 30);
    const half = (W - 2 * P - 40) / 2, f = FACTS(r);
    [[f[0], r.cd, BLUE, P], [f[1], r.cu, TEAL, P + half + 40]].forEach(([k, cur, col, x]) => {
      c.fillStyle = col; c.fillRect(x, 130, 16, 16); txt(T(k[0]), x + 28, 146, "500 25px", "#aab0ba", "left", half - 30);
      const w = txt(k[1], x, 230, "800 82px", "#eceef2"); txt(k[2], x + w + 14, 230, "600 28px", "#8d929c");
      const L = cur && cur.length > 1 ? cur : [0, 0], top = Math.max.apply(null, L) * 1.08 || 1, y0 = 420, h = 150;
      c.strokeStyle = "#22262c"; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x, y0 - (h / 3) * i); c.lineTo(x + half, y0 - (h / 3) * i); c.stroke(); }
      const pt = (v, i) => [x + (half * i) / (L.length - 1), y0 - (h * v) / top]; c.beginPath(); L.forEach((v, i) => c[i ? "lineTo" : "moveTo"](...pt(v, i))); c.strokeStyle = col; c.lineWidth = 4; c.lineJoin = "round"; c.stroke();
      c.lineTo(x + half, y0); c.lineTo(x, y0); c.closePath(); c.globalAlpha = 0.13; c.fillStyle = col; c.fill(); c.globalAlpha = 1;
    });
    c.fillStyle = "#22262c"; c.fillRect(P, 462, W - 2 * P, 2);
    f.slice(2).forEach((k, i) => { const w = (W - 2 * P) / 3, x = P + w * i; txt(T(k[0]), x, 512, "500 25px", "#aab0ba", "left", w - 20); const n = txt(k[1], x, 568, "800 46px", "#eceef2"); txt(k[2], x + n + 10, 568, "600 24px", "#8d929c"); });
    if (LOW(r)) txt(LOW(r), P, H - 76, "500 21px", "#e3b341", "left", W - 2 * P);
    if (madeOn()) txt(T("Made with aGoldenSpecs {1}", appVersion) + " · " + HOME_LINK, P, H - 38, "500 21px", "#7f8590", "left", W - 2 * P);
    else txt("aGoldenSpecs", P, H - 38, "600 21px", "#7f8590");
    return cv;
  }
  function asText(r) {
    const f = FACTS(r).map((k) => T(k[0]) + ": " + k[1] + (k[1] === "–" ? "" : " " + k[2]));
    return madeText([T("Internet speed test") + " · " + when(r.at, true)].concat(f, LOW(r) || []).join("\n"));
  }
  const fileName = (r) => { const d = new Date(r.at), z = (n) => String(n).padStart(2, "0"); return "Speed test " + d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + " " + z(d.getHours()) + "." + z(d.getMinutes()) + ".jpg"; };
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
    const a = el("textarea"); a.value = t; a.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e) {} a.remove(); return ok;
  }

  /* ------------------------------------------------------------------ the page */
  let pane = null, run = null, now = null, shown = 0, msg = "", bad = false;      // run = the test going on; shown = the kept test on the page (its time)
  const STEP = { ping: "Measuring the ping…", down: "Measuring the download…", up: "Measuring the upload…" };
  const INK = { [BLUE]: "var(--spd)", [TEAL]: "var(--spu)" };      // on the page the two colours follow the theme (darker on white); the picture is always dark
  const current = () => { const l = tests(); return l.find((x) => x.at === shown) || l[0] || null; };
  function curveSvg(l, col) {
    const L = l && l.length > 1 ? l : null, top = L ? Math.max.apply(null, L) * 1.08 || 1 : 1;
    const d = L ? L.map((v, i) => ((600 * i) / (L.length - 1)).toFixed(1) + " " + (99.5 - (96 * v) / top).toFixed(1)).join("L") : "";
    return '<svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><path class="g" d="M0 25H600M0 50H600M0 75H600M0 99.5H600"/>' + (L ? '<path d="M' + d + 'L600 100H0Z" style="fill:' + INK[col] + '" opacity=".13"/><path d="M' + d + '" fill="none" style="stroke:' + INK[col] + '" stroke-width="2" vector-effect="non-scaling-stroke"/>' : "") + "</svg>";
  }
  /* earlier tests as a chart: the newest 30, oldest on the left; download and upload each on their own scale from 0 */
  const lastOnes = (l) => l.slice(0, 30).reverse();
  function strip(L, k, col, name) {
    const top = Math.max.apply(null, L.map((x) => x[k])) * 1.1 || 1, n = L.length, sure = L.filter((x) => !x.held), mid = median((sure.length ? sure : L).map((x) => x[k]));
    const X = (i) => (n > 1 ? 1.5 + (97 * i) / (n - 1) : 50), Y = (v) => 100 - (100 * v) / top;
    return '<div class="spsname"><i style="background:' + INK[col] + '"></i><b>' + name + "</b><small>" + E(T("Usually {1} Mbps", speed(mid))) + '</small></div><div class="spstrip"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="g" d="M0 99.5H100"/><path class="u" d="M0 ' + Y(mid).toFixed(2) + 'H100"/><path d="M' + L.map((x, i) => X(i).toFixed(2) + " " + Y(x[k]).toFixed(2)).join("L") + '" fill="none" style="stroke:' + INK[col] + '" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>' +
      L.map((x, i) => '<i class="spdot' + (x.held ? " held" : "") + '" data-i="' + i + '" style="left:' + X(i).toFixed(2) + "%;top:" + Y(x[k]).toFixed(2) + "%;--c:" + INK[col] + '"></i>').join("") + '<u class="spline" hidden></u></div>';
  }
  function history(l, r) {
    const L = lastOnes(l), day = (x) => new Date(x.at).toLocaleDateString(loc(), { month: "short", day: "numeric" }), sure = L.filter((x) => !x.held), last = sure[sure.length - 1];
    const mid = sure.length > 3 ? median(sure.slice(0, -1).map((x) => x.down)) : 0, low = mid && last === L[L.length - 1] && last.down < mid * 0.75 ? Math.round(100 - (100 * last.down) / mid) : 0;
    return '<div class="sphist" tabindex="0" role="group" aria-label="' + E(T("Your last {1} tests, oldest first. Left and right arrows go through them.", nf(L.length, 0))) + '"><div class="spread" aria-live="polite"></div>' + strip(L, "down", BLUE, "Download") + strip(L, "up", TEAL, "Upload") +
      '<div class="spdays"><small>' + E(day(L[0])) + "</small><small>" + E(day(L[L.length - 1])) + "</small></div></div>" + (low ? '<div class="xn">' + E(T("Your newest download is {1}% under your usual.", nf(low, 0))) + "</div>" : "") +
      (L.some((x) => x.held) ? '<small class="spnote">Hollow dot: the test server was holding back, so it can be too low.</small>' : "");
  }
  function wireHistory(r) {
    const h = pane.querySelector(".sphist"); if (!h) return; const L = lastOnes(tests()), home = Math.max(0, L.findIndex((x) => x.at === r.at)); let at = home;
    const read = (i) => {
      at = i; const x = L[i], o = h.querySelector(".spread"); o.textContent = "";
      o.append(el("small", "", when(x.at))); [[speed(x.down), BLUE], [speed(x.up), TEAL], [T("{1} ms", ms(x.ping))]].forEach(([v, c]) => { const b = el("b", "", v); if (c) { const k = el("i"); k.style.background = INK[c]; b.prepend(k); } o.append(b); });
      for (const s of h.querySelectorAll(".spstrip")) { const ln = s.querySelector(".spline"); for (const d of s.querySelectorAll(".spdot")) { const on = +d.dataset.i === i; d.classList.toggle("on", on); if (on) { ln.hidden = false; ln.style.left = d.style.left; } } }
    };
    const near = (e) => { const b = h.querySelector(".spstrip").getBoundingClientRect(), p = (100 * (e.clientX - b.left)) / b.width; return Math.max(0, Math.min(L.length - 1, Math.round(((p - 1.5) / 97) * (L.length - 1)))); };
    const pick = (i) => { if (run || L[i].at === r.at) return; shown = L[i].at; msg = ""; bad = false; draw(); const n = pane.querySelector(".sphist"); if (n) n.focus({ preventScroll: true }); };
    for (const s of h.querySelectorAll(".spstrip")) { s.onpointermove = (e) => read(near(e)); s.onclick = (e) => pick(near(e)); }
    h.onpointerleave = () => read(home);
    h.onkeydown = (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); read(Math.max(0, Math.min(L.length - 1, at + d))); } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(at); } };
    read(home);
  }
  const factHtml = (k) => '<div class="spf"' + (TIP[k[0]] ? ' title="' + E(T(TIP[k[0]])) + '"' : "") + "><small>" + (k[3] ? '<i style="background:' + INK[k[3]] + '"></i>' : "") + "<span>" + E(k[0]) + "</span></small><div><b>" + E(k[1]) + "</b> <em>" + k[2] + "</em></div></div>";
  function numbers() {
    const r = run ? now || {} : current(), f = FACTS(r || {}), box = pane.querySelector(".spnums"); if (!box) return;
    box.innerHTML = f.map(factHtml).join("");
    pane.querySelector(".spcurve.d").innerHTML = curveSvg(r && r.cd, BLUE); pane.querySelector(".spcurve.u").innerHTML = curveSvg(r && r.cu, TEAL);
    const st = pane.querySelector(".spstate"); st.className = "spstate" + (bad ? " bad" : !run && !msg && r && (r.held || r.load) ? " held" : "");
    st.textContent = run ? STEP[now.step] || "" : msg ? msg : r ? T("Tested {1} · {2} MB used", when(r.at), nf(r.mb || 0, 0)) + (r.held ? DOT() + T(HELD) : "") + (r.load ? DOT(r.held) + T(PCBUSY, r.load) : "") : netOff() ? T("Internet is off in this app.") : T("Press Start test to measure this connection.");
  }
  function draw(p) {
    if (p) pane = p; if (!pane) return; const l = tests(), r = current(), sz = sizeNow(), off = netOff();
    const start = run ? '<button type="button" class="spgo ghost">Stop</button>' : off ? '<button type="button" class="spnet">Turn the internet on in Settings</button>' : '<button type="button" class="spgo">' + (l.length ? "Test again" : "Start test") + "</button>";
    const share = r ? '<div class="xcard spshare"><h5>Share it</h5><img class="sppic" alt=""><div class="acts xacts">' + (AND ? '<button type="button" class="spsend">Share</button>' : '<button type="button" class="spcopy">Copy picture</button>') + '<button type="button" class="ghost spsave">Save picture</button><button type="button" class="ghost sptext">Copy as text</button></div><div class="msg spmsg"></div><small class="spnote">Never in it: your internet address, your provider or where you are.</small></div>' : "";
    const good = r ? '<div class="xcard spgood"><h5>What it\'s good for</h5><div>' + uses(r).map((u) => '<div class="xr"><b>' + E(u[0]) + '</b><small class="' + (u[1][1] ? "" : "gold") + '">' + E(u[1][0]) + "</small></div>").join("") + "</div></div>" : "";
    const chart = l.length > 1 && store.get("speedView", "list") === "chart";
    const rows = () => '<div class="xr h"><span>Date</span><span>Down</span><span>Up</span><span>Ping</span><span></span></div><div class="xscroll">' + l.map((x) => '<div class="xr spt' + (r && x.at === r.at ? " on" : "") + '" data-at="' + x.at + '" role="button" tabindex="0"><small>' + E(when(x.at)) + "</small><b>" + speed(x.down) + "</b><b>" + speed(x.up) + "</b><b>" + ms(x.ping) + '</b><button type="button" class="link spdel" title="Remove this test" aria-label="Remove this test">✕</button></div>').join("") + "</div>";
    const list = l.length ? '<div class="xcard xgrow splist' + (chart ? " spchart" : "") + '"><div class="sphead"><h5>' + E(T("Your tests · {1}", nf(l.length, 0))) + "</h5>" + (l.length > 1 ? '<div class="xchips">' + [["list", "List"], ["chart", "Chart"]].map(([k, n]) => '<button type="button" data-v="' + k + '" class="' + ((k === "chart") === chart ? "on" : "") + '" aria-pressed="' + ((k === "chart") === chart) + '">' + n + "</button>").join("") + "</div>" : "") + "</div>" + (chart ? history(l, r) : rows()) + "</div>" : "";
    const at = (pane.querySelector(".spside") || {}).scrollTop || 0;      // a pick or a switch of view keeps your place
    pane.classList.toggle("spnone", !r && !run);
    pane.innerHTML = '<div class="xcol spmain"><div class="xcard sprun"><div class="xrow2 sptop">' + start + '<select class="xin spsize" aria-label="How long the test is"' + (run ? " disabled" : "") + ">" + Object.keys(SIZES).map((k) => '<option value="' + k + '"' + (k === sz ? " selected" : "") + ">" + SIZETXT[k] + "</option>").join("") + '</select><span class="spstate" aria-live="polite"></span></div><div class="spnums"></div><h5>Download</h5><div class="spcurve d"></div><h5>Upload</h5><div class="spcurve u"></div><small class="spnote">The test goes to Cloudflare, which sees your internet address, like any site you open. It starts only when you press the button. Results are kept on this device only.</small></div>' + good + "</div>" + (r ? '<div class="xcol spside">' + share + list + "</div>" : "");
    numbers(); wire(r); const sd = pane.querySelector(".spside"); if (sd) sd.scrollTop = at;
  }
  function wire(r) {
    const q = (s) => pane.querySelector(s), say = (t, isBad) => { const m = q(".spmsg"); if (m) { m.className = "msg spmsg " + (isBad ? "bad" : "good"); m.textContent = t; } };
    const go = q(".spgo"); if (go) go.onclick = () => (run ? run.abort() : start());
    const net = q(".spnet"); if (net) net.onclick = () => { window.agTab("set"); setTimeout(() => { const c = $("aiNetCard"); if (c) c.scrollIntoView({ block: "start", behavior: "smooth" }); }, 120); };
    q(".spsize").onchange = (e) => store.set("speedSize", e.target.value);
    if (!r) return;
    let pic = null; const cvs = () => pic || (pic = picture(r));
    try { q(".sppic").src = cvs().toDataURL("image/jpeg", 0.9); q(".sppic").alt = asText(r); } catch (e) { }
    const save = async () => { const s = await NATIVE.saveFile(fileName(r), "image/jpeg", cvs().toDataURL("image/jpeg", 0.93).split(",")[1]); if (!s || !s.ok) throw new Error((s && s.error) || "Couldn't save it."); return s; };
    const act = (b, fn) => { if (b) b.onclick = async () => { b.disabled = true; try { await fn(); } catch (e) { say(e.message || String(e), true); } b.disabled = false; }; };
    act(q(".spcopy"), async () => { const blob = await new Promise((res) => cvs().toBlob(res, "image/png")); try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); } catch (e) { throw new Error("Couldn't copy"); } say("Copied"); });
    act(q(".spsave"), async () => { const s = await save(); say(T("Saved: {1} in {2}.", s.name || fileName(r), savedWhere(s))); });
    act(q(".spsend"), async () => { const s = await save(); NATIVE.share(s, "image/jpeg"); });
    act(q(".sptext"), async () => { if (!(await copyText(asText(r)))) throw new Error("Couldn't copy"); say("Copied"); });
    for (const b of pane.querySelectorAll(".sphead button")) b.onclick = () => { store.set("speedView", b.dataset.v); draw(); };
    wireHistory(r);
    for (const x of pane.querySelectorAll(".spt")) {
      const pick = () => { if (run) return; shown = +x.dataset.at; msg = ""; bad = false; const s = pane.querySelector(".splist .xscroll").scrollTop; draw(); const b = pane.querySelector(".splist .xscroll"); if (b) b.scrollTop = s; };
      x.onclick = (e) => { if (e.target.closest(".spdel")) { store.set("speedTests", tests().filter((t) => t.at !== +x.dataset.at)); if (shown === +x.dataset.at) shown = 0; draw(); return; } pick(); };
      x.onkeydown = (e) => { if (e.target === x && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(); } };
    }
  }
  const thin = (l) => { const n = 60; if (!l || l.length <= n) return (l || []).map((v) => Math.round(v * 10) / 10); return Array.from({ length: n }, (_, i) => Math.round(l[Math.round((i * (l.length - 1)) / (n - 1))] * 10) / 10); };
  async function start() {
    if (run || netOff()) { draw(); return; }
    run = new AbortController(); now = { step: "ping" }; msg = ""; bad = false; const size = sizeNow(), mine = run; draw();
    let late = 0; const on = (o) => { if (run !== mine) return; Object.assign(now, o); if (!late) late = setTimeout(() => { late = 0; if (run === mine && pane) numbers(); }, 90); };
    try {
      const r = await measure(size, mine.signal, on), r1 = (v) => (v == null ? null : Math.round(v * 10) / 10);
      const t = { at: Date.now(), size, down: Math.round(r.down * 100) / 100, up: Math.round(r.up * 100) / 100, ping: r1(r.ping), steady: r1(r.steady), busy: r1(r.busy), mb: r.mb, held: r.held ? 1 : undefined, load: r.load, cd: thin(r.cd), cu: thin(r.cu) };
      store.set("speedTests", [t].concat(tests()).slice(0, 100)); shown = t.at;      // no numbers in the log
    } catch (e) { if (mine.signal.aborted) msg = T("Stopped. Nothing was kept."); else { msg = e.message || String(e); bad = true; } }
    clearTimeout(late); run = null; now = null; try { performance.clearResourceTimings(); } catch (e) {} draw();
  }
  addEventListener("agclaude-change", () => { if (netOff() && run) run.abort(); if (pane && !run) draw(); });      // the Internet switch: off stops a test at once
  window.agSpeed = { draw, busy: () => !!run };

  /* ------------------------------------------------------------------ phone and tablet: the tab (xtabs.js is for the computer) */
  if (!AND) return;
  const bar = $("agTabs"), set = bar.querySelector('[data-t="set"]'), main = $("specsMain"), before = window.agTab;
  const b = el("button", "", "Speed test"); b.type = "button"; b.dataset.t = "speed"; bar.insertBefore(b, set);
  b.insertAdjacentHTML("afterbegin", '<svg class="agA-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17a8 8 0 1 1 16 0M12 17l4-6"/></svg>');
  const s = el("section", "xtab xspeed xphone"); s.id = "tab-speed"; s.hidden = true; s.setAttribute("data-ag-nocols", ""); main.parentNode.insertBefore(s, main.nextSibling);
  window.agTab = (t) => {
    before(t === "speed" ? "main" : t); s.hidden = t !== "speed"; main.hidden = t === "speed";
    if (t === "speed") { for (const x of bar.children) x.classList.toggle("on", x === b); draw(s); scrollTo(0, 0); }
  };
  for (const x of bar.children) x.onclick = () => window.agTab(x.dataset.t);
})();
