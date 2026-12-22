/* aGoldenSpecs — the Windows (and any desktop) collector.
 * Returns the same shape as the Android collector:
 *   { device: {name, kind, os, maker, model}, sections: [{id, title, icon, items: [{name, vendor, lvl, fields: [[label, value, lvl]]}]}] }
 * lvl 1 = General, 2 = Detailed, 3 = Highly detailed. Serial numbers and MAC addresses are left out on purpose. */
"use strict";
const si = require("systeminformation");
const os = require("os");

const GB = 1073741824;
const size = (b, dec) => {
  if (!b && b !== 0) return "";
  if (b >= 1e12 * 0.98) return (b / 1e12).toFixed(dec == null ? 1 : dec).replace(/\.0$/, "") + " TB";
  if (b >= 1e9 * 0.98) return Math.round(b / 1e9) + " GB";
  return Math.round(b / 1e6) + " MB";
};
const cache = (b) => (b >= 1048576 ? Math.round((b / 1048576) * 10) / 10 + " MB" : Math.round(b / 1024) + " KB");
const ram = (b) => (b ? (b / GB >= 10 ? Math.round(b / GB) : Math.round((b / GB) * 10) / 10) + " GB" : "");
const mhz = (n) => (n ? (n >= 1000 ? (n / 1000).toFixed(2).replace(/0$/, "") + " GHz" : n + " MHz") : "");
const ghz = (n) => (n ? Number(n).toFixed(2).replace(/0$/, "") + " GHz" : "");
const clean = (s) => shorten(s).replace(/\((R|TM|tm|r)\)|®|™/g, "").replace(/\s+CPU\s+@.*$/i, "").replace(/\s{2,}/g, " ").trim();
// the placeholders a maker leaves in the firmware of a motherboard sold on its own ("System Product Name",
// "To Be Filled By O.E.M.", "Default string"…): not a real name, so never shown as one
const junk = (s) => !s || /^(to be filled|default string|system (product|manufacturer|version|serial|name|sku)|base ?board|o\.?e\.?m\b|not (applicable|specified|available)|(none|unknown|0x0+|n\/a|-|x\.x|0)$)/i.test(String(s).trim());
/** Short brand names, the way people say them. */
const SHORT = [[/micro-star international( co\.?,? ?ltd\.?)?/i, "MSI"], [/asustek computer( inc\.?)?/i, "ASUS"], [/gigabyte technology( co\.?,? ?ltd\.?)?/i, "GIGABYTE"],
  [/american megatrends( international)?(,? llc\.?)?/i, "AMI"], [/hewlett[- ]packard( company)?/i, "HP"], [/dell inc\.?/i, "Dell"], [/lenovo( group)?( ltd\.?)?/i, "Lenovo"],
  [/asrock( incorporation)?/i, "ASRock"], [/intel corporation/i, "Intel"], [/advanced micro devices,? inc\.?/i, "AMD"], [/nvidia corporation/i, "NVIDIA"],
  [/realtek semiconductor corp\.?/i, "Realtek"], [/microsoft corporation/i, "Microsoft"], [/^wdc\b/i, "WD"], [/,? (inc|llc|ltd|corp|co)\.?$/i, ""]];
const shorten = (s) => { s = String(s == null ? "" : s).trim(); for (const [re, t] of SHORT) s = s.replace(re, t); return s.replace(/\s{2,}/g, " ").trim(); };
const val = (s) => (junk(s) ? "" : shorten(s));
const F = (label, value, lvl) => (value === "" || value == null || value === false ? null : [label, String(value), lvl || 1]);
const item = (name, vendor, fields, lvl) => ({ name: clean(name).replace(/^(\S+) \1\b/i, "$1") || "Unknown", vendor: val(vendor), lvl: lvl || 1, fields: fields.filter(Boolean) });

/** Each systeminformation call on its own, with a time limit (some are slow on Windows). */
const get = (fn, ms, fallback) =>
  Promise.race([Promise.resolve().then(fn), new Promise((r) => setTimeout(() => r(fallback), ms || 15000))]).catch(() => fallback);

const JEDEC = { "80CE": "Samsung", CE00: "Samsung", "80AD": "SK hynix", AD00: "SK hynix", "802C": "Micron", "2C00": "Micron",
  "0198": "Kingston", "9801": "Kingston", "029E": "Corsair", "9E02": "Corsair", "04CD": "G.Skill", CD04: "G.Skill",
  "859B": "Crucial", "9B85": "Crucial", "04EF": "TeamGroup", EF04: "TeamGroup", "04CB": "ADATA", CB04: "ADATA", "8502": "Patriot", "0502": "Patriot" };
const ramMaker = (m) => { m = val(m); const k = m.replace(/^0x/i, "").toUpperCase().slice(0, 4); return JEDEC[k] || m; };

async function collect() {
  const [cpu, speed, mem, layout, gfx, sys, board, chassis, bios, disks, fs, osi, nets, wifi, audio, bat, usb, bt, uuid] = await Promise.all([
    get(() => si.cpu(), 15000, {}), get(() => si.cpuCurrentSpeed(), 8000, {}), get(() => si.mem(), 8000, {}),
    get(() => si.memLayout(), 20000, []), get(() => si.graphics(), 25000, { controllers: [], displays: [] }),
    get(() => si.system(), 15000, {}), get(() => si.baseboard(), 15000, {}), get(() => si.chassis(), 15000, {}),
    get(() => si.bios(), 15000, {}), get(() => si.diskLayout(), 25000, []), get(() => si.fsSize(), 15000, []),
    get(() => si.osInfo(), 15000, {}), get(() => si.networkInterfaces(), 15000, []), get(() => si.wifiInterfaces(), 15000, []),
    get(() => si.audio(), 20000, []), get(() => si.battery(), 10000, {}), get(() => si.usb(), 20000, []),
    get(() => si.bluetoothDevices(), 15000, []), Promise.resolve(null),
  ]);
  void uuid;
  const S = [];
  const add = (id, title, icon, items) => { items = items.filter(Boolean); if (items.length) S.push({ id, title, icon, items }); };

  /* ---- system */
  const isLaptop = !!(bat && bat.hasBattery) || /notebook|laptop|portable|convertible|tablet/i.test(chassis.type || "");
  // a PC put together from parts (its maker field only holds the motherboard's placeholder): "Custom-built desktop",
  // never "ASUS System Product Name" (its motherboard has its own card)
  const custom = !val(sys.model) && !isLaptop;
  const sysName = custom ? "" : [val(sys.manufacturer), val(sys.model)].filter(Boolean).join(" ");
  add("system", "System", "system", [item(sysName || (isLaptop ? "Laptop" : custom ? "Custom-built desktop" : "Desktop PC"), custom ? "" : sys.manufacturer, [
    F("Type", val(chassis.type) || (isLaptop ? "Laptop" : "Desktop"), 1),
    F("Model", val(sys.model), 2), F("Version", val(sys.version), 3), F("SKU", val(sys.sku), 3),
    F("Virtual machine", sys.virtual ? "Yes" + (sys.virtualHost ? " (" + sys.virtualHost + ")" : "") : "", 2),
  ])]);

  /* ---- processor */
  if (cpu.brand) {
    const name = clean([cpu.manufacturer, cpu.brand].join(" ").replace(/^(Intel|AMD)\s+(Intel|AMD)\b/i, "$1"));
    const hybrid = cpu.performanceCores && cpu.efficiencyCores && cpu.efficiencyCores > 0 && cpu.performanceCores !== cpu.physicalCores;
    const c = cpu.cache || {};
    add("cpu", "Processor", "cpu", [item(name, cpu.manufacturer, [
      F("Cores / threads", (cpu.physicalCores || "?") + " cores · " + (cpu.cores || "?") + " threads", 1),
      F("Core types", hybrid ? cpu.performanceCores + " performance + " + cpu.efficiencyCores + " efficient" : "", 2),
      F("Base clock", ghz(cpu.speed), 1), F("Max boost", cpu.speedMax && cpu.speedMax > cpu.speed ? ghz(cpu.speedMax) : "", 1),
      F("Current clock", speed && speed.avg ? ghz(speed.avg) + " (average)" : "", 3),
      // caches are counted in binary sizes (16 MB L2 is 16 × 1 048 576 bytes, not "17 MB")
      F("L2 cache", c.l2 ? cache(c.l2) : "", 2), F("L3 cache", c.l3 ? cache(c.l3) : "", 2),
      F("L1 cache", c.l1d ? Math.round((c.l1d + (c.l1i || 0)) / 1024) + " KB" : "", 3),
      F("Socket", val(cpu.socket), 2), F("Architecture", os.arch() === "x64" ? "x86-64" : os.arch(), 2),
      F("Virtualization", cpu.virtualization ? "Supported" : "", 3),
      F("Family / model / stepping", [cpu.family, cpu.model, cpu.stepping].filter((x) => x !== "" && x != null).join(" / "), 3),
      F("Instruction sets", (cpu.flags || "").split(/\s+/).filter((f) => /^(sse4_2|avx|avx2|avx512f|aes|sha_ni|fma)$/i.test(f)).map((f) => f.toUpperCase().replace("_", ".")).join(", "), 3),
    ])]);
  }

  /* ---- graphics */
  const gpus = (gfx.controllers || []).filter((g) => g.model && !/basic (display|render)|remote display|virtual|parsec|meta virtual/i.test(g.model));
  // Windows marks some graphics cards' memory as shared by mistake: a card of its own (GeForce, Radeon RX, Arc…) has its own memory
  const ownCard = (g) => /nvidia|geforce|quadro|tesla|rtx|radeon (rx|pro)|radeon \d{3,4}|arc (a|b)\d/i.test(g.model + " " + (g.vendor || ""));
  gpus.forEach((g) => { g.shared = !!g.vramDynamic && !ownCard(g); });
  add("gpu", "Graphics", "gpu", gpus.map((g) => {
    const vram = g.memoryTotal || g.vram;
    return item(g.model, g.vendor, [
      F("Video memory", vram ? (vram >= 1024 ? Math.round(vram / 1024) + " GB" : vram + " MB") + (g.shared ? " (shared)" : "") : "", 1),
      F("Made by", val(g.subVendor) && val(g.subVendor) !== val(g.vendor) ? g.subVendor : "", 2),
      F("Driver", val(g.driverVersion), 2), F("Bus", val(g.bus), 3),
      F("Core clock", g.clockCore ? mhz(g.clockCore) : "", 3), F("Memory clock", g.clockMemory ? mhz(g.clockMemory) : "", 3),
      F("Temperature", g.temperatureGpu ? g.temperatureGpu + " °C" : "", 3),
    ]);
  }));

  /* ---- memory */
  const sticks = (layout || []).filter((m) => m.size);
  const type = sticks.map((m) => val(m.type)).find(Boolean) || "";
  const clock = Math.max(0, ...sticks.map((m) => m.clockSpeed || 0));
  // the title says what is installed (the sticks added up: 2 × 32 GB = 64 GB). What Windows can use is a little less
  // (some is kept for the built-in graphics and the hardware) and is the "Usable" line, not the title.
  const installed = sticks.reduce((a, m) => a + m.size, 0) || mem.total;
  const memItems = [item(ram(installed) + (type ? " " + type : "") + " memory", "", [
    F("Installed", ram(installed), 1),
    F("Usable", ram(mem.total), 2), F("Speed", clock ? clock + " MT/s" : "", 1),
    F("Sticks", sticks.length ? sticks.length + " × " + ram(sticks[0].size) + (new Set(sticks.map((m) => m.size)).size > 1 ? " (mixed sizes)" : "") : "", 1),
    F("Slots", board.memSlots ? sticks.length + " of " + board.memSlots + " used" : "", 2),
    F("Max supported", board.memMax ? ram(board.memMax) : "", 3),
    F("In use right now", mem.active ? ram(mem.active) + " of " + ram(mem.total) : "", 3),
  ])];
  sticks.forEach((m, i) => {
    const maker = ramMaker(m.manufacturer);
    const part = val(m.partNum);
    memItems.push(item(part || [maker, ram(m.size), val(m.type)].filter(Boolean).join(" "), maker, [
      F("Size", ram(m.size), 2), F("Slot", val(m.bank) || "#" + (i + 1), 2), F("Type", [val(m.type), val(m.formFactor)].filter(Boolean).join(" "), 2),
      F("Speed", m.clockSpeed ? m.clockSpeed + " MT/s" : "", 2), F("Maker", maker, 2),
      F("Voltage", m.voltageConfigured ? m.voltageConfigured + " V" : "", 3), F("ECC", m.ecc ? "Yes" : "", 3),
    ], 2));
  });
  add("ram", "Memory", "ram", memItems);

  /* ---- motherboard */
  if (val(board.model) || val(board.manufacturer)) {
    add("board", "Motherboard", "board", [item([val(board.manufacturer), val(board.model)].filter(Boolean).join(" "), board.manufacturer, [
      F("Model", val(board.model), 1), F("Revision", val(board.version), 3),
      F("BIOS", [val(bios.vendor), val(bios.version)].filter(Boolean).join(" "), 2), F("BIOS date", val(bios.releaseDate), 2),
      F("Firmware", osi.uefi ? "UEFI" : osi.uefi === false ? "Legacy BIOS" : "", 3),
      F("Memory slots", board.memSlots || "", 3),
    ])]);
  }

  /* ---- storage */
  add("storage", "Storage", "disk", (disks || []).filter((d) => d.size).map((d) => {
    const t = d.type === "NVMe" || /nvme/i.test(d.interfaceType || "") ? "NVMe SSD" : d.type === "SSD" ? "SSD" : d.type === "HD" ? "Hard drive" : val(d.type);
    return item(val(d.name) || t, d.vendor, [
      F("Capacity", size(d.size), 1), F("Type", t, 1), F("Connection", val(d.interfaceType), 2),
      F("Health (SMART)", val(d.smartStatus) && d.smartStatus !== "unknown" ? d.smartStatus[0].toUpperCase() + d.smartStatus.slice(1) : "", 2),
      F("Firmware", val(d.firmwareRevision), 3), F("Temperature", d.temperature ? d.temperature + " °C" : "", 3),
    ]);
  }).concat((fs || []).filter((v) => v.size > 1e9).map((v) => item("Drive " + v.mount, "", [
    F("Size", size(v.size), 3), F("Free", size(v.available || v.size - v.used) + " (" + Math.round(100 - (v.use || 0)) + "%)", 3), F("Format", val(v.type), 3),
  ], 3))));

  /* ---- displays */
  // with more than one screen, the library pairs each screen with another screen's name and connection (Windows lists
  // them in different orders): those are left out, and the app puts each screen's own name back (main.js)
  const many = (gfx.displays || []).length > 1;
  add("display", "Displays", "display", (gfx.displays || []).map((d) => {
    if (many) d = Object.assign({}, d, { model: "", vendor: "", connection: "" });
    const inch = d.sizeX && d.sizeY ? Math.round((Math.sqrt(d.sizeX ** 2 + d.sizeY ** 2) / 25.4) * 10) / 10 : 0;
    const name = val(d.model) && !/generic|default monitor|^pnp/i.test(d.model) ? d.model : d.builtin ? "Built-in screen" : "Monitor";
    return item(name, d.vendor, [
      F("Resolution", d.currentResX ? d.currentResX + " × " + d.currentResY : d.resolutionX ? d.resolutionX + " × " + d.resolutionY : "", 1),
      F("Refresh rate", d.currentRefreshRate ? d.currentRefreshRate + " Hz" : "", 1), F("Size", inch > 5 && inch < 120 ? inch + "\"" : "", 2),
      F("Connection", val(d.connection), 2), F("Main display", d.main ? "Yes" : "", 3), F("Colour depth", d.pixelDepth ? d.pixelDepth + "-bit" : "", 3),
      F("Native resolution", d.resolutionX && d.currentResX && d.resolutionX !== d.currentResX ? d.resolutionX + " × " + d.resolutionY : "", 3),
    ]);
  }));

  /* ---- network */
  const nics = (nets || []).filter((n) => !n.internal && !n.virtual && !/loopback|vethernet|vmware|virtualbox|hyper-v|tap|tun|bluetooth|wan miniport|zerotier|tailscale|npcap/i.test((n.ifaceName || "") + " " + n.iface));
  add("net", "Network", "net", nics.map((n) => {
    const w = (wifi || []).find((x) => x.iface === n.iface || x.id === n.iface);
    const name = clean((w && w.model) || n.ifaceName || n.iface);
    return item(name, (w && w.vendor) || "", [
      F("Type", n.type === "wireless" ? "Wi-Fi" : n.type === "wired" ? "Ethernet" : val(n.type), 1),
      // Windows gives -1 (or nothing) when it doesn't know the speed: "Unknown" while connected, left out when not
      F("Link speed", n.speed > 0 ? (n.speed >= 1000 ? n.speed / 1000 + " Gb/s" : n.speed + " Mb/s") : n.operstate === "up" ? "Unknown" : "", 2),
      F("Status", n.operstate === "up" ? "Connected" : n.operstate === "down" ? "Not connected" : "", 2),
    ], n.operstate === "up" ? 1 : 2);
  }));

  /* ---- audio */
  add("audio", "Audio", "audio", (audio || []).filter((a) => a.name && !/virtual|steam streaming|nvidia broadcast|voicemeeter|vb-audio/i.test(a.name)).map((a) => item(a.name, a.manufacturer, [
    F("Kind", a.in && a.out ? "In + out" : a.out ? "Output" : a.in ? "Input" : val(a.type), 2), F("Connection", val(a.interfaceType), 3), F("Default", a.default ? "Yes" : "", 3),
  ], 2)));

  /* ---- battery */
  if (bat && bat.hasBattery) {
    const wear = bat.designedCapacity && bat.maxCapacity ? Math.round((bat.maxCapacity / bat.designedCapacity) * 100) : 0;
    add("battery", "Battery", "battery", [item(val(bat.model) || "Battery", bat.manufacturer, [
      F("Charge", bat.percent != null ? bat.percent + "%" + (bat.isCharging ? " (charging)" : "") : "", 1),
      F("Health", wear ? Math.min(wear, 100) + "% of its original capacity" : "", 1),
      F("Design capacity", bat.designedCapacity ? bat.designedCapacity + " " + (bat.capacityUnit || "mWh") : "", 2),
      F("Full charge now", bat.maxCapacity ? bat.maxCapacity + " " + (bat.capacityUnit || "mWh") : "", 2),
      F("Charge cycles", bat.cycleCount || "", 2), F("Voltage", bat.voltage ? bat.voltage + " V" : "", 3),
    ])]);
  }

  /* ---- devices plugged in (keyboards, mice, headsets…) */
  const seen = new Set();
  add("usb", "USB devices", "usb", (usb || []).filter((u) => {
    const n = clean(u.name);
    if (!n || /root hub|host controller|generic usb hub|usb hub|composite device|^usb input device$|unknown/i.test(n) || seen.has(n)) return false;
    seen.add(n); return true;
  }).map((u) => item(u.name, u.manufacturer || u.vendor, [F("Kind", val(u.type), 3), F("Maker", val(u.manufacturer || u.vendor), 3)], 3)));
  add("bt", "Bluetooth devices", "bt", (bt || []).filter((b) => b.name).map((b) => item(b.name, b.manufacturer, [
    F("Kind", val(b.type), 3), F("Connected", b.connected ? "Yes" : "No", 3), F("Battery", b.batteryPercent ? b.batteryPercent + "%" : "", 3),
  ], 3)));

  /* ---- operating system */
  const osName = clean(osi.distro || os.type());
  add("os", "Operating system", "os", [item(osName, /windows/i.test(osName) ? "Microsoft" : "", [
    F("Version", [val(osi.release), osi.build ? "build " + osi.build : ""].filter(Boolean).join(", "), 1),
    F("Edition", val(osi.codename), 2), F("Architecture", osi.arch, 2), F("Kernel", val(osi.kernel), 3),
    F("Up for", (() => { const h = Math.floor(os.uptime() / 3600); return h >= 24 ? Math.floor(h / 24) + " days " + (h % 24) + " h" : h + " h " + Math.floor((os.uptime() % 3600) / 60) + " min"; })(), 3),
  ])]);

  return {
    device: {
      kind: isLaptop ? "Windows laptop" : process.platform === "win32" ? "Windows PC" : process.platform === "darwin" ? "Mac" : "Linux PC",
      os: [osName, val(osi.release)].filter(Boolean).join(" "),
      maker: custom ? "" : val(sys.manufacturer), model: custom ? "" : val(sys.model), custom,
    },
    sections: S,
    /* the plain numbers behind the report, for the Build editor, Compare, Ranking and Checks (no names, serials or addresses) */
    hw: {
      cpu: cpu.brand ? { name: clean([cpu.manufacturer, cpu.brand].join(" ").replace(/^(Intel|AMD)\s+(Intel|AMD)\b/i, "$1")), socket: val(cpu.socket), cores: cpu.physicalCores || 0, threads: cpu.cores || 0 } : null,
      gpus: gpus.map((g) => ({ name: clean(g.model), vramMB: g.memoryTotal || g.vram || 0, driver: val(g.driverVersion), shared: g.shared })),
      ram: { gb: Math.round(installed / GB), form: sticks.length && sticks.every((m) => /SO-?DIMM/i.test(m.formFactor || "")) ? "SODIMM" : "", type: type, mts: clock, sticks: sticks.length, slots: board.memSlots || 0, maxGB: board.memMax ? Math.round(board.memMax / GB) : 0 },
      disks: (disks || []).filter((d) => d.size).map((d) => ({ name: val(d.name), type: d.type === "NVMe" || /nvme/i.test(d.interfaceType || "") ? "NVMe" : d.type === "SSD" ? "SSD" : d.type === "HD" ? "HDD" : val(d.type), gb: Math.round(d.size / 1e9), smart: val(d.smartStatus), iface: val(d.interfaceType) })),
      vols: (fs || []).filter((v) => v.size > 1e9).map((v) => ({ mount: v.mount, gb: Math.round(v.size / 1e9), freeGB: Math.round((v.available || v.size - v.used) / 1e9) })),
      displays: (gfx.displays || []).map((d) => ({ w: d.currentResX || d.resolutionX || 0, h: d.currentResY || d.resolutionY || 0, hz: d.currentRefreshRate || 0, main: !!d.main, builtin: !!d.builtin })),
      board: { name: [val(board.manufacturer), val(board.model)].filter(Boolean).join(" "), bios: val(bios.version), biosDate: val(bios.releaseDate) },
      os: { name: osName, release: val(osi.release), build: val(osi.build) },
      battery: bat && bat.hasBattery && bat.designedCapacity && bat.maxCapacity ? Math.min(100, Math.round((bat.maxCapacity / bat.designedCapacity) * 100)) : null,
      laptop: isLaptop,
      usb: (usb || []).length,
    },
  };
}

/* "Right now" on the Specs screen (look N, owner 12-10): how busy the processor, graphics and memory are and how full the
   system drive is, read every few seconds while the Specs screen is open. Only this PC is read; nothing goes online.
   Nothing is started for each reading any more (12-17; it used to start nvidia-smi and, through systeminformation, two
   PowerShells every 3 s): memory and the system drive come straight from Node (os, fs.statfs: the same numbers), and the
   graphics load from ONE nvidia-smi left running (-l 3) while the screen keeps asking. It's closed 10 s after the asking
   stops (another tab, the window hidden or minimised) and when the app quits. Other cards than NVIDIA: not known, shown as —. */
const { spawn } = require("child_process"), nfs = require("fs");
let gpuSmi = null;      // null = not tried yet, false = no nvidia-smi (not asked again), true = it answers
let gpuProc = null, gpuVal = null, gpuIdle = 0, gpuWait = [];
function stopLive() {
  clearTimeout(gpuIdle); gpuIdle = 0; gpuVal = null;
  if (gpuProc) { const p = gpuProc; gpuProc = null; try { p.kill(); } catch {} }
}
function gpuLoad() {
  if (gpuSmi === false || process.platform !== "win32" && process.platform !== "linux") return Promise.resolve(null);
  clearTimeout(gpuIdle); gpuIdle = setTimeout(stopLive, 10000);
  if (!gpuProc) {
    let p = null; try { p = spawn("nvidia-smi", ["--query-gpu=utilization.gpu", "--format=csv,noheader,nounits", "-i", "0", "-l", "3"], { windowsHide: true, stdio: ["ignore", "pipe", "ignore"] }); } catch {}
    if (!p) { gpuSmi = false; return Promise.resolve(null); }
    gpuProc = p; gpuVal = null; let buf = "", got = false, over = false;
    const wake = () => gpuWait.splice(0).forEach((f) => f());
    p.stdout.on("data", (d) => { buf += d; let i; while ((i = buf.indexOf("\n")) >= 0) { const v = parseInt(buf.slice(0, i), 10); buf = buf.slice(i + 1); got = true; gpuSmi = true; if (gpuProc === p) gpuVal = isNaN(v) ? null : v; } wake(); });
    const ended = () => { if (over) return; over = true; if (!got) gpuSmi = false; if (gpuProc === p) { gpuProc = null; gpuVal = null; } wake(); };
    p.on("error", ended); p.on("close", ended);
  }
  if (gpuVal != null) return Promise.resolve(gpuVal);
  return new Promise((res) => { const done = () => { clearTimeout(t); gpuWait = gpuWait.filter((f) => f !== done); res(gpuVal); }, t = setTimeout(done, 3000); gpuWait.push(done); });
}
// memory: on Windows systeminformation takes these from os too (its PowerShell was only for the page file, not shown here)
const memNow = () => (process.platform === "win32" ? Promise.resolve({ total: os.totalmem(), used: os.totalmem() - os.freemem() }) : si.mem());
// the system drive: one file-system call instead of a PowerShell (Windows) or df (Linux) each time
async function driveNow(sysd) {
  try { const s = await nfs.promises.statfs(process.platform === "win32" ? sysd + "\\" : "/"); return [{ mount: sysd, size: s.blocks * s.bsize, used: (s.blocks - s.bfree) * s.bsize }]; }
  catch { return si.fsSize().catch(() => []); }
}
async function live() {
  const sysd = String(process.env.SystemDrive || (process.platform === "win32" ? "C:" : "/")).toUpperCase();
  const [l, m, f, g] = await Promise.all([si.currentLoad().catch(() => null), memNow().catch(() => null), driveNow(sysd.replace(/\\$/, "")), gpuLoad()]);
  const d = (f || []).find((x) => String(x.mount || x.fs || "").toUpperCase().replace(/\\$/, "") === sysd.replace(/\\$/, "")) || (f || [])[0];
  return { cpu: l ? Math.round(l.currentLoad) : null, gpu: g, mem: m && m.total ? Math.round(((m.active || m.used) / m.total) * 100) : null,
    memText: m ? (Math.round(((m.active || m.used) / 1073741824) * 10) / 10) + " of " + Math.round(m.total / 1073741824) + " GB" : "",
    drive: d && d.size ? Math.round((d.used / d.size) * 100) : null, driveName: d ? String(d.mount || d.fs || "").replace(/\\$/, "") : "", driveFree: d ? Math.round((d.size - d.used) / 1073741824) : 0 };
}
module.exports = { collect, live, stopLive };
if (require.main === module) collect().then((r) => console.log(JSON.stringify(r, null, 1)));
