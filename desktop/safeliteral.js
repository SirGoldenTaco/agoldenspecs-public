/* (12-17 sweep) Reads the parts list (web/parts.js: `window.AGPARTS = { ... };`) as plain data, never running it.
 * Only what that file uses is understood: { } with plain or quoted names, [ ], "text" or 'text', numbers, true, false,
 * null, comments and trailing commas. Anything else (a call, a variable, a function) makes it refuse the file. */
function parseLiteral(src) {
  const s = String(src);
  let i = 0;
  const fail = (why) => { throw new Error("bad-file: " + why + " at " + i); };
  function skip() {
    for (;;) {
      while (i < s.length && /\s/.test(s[i])) i++;
      if (s.startsWith("//", i)) { const e = s.indexOf("\n", i); i = e < 0 ? s.length : e + 1; }
      else if (s.startsWith("/*", i)) { const e = s.indexOf("*/", i + 2); if (e < 0) fail("comment"); i = e + 2; }
      else return;
    }
  }
  function str() {
    const q = s[i++]; let out = "";
    while (i < s.length && s[i] !== q) {
      if (s[i] === "\n") fail("line break in text");
      if (s[i] === "\\") {
        const c = s[++i];
        const map = { n: "\n", t: "\t", r: "\r", b: "\b", f: "\f", v: "\v", 0: "\0", "\\": "\\", "'": "'", '"': '"', "/": "/" };
        if (c === "u") { const h = s.slice(i + 1, i + 5); if (!/^[0-9a-f]{4}$/i.test(h)) fail("escape"); out += String.fromCharCode(parseInt(h, 16)); i += 5; continue; }
        if (!(c in map)) fail("escape");
        out += map[c]; i++; continue;
      }
      out += s[i++];
    }
    if (s[i] !== q) fail("unended text");
    i++; return out;
  }
  function value(depth) {
    if (depth > 20) fail("too deep");
    skip();
    const c = s[i];
    if (c === "{") {
      i++; const o = Object.create(null);
      for (;;) {
        skip();
        if (s[i] === "}") { i++; break; }
        let k;
        if (s[i] === '"' || s[i] === "'") k = str();
        else { const m = /^[A-Za-z_$][\w$]*/.exec(s.slice(i, i + 100)); if (!m) fail("name"); k = m[0]; i += k.length; }
        if (k === "__proto__" || k === "constructor" || k === "prototype") fail("name");
        skip(); if (s[i] !== ":") fail("colon"); i++;
        o[k] = value(depth + 1);
        skip();
        if (s[i] === ",") { i++; continue; }
        if (s[i] === "}") { i++; break; }
        fail("comma");
      }
      return Object.assign({}, o);
    }
    if (c === "[") {
      i++; const a = [];
      for (;;) {
        skip();
        if (s[i] === "]") { i++; break; }
        a.push(value(depth + 1));
        skip();
        if (s[i] === ",") { i++; continue; }
        if (s[i] === "]") { i++; break; }
        fail("comma");
      }
      return a;
    }
    if (c === '"' || c === "'") return str();
    const m = /^(-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|true|false|null)(?![\w$])/.exec(s.slice(i, i + 40));
    if (!m) fail("value");
    i += m[0].length;
    return m[0] === "true" ? true : m[0] === "false" ? false : m[0] === "null" ? null : Number(m[0]);
  }
  // the file is comments, then `window.AGPARTS = { ... };`
  skip();
  const head = /^window\.AGPARTS\s*=\s*/.exec(s.slice(i, i + 40));
  if (head) i += head[0].length;
  const v = value(0);
  skip(); if (s[i] === ";") i++; skip();
  if (i < s.length) fail("extra text");
  return v;
}

/** the parts list, checked: cpus and gpus (and games) are lists of rows that start with a name, date is text */
function readParts(src) {
  const P = parseLiteral(src);
  const rows = (a, n) => Array.isArray(a) && a.length > 0 && a.length < 5000 && a.every((r) => Array.isArray(r) && r.length >= n && typeof r[0] === "string" &&
    r.every((x) => typeof x === "string" || typeof x === "number" || x === null));
  if (!P || typeof P !== "object" || Array.isArray(P) || !rows(P.cpus, 2) || !rows(P.gpus, 2)) throw new Error("bad-file: shape");
  if (P.games != null && !rows(P.games, 2)) throw new Error("bad-file: games");
  if (P.date != null && typeof P.date !== "string") throw new Error("bad-file: date");
  return P;                                       // plain data only: the reader above never makes anything else
}

module.exports = { parseLiteral, readParts };
