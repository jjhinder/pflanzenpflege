"use strict";
const LOGMAX = 150;
const HEALTH = ["", "Kritisch", "Schwach", "Okay", "Gut", "Prächtig"];
const LIGHT = ["Schatten", "Halbschatten", "Hell, indirekt", "Sonnig"];
const AMOUNT = ["Wenig", "Mittel", "Viel", "Tauchen"];
const EV = { water: "Gegossen", skip: "Verschoben", repotlater: "Umtopfen verschoben", cutting: "Ableger genommen", born: "Als Ableger gestartet", potted: "Eingetopft", photo: "Foto", fert: "Gedüngt", check: "Check-in", repot: "Umgetopft", doctor: "Diagnose", scan: "Per Foto erfasst" };
const PHOTO_TYPES = ["check", "doctor", "scan", "photo"];
const TREND = { besser: "besser als zuletzt", gleich: "unverändert", schlechter: "schlechter als zuletzt" };
const CAM_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.5"/></svg>`;
const VIEWS = ["heute", "pflanzen", "neu", "plan", "verlauf", "profil"];
const CAL_DAYS = 120;
const IC = {
  water: `<svg viewBox="0 0 24 24"><path d="M12 3.2c3.6 4.3 6.2 7.8 6.2 10.8a6.2 6.2 0 0 1-12.4 0c0-3 2.6-6.5 6.2-10.8z"/></svg>`,
  fert: `<svg viewBox="0 0 24 24"><path d="M9 3.5h6M10 3.5v4L7 11v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-8l-3-3.5v-4"/><path d="M12 18v-3.2c0-1.7 1-2.8 2.8-2.8 0 1.7-1 2.8-2.8 2.8"/></svg>`,
  photo: `<svg viewBox="0 0 24 24"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.5"/></svg>`,
  crit: `<svg viewBox="0 0 24 24"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/></svg>`,
  repot: `<svg viewBox="0 0 24 24"><path d="M6 13h12l-1.4 7.5H7.4z"/><path d="M5 13h14"/><path d="M12 13V9"/><path d="M12 9c0-2.6 1.7-4.3 4.6-4.3 0 2.6-1.7 4.3-4.6 4.3z"/><path d="M9 4.5l-2 2 2 2"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
  doctor: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v5a4.5 4.5 0 0 0 9 0V4"/><path d="M10.5 13.5V16a4 4 0 0 0 8 0v-1.5"/><circle cx="18.5" cy="12.5" r="2"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19.5C7 16 4 13 4 9.5A4 4 0 0 1 12 8a4 4 0 0 1 8 1.5c0 3.5-3 6.5-8 10z"/></svg>`,
  book: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7.5 4.5 4 4.5v13c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2v-13c-3.5 0-6 .5-8 2z"/><path d="M12 6.5v13"/></svg>`,
  cutting: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11h10l-1.2 9.5H8.2z"/><path d="M7.6 15h8.8"/><path d="M12 15V8"/><path d="M12 8c0-2.7 1.8-4.5 5-4.5C17 6.2 15.2 8 12 8z"/></svg>`,
  pen: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5l1-4L16 5l3 3L8.5 18.5z"/><path d="M14 7l3 3"/></svg>`,
  sketch: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17c3-8 5-10 6.5-9s-3 7-1 8 3.5-5 5-4-.5 4 1 4.5S18.5 15 20 14"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7"/></svg>`,
  left: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>`,
  right: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>`
};
/* Welches Zeichen im Verlauf für welchen Eintrag steht */
const EV_IC = { water: "water", skip: "water", fert: "fert", repot: "repot", repotlater: "repot", potted: "repot", cutting: "cutting", born: "cutting", photo: "photo", scan: "photo", check: "heart", doctor: "doctor" };
const EV_DONE = { water: "gegossen", fert: "gedüngt", photo: "fotografiert", repot: "umgetopft" };
/* Giessmenge in Worten, wie man sie beim Giessen braucht */
const AMOUNT_TEXT = { Wenig: "Wenig Wasser", Mittel: "Mittlere Menge", Viel: "Viel Wasser", Tauchen: "Tauchen" };
const amountText = p => AMOUNT_TEXT[p.amount] || AMOUNT_TEXT.Mittel;
const FEEY = {
  schaedlinge: { name: "Mittel gegen Zimmerpflanzen-Schädlinge", path: "products/mittel-gegen-schadlinge", use: "Blattläuse, Spinnmilben, Thripse und andere saugende Schädlinge" },
  raubmilben: { name: "Raubmilben (Nützlinge)", path: "products/raubmilben", use: "Spinnmilben und Thripse biologisch bekämpfen" },
  nematoden: { name: "Nützlinge gegen Trauermücken", path: "products/nematoden-gegen-trauermucken", use: "Trauermücken-Larven in der Erde" },
  gelbtafeln: { name: "Gelbtafeln gegen Trauermücken", path: "products/gelbtafeln", use: "fliegende Trauermücken abfangen, Befall erkennen" },
  wolllaeuse: { name: "Bekämpfungs-Set gegen Wollläuse", path: "products/bekaempfungsset-wolllaeuse", use: "Woll- und Schmierläuse" },
  duenger: { name: "Flüssigdünger für Zimmerpflanzen", path: "products/fluessigduenger", use: "Nährstoffmangel, blasse Blätter, Düngen in der Wachstumszeit" },
  erde: { name: "Erde für Zimmerpflanzen", path: "products/zimmerpflanzenerde", use: "Umtopfen, verdichtete, verbrauchte oder schimmlige Erde ersetzen" },
  kakteenerde: { name: "Kakteenerde", path: "products/kakteenerde", use: "Kakteen und Sukkulenten, sehr durchlässiges Substrat" },
  pflegemittel: { name: "Pflegemittel bei feey (Übersicht)", path: "collections/pflegemittel", use: "weitere Pflegeprodukte" }
};
const feeyUrl = path => "https://feey.ch/" + path;
const feeySearch = q => "https://feey.ch/search?q=" + encodeURIComponent(q);
const feeyList = () => Object.entries(FEEY).map(([id, x]) => `- ${id}: ${x.name} (für ${x.use})`).join("\n");

const S = {
  db: null, user: null, assets: null, sample: null, imgLimits: null, uid: null,
  acct: { invite: null, err: "", busy: "", keyEdit: false, pwEdit: false, nameEdit: false, leave: false },
  canWrite: true, plants: [], loaded: false, stale: false, dbMissing: false, dbError: null,
  names: {}, sheet: null, day: 0, month: null, histMax: 60, open: new Set(), filter: { q: "", room: "", sort: "room" }, plan: null, prevM: {},
  settings: { photoCheckDays: 14, seasonal: true }, lastRoom: "",
  push: { checked: false, busy: "", err: "", on: false }, usage: null, usageBusy: false,
  finder: { light: "Hell, indirekt", effort: "Normal", size: "Mittel (Tisch, Kommode)", room: "", pets: false, wish: "", have: "", busy: false, error: "", result: null }
};
const chains = {};

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ymd(new Date());
const validYmd = s => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);
const utc = s => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
const diffDays = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
const addDays = (s, n) => { const d = new Date(utc(s) + n * 864e5); return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`; };
const clampInt = (v, lo, hi, dflt) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : dflt; };
const str = (v, max = 200) => (typeof v === "string" ? v.trim() : "").slice(0, max);
const nm = p => str(p && p.name, 60) || "Ohne Namen";
const byName = (a, b) => nm(a).localeCompare(nm(b), "de");
const getP = id => S.plants.find(p => p.id === id);
const logOf = p => (p && Array.isArray(p.log) ? p.log.filter(e => e && typeof e === "object") : []);
const photoUrl = id => window.PP.photoUrl(id);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const dateFmt = (s, opts) => new Date(utc(s)).toLocaleDateString("de-CH", Object.assign({ timeZone: "UTC" }, opts));

/* Der Pflegeplan steht in schedule.js, damit die Erinnerungen am Morgen auf dem Server genau gleich rechnen. */
const SC = window.PPSchedule;
function interval(p) { return SC.intervalAt(p, today(), S.settings); }
function nextWater(p) { return SC.nextWater(p, today(), S.settings); }
function dueIn(p) { return SC.dueIn(p, today(), S.settings); }
const inWater = p => SC.inWater(p);
function repotDue(p) { return SC.repotDue(p, today()); }
function moisture(p) {
  if (!validYmd(p.lastWatered)) return 0;
  const total = Math.max(1, diffDays(p.lastWatered, nextWater(p)));
  return Math.max(0, Math.min(1, diffDays(today(), nextWater(p)) / total));
}
function fertOcc(p, from, to) { return SC.fertOcc(p, from, to, today(), S.settings); }
const byRoom = (a, b) => (str(a.room, 60) || "~").localeCompare(str(b.room, 60) || "~", "de") || byName(a, b);
function normProducts(a) {
  return (Array.isArray(a) ? a : []).map(x => typeof x === "string" ? { id: x, why: "" } : { id: str(x && x.id, 40), why: str(x && x.why, 160) })
    .filter((x, i, arr) => FEEY[x.id] && arr.findIndex(y => y.id === x.id) === i).slice(0, 3);
}
function productsHtml(ps) {
  if (!ps || !ps.length) return "";
  return `<div><h3>Passende Produkte bei feey</h3><ul class="prods">${ps.map(x => `<li><a href="${feeyUrl(FEEY[x.id].path)}" target="_blank" rel="noopener noreferrer"><b>${esc(FEEY[x.id].name)}</b>${x.why ? `<span>${esc(x.why)}</span>` : ""}</a></li>`).join("")}</ul></div>`;
}
function fertDue(p) { return SC.fertDue(p, today(), S.settings); }
function hashStr(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
function lastPhoto(p) { return logOf(p).find(e => typeof e.photoId === "string" && PHOTO_TYPES.includes(e.type)) || null; }
function photoEvery(p) {
  const base = clampInt(S.settings.photoCheckDays, 0, 90, 14);
  if (!base) return 0;
  const h = clampInt(p.health, 0, 5, 0);
  return h && h <= 2 ? Math.max(3, Math.round(base / 2)) : base;
}
function photoDueIn(p) {
  const ev = photoEvery(p);
  if (!ev) return null;
  const last = lastPhoto(p);
  if (last && validYmd(last.d)) return diffDays(today(), addDays(last.d, ev));
  const created = validYmd(str(p.createdAt, 10)) ? str(p.createdAt, 10) : today();
  return diffDays(today(), addDays(created, hashStr(p.id) % ev));
}
const canPhotoCheck = () => !!(S.sample && S.imgLimits && S.canWrite && S.assets);
function camButtons(prefix, extraAttr = "") {
  return `<input id="${prefix}-cam" class="vh" type="file" accept="image/*" capture="environment"${extraAttr}><label class="btn primary big" for="${prefix}-cam">${CAM_ICON}Foto aufnehmen</label>
    <input id="${prefix}-lib" class="vh" type="file" accept="image/*"${extraAttr}><label class="btn" for="${prefix}-lib">Aus Fotos wählen</label>`;
}
function occurrences(p, from, to) { return SC.waterOcc(p, from, to, today(), S.settings); }
function fmtDate(s) {
  if (!validYmd(s)) return "–";
  const [y, m, d] = s.split("-").map(Number);
  return `${d}.${m}.${y !== new Date().getFullYear() ? y : ""}`;
}
function ago(s) {
  if (!validYmd(s)) return "";
  const n = diffDays(s, today());
  return n <= 0 ? "heute" : n === 1 ? "gestern" : `vor ${n} Tagen`;
}
function dueText(d) {
  if (d < 0) return d === -1 ? "seit gestern fällig" : `seit ${-d} Tagen fällig`;
  return d === 0 ? "heute" : d === 1 ? "morgen" : `in ${d} Tagen`;
}
function dueChip(d) { return `<span class="chip ${d < 0 ? "c-crit" : d === 0 ? "c-water" : "c-mute"}">${dueText(d)}</span>`; }
function healthChip(h) {
  h = clampInt(h, 0, 5, 0);
  if (!h) return "";
  return `<span class="chip ${h <= 2 ? "c-crit" : h === 3 ? "c-dry" : "c-ok"}">${HEALTH[h]}</span>`;
}
function thumb(p, cls = "thumb") {
  const sk = cleanSketch(p.sketch);
  if (sk) return `<span class="${cls} sk" aria-hidden="true">${sk}</span>`;
  if (sketchJobs.has(p.id)) return `<span class="${cls} sk drawing" aria-hidden="true"></span>`;
  return `<span class="${cls} ph" aria-hidden="true">${esc(nm(p).charAt(0).toUpperCase())}</span>`;
}

/* ---------- sketches ---------- */
const sketchJobs = new Set();
const SK_ALLOWED = { g: [], path: ["d"], circle: ["cx", "cy", "r"], ellipse: ["cx", "cy", "rx", "ry"], line: ["x1", "y1", "x2", "y2"], polyline: ["points"], polygon: ["points"], rect: ["x", "y", "width", "height", "rx", "ry"] };
const SK_CLASSES = new Set(["leaf", "pot", "soil", "shade", "dark", "fine"]);
const skCache = new Map();
const SK_STYLE = 3; // 3 = schwarzweiss, detailreich und naturgetreu, ganze Pflanze mit Topf
const needsSketch = p => !cleanSketch(p.sketch) || p.sketchStyle !== SK_STYLE;
const isNum = v => /^-?(\d+\.?\d*|\.\d+)(e-?\d+)?$/i.test(v);
function cleanSketch(src) {
  if (typeof src !== "string" || !src || src.length > 90000) return "";
  if (skCache.has(src)) return skCache.get(src);
  let out = "";
  try {
    const doc = new DOMParser().parseFromString(src, "image/svg+xml");
    const root = doc.documentElement;
    if (root && root.localName === "svg" && !doc.getElementsByTagName("parsererror").length) {
      let n = 0;
      const ok = (name, v) => {
        if (v.length > 20000) return false;
        if (name === "d") return /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+\-eE]+$/.test(v);
        if (name === "points") return /^[0-9.,\s\-eE]+$/.test(v);
        return isNum(v.trim());
      };
      const walk = el => {
        let s = "";
        for (const c of el.children) {
          if (++n > 900) break;
          const tag = c.localName;
          if (!Object.prototype.hasOwnProperty.call(SK_ALLOWED, tag)) continue;
          let a = "";
          for (const at of SK_ALLOWED[tag]) { const v = c.getAttribute(at); if (v != null && ok(at, v)) a += ` ${at}="${v.trim().replace(/\s+/g, " ")}"`; }
          const cls = (c.getAttribute("class") || "").split(/\s+/).filter(x => SK_CLASSES.has(x));
          if (cls.length) a += ` class="${cls.join(" ")}"`;
          const tf = (c.getAttribute("transform") || "").trim();
          if (tf && tf.length < 200 && /^((translate|rotate|scale|matrix|skewX|skewY)\(\s*[-\d.,\se]*\)\s*,?\s*)+$/i.test(tf)) a += ` transform="${tf}"`;
          s += tag === "g" ? `<g${a}>${walk(c)}</g>` : `<${tag}${a}/>`;
        }
        return s;
      };
      const body = walk(root);
      const vb = (root.getAttribute("viewBox") || "").trim().split(/[\s,]+/);
      const viewBox = vb.length === 4 && vb.every(isNum) && +vb[2] > 0 && +vb[3] > 0 ? vb.join(" ") : "0 0 200 200";
      if (body) out = `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" focusable="false">${body}</svg>`;
    }
  } catch { out = ""; }
  skCache.set(src, out);
  return out;
}
function sketchPrompt(p, hasImg) {
  return `Zeichne eine detailreiche, naturgetreue Skizze ${hasImg ? "genau dieser Zimmerpflanze auf dem Foto" : "einer typischen Zimmerpflanze dieser Art"}: ${nm(p)}${p.species ? ` (${str(p.species, 80)})` : ""}.
Ziel: Wie eine sorgfältige botanische Illustration mit Tusche. Wer die Pflanze kennt, erkennt sie sofort wieder. Nicht stilisiert, nicht symbolhaft, keine Icon- oder Clipart-Formen.
Regeln:
- Zeige immer die ganze Pflanze mit dem ganzen Topf. Nichts abschneiden: Blattspitzen, Topfrand und Topfboden liegen vollständig im Bild.
- Nur Pflanze, Topf und sichtbare Erde. Kein Hintergrund, kein Tisch, kein Text, kein Rahmen.
- viewBox="0 0 200 200". Pflanze zentriert, Topf unten, alles zusammen etwa 188 hoch, rundum etwas Rand.
- Realismus: ${hasImg ? "Übernimm vom Foto die tatsächliche Anzahl, Grösse, Richtung und Neigung der Blätter, die Stängel, die Wuchshöhe und -breite und die genaue Topfform, Topfhöhe und Topfverzierung." : "Zeichne Anzahl, Grösse und Stellung der Blätter, Stängel, Wuchshöhe und Topf so, wie sie bei einer ausgewachsenen Zimmerpflanze dieser Art typisch sind."} Stimmen müssen auch die Proportionen von Pflanze zu Topf.
- Jedes Blatt einzeln mit seiner echten Umrissform (z. B. Schlitze und Löcher, gewellte oder gezähnte Ränder, Spitzen, Herzform), mit Mittelrippe und den wichtigsten Seitenadern, mit Überlappungen und verkürzten, gedrehten oder umgebogenen Blättern, wo sie so stehen. Dazu Stiele, Stängel, Knoten, Luftwurzeln, Blüten oder Ausläufer, falls vorhanden.
- Musterungen (Streifen, Flecken, Bänderung) als feine Linien oder Flächen zeichnen.
- Licht und Tiefe: hintere oder beschattete Blätter mit class="leaf shade". Schatten, Rundung und Struktur mit feiner Schraffur als offene Pfade mit class="fine". Ganz dunkle Stellen (z. B. Löcher-Innenseiten, tiefe Schatten) als geschlossene Flächen mit class="dark", sparsam.
- Topf: Rand, Wölbung, Material und Verzierung erkennbar, die Schattenseite mit class="pot shade" oder Schraffur.
- Weglassen darfst du nur kleine, verdeckte oder unwichtige Blätter. Alles Wesentliche bleibt.
- Erlaubte Elemente: svg, g, path, circle, ellipse, line, polyline, polygon, rect. Keine style-, fill-, stroke- oder color-Attribute, keine Farben, keine Filter, keine Verläufe. Die Graustufen kommen über die Klassen.
- Blätter als geschlossene Pfade mit class="leaf", den Topf mit class="pot", sichtbare Erde mit class="soil". Blattadern, Stiele und Konturdetails als offene Pfade ohne class oder mit class="fine".
- Höchstens 400 Elemente und unter 40000 Zeichen. Koordinaten mit höchstens einer Nachkommastelle.
Antworte nur mit dem SVG-Code, ohne Erklärung.`;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function makeSketch(id, blob) {
  let p = getP(id);
  for (let i = 0; !p && i < 24; i++) { await sleep(250); p = getP(id); }
  if (!p || !S.sample || sketchJobs.has(id)) return;
  sketchJobs.add(id);
  render();
  try {
    let img = blob || null;
    if (!img && p.photoId && S.imgLimits) {
      try { const r = await fetch(photoUrl(p.photoId)); if (r.ok) img = await r.blob(); } catch { img = null; }
    }
    const opts = { modelTier: "default", cache: false, feature: "sketch" };
    if (img && S.imgLimits) opts.images = [img];
    const res = await S.sample(sketchPrompt(p, !!opts.images), opts);
    const m = String(res && res.text || "").match(/<svg[\s\S]*?<\/svg>/i);
    const clean = m ? cleanSketch(m[0]) : "";
    if (!clean) throw { code: "bad_svg" };
    await writePlant(id, () => ({ sketch: clean, sketchStyle: SK_STYLE }));
  } finally {
    sketchJobs.delete(id);
    render();
  }
}
async function sketchAll() {
  if (S.batch || !S.sample) return;
  const queue = S.plants.filter(needsSketch).sort(byName).map(p => p.id);
  if (!queue.length) return;
  const b = S.batch = { total: queue.length, done: 0, failed: 0, stop: false, err: "" };
  render();
  const worker = async () => {
    while (queue.length && !b.stop) {
      const id = queue.shift();
      try { await makeSketch(id); b.done++; }
      catch (e) {
        b.failed++;
        if (e && ["not_granted", "sampling_disabled", "rate_limited", "session_expired"].includes(e.code)) { b.stop = true; b.err = aiErr(e); }
      }
      render();
    }
  };
  await Promise.all([worker(), worker()]);
  S.batch = null;
  render();
  toast(b.err || `${plural(b.done, "Skizze", "Skizzen")} gezeichnet${b.failed ? `, ${b.failed} fehlgeschlagen` : ""}`);
}
function sketchPanel() {
  if (!S.sample || !S.canWrite) return "";
  const b = S.batch;
  const missing = S.plants.filter(needsSketch).length;
  const none = S.plants.filter(p => !cleanSketch(p.sketch)).length;
  const outdated = missing - none;
  if (!b && !missing) return "";
  if (b) {
    const pct = Math.round(100 * (b.done + b.failed) / Math.max(1, b.total));
    return `<section class="panel compact"><p><strong>Claude zeichnet Skizzen</strong> <span class="muted small">${b.done + b.failed} von ${b.total}</span></p><div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div><p class="muted small">Lass die Seite offen. Pro Pflanze dauert es etwa eine halbe Minute.</p><div class="btn-row"><button class="btn ghost sm" data-sketch-stop${b.stop ? " disabled" : ""}>${b.stop ? "Wird gestoppt …" : "Stoppen"}</button></div></section>`;
  }
  const why = [outdated ? `${plural(outdated, "Skizze ist", "Skizzen sind")} noch im alten Stil` : "", none ? `${plural(none, "Pflanze hat", "Pflanzen haben")} noch keine Skizze` : ""].filter(Boolean).join(", ");
  const label = outdated ? (missing === 1 ? "Skizze neu zeichnen" : `${missing} Skizzen neu zeichnen`) : (missing === 1 ? "Skizze zeichnen" : `${missing} Skizzen zeichnen`);
  return `<section class="panel compact"><p><strong>Skizzen für die Übersicht</strong></p><p class="muted small">${why}. Claude zeichnet sie aus dem Foto in Schwarzweiss: detailreich und naturgetreu, die ganze Pflanze mit Topf.</p><div class="btn-row"><button class="btn primary sm" data-sketch-all>${label}</button></div></section>`;
}
function hbar(p) {
  const m = moisture(p);
  const from = S.prevM[p.id] ?? 0;
  return `<span class="hbar" data-m="${m.toFixed(3)}" data-id="${esc(p.id)}" aria-hidden="true"><i style="width:${(from * 100).toFixed(1)}%"></i></span>`;
}
function fillMeters() {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll("[data-m]").forEach(el => {
      const m = Number(el.dataset.m), i = el.firstElementChild;
      if (!i) return;
      i.style.width = (m * 100) + "%";
      S.prevM[el.dataset.id] = m;
    });
  }));
}
function who(id) {
  if (!id || typeof id !== "string") return "Unbekannt";
  if (id === S.uid) return "Du";
  return S.names[id] || "Jemand";
}
function timeOf(t) {
  try { return new Date(t).toLocaleTimeString("de-CH", { hour: "2-digit", minute: "2-digit" }); } catch { return ""; }
}
function dayLabel(d) {
  if (!validYmd(d)) return "Ohne Datum";
  const n = diffDays(d, today());
  if (n === 0) return "Heute";
  if (n === 1) return "Gestern";
  if (n === -1) return "Morgen";
  return dateFmt(d, { weekday: "long", day: "numeric", month: "long" });
}
function season() {
  const now = new Date(), m = now.getMonth();
  return { name: now.toLocaleDateString("de-CH", { month: "long" }), winter: m >= 9 || m <= 2 };
}
function section(title, count, body, extra = "") {
  return `<section${extra}><h2>${esc(title)}${count != null ? `<span class="count">${count}</span>` : ""}</h2>${body}</section>`;
}
function meButton() {
  const me = window.PP && window.PP.me;
  const ini = me ? (me.user.name || "?").trim().charAt(0).toUpperCase() : "";
  return `<a class="me-btn" href="#profil" aria-label="Profil und Einstellungen" title="Profil und Einstellungen"${view() === "profil" ? ' aria-current="page"' : ""}>${ini ? esc(ini) : `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/></svg>`}</a>`;
}
function kicker(text) { return `<div class="top-row"><p class="kicker">${esc(text)}</p>${meButton()}</div>`; }

/* ---------- writing ---------- */
function writeMsg(e) {
  const c = e && e.code;
  if (c === "invalid_argument") return "Du hast keine Bearbeitungsrechte für diese Seite.";
  if (c === "quota_exceeded") return "Der Speicher ist voll. Lösche alte Pflanzen oder Fotos.";
  if (c === "resource_exhausted") return "Zu viele Änderungen auf einmal. Warte kurz und versuch es nochmals.";
  return "Speichern hat nicht geklappt. Prüfe die Verbindung und versuch es nochmals.";
}
function writeErr(e) {
  if (e && e.code === "invalid_argument") { S.canWrite = false; render(); }
  toast(writeMsg(e));
}
function writePlant(id, fn) {
  const ref = S.db.collection("plants").doc(id);
  const job = (chains[id] || Promise.resolve()).catch(() => {}).then(() => {
    const cur = getP(id);
    if (!cur) throw { code: "gone" };
    return ref.update(fn(cur));
  });
  chains[id] = job;
  return job;
}
async function createPlant(data, log) {
  const ref = S.db.collection("plants").doc();
  await ref.set(Object.assign({ intervalRef: today() }, data, { createdAt: new Date().toISOString(), log: log || [] }));
  return ref.id;
}
function mkEntry(type, extra) {
  const e = Object.assign({ t: new Date().toISOString(), d: today(), type }, extra || {});
  if (S.uid) e.by = S.uid;
  return e;
}
const pushLog = (cur, entry) => [entry, ...logOf(cur)].slice(0, LOGMAX);

function logAction(id, type, patch, msg, extra) {
  const p = getP(id);
  if (!p || !S.canWrite) return;
  const prev = {};
  Object.keys(patch).forEach(k => { prev[k] = p[k]; });
  const entry = mkEntry(type, extra);
  writePlant(id, cur => Object.assign({}, patch, { log: pushLog(cur, entry) })).catch(writeErr);
  toast(msg, "Rückgängig", () => {
    writePlant(id, cur => {
      const back = {};
      Object.keys(prev).forEach(k => { back[k] = prev[k] === undefined ? { __delete__: true } : prev[k]; });
      back.log = logOf(cur).filter(x => x.t !== entry.t);
      return back;
    }).catch(writeErr);
  });
}
function water(id) {
  const p = getP(id);
  if (!p) return;
  logAction(id, "water", { lastWatered: today(), snoozeUntil: { __delete__: true } }, `${nm(p)} ${inWater(p) ? ": Wasser gewechselt" : "gegossen"}`.replace(" :", ":"), { late: Math.max(0, -dueIn(p)) });
}
const fertilize = id => logAction(id, "fert", { lastFertilized: today() }, `${nm(getP(id))} gedüngt`);
const repot = id => logAction(id, "repot", { lastRepotted: today(), repotAfter: { __delete__: true } }, `${nm(getP(id))} als umgetopft vermerkt`);
/* Umtopfen um ein halbes Jahr verschieben */
function repotLater(id) {
  const p = getP(id);
  if (!p) return;
  logAction(id, "repotlater", { repotAfter: SC.addMonths(today(), 6) }, `Umtopfen bei ${nm(p)} um ein halbes Jahr verschoben`);
}
function snooze(id, n) {
  const p = getP(id);
  if (!p) return;
  logAction(id, "skip", { snoozeUntil: addDays(today(), n) }, `${nm(p)} ${n === 1 ? "auf morgen" : `um ${n} Tage`} verschoben`, { days: n });
}
/* Alle fälligen Pflanzen giessen, wahlweise nur in einem Raum */
function waterAll(room) {
  const due = S.plants.filter(p => dueIn(p) <= 0 && (room == null || (str(p.room, 60) || "Ohne Raum") === room));
  if (!due.length) return;
  const undo = [];
  for (const p of due) {
    const entry = mkEntry("water", { late: Math.max(0, -dueIn(p)) });
    undo.push({ id: p.id, prev: p.lastWatered, prevSnooze: p.snoozeUntil, t: entry.t });
    writePlant(p.id, cur => ({ lastWatered: today(), snoozeUntil: { __delete__: true }, log: pushLog(cur, entry) })).catch(writeErr);
  }
  toast(`${plural(due.length, "Pflanze", "Pflanzen")} gegossen`, "Rückgängig", () => {
    undo.forEach(u => writePlant(u.id, cur => ({
      lastWatered: u.prev === undefined ? { __delete__: true } : u.prev,
      snoozeUntil: u.prevSnooze === undefined ? { __delete__: true } : u.prevSnooze,
      log: logOf(cur).filter(x => x.t !== u.t)
    })).catch(writeErr));
  });
}
/* Haken zuerst zeigen, dann abhaken: die Zeile verschwindet erst, wenn man gesehen hat, dass es geklappt hat */
const ticking = new Set();
function tick(btn, id, action) {
  const key = id + action.name;
  if (ticking.has(key)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { action(id); return; }
  ticking.add(key);
  btn.closest(".task").classList.add("ticked");
  setTimeout(() => { ticking.delete(key); action(id); }, 320);
}
function fertAll() {
  const due = S.plants.filter(p => { const f = fertDue(p); return f !== null && f <= 0; });
  const undo = [];
  for (const p of due) {
    const entry = mkEntry("fert");
    undo.push({ id: p.id, prev: p.lastFertilized, t: entry.t });
    writePlant(p.id, cur => ({ lastFertilized: today(), log: pushLog(cur, entry) })).catch(writeErr);
  }
  toast(`${plural(due.length, "Pflanze", "Pflanzen")} gedüngt`, "Rückgängig", () => {
    undo.forEach(u => writePlant(u.id, cur => ({ lastFertilized: u.prev === undefined ? { __delete__: true } : u.prev, log: logOf(cur).filter(x => x.t !== u.t) })).catch(writeErr));
  });
}
async function deletePlant(id) {
  const name = nm(getP(id));
  try {
    await (chains[id] || Promise.resolve()).catch(() => {});
    await S.db.collection("plants").doc(id).delete();
    closeSheet();
    toast(`${name} gelöscht`);
  } catch (e) { writeErr(e); }
}
/* Schlägt ein anderes Giessintervall vor, wenn die Erde oft noch feucht war oder ihr regelmässig früher oder später giesst. */
function intervalHint(p) {
  if (inWater(p)) return null;
  const since = str(p.intervalSetAt, 40);
  const ev = logOf(p).filter(e => (e.type === "water" || e.type === "skip") && String(e.t) > since).slice(0, 10);
  const cur = interval(p);
  const skips = ev.slice(0, 6).filter(e => e.type === "skip");
  if (skips.length >= 2) {
    const avg = skips.reduce((sum, e) => sum + clampInt(e.days, 1, 14, 1), 0) / skips.length;
    const suggest = clampInt(cur + Math.max(1, Math.round(avg)), 1, 90, cur);
    if (suggest > cur) return { kind: "moist", n: skips.length, suggest };
  }
  if (skips.length) return null;
  const ws = ev.filter(e => e.type === "water" && validYmd(e.d)).map(e => e.d);
  const gaps = [];
  for (let i = 0; i + 1 < ws.length; i++) { const g = diffDays(ws[i + 1], ws[i]); if (g > 0) gaps.push(g); }
  if (gaps.length < 3) return null;
  const med = [...gaps].sort((x, y) => x - y)[Math.floor(gaps.length / 2)];
  const h = clampInt(p.health, 0, 5, 0);
  if (med <= cur - 2 && med <= cur * 0.8) return { kind: "early", n: gaps.length, suggest: clampInt(med, 1, 90, cur) };
  if (med >= cur + 2 && med >= cur * 1.25 && !(h && h <= 2)) return { kind: "late", n: gaps.length, suggest: clampInt(med, 1, 90, cur) };
  return null;
}
function hintHtml(p, hint) {
  const cur = interval(p);
  const text = hint.kind === "moist" ? `<strong>Die Erde war ${hint.n}× noch feucht.</strong> Giess lieber alle ${hint.suggest} statt alle ${cur} Tage.`
    : hint.kind === "early" ? `<strong>Ihr giesst meist schon nach etwa ${hint.suggest} Tagen</strong>, nicht erst nach ${cur}. Soll der Plan das übernehmen?`
    : `<strong>Ihr giesst meist erst nach etwa ${hint.suggest} Tagen</strong> statt nach ${cur}, und der Pflanze geht es gut. Soll der Plan das übernehmen?`;
  return `<div class="hint"><p>${text}</p><div class="btn-row"><button class="btn primary sm" data-act="hint-accept" data-days="${hint.suggest}">Auf ${hint.suggest} Tage ändern</button><button class="btn ghost sm" data-act="hint-dismiss">Passt so</button></div></div>`;
}

/* ---------- photos ---------- */
async function shrink(file, max = 1600) {
  try {
    let src, w, h;
    try {
      src = await createImageBitmap(file, { imageOrientation: "from-image" });
      w = src.width; h = src.height;
    } catch {
      src = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = URL.createObjectURL(file); });
      w = src.naturalWidth; h = src.naturalHeight;
    }
    const k = Math.min(1, max / Math.max(w, h));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * k));
    c.height = Math.max(1, Math.round(h * k));
    c.getContext("2d").drawImage(src, 0, 0, c.width, c.height);
    const b = await new Promise(r => c.toBlob(r, "image/jpeg", 0.85));
    return b || file;
  } catch { return file; }
}
async function uploadPhoto(fileOrBlob, alreadyShrunk) {
  const b = alreadyShrunk ? fileOrBlob : await shrink(fileOrBlob);
  const r = await S.assets.upload(b);
  return r.id;
}

/* ---------- Claude ---------- */
function aiErr(e) {
  const c = e && e.code;
  return ({
    not_granted: "Für die KI-Funktionen braucht dein Haushalt einen Anthropic-Schlüssel. Trag ihn im Profil (oben rechts) unter «KI-Zugang» ein.",
    no_key: "Für die KI-Funktionen braucht dein Haushalt einen Anthropic-Schlüssel. Trag ihn im Profil (oben rechts) unter «KI-Zugang» ein.",
    key_rejected: "Anthropic lehnt den hinterlegten Schlüssel ab. Ersetze ihn im Profil (oben rechts) unter «KI-Zugang».",
    no_credit: "Auf dem Anthropic-Konto deines Haushalts ist kein Guthaben mehr. Lade es auf console.anthropic.com auf.",
    network: "Keine Verbindung. Prüfe das Internet und versuch es nochmals.",
    sampling_disabled: "Claude ist für dieses Konto hier nicht verfügbar.",
    unavailable: "Der Server antwortet gerade nicht. Versuch es gleich nochmals.",
    rate_limited: "Gerade zu viele Anfragen. Versuch es in einer Minute nochmals.",
    image_rejected: "Dieses Foto geht nicht. Versuch ein anderes (JPEG oder PNG).",
    images_unavailable: "Fotos können hier nicht an Claude geschickt werden. Beschreib das Problem in Worten.",
    invalid_json: "Die Antwort war unvollständig. Bitte nochmals versuchen.",
    session_expired: "Bitte melde dich neu an.",
    refused: "Claude konnte diese Anfrage nicht beantworten. Formuliere sie anders.",
    cancelled: "Abgebrochen."
  })[c] || "Das hat nicht geklappt. Bitte später nochmals versuchen.";
}
function profilePrompt(items) {
  const se = season();
  return `Du bist Expertin für Zimmerpflanzen. Erstelle für jede Pflanze unten ein Pflegeprofil für eine Wohnung in der Schweiz.
Aktueller Monat: ${se.name}. ${se.winter ? "Es ist Heizperiode: Giessintervalle eher länger als im Sommer, Düngen meist pausieren (fertilizeDays 0)." : "Wachstumszeit: normale Giessintervalle, Düngen alle 2 bis 4 Wochen üblich."}

Pflanzen:
${items.map((x, i) => `${i + 1}. ${x.name}${x.species ? ` (Art: ${x.species})` : ""}${x.room ? `, Raum: ${x.room}` : ""}`).join("\n")}

Antworte nur mit einem JSON-Array mit genau ${items.length} Objekt(en), in derselben Reihenfolge, jedes in dieser Form:
{"species": "botanischer Name", "intervalDays": ganze Zahl, "fertilizeDays": ganze Zahl, "light": "Schatten" | "Halbschatten" | "Hell, indirekt" | "Sonnig", "amount": "Wenig" | "Mittel" | "Viel" | "Tauchen", "repotYears": ganze Zahl 1 bis 4 (wie oft umtopfen), "careNote": "ein konkreter Pflegehinweis, max. 100 Zeichen"}
Schreibe Schweizer Hochdeutsch (ss statt ß). Ist eine Pflanze unklar, nimm die wahrscheinlichste Zimmerpflanze und erwähne das in careNote.`;
}
function normalizeProfile(o, base) {
  o = o && typeof o === "object" ? o : {};
  return {
    name: base.name, room: base.room || "",
    species: str(o.species, 80) || base.species || "",
    intervalDays: clampInt(o.intervalDays, 1, 90, 7),
    fertilizeDays: clampInt(o.fertilizeDays, 0, 365, 0),
    light: LIGHT.includes(o.light) ? o.light : "Hell, indirekt",
    amount: AMOUNT.includes(o.amount) ? o.amount : "Mittel",
    repotMonths: clampInt(o.repotYears, 1, 4, 2) * 12,
    careNote: str(o.careNote, 160)
  };
}
function identifyPrompt() {
  const se = season();
  const rooms = roomList();
  return `Bestimme die Zimmerpflanze auf dem Foto und erstelle ein Pflegeprofil für eine Wohnung in der Schweiz.
Aktueller Monat: ${se.name}. ${se.winter ? "Es ist Heizperiode: Giessintervalle eher länger als im Sommer, Düngen meist pausieren (fertilizeDays 0)." : "Wachstumszeit: normale Giessintervalle, Düngen alle 2 bis 4 Wochen üblich."}
Achte auf Blattform, Wuchs, Musterung und Topfgrösse. Schätze auch den Zustand der Pflanze nach dem Foto.

Antworte nur mit JSON in dieser Form:
{"name": "gebräuchlicher deutscher Name", "species": "botanischer Name", "confidence": "hoch" | "mittel" | "tief", "alternatives": [{"name": "deutscher Name", "species": "botanischer Name"}], "intervalDays": ganze Zahl, "fertilizeDays": ganze Zahl, "light": "Schatten" | "Halbschatten" | "Hell, indirekt" | "Sonnig", "amount": "Wenig" | "Mittel" | "Viel" | "Tauchen", "repotYears": ganze Zahl 1 bis 4 (wie oft umtopfen), "careNote": "ein konkreter Pflegehinweis, max. 100 Zeichen", "location": "idealer Standort in der Wohnung, z. B. welches Fenster und wie weit davon weg, max. 120 Zeichen", "room": ${rooms.length ? `"der passendste Raum aus dieser Liste: ${rooms.map(r => r.replace(/"/g, "")).join(", ")}, oder leer, wenn keiner passt"` : `""`}, "health": ganze Zahl 1 bis 5 (1 kritisch, 5 prächtig), "healthNote": "kurze Einschätzung des sichtbaren Zustands, max. 120 Zeichen"}
alternatives nur bei confidence "mittel" oder "tief", höchstens 2, sonst leeres Array.
Ist auf dem Foto keine Pflanze zu erkennen, antworte nur mit {"error": "kurzer Grund"}.
Schreibe Schweizer Hochdeutsch (ss statt ß).`;
}
function normalizeScan(o) {
  o = o && typeof o === "object" ? o : {};
  const name = str(o.name, 60) || str(o.species, 60) || "Neue Pflanze";
  const rooms = roomList();
  const suggested = rooms.includes(str(o.room, 60)) ? str(o.room, 60) : "";
  const base = normalizeProfile(o, { name, room: S.lastRoom || suggested, species: "" });
  return Object.assign(base, {
    spot: str(o.location, 160),
    suggestedRoom: suggested,
    confidence: ["hoch", "mittel", "tief"].includes(o.confidence) ? o.confidence : "mittel",
    alternatives: (Array.isArray(o.alternatives) ? o.alternatives : [])
      .map(a => ({ name: str(a && a.name, 60), species: str(a && a.species, 80) })).filter(a => a.name).slice(0, 2),
    health: clampInt(o.health, 0, 5, 0),
    healthNote: str(o.healthNote, 200)
  });
}
function doctorPrompt(p, text, nImg, prevDate) {
  const se = season();
  const log = logOf(p);
  const waters = log.filter(e => e.type === "water" && validYmd(e.d)).slice(0, 10).map(e => fmtDate(e.d));
  const skips = log.filter(e => e.type === "skip").slice(0, 5).length;
  const checks = log.filter(e => PHOTO_TYPES.includes(e.type) && e.health).slice(0, 4)
    .map(e => `${fmtDate(e.d)}: ${HEALTH[clampInt(e.health, 1, 5, 3)]}${e.note ? `, ${str(e.note, 140)}` : ""}`);
  return `Du bist eine erfahrene Pflanzendoktorin für Zimmerpflanzen. Beurteile die Gesundheit dieser Pflanze${nImg ? ` anhand der ${nImg} Foto(s) und` : " anhand"} der Angaben.

Pflanze: ${nm(p)}${p.species ? ` (${str(p.species, 80)})` : ""}
Raum: ${str(p.room, 60) || "unbekannt"}; Lichtbedarf laut Profil: ${p.light || "unbekannt"}
Giessintervall: alle ${interval(p)} Tage, Menge: ${p.amount || "unbekannt"}
Zuletzt gegossen: ${validYmd(p.lastWatered) ? `${fmtDate(p.lastWatered)} (${ago(p.lastWatered)})` : "unbekannt"}
Giessdaten zuletzt: ${waters.join(", ") || "keine erfasst"}
Giessen verschoben, weil Erde noch feucht: ${skips}× in letzter Zeit
Düngen: ${clampInt(p.fertilizeDays, 0, 365, 0) ? `alle ${p.fertilizeDays} Tage, zuletzt ${fmtDate(p.lastFertilized)}` : "pausiert"}
Frühere Check-ins: ${checks.join("; ") || "keine"}
Heute: ${fmtDate(today())}, Monat ${se.name}. Wohnung in der Schweiz${se.winter ? ", Heizperiode mit trockener Raumluft und weniger Licht" : ""}.
Beobachtung der Person: ${text ? `"${text}"` : "keine Angabe"}
Du darfst zur Behandlung Produkte vom Schweizer Pflanzenshop feey empfehlen, aber nur aus dieser Liste und nur, wenn sie wirklich zum Problem passen:
${feeyList()}
${prevDate ? `Bild 1 ist heute aufgenommen. Bild 2 ist das vorherige Foto vom ${fmtDate(prevDate)}. Vergleiche beide und beurteile, ob sich der Zustand verändert hat.` : "Es gibt kein früheres Foto zum Vergleich."}

Antworte nur mit JSON in dieser Form:
{"health": ganze Zahl 1 bis 5 (1 kritisch, 3 okay, 5 prächtig), "trend": "besser" | "gleich" | "schlechter" | "unklar", "summary": "Diagnose in 1 bis 2 Sätzen", "causes": ["wahrscheinliche Ursachen, höchstens 3, leer wenn alles gut ist"], "actions": ["konkrete nächste Schritte, höchstens 5"], "intervalDays": empfohlenes Giessintervall als ganze Zahl oder null, wenn das aktuelle passt, "urgency": "niedrig" | "mittel" | "hoch", "products": [{"id": "ID aus der feey-Liste", "why": "wofür, max. 80 Zeichen"}]}
products: höchstens 3, leer, wenn kein Produkt nötig ist.
Schreibe Schweizer Hochdeutsch (ss statt ß), klar und praktisch.`;
}
function normalizeDiag(o) {
  o = o && typeof o === "object" ? o : {};
  const list = (a, n) => (Array.isArray(a) ? a : []).map(x => str(x, 240)).filter(Boolean).slice(0, n);
  return {
    health: clampInt(o.health, 1, 5, 3),
    trend: ["besser", "gleich", "schlechter"].includes(o.trend) ? o.trend : "unklar",
    summary: str(o.summary, 500) || "Keine eindeutige Diagnose.",
    causes: list(o.causes, 3),
    actions: list(o.actions, 5),
    intervalDays: o.intervalDays == null ? null : clampInt(o.intervalDays, 1, 90, null),
    urgency: ["niedrig", "mittel", "hoch"].includes(o.urgency) ? o.urgency : "mittel",
    products: normProducts(o.products)
  };
}

/* ---------- views ---------- */
const app = $("#app");
function view() { const h = location.hash.slice(1); return VIEWS.includes(h) ? h : "heute"; }

function banner() {
  const b = [];
  if (S.dbMissing) b.push("Die Daten sind gerade nicht erreichbar. Lade die Seite neu.");
  else if (S.dbError) b.push("Die Daten konnten nicht geladen werden. Lade die Seite später neu.");
  else if (S.stale) b.push(S.plants.length ? "Keine Verbindung zum Speicher. Die Angaben sind evtl. nicht aktuell." : "Die Pflanzen lassen sich gerade nicht laden. Prüfe die Verbindung.");
  if (!S.canWrite && !S.dbMissing) b.push("Du kannst hier nur ansehen. Zum Abhaken brauchst du Bearbeitungsrechte vom Besitzer der Seite.");
  return b.map(t => `<p class="banner" role="status">${esc(t)}</p>`).join("");
}
function emptyState() {
  if (!S.canWrite || S.dbMissing) return `<section class="panel"><h2>Noch keine Pflanzen</h2><p>Hier sind noch keine Pflanzen erfasst.</p></section>`;
  if (canScan()) return `<section class="camera-hero">
    <h2>Fang mit deiner Sammlung an</h2>
    <p>Fotografiere eine Pflanze. Claude erkennt die Art und schlägt Giessintervall, Menge und Lichtbedarf vor. Du wählst nur noch den Raum.</p>
    <div class="pick"><button class="btn primary big" data-scan>${CAM_ICON}Pflanze fotografieren</button></div>
    <div class="btn-row"><button class="btn ghost sm" data-bulk>Mehrere als Liste erfassen</button><button class="btn ghost sm" data-new>Ohne Foto erfassen</button></div>
  </section>`;
  return `<section class="panel">
    <h2>Fang mit deiner Sammlung an</h2>
    <p>Am schnellsten geht es mit «Mehrere erfassen»: eine Pflanze pro Zeile, zum Beispiel «Monstera, Wohnzimmer». ${S.sample ? "Claude schlägt für jede Pflanze Giessintervall, Menge und Lichtbedarf vor." : ""}</p>
    <div class="btn-row"><button class="btn primary" data-bulk>Mehrere erfassen</button><button class="btn" data-new>Einzeln hinzufügen</button></div>
  </section>`;
}
const canScan = () => !!(S.sample && S.imgLimits && S.canWrite);
function calendar() {
  const t = today(), end = addDays(t, CAL_DAYS - 1);
  const wc = new Map(), fc = new Map(), rc = new Map();
  S.plants.forEach(p => {
    occurrences(p, t, end).forEach(d => wc.set(d, (wc.get(d) || 0) + 1));
    fertOcc(p, t, end).forEach(d => fc.set(d, (fc.get(d) || 0) + 1));
    const r = SC.repotNext(p, t);
    if (r) { const d = r; if (d <= end) rc.set(d, (rc.get(d) || 0) + 1); }
  });
  const sel = addDays(t, S.day);
  const cell = (d, i, wd) => {
    const w = wc.get(d) || 0, f = fc.get(d) || 0, r = rc.get(d) || 0;
    const what = [w ? plural(w, "Pflanze giessen", "Pflanzen giessen") : "", f ? `${f} düngen` : "", r ? `${r} umtopfen` : ""].filter(Boolean).join(", ") || "nichts zu tun";
    return `<button class="day${i === 0 ? " today" : ""}" data-day="${i}" aria-pressed="${S.day === i}" aria-label="${esc(dayLabel(d))}: ${what}">${wd ? `<span class="wd">${esc(wd)}</span>` : ""}<span class="dn">${Number(d.slice(8))}</span><span class="dc">${w ? `<b>${w}</b>` : ""}${f ? `<i class="fd"></i>` : ""}${r ? `<i class="rd"></i>` : ""}</span></button>`;
  };
  const open = S.month !== null;
  const shown = open ? S.month : sel.slice(0, 7);
  let body;
  if (open) {
    const first = `${S.month}-01`, lead = (new Date(utc(first)).getUTCDay() + 6) % 7;
    const len = diffDays(first, SC.addMonths(first, 1));
    const cells = [...Array(len)].map((_, k) => {
      const d = addDays(first, k), i = diffDays(t, d);
      return i < 0 || i >= CAL_DAYS ? `<span class="day off" aria-hidden="true"><span class="dn">${k + 1}</span></span>` : cell(d, i);
    }).join("");
    body = `<div class="month"><div class="month-wd" aria-hidden="true">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map(x => `<span>${x}</span>`).join("")}</div><div class="month-grid" role="group" aria-label="${esc(dateFmt(first, { month: "long", year: "numeric" }))}">${`<span></span>`.repeat(lead)}${cells}</div>
      <p class="legend"><span><b>3</b> Pflanzen giessen</span><span><i class="fd"></i>düngen</span><span><i class="rd"></i>umtopfen</span></p></div>`;
  } else {
    body = `<div class="strip hscroll" data-keep="strip" role="group" aria-label="Kalender der nächsten ${CAL_DAYS} Tage">${[...Array(CAL_DAYS)].map((_, i) => {
      const d = addDays(t, i);
      return cell(d, i, d.slice(8) === "01" ? dateFmt(d, { month: "short" }).replace(".", "") : dateFmt(d, { weekday: "short" }).replace(".", ""));
    }).join("")}</div>`;
  }
  const nav = open ? `<button class="icon-btn" data-month="-1" aria-label="Voriger Monat"${S.month <= t.slice(0, 7) ? " disabled" : ""}>${IC.left}</button><button class="icon-btn" data-month="1" aria-label="Nächster Monat"${S.month >= end.slice(0, 7) ? " disabled" : ""}>${IC.right}</button>` : "";
  return `<section class="cal" aria-label="Kalender">
    <div class="cal-head"><span class="cal-month">${esc(dateFmt(shown + "-01", { month: "long", year: "numeric" }))}</span><div class="cal-nav">${S.day ? `<button class="textbtn" data-day="0">Heute</button>` : ""}${nav}<button class="textbtn" data-month-toggle aria-expanded="${open}">${open ? "Woche" : "Monat"}</button></div></div>
    ${body}
  </section>`;
}
function dayTasks(d) {
  const isToday = d === today();
  const water = isToday ? S.plants.filter(p => dueIn(p) <= 0) : S.plants.filter(p => occurrences(p, today(), d).includes(d));
  const fert = isToday ? S.plants.filter(p => { const f = fertDue(p); return f !== null && f <= 0; }) : S.plants.filter(p => fertOcc(p, today(), d).includes(d));
  const repot = isToday ? S.plants.filter(p => { const r = repotDue(p); return r !== null && r <= 0; }) : S.plants.filter(p => SC.repotNext(p, today()) === d);
  return { water: water.sort(byRoom), fert: fert.sort(byRoom), repot: repot.sort(byRoom) };
}
/* Zahl auf dem App-Symbol (iPhone ab iOS 16.4, Android, Desktop) */
let lastBadge = -1;
function updateBadge() {
  if (!("setAppBadge" in navigator) || !S.loaded) return;
  const k = dayTasks(today());
  const n = k.water.length + k.fert.length + k.repot.length;
  if (n === lastBadge) return;
  lastBadge = n;
  (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()).catch(() => {});
}
function taskItem(p, o) {
  const meta = o.meta ? o.meta(p) : esc(str(p.room, 60));
  return `<li class="task" data-open="${esc(p.id)}" tabindex="0">${thumb(p)}<div class="task-main"><span class="task-name">${esc(nm(p))}</span>${meta ? `<span class="task-meta">${meta}</span>` : ""}</div>${o.acts ? `<div class="task-acts">${o.acts(p)}</div>` : ""}</li>`;
}
function tickBtn(p, kind, done) {
  return `<button class="tick ${kind}" data-${kind}="${esc(p.id)}" aria-label="${esc(nm(p))} ${done}" title="${esc(done)}">${IC.check}</button>`;
}
/* Waagrechte Reihe mit den Zeichnungen, je mit einer Aktion darunter */
function plates(key, ps, act) {
  return `<ul class="plates hscroll" data-keep="${key}">${ps.map(p => `<li class="plate">${act(p, `${thumb(p, "plate-img")}<span class="plate-name">${esc(nm(p))}</span>`)}</li>`).join("")}</ul>`;
}
function taskCard(kind, title, sub, plants, o = {}) {
  if (!plants.length) return "";
  const groups = new Map();
  plants.forEach(p => { const r = str(p.room, 60) || "Ohne Raum"; if (!groups.has(r)) groups.set(r, []); groups.get(r).push(p); });
  const body = [...groups].map(([r, ps]) => `<div class="task-room"><h3>${esc(r)}</h3>${o.room && groups.size > 1 && ps.length > 1 ? o.room(r, ps) : ""}</div><ul class="task-list">${ps.map(p => taskItem(p, o)).join("")}</ul>`).join("");
  return `<section class="tasks t-${kind}"><div class="task-head"><span class="task-ic" aria-hidden="true">${IC[kind]}</span><h2>${esc(title)}<span class="count">${plants.length}</span></h2>${sub ? `<p class="task-sub">${sub}</p>` : ""}</div><div class="surface">${body}</div>${o.footer || ""}</section>`;
}
/* Was heute schon abgehakt ist, damit man den Fortschritt sieht */
function doneToday() {
  const t = today(), out = [];
  S.plants.forEach(p => logOf(p).forEach(e => { if (e.d === t && ["water", "fert", "repot", "potted"].includes(e.type)) out.push({ p, e }); }));
  return out.sort((a, b) => String(b.e.t).localeCompare(String(a.e.t)));
}
function taskText(k) {
  return [k.water.length ? `${plural(k.water.length, "Pflanze", "Pflanzen")} giessen` : "", k.fert.length ? `${k.fert.length} düngen` : "", k.repot.length ? `${k.repot.length} umtopfen` : ""].filter(Boolean);
}
function renderToday() {
  const t = today();
  const head = kicker(dateFmt(t, { weekday: "long", day: "numeric", month: "long" }));
  if (!S.plants.length) return `<header>${head}<h1 class="headline">Willkommen im Pflanzenzimmer</h1></header>` + emptyState();
  const isToday = S.day === 0, d = addDays(t, S.day), W = S.canWrite && isToday;
  const k = dayTasks(d), { water, fert, repot } = k;
  const photo = isToday && canPhotoCheck() ? photoQueue() : [];
  const sick = isToday ? S.plants.filter(p => { const h = clampInt(p.health, 0, 5, 0); return h && h <= 2; }).sort(byRoom) : [];
  const parts = taskText(k), n = water.length + fert.length + repot.length;
  const late = isToday ? water.filter(p => dueIn(p) < 0).length : 0;
  const done = isToday ? doneToday() : [];
  let h = "";
  if (isToday) {
    let lede = [parts.slice(1).join(", "), late ? `${late} davon überfällig` : ""].filter(Boolean).join(" · ");
    if (parts.length > 1 && late) lede = `Dazu ${parts.slice(1).join(", ")} · ${late} überfällig`;
    else if (parts.length > 1) lede = `Dazu ${parts.slice(1).join(", ")}`;
    if (!n) {
      const next = [...Array(CAL_DAYS - 1)].map((_, i) => addDays(t, i + 1)).find(x => taskText(dayTasks(x)).length);
      if (next) lede = `Als Nächstes ${dayLabel(next) === "Morgen" ? "morgen" : `am ${dayLabel(next)}`}: ${taskText(dayTasks(next)).join(", ")}.`;
    }
    const total = n + done.length;
    h += `<header>${head}<h1 class="headline">${n ? esc(parts[0]) : done.length ? "Alles erledigt" : "Heute ist nichts zu tun"}</h1>${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
      ${done.length && n ? `<div class="day-progress"><div class="progress" role="progressbar" aria-label="Heute erledigt" aria-valuenow="${done.length}" aria-valuemin="0" aria-valuemax="${total}"><i style="width:${Math.round(100 * done.length / total)}%"></i></div><span>${done.length} von ${total}</span></div>` : ""}</header>`;
  } else {
    h += `<header>${kicker("Vorschau")}<h1 class="headline">${esc(dayLabel(d))}</h1><p class="lede">${n ? `${esc(parts.join(", "))}, falls bis dahin alles nach Plan läuft.` : "An diesem Tag ist nichts geplant."}</p></header>`;
  }
  h += calendar();
  h += taskCard("water", "Giessen", "", water, {
    meta: p => [inWater(p) ? "Ableger: Wasser wechseln" : esc(amountText(p)), isToday && dueIn(p) < 0 ? `<span class="late line">${esc(dueText(dueIn(p)))}</span>` : ""].join(""),
    acts: W ? p => `<button class="later" data-snooze="${esc(p.id)}" aria-label="${esc(nm(p))}: Erde noch feucht, später giessen">Später</button>${tickBtn(p, "water", "gegossen")}` : null,
    room: W ? r => `<button class="textbtn" data-water-room="${esc(r)}" aria-label="Alle fälligen Pflanzen in ${esc(r)} abhaken">Alle abhaken</button>` : null,
    footer: W && water.length > 1 ? `<button class="btn water block" data-water-all>Alle ${water.length} gegossen</button>` : ""
  });
  h += taskCard("fert", "Düngen", isToday ? "Dünger ins Giesswasser geben" : "", fert, {
    meta: p => esc(`alle ${clampInt(p.fertilizeDays, 0, 365, 0)} Tage`),
    acts: W ? p => tickBtn(p, "fert", "gedüngt") : null,
    footer: W && fert.length > 1 ? `<button class="btn block" data-fert-all>Alle ${fert.length} gedüngt</button>` : ""
  });
  h += taskCard("repot", "Umtopfen", isToday ? "Frühling und Sommer sind die beste Zeit" : "", repot, {
    meta: p => esc(validYmd(p.lastRepotted) ? `Zuletzt umgetopft ${fmtDate(p.lastRepotted)}` : `Seit ${fmtDate(str(p.createdAt, 10))} in der Sammlung`),
    acts: W ? p => `<button class="later" data-repot-later="${esc(p.id)}" aria-label="${esc(nm(p))}: Umtopfen verschieben">Später</button>${tickBtn(p, "repot", "umgetopft")}` : null
  });
  h += taskCard("crit", "Braucht Aufmerksamkeit", "", sick, {
    meta: p => `<span class="late">Zustand: ${esc(HEALTH[clampInt(p.health, 1, 5, 3)].toLowerCase())}</span>`,
    acts: S.sample ? p => `<button class="btn sm" data-doctor="${esc(p.id)}">Doktor</button>` : null
  });
  if (photo.length) h += `<section class="tasks"><div class="task-head"><span class="task-ic" aria-hidden="true">${IC.photo}</span><h2>Foto-Check<span class="count">${photo.length}</span></h2><p class="task-sub">Wenn du gerade Tageslicht hast. Der Pflanzendoktor vergleicht mit dem letzten Foto.</p></div>
    ${plates("photo", photo, (p, inner) => `<input id="pcq-${esc(p.id)}" class="vh" type="file" accept="image/*" capture="environment" data-photocheck="${esc(p.id)}" aria-label="${esc(nm(p))} fotografieren"><label for="pcq-${esc(p.id)}">${inner}<span class="plate-act">${CAM_ICON}Foto</span></label>`)}</section>`;
  if (done.length) h += `<details class="done"${S.open.has("done") ? " open" : ""} data-group="done"><summary>Heute erledigt<span class="count">${done.length}</span></summary><ul class="task-list">${done.map(({ p, e }) => `<li class="task is-done" data-open="${esc(p.id)}" tabindex="0">${thumb(p)}<div class="task-main"><span class="task-name">${esc(nm(p))}</span><span class="task-meta">${esc(EV[e.type])} um ${esc(timeOf(e.t))}, ${esc(who(e.by))}</span></div><span class="done-mark" aria-hidden="true">${IC.check}</span></li>`).join("")}</ul></details>`;
  return h;
}
function card(p) {
  const d = dueIn(p), h = clampInt(p.health, 0, 5, 0);
  return `<button class="card" data-open="${esc(p.id)}"><span class="card-photo">${thumb(p, "card-img")}${h && h <= 2 ? `<span class="chip c-crit">${HEALTH[h]}</span>` : ""}</span>${hbar(p)}<span class="card-body"><span class="card-name">${esc(nm(p))}</span>${p.species ? `<span class="sp">${esc(str(p.species, 80))}</span>` : ""}<span class="card-due${d < 0 ? " late" : d === 0 ? " now" : ""}">${d <= 0 ? (d === 0 ? "Heute giessen" : esc(dueText(d))) : `Giessen ${esc(dueText(d))}`}</span></span></button>`;
}
function renderPlants() {
  const head = kicker("Sammlung");
  if (!S.plants.length) return `<header>${head}<h1 class="headline">Noch keine Pflanzen</h1></header>` + emptyState();
  const rooms = [...new Set(S.plants.map(p => str(p.room, 60)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "de"));
  if (S.filter.room && !rooms.includes(S.filter.room)) S.filter.room = "";
  const q = S.filter.q.toLowerCase();
  const shown = S.plants.filter(p => (!S.filter.room || str(p.room, 60) === S.filter.room) &&
    (!q || [p.name, p.species, p.room].some(v => str(v, 100).toLowerCase().includes(q))));
  const sort = S.filter.sort;
  let h = `<header>${head}<div class="head-row"><h1 class="headline">${plural(S.plants.length, "Pflanze", "Pflanzen")}</h1>${S.canWrite ? `<button class="btn primary has-icon" data-add><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Hinzufügen</button>` : ""}</div></header>`;
  h += `<div class="toolbar">
    <label class="search"><span class="vh">Pflanzen suchen</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><input id="search" type="search" placeholder="Name, Art oder Raum" value="${esc(S.filter.q)}" autocomplete="off"></label>
    ${rooms.length > 1 ? `<div class="pills hscroll" data-keep="rooms" role="group" aria-label="Nach Raum filtern"><button class="pill" data-room="" aria-pressed="${!S.filter.room}">Alle Räume</button>${rooms.map(r => `<button class="pill" data-room="${esc(r)}" aria-pressed="${S.filter.room === r}">${esc(r)}</button>`).join("")}</div>` : ""}
    <div class="sortbar"><span class="muted small">${shown.length === S.plants.length ? "Sortiert nach" : `${shown.length} von ${S.plants.length}, sortiert nach`}</span><div class="segbar" role="group" aria-label="Sortieren">${[["room", "Raum"], ["due", "Giessen"], ["name", "Name"]].map(([v, l]) => `<button data-sort="${v}" aria-pressed="${sort === v}">${l}</button>`).join("")}</div></div>
  </div>` + sketchPanel();
  if (!shown.length) return h + `<section class="calm"><p>Keine Pflanze passt zu dieser Suche.</p><button class="btn sm" data-clear-filter>Alle Pflanzen zeigen</button></section>`;
  if (sort !== "room") return h + `<div class="grid">${shown.sort(sort === "due" ? (x, y) => dueIn(x) - dueIn(y) || byName(x, y) : byName).map(card).join("")}</div>`;
  const groups = {};
  shown.forEach(p => { const r = str(p.room, 60) || "Ohne Raum"; (groups[r] = groups[r] || []).push(p); });
  const order = Object.keys(groups).sort((a, b) => a === "Ohne Raum" ? 1 : b === "Ohne Raum" ? -1 : a.localeCompare(b, "de"));
  return h + order.map(r => section(r, groups[r].length, `<div class="grid">${groups[r].sort(byName).map(card).join("")}</div>`)).join("");
}
function finderPrompt(f) {
  return `Du bist Beraterin in einem Schweizer Pflanzengeschäft. Schlage 4 Zimmerpflanzen vor, die zu diesen Bedingungen passen.
Licht am Standort: ${f.light}. Pflegeaufwand: ${f.effort}. Grösse: ${f.size}. Raum: ${f.room || "egal"}.${f.pets ? " Muss für Katzen und Hunde ungiftig sein." : ""}
Wünsche: ${f.wish || "keine"}.
Schon vorhanden, nicht nochmals vorschlagen: ${S.plants.map(nm).slice(0, 40).join(", ") || "nichts"}.
Bevorzuge Pflanzen, die in der Schweiz gut erhältlich sind, etwa beim Onlineshop feey.
Antworte nur mit einem JSON-Array: [{"name": "deutscher Name", "species": "botanischer Name", "why": "warum sie passt, max. 120 Zeichen", "care": "Pflege in einem Satz", "difficulty": "leicht" | "mittel" | "anspruchsvoll", "petSafe": true | false}]
Schreibe Schweizer Hochdeutsch (ss statt ß).`;
}
async function runFinder() {
  const f = S.finder;
  if (f.busy || !S.sample) return;
  f.busy = true; f.error = ""; render();
  try {
    const a = await S.sample.json(finderPrompt(f), { modelTier: "default", feature: "finder" });
    const arr = Array.isArray(a) ? a : (a && Array.isArray(a.plants) ? a.plants : []);
    f.result = arr.map(x => ({ name: str(x && x.name, 60), species: str(x && x.species, 80), why: str(x && x.why, 200), care: str(x && x.care, 200),
      difficulty: ["leicht", "mittel", "anspruchsvoll"].includes(x && x.difficulty) ? x.difficulty : "", petSafe: !!(x && x.petSafe === true) })).filter(x => x.name).slice(0, 6);
    if (!f.result.length) f.error = "Keine Vorschläge erhalten. Versuch es nochmals.";
  } catch (e) { f.error = aiErr(e); }
  f.busy = false; render();
}
function finderHtml(f) {
  if (f.busy) return `<p class="status" role="status">Claude sucht passende Pflanzen …</p>`;
  if (f.error) return `<p class="err">${esc(f.error)}</p>`;
  if (!f.result) return "";
  return `<div class="sugs">${f.result.map((x, i) => `<div class="sug">
    <p class="sug-name">${esc(x.name)}</p>${x.species ? `<p class="sp">${esc(x.species)}</p>` : ""}
    <div class="chips">${x.difficulty ? `<span class="chip ${x.difficulty === "leicht" ? "c-ok" : x.difficulty === "mittel" ? "c-mute" : "c-dry"}">${esc(x.difficulty)}</span>` : ""}<span class="chip ${x.petSafe ? "c-ok" : "c-mute"}">${x.petSafe ? "ungiftig für Tiere" : "nicht für Haustiere"}</span></div>
    ${x.why ? `<p>${esc(x.why)}</p>` : ""}${x.care ? `<p class="muted small">${esc(x.care)}</p>` : ""}
    <div class="btn-row grow"><a class="btn sm" href="${feeySearch(x.name)}" target="_blank" rel="noopener noreferrer">Bei feey ↗</a><button class="btn sm" data-guide-name="${i}">Anleitung</button>${S.canWrite ? `<button class="btn sm" data-adopt="${i}">Hinzufügen</button>` : ""}</div>
  </div>`).join("")}</div>`;
}
function renderNew() {
  const f = S.finder;
  let h = `<header>${kicker("Anschaffen und eingewöhnen")}<h1 class="headline">Neue Pflanze</h1><p class="lede">Finde eine, die zu deinem Standort passt, oder lass dir nach dem Kauf Eingewöhnen, Umtopfen und Erde erklären.</p></header>`;
  if (!S.sample) return h + `<section class="panel"><p>Für Vorschläge und Anleitungen braucht die App den KI-Zugang. Richte ihn im Profil (oben rechts) unter «KI-Zugang» ein.</p><div class="btn-row"><a class="btn" href="https://feey.ch/collections/bestseller" target="_blank" rel="noopener noreferrer">Beliebte Pflanzen bei feey ↗</a></div></section>`;
  const opt = (arr, v) => arr.map(o => `<option${o === v ? " selected" : ""}>${esc(o)}</option>`).join("");
  h += `<section class="panel">
    <h2>Pflanze finden</h2>
    <div class="two">
      <div class="field"><label for="n-light">Licht am Standort</label><select id="n-light">${opt(LIGHT, f.light)}</select></div>
      <div class="field"><label for="n-effort">Pflegeaufwand</label><select id="n-effort">${opt(["Möglichst wenig", "Normal", "Darf aufwendig sein"], f.effort)}</select></div>
      <div class="field"><label for="n-size">Grösse</label><select id="n-size">${opt(["Klein (Regal, Fensterbank)", "Mittel (Tisch, Kommode)", "Gross (am Boden)"], f.size)}</select></div>
      <div class="field"><label for="n-room">Raum</label><input id="n-room" list="n-rooms" maxlength="60" value="${esc(f.room)}" autocomplete="off"><datalist id="n-rooms">${roomList().map(r => `<option value="${esc(r)}"></option>`).join("")}</datalist></div>
    </div>
    <div class="field"><label for="n-wish">Wünsche</label><input id="n-wish" maxlength="160" value="${esc(f.wish)}" placeholder="z. B. hängend, grosse Blätter, blühend" autocomplete="off"></div>
    <label class="inline"><input type="checkbox" id="n-pets"${f.pets ? " checked" : ""}> Ungiftig für Katzen und Hunde</label>
    <button class="btn primary block" data-find${f.busy ? " disabled" : ""}>${f.result ? "Neue Vorschläge holen" : "Vorschläge holen"}</button>
    <div id="n-out" aria-live="polite">${finderHtml(f)}</div>
  </section>
  <section class="panel">
    <h2>Schon gekauft?</h2>
    ${canScan() ? `<p class="muted small">Fotografiere die neue Pflanze. Claude bestimmt die Art, schlägt Pflege und den besten Standort vor und erklärt die ersten Wochen, das Umtopfen und die Erde.</p>
    <div class="btn-row"><button class="btn primary" data-scan-new>${CAM_ICON}Foto machen und bestimmen</button></div>
    <p class="muted small" style="margin-top:6px">Oder gib den Namen ein:</p>` : `<p class="muted small">Gib den Namen ein. Claude erklärt die ersten Wochen, das Umtopfen und welche Erde passt.</p>`}
    <div class="field"><label for="n-have">Name der Pflanze</label><input id="n-have" maxlength="60" value="${esc(f.have)}" placeholder="z. B. Calathea orbifolia" autocomplete="off"></div>
    <div class="btn-row"><button class="btn" data-have>Anleitung zeigen</button></div>
  </section>`;
  if (S.plants.length) h += section("Umtopfen und Erde", null, `<p class="muted sec-sub">Anleitung für eine Pflanze aus deiner Sammlung.</p>${plates("guide", [...S.plants].sort(byName), (p, inner) => `<button data-guide="${esc(p.id)}">${inner}</button>`)}`);
  return h;
}
function guidePrompt(x) {
  const se = season();
  return `Du bist erfahrene Gärtnerin. Erkläre für die Zimmerpflanze ${x.name}${x.species ? ` (${x.species})` : ""}${x.isNew ? ", die gerade neu gekauft wurde," : ""} was zu tun ist. Wohnung in der Schweiz, aktueller Monat: ${se.name}.${x.lastRepotted ? ` Zuletzt umgetopft: ${fmtDate(x.lastRepotted)}.` : ""}
Du darfst Produkte vom Schweizer Pflanzenshop feey empfehlen, aber nur aus dieser Liste:
${feeyList()}
Antworte nur mit JSON in dieser Form:
{"firstWeeks": ["Schritte für die ersten 2 bis 4 Wochen nach dem Kauf, höchstens 5"], "location": "idealer Standort, max. 120 Zeichen", "watering": "Giessen in einem Satz", "repotWhen": "wann umtopfen: Jahreszeit, Anzeichen, Abstand in Jahren, max. 160 Zeichen", "potSize": "welcher Topf: Grösse im Vergleich zum alten, Abzugsloch, Material, max. 140 Zeichen", "repotSteps": ["Anleitung zum Umtopfen, 4 bis 7 Schritte"], "soil": "welche Erde oder Mischung, mit Anteilen, max. 180 Zeichen", "soilWhy": "warum diese Erde, max. 120 Zeichen", "mistakes": ["häufige Fehler, höchstens 3"], "products": [{"id": "ID aus der feey-Liste", "why": "wofür, max. 80 Zeichen"}]}
products: höchstens 3. Schreibe Schweizer Hochdeutsch (ss statt ß), konkret und praktisch.`;
}
function normalizeGuide(o) {
  o = o && typeof o === "object" ? o : {};
  const list = (a, n) => (Array.isArray(a) ? a : []).map(x => str(x, 240)).filter(Boolean).slice(0, n);
  return { firstWeeks: list(o.firstWeeks, 5), location: str(o.location, 200), watering: str(o.watering, 200), repotWhen: str(o.repotWhen, 240), potSize: str(o.potSize, 220),
    repotSteps: list(o.repotSteps, 7), soil: str(o.soil, 260), soilWhy: str(o.soilWhy, 200), mistakes: list(o.mistakes, 3), products: normProducts(o.products), at: validYmd(o.at) ? o.at : today() };
}
function guideHtml(g) {
  const li = a => a.map(x => `<li>${esc(x)}</li>`).join("");
  return `<div class="guide">
    ${g.firstWeeks.length || g.location ? `<section class="ai"><h3>Die ersten Wochen</h3>${g.firstWeeks.length ? `<ol>${li(g.firstWeeks)}</ol>` : ""}${g.location ? `<p><strong>Standort:</strong> ${esc(g.location)}</p>` : ""}${g.watering ? `<p><strong>Giessen:</strong> ${esc(g.watering)}</p>` : ""}</section>` : ""}
    <section class="ai"><h3>Umtopfen</h3>${g.repotWhen ? `<p><strong>Wann:</strong> ${esc(g.repotWhen)}</p>` : ""}${g.potSize ? `<p><strong>Topf:</strong> ${esc(g.potSize)}</p>` : ""}${g.repotSteps.length ? `<ol>${li(g.repotSteps)}</ol>` : ""}</section>
    ${g.soil ? `<section class="ai"><h3>Erde</h3><p>${esc(g.soil)}</p>${g.soilWhy ? `<p class="muted small">${esc(g.soilWhy)}</p>` : ""}</section>` : ""}
    ${g.mistakes.length ? `<section class="ai"><h3>Häufige Fehler</h3><ul>${li(g.mistakes)}</ul></section>` : ""}
    ${g.products.length ? `<section class="ai">${productsHtml(g.products)}</section>` : ""}
  </div>`;
}
function sheetGuide(s) {
  const p = s.id ? getP(s.id) : null;
  const name = p ? nm(p) : s.name;
  const g = s.result || (p && p.guide && typeof p.guide === "object" ? normalizeGuide(p.guide) : null);
  let body = "";
  if (s.busy) body = `<p class="status" role="status">Claude stellt die Anleitung zusammen. Das dauert meist 10 bis 30 Sekunden …</p>`;
  else if (s.error) body = `<p class="err">${esc(s.error)}</p><div class="btn-row"><button class="btn" data-act="guide-run">Nochmals versuchen</button></div>`;
  if (g && !s.busy) body += guideHtml(g) + (p ? `<p class="muted small">Erstellt am ${fmtDate(g.at)}.</p>` : "");
  const btns = [];
  if (!p) btns.push(`<a class="btn" href="${feeySearch(name)}" target="_blank" rel="noopener noreferrer">Bei feey suchen ↗</a>`);
  if (!p && S.canWrite && !s.busy) btns.push(`<button class="btn primary" data-act="guide-adopt">Zur Sammlung hinzufügen</button>`);
  if (p && g && !s.busy) btns.push(`<button class="btn" data-act="guide-run">Neu erstellen</button>`);
  if (p) btns.push(`<button class="btn ghost" data-act="back">Zur Pflanze</button>`);
  return { title: `Anleitung: ${name}`, body: body + (btns.length ? `<div class="btn-row">${btns.join("")}</div>` : "") };
}
async function runGuide() {
  const s = S.sheet;
  if (!s || s.mode !== "guide" || !S.sample) return;
  s.busy = true; s.error = ""; renderSheet();
  const p = s.id ? getP(s.id) : null;
  try {
    const x = p ? { name: nm(p), species: str(p.species, 80), lastRepotted: s.isNew ? "" : p.lastRepotted, isNew: !!s.isNew } : { name: s.name, species: s.species || "", isNew: true };
    const o = await S.sample.json(guidePrompt(x), { modelTier: "default", feature: "guide" });
    if (S.sheet !== s) return;
    s.result = normalizeGuide(o);
    if (p && S.canWrite) writePlant(p.id, () => ({ guide: s.result })).catch(() => {});
  } catch (e) { if (S.sheet !== s) return; s.error = aiErr(e); }
  s.busy = false;
  if (S.sheet === s) renderSheet();
}
function openGuide(data) {
  openSheet("guide", data);
  const p = data.id ? getP(data.id) : null;
  if (!(p && p.guide && typeof p.guide === "object")) runGuide();
}
function planRange() {
  if (!S.plan) S.plan = { from: today(), to: addDays(today(), 6) };
  let { from, to } = S.plan;
  if (!validYmd(from)) from = today();
  if (!validYmd(to) || to < from) to = from;
  if (diffDays(from, to) > 41) to = addDays(from, 41);
  return { from, to };
}
function planDays() {
  const { from, to } = planRange();
  const map = new Map();
  for (let d = from; d <= to; d = addDays(d, 1)) map.set(d, []);
  S.plants.forEach(p => occurrences(p, from, to).forEach(d => { if (map.has(d)) map.get(d).push(p); }));
  map.forEach(ps => ps.sort((a, b) => (str(a.room, 60)).localeCompare(str(b.room, 60), "de") || byName(a, b)));
  return map;
}
function planText() {
  const { from, to } = planRange();
  const map = planDays();
  const lines = [`Giessplan ${fmtDate(from)} bis ${fmtDate(to)}`, ""];
  map.forEach((ps, d) => {
    if (!ps.length) return;
    lines.push(`${dateFmt(d, { weekday: "long", day: "numeric", month: "numeric" })}:`);
    ps.forEach(p => lines.push(`• ${nm(p)}${p.room ? ` (${str(p.room, 60)})` : ""}, ${String(p.amount || "Mittel").toLowerCase()}`));
    lines.push("");
  });
  const notes = S.plants.filter(p => p.careNote).sort(byName);
  if (notes.length) { lines.push("Hinweise:"); notes.forEach(p => lines.push(`• ${nm(p)}: ${str(p.careNote, 300)}`)); }
  return lines.join("\n").trim();
}
function renderPlan() {
  const head = kicker("Für die Vertretung");
  let h = `<header>${head}<h1 class="headline">Ferienplan</h1><p class="lede">Wähl den Zeitraum und schick deiner Vertretung, was an welchem Tag zu giessen ist.</p></header>`;
  if (!S.plants.length) return h + emptyState();
  const { from, to } = planRange();
  const map = planDays();
  const total = [...map.values()].reduce((s, ps) => s + ps.length, 0);
  h += `<div class="panel">
    <div class="two">
      <div class="field"><label for="plan-from">Von</label><input id="plan-from" type="date" value="${from}"></div>
      <div class="field"><label for="plan-to">Bis</label><input id="plan-to" type="date" min="${from}" value="${to}"></div>
    </div>
    <p class="muted small">${plural(total, "Giessgang", "Giessgänge")} in ${plural(diffDays(from, to) + 1, "Tag", "Tagen")}. Höchstens 6 Wochen.</p>
    <div class="btn-row grow">${navigator.share ? `<button class="btn primary" data-share-plan>Plan teilen</button>` : ""}<button class="btn${navigator.share ? "" : " primary"}" data-copy-plan>Text kopieren</button></div>
    <textarea id="plan-text" class="plan-text" readonly hidden aria-label="Plan als Text"></textarea>
  </div>`;
  let days = "";
  map.forEach((ps, d) => {
    if (!ps.length) return;
    days += `<section class="plan-day"><h2>${esc(dateFmt(d, { weekday: "long", day: "numeric", month: "long" }))}</h2><ul class="task-list surface">${ps.map(p => taskItem(p, { meta: x => esc([str(x.room, 60), inWater(x) ? "Wasser wechseln" : amountText(x)].filter(Boolean).join(" · ")) })).join("")}</ul></section>`;
  });
  if (!days) return h + `<section class="calm"><p>In diesem Zeitraum ist nichts zu giessen.</p></section>`;
  const inPlan = new Set([...map.values()].flat().map(p => p.id));
  const notes = S.plants.filter(p => p.careNote && inPlan.has(p.id)).sort(byName);
  return h + days + (notes.length ? section("Hinweise zu den Pflanzen", null, `<dl class="notes surface">${notes.map(p => `<div><dt>${esc(nm(p))}</dt><dd>${esc(str(p.careNote, 300))}</dd></div>`).join("")}</dl>`) : "");
}
function renderHistory() {
  const head = kicker("Wer was wann gemacht hat");
  const all = [];
  S.plants.forEach(p => logOf(p).forEach(e => all.push({ e, p })));
  all.sort((a, b) => String(b.e.t).localeCompare(String(a.e.t)));
  let h = `<header>${head}<h1 class="headline">Verlauf</h1></header>`;
  if (!all.length) return h + `<section class="panel"><p>Sobald du giesst, düngst oder einen Check-in machst, erscheint es hier, mit Uhrzeit.</p></section>`;
  const cut = addDays(today(), -30);
  const recent = all.filter(x => validYmd(x.e.d) && x.e.d >= cut);
  const waters = recent.filter(x => x.e.type === "water");
  const timed = waters.filter(x => typeof x.e.late === "number");
  const onTime = timed.length >= 3 ? Math.round(100 * timed.filter(x => x.e.late <= 1).length / timed.length) + " %" : "–";
  const checks = recent.filter(x => x.e.type === "check" || x.e.type === "doctor").length;
  const people = {};
  waters.forEach(x => { const k = typeof x.e.by === "string" ? x.e.by : "?"; people[k] = (people[k] || 0) + 1; });
  h += `<section class="stats" aria-label="Letzte 30 Tage">
    <div class="stat"><b>${waters.length}</b><span>gegossen</span></div>
    <div class="stat"><b>${onTime}</b><span>pünktlich</span></div>
    <div class="stat"><b>${checks}</b><span>Check-ins</span></div>
  </section>`;
  const ppl = Object.entries(people).sort((a, b) => b[1] - a[1]);
  if (ppl.length > 1) h += `<div class="people">${ppl.map(([id, c]) => `<span class="chip c-water">${esc(id === "?" ? "Unbekannt" : who(id))}: ${c}×</span>`).join("")}</div>`;
  h += `<p class="muted small under-stats">Letzte 30 Tage. Pünktlich heisst höchstens einen Tag zu spät.</p>`;
  const byDay = new Map();
  all.slice(0, S.histMax).forEach(x => { const k = validYmd(x.e.d) ? x.e.d : "?"; if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(x); });
  const item = ({ e, p }) => {
    const hl = PHOTO_TYPES.includes(e.type) && e.health ? `Zustand ${HEALTH[clampInt(e.health, 1, 5, 3)].toLowerCase()}` : "";
    const extra = e.type === "skip" && e.days ? `um ${plural(clampInt(e.days, 1, 14, 1), "Tag", "Tage")}` : "";
    return `<li class="ev" data-open="${esc(p.id)}" tabindex="0"><span class="ev-ic e-${EV_IC[e.type] || "photo"}" aria-hidden="true">${IC[EV_IC[e.type]] || IC.photo}</span><div class="task-main"><span class="task-name">${esc(nm(p))}</span><span class="task-meta">${esc([EV[e.type] || "Eintrag", extra, hl, TREND[e.trend]].filter(Boolean).join(" · "))}</span>${e.note ? `<span class="ev-note">${esc(str(e.note, 300))}</span>` : ""}</div><span class="ev-who">${esc(timeOf(e.t))}<br>${esc(who(e.by))}</span></li>`;
  };
  /* Drei und mehr gleiche Handgriffe derselben Person an einem Tag zusammenfassen */
  const dayRows = (d, xs) => {
    const groups = new Map();
    xs.forEach(x => { const k = EV_DONE[x.e.type] && !x.e.note ? `${x.e.type}|${x.e.by}` : x.e.t + x.p.id; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(x); });
    return [...groups].map(([k, g]) => {
      if (g.length < 3) return g.map(item).join("");
      const e = g[0].e, key = `h-${d}-${k}`;
      return `<li><details class="ev-group" data-group="${esc(key)}"${S.open.has(key) ? " open" : ""}><summary class="ev"><span class="ev-ic e-${EV_IC[e.type]}" aria-hidden="true">${IC[EV_IC[e.type]]}</span><div class="task-main"><span class="task-name">${g.length} Pflanzen ${EV_DONE[e.type]}</span><span class="task-meta names">${esc(g.map(x => nm(x.p)).join(", "))}</span></div><span class="ev-who">${esc(timeOf(e.t))}<br>${esc(who(e.by))}</span></summary><ul class="ev-list">${g.map(item).join("")}</ul></details></li>`;
    }).join("");
  };
  return h + [...byDay].map(([d, xs]) => section(dayLabel(d), null, `<ul class="ev-list surface">${dayRows(d, xs)}</ul>`)).join("") + (all.length > S.histMax ? `<button class="btn block" data-hist-more>Ältere Einträge zeigen</button>` : "");
}

/* ---------- Profil: Erinnerungen, Pflege, Haushalt, KI-Zugang und Kosten, Konto, Sicherung ---------- */
/* Aufklappbare Gruppe im Profil: zugeklappt zeigt sie den Stand in einer Zeile */
function group(id, title, status, body) {
  return `<details class="group" id="${id}" data-group="p-${id}"${S.open.has("p-" + id) ? " open" : ""}><summary><h2>${esc(title)}</h2><span class="group-status">${esc(status)}</span></summary><div class="group-body">${body}</div></details>`;
}
const FEATURE_LABEL = { sketch: "Skizzen", doctor: "Pflanzendoktor", photocheck: "Foto-Checks", compare: "Fotovergleiche", scan: "Foto-Erkennung", profile: "Pflegevorschläge", finder: "Pflanzenfinder", guide: "Anleitungen", other: "Anderes" };
const usd = v => (v > 0 && v < 0.01 ? "unter $0.01" : `$${v.toFixed(2)}`);
const mb = b => (b < 1e6 ? `${Math.max(1, Math.round(b / 1e3))} KB` : `${(b / 1e6).toFixed(b < 1e7 ? 1 : 0)} MB`);
function monthName(ym) { return validYmd(ym + "-01") ? dateFmt(ym + "-01", { month: "long" }) : ""; }

function renderProfile() {
  const me = window.PP.me;
  if (!me) return `<header>${kicker("Profil")}<h1 class="headline">Profil</h1></header><section class="panel"><p>Du bist nicht angemeldet.</p></section>`;
  if (!S.push.checked) pushCheck();
  if (S.usage === null && !S.usageBusy) loadUsage();
  const A = S.acct;
  return `<header>${kicker("Profil")}<h1 class="headline">Hallo ${esc(me.user.name)}</h1><p class="lede">Haushalt «${esc(me.household.name)}» mit ${plural(S.plants.length, "Pflanze", "Pflanzen")}.</p></header>
    ${A.err ? `<p class="banner err-banner" role="alert">${esc(A.err)}</p>` : ""}
    <div class="groups surface">${remindersPanel()}${carePanel()}${householdPanel()}${aiPanel()}${accountPanel()}${dataPanel()}</div>`;
}
function remindersPanel() {
  const P = window.PP.push, st = S.push, busy = k => (st.busy === k ? " disabled" : "");
  let body;
  if (!P.supported()) {
    body = P.ios() && !P.standalone()
      ? `<p>Auf dem iPhone kommen Erinnerungen nur, wenn die App auf dem Home-Bildschirm liegt (ab iOS 16.4). In Safari «Teilen» antippen, dann «Zum Home-Bildschirm». Öffne die App danach von dort und schalte die Erinnerungen hier ein.</p>`
      : `<p class="muted">Dieser Browser kann keine Benachrichtigungen empfangen.${P.ios() ? " Aktualisiere iOS auf Version 16.4 oder neuer." : ""}</p>`;
  } else if (P.permission() === "denied") {
    body = `<p>Benachrichtigungen sind für diese App blockiert. Erlaube sie in den Einstellungen des Geräts${P.ios() ? " (Einstellungen → Mitteilungen → Pflanzen)" : " (bei den Website-Einstellungen im Browser)"} und lade die App neu.</p>`;
  } else if (!st.checked) {
    body = `<p class="muted">Wird geprüft …</p>`;
  } else if (st.on) {
    body = `<p><span class="chip c-ok">Eingeschaltet</span> auf diesem Gerät.</p>
      <p class="muted">Jeden Morgen zwischen 7 und 8 Uhr (im Sommer zwischen 8 und 9 Uhr) kommt eine Nachricht, wenn etwas zu giessen, düngen oder umtopfen ist. An freien Tagen kommt nichts.</p>
      <div class="btn-row"><button class="btn sm" data-acct="push-test"${busy("push-test")}>${st.busy === "push-test" ? "Wird gesendet …" : "Probe-Nachricht senden"}</button><button class="btn ghost sm" data-acct="push-off"${busy("push-off")}>Ausschalten</button></div>`;
  } else {
    body = `<p class="muted">Eine Nachricht am Morgen, zum Beispiel «3 Pflanzen giessen: Monstera, Ficus, Calathea». Jede Person schaltet das auf ihrem eigenen Gerät ein.</p>
      <div class="btn-row"><button class="btn primary sm" data-acct="push-on"${busy("push-on")}>${st.busy === "push-on" ? "Einen Moment …" : "Erinnerungen einschalten"}</button></div>`;
  }
  return group("erinnerungen", "Erinnerungen", !P.supported() ? "Nicht verfügbar" : P.permission() === "denied" ? "Blockiert" : !st.checked ? "" : st.on ? "Ein" : "Aus", `${body}${st.err ? `<p class="err" role="alert">${esc(st.err)}</p>` : ""}`);
}
function carePanel() {
  const on = S.settings.seasonal !== false;
  const cur = clampInt(S.settings.photoCheckDays, 0, 90, 14);
  const W = S.canWrite;
  return group("pflege", "Pflegeplan", on ? "Passt sich der Jahreszeit an" : "Ohne Jahreszeit", `
    <div><h3>An die Jahreszeit anpassen</h3>
      <p class="muted">Im Winter bleibt die Erde länger feucht. Die App verlängert die Giessintervalle dann um bis zu einen Drittel und pausiert das Düngen von November bis Februar. Im Frühling werden die Abstände wieder kürzer. Ein Intervall gilt immer für den Monat, in dem du es festgelegt hast.</p>
      <div class="pills" role="group" aria-label="Jahreszeit berücksichtigen"><button class="pill" data-acct="seasonal-on" aria-pressed="${on}"${W ? "" : " disabled"}>Ein</button><button class="pill" data-acct="seasonal-off" aria-pressed="${!on}"${W ? "" : " disabled"}>Aus</button></div></div>
    <div><h3>Lernt aus eurem Giessen</h3><p class="muted">Giesst ihr bei einer Pflanze regelmässig früher oder später als geplant, oder ist die Erde oft noch feucht, schlägt die App bei der Pflanze ein passenderes Intervall vor.</p></div>
    ${canPhotoCheck() ? `<div><h3>Foto-Check durch den Pflanzendoktor</h3><p class="muted">So oft fragt die App pro Pflanze nach einem Zustandsfoto. Schwache Pflanzen doppelt so oft.</p><div class="pills pills-wrap" role="group" aria-label="Foto-Check Häufigkeit">${[7, 14, 30, 0].map(v => `<button class="pill" data-photo-every="${v}" aria-pressed="${cur === v}">${v ? `alle ${v} Tage` : "aus"}</button>`).join("")}</div></div>` : ""}
  `);
}
function householdPanel() {
  const me = window.PP.me, hh = me.household, A = S.acct, busy = k => (A.busy === k ? " disabled" : "");
  const solo = hh.members.length <= 1;
  const inviteUrl = A.invite ? `${location.origin}/#einladung=${A.invite.code}` : "";
  return group("haushalt", "Haushalt", `${hh.name}, ${plural(hh.members.length, "Person", "Personen")}`, `
    ${A.nameEdit ? `<div class="field"><label for="hh-name">Name des Haushalts</label><input id="hh-name" data-keepval maxlength="60" value="${esc(hh.name)}"></div>
      <div class="btn-row"><button class="btn primary sm" data-acct="hh-name-save"${busy("hh-name-save")}>Speichern</button><button class="btn ghost sm" data-acct="hh-name-cancel">Abbrechen</button></div>`
    : `<p class="hh-name"><b>${esc(hh.name)}</b> <button class="btn ghost sm" data-acct="hh-name-edit">Umbenennen</button></p>`}
    <ul class="members">${hh.members.map(m => `<li><span class="avatar" aria-hidden="true">${esc((m.name || "?").slice(0, 1).toUpperCase())}</span>${esc(m.name)}${m.me ? ` <span class="muted small">du</span>` : ""}</li>`).join("")}</ul>
    <p class="muted">${solo ? "Lade die Person ein, mit der du die Pflanzen teilst. Ihr seht und pflegt dann dieselben Pflanzen, jede Person mit ihrem eigenen Konto und Gerät." : "Alle hier sehen und pflegen dieselben Pflanzen. Im Verlauf steht, wer was gemacht hat."}</p>
    ${A.invite ? `<div class="invite"><p>Einladungscode <b class="code">${esc(A.invite.code)}</b>, gültig ${A.invite.days} Tage.</p>
        <input id="inv-url" readonly value="${esc(inviteUrl)}" aria-label="Einladungslink">
        <div class="btn-row"><button class="btn primary sm" data-acct="inv-share">Link teilen</button><button class="btn sm" data-acct="inv-copy">Link kopieren</button></div></div>`
      : `<div class="btn-row"><button class="btn" data-acct="invite"${busy("invite")}>Person einladen</button></div>`}
    <details class="more"><summary>Einem anderen Haushalt beitreten</summary>
      <p class="muted small">${solo ? "Deine Pflanzen nimmst du mit in den neuen Haushalt." : "Deine Pflanzen bleiben bei den anderen in diesem Haushalt."}</p>
      <div class="field"><label for="join-code">Einladungscode</label><input id="join-code" data-keepval autocapitalize="characters" spellcheck="false" maxlength="12"></div>
      <div class="btn-row"><button class="btn sm" data-acct="join"${busy("join")}>Beitreten</button></div>
    </details>
    ${solo ? "" : `<div class="btn-row"><button class="btn danger sm" data-acct="leave"${busy("leave")}>${A.leave ? "Ja, Haushalt verlassen" : "Haushalt verlassen"}</button></div>${A.leave ? `<p class="muted small">Du startest dann mit einem leeren Haushalt. Die Pflanzen bleiben hier bei den anderen.</p>` : ""}`}
  `);
}
function costHtml() {
  const u = S.usage;
  if (!u) return S.usageBusy ? `<p class="muted small">Kosten werden geladen …</p>` : "";
  if (u.error) return `<p class="muted small">Die Kosten lassen sich gerade nicht laden.</p>`;
  const c = u.current, prev = u.previous;
  const feats = Object.entries(c.features || {}).filter(([, x]) => x.req).sort((a, b) => b[1].usd - a[1].usd);
  const max = Math.max(0.000001, ...feats.map(([, x]) => x.usd));
  return `<div class="cost"><h3>KI-Kosten im ${esc(monthName(u.month))}</h3>
    <p class="cost-total"><b>${c.req ? usd(c.usd) : "$0.00"}</b><span class="muted">${plural(c.req, "Anfrage", "Anfragen")}${prev.req ? ` · ${esc(monthName(u.prevMonth))}: ${usd(prev.usd)}` : ""}</span></p>
    ${feats.length ? `<ul class="cost-list">${feats.map(([k, x]) => `<li><span>${esc(FEATURE_LABEL[k] || k)} <span class="muted small">${x.req}×</span></span><span class="cost-bar" aria-hidden="true"><i style="width:${Math.max(3, Math.round(100 * x.usd / max))}%"></i></span><b>${usd(x.usd)}</b></li>`).join("")}</ul>` : ""}
    <p class="muted small">Geschätzt aus den Tokens zum Listenpreis von Anthropic, für den ganzen Haushalt. Die genaue Abrechnung steht auf <a href="https://console.anthropic.com/settings/billing" target="_blank" rel="noopener noreferrer">console.anthropic.com</a>.</p></div>`;
}
function aiPanel() {
  const ai = window.PP.me.household.ai, A = S.acct, busy = k => (A.busy === k ? " disabled" : "");
  const keyForm = `<div class="field"><label for="key-in">Anthropic-API-Schlüssel</label><input id="key-in" data-keepval type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…"></div>
    <div class="btn-row"><button class="btn primary sm" data-acct="key-save"${busy("key-save")}>${A.busy === "key-save" ? "Wird geprüft …" : "Speichern"}</button>${ai ? `<button class="btn ghost sm" data-acct="key-cancel">Abbrechen</button>` : ""}</div>`;
  return group("ki", "KI-Zugang und Kosten", ai ? (S.usage && !S.usage.error ? `${usd(S.usage.current.usd)} im ${monthName(S.usage.month)}` : "Verbunden") : "Nicht eingerichtet", `
    ${ai && !A.keyEdit ? `<p><span class="chip c-ok">Verbunden</span> Schlüssel <code>${esc(ai.hint)}</code>${ai.by ? `, hinterlegt von ${esc(ai.by)}` : ""}.</p>
      <p class="muted">Skizzen, Pflanzendoktor, Foto-Erkennung und Pflanzenfinder laufen über dieses Anthropic-Konto. Die Kosten gehen dorthin, für alle im Haushalt.</p>
      <div class="btn-row"><button class="btn sm" data-acct="key-edit">Schlüssel ersetzen</button><button class="btn danger sm" data-acct="key-remove"${busy("key-remove")}>Entfernen</button></div>`
    : `<p class="muted">Jeder Haushalt bezahlt seine KI-Anfragen selbst. Erstelle auf <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener noreferrer">console.anthropic.com</a> einen API-Schlüssel, lade etwas Guthaben auf und trag den Schlüssel hier ein. Er wird verschlüsselt gespeichert und ist danach für niemanden mehr lesbar, auch nicht für dich.</p>${keyForm}`}
    ${costHtml()}
  `);
}
function accountPanel() {
  const me = window.PP.me, A = S.acct, busy = k => (A.busy === k ? " disabled" : "");
  return group("konto", "Konto", me.user.login, `
    <p>Angemeldet als <b>${esc(me.user.name)}</b> <span class="muted">(${esc(me.user.login)})</span></p>
    ${A.pwEdit ? `<div class="field"><label for="pw-old">Bisheriges Passwort</label><input id="pw-old" data-keepval type="password" autocomplete="current-password"></div>
      <div class="field"><label for="pw-new">Neues Passwort</label><input id="pw-new" data-keepval type="password" autocomplete="new-password" minlength="8"></div>
      <div class="btn-row"><button class="btn primary sm" data-acct="pw-save"${busy("pw-save")}>Passwort ändern</button><button class="btn ghost sm" data-acct="pw-cancel">Abbrechen</button></div>`
    : `<div class="btn-row"><button class="btn sm" data-acct="pw-edit">Passwort ändern</button><button class="btn sm" data-acct="logout">Abmelden</button></div>`}
  `);
}
function dataPanel() {
  const A = S.acct, busy = k => (A.busy === k ? " disabled" : "");
  const legacyN = window.PP.legacy.done ? 0 : window.PP.legacy.count;
  const ph = S.usage && !S.usage.error ? S.usage.photos : null;
  const standalone = window.PP.push.standalone();
  return group("daten", "Daten", "Sicherung und Import", `
    <div><h3>Sicherung</h3><p class="muted">Die Pflanzen sind auf dem Server gespeichert und auf allen Geräten im Haushalt gleich. Eine Sicherung als Datei schadet trotzdem nicht. Beim Einlesen bleiben Pflanzen, die es schon gibt, unverändert.</p>
      <div class="btn-row" style="margin-top:10px"><button class="btn" data-export>Sicherung herunterladen</button><input id="imp-file" class="vh" type="file" accept="application/json,.json"><label class="btn" for="imp-file">Sicherung einlesen</label>${legacyN ? `<button class="btn" data-acct="legacy"${busy("legacy")}>${legacyN === 1 ? "1 Pflanze" : legacyN + " Pflanzen"} aus diesem Browser übernehmen</button>` : ""}</div></div>
    ${ph && ph.count ? `<div><h3>Fotos</h3><p class="muted">${plural(ph.count, "Foto", "Fotos")} gespeichert, etwa ${mb(ph.bytes * 4 / 3)}.${ph.bytes * 4 / 3 > 150e6 ? " Der Gratis-Speicher wird langsam knapp. Lösche alte Fotos im Foto-Zeitstrahl einer Pflanze." : ""}</p></div>` : ""}
    ${standalone ? "" : `<div><h3>Auf den Homescreen</h3><p class="muted">iPhone: In Safari auf «Teilen» tippen, dann «Zum Home-Bildschirm». Android: Im Chrome-Menü «App installieren» wählen.</p></div>`}
  `);
}
async function pushCheck() {
  const st = S.push, P = window.PP.push;
  st.checked = true;
  try { const sub = await P.current(); st.on = !!sub && P.permission() === "granted"; }
  catch { st.on = false; }
  if (view() === "profil") render();
}
async function loadUsage() {
  S.usageBusy = true;
  try { S.usage = await window.PP.account.usage(); }
  catch { S.usage = { error: true }; }
  S.usageBusy = false;
  if (view() === "profil") render();
}
const PUSH_ERR = {
  push_unsupported: "Dieser Browser kann keine Benachrichtigungen empfangen.",
  push_denied: "Benachrichtigungen sind blockiert. Erlaube sie in den Einstellungen des Geräts.",
  push_dismissed: "Ohne deine Erlaubnis kann die App keine Erinnerungen schicken.",
  not_subscribed: "Dieses Gerät ist nicht angemeldet. Schalte die Erinnerungen aus und wieder ein.",
  push_failed: "Die Nachricht konnte nicht zugestellt werden. Schalte die Erinnerungen aus und wieder ein."
};
async function pushAction(act) {
  const st = S.push, P = window.PP.push;
  if (st.busy) return;
  st.busy = act; st.err = "";
  // enable() zuerst aufrufen, noch im selben Tipp: Safari fragt nur dann nach der Erlaubnis.
  const job = act === "push-on" ? P.enable() : act === "push-off" ? P.disable() : P.test();
  render();
  try {
    await job;
    if (act === "push-on") { st.on = true; toast("Erinnerungen eingeschaltet"); }
    if (act === "push-off") { st.on = false; toast("Erinnerungen ausgeschaltet"); }
    if (act === "push-test") toast("Probe-Nachricht gesendet");
  } catch (e) {
    st.err = PUSH_ERR[e && e.code] || (e && e.name === "NotAllowedError" ? PUSH_ERR.push_denied : window.PP.errText(e));
  }
  st.busy = "";
  render();
}
async function acctAction(act, btn) {
  const A = S.acct, P = window.PP, acc = P.account;
  const val = id => { const el = $("#" + id); return el ? el.value.trim() : ""; };
  /* Die Meldung steht oben auf der Seite, also dorthin scrollen */
  const fail = msg => { A.err = msg; render(); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const run = async (fn, okMsg) => {
    A.busy = act; A.err = ""; render();
    try { const r = await fn(); A.busy = ""; if (okMsg) toast(typeof okMsg === "function" ? okMsg(r) : okMsg); render(); return r; }
    catch (e) { A.busy = ""; fail(keyErr(e) || P.errText(e)); return undefined; }
  };
  if (act !== "leave") A.leave = false;
  if (act === "push-on" || act === "push-off" || act === "push-test") return pushAction(act);
  if (act === "seasonal-on" || act === "seasonal-off") {
    const on = act === "seasonal-on";
    if ((S.settings.seasonal !== false) === on) return;
    return saveSetting({ seasonal: on }, on ? "Giessplan passt sich der Jahreszeit an" : "Giessplan ohne Jahreszeit");
  }
  switch (act) {
    case "hh-name-edit": A.nameEdit = true; render(); { const el = $("#hh-name"); if (el) el.focus(); } return;
    case "hh-name-cancel": A.nameEdit = false; render(); return;
    case "hh-name-save": { const v = val("hh-name"); if (!v) return; A.nameEdit = false; return run(() => acc.renameHousehold(v), "Haushalt umbenannt"); }
    case "invite": { const r = await run(() => acc.invite()); if (r) { A.invite = r; render(); } return; }
    case "inv-copy": {
      const el = $("#inv-url");
      try { await navigator.clipboard.writeText(el.value); toast("Link kopiert"); } catch { el.select(); toast("Link markiert. Jetzt kopieren."); }
      return;
    }
    case "inv-share": {
      const url = $("#inv-url").value;
      const text = `Komm in unseren Pflanzen-Haushalt «${P.me.household.name}». Öffne den Link und erstelle ein Konto (Code ${A.invite.code}):`;
      if (navigator.share) { try { await navigator.share({ title: "Pflanzenpflege", text, url }); } catch { /* abgebrochen */ } }
      else { try { await navigator.clipboard.writeText(text + " " + url); toast("Einladung kopiert"); } catch { toast("Teilen geht hier nicht. Kopiere den Link."); } }
      return;
    }
    case "join": {
      const code = val("join-code");
      if (!code) { const el = $("#join-code"); if (el) el.focus(); return; }
      const r = await run(() => acc.join(code));
      if (r) { toast(`Du bist jetzt im Haushalt «${r.household.name}»`); setTimeout(() => location.reload(), 900); }
      return;
    }
    case "leave": {
      if (!A.leave) { A.leave = true; render(); return; }
      A.leave = false;
      const r = await run(() => acc.leave());
      if (r) location.reload();
      return;
    }
    case "key-edit": A.keyEdit = true; render(); { const el = $("#key-in"); if (el) el.focus(); } return;
    case "key-cancel": A.keyEdit = false; render(); return;
    case "key-save": {
      const k = val("key-in");
      if (!k) { const el = $("#key-in"); if (el) el.focus(); return; }
      const ok = await run(() => acc.setKey(k).then(() => true));
      if (ok) { A.keyEdit = false; toast("KI-Zugang eingerichtet"); setTimeout(() => location.reload(), 700); }
      return;
    }
    case "key-remove": {
      const ok = await run(() => acc.removeKey().then(() => true));
      if (ok) { toast("Schlüssel entfernt"); setTimeout(() => location.reload(), 700); }
      return;
    }
    case "pw-edit": A.pwEdit = true; render(); { const el = $("#pw-old"); if (el) el.focus(); } return;
    case "pw-cancel": A.pwEdit = false; render(); return;
    case "pw-save": {
      const o = ($("#pw-old") || {}).value || "", n = ($("#pw-new") || {}).value || "";
      if (n.length < 8) { fail("Das neue Passwort braucht mindestens 8 Zeichen."); return; }
      const ok = await run(() => acc.password(o, n).then(() => true), "Passwort geändert");
      if (ok) { A.pwEdit = false; render(); }
      return;
    }
    case "logout": btn.disabled = true; return acc.logout();
    case "legacy":
      return run(() => P.migrateLegacy(), r => r.skipped ? `${plural(r.added, "Pflanze", "Pflanzen")} übernommen, ${r.skipped} waren schon da` : `${plural(r.added, "Pflanze", "Pflanzen")} übernommen`);
  }
}
function keyErr(e) {
  const c = e && e.code;
  if (c === "key_invalid") return "Das sieht nicht wie ein Anthropic-Schlüssel aus. Er beginnt mit «sk-ant-».";
  if (c === "key_rejected") return "Anthropic kennt diesen Schlüssel nicht. Prüfe, ob du ihn vollständig kopiert hast.";
  if (c === "wrong_login") return "Das bisherige Passwort stimmt nicht.";
  if (c === "last_member") return "Du bist allein in diesem Haushalt.";
  return "";
}
async function doExport(btn) {
  btn.disabled = true;
  try {
    const data = await window.PP.exportData();
    const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `pflanzenpflege-${today()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast("Sicherung heruntergeladen");
  } catch { toast("Die Sicherung hat nicht geklappt."); }
  btn.disabled = false;
}
async function doImport(file) {
  let obj;
  try { obj = JSON.parse(await file.text()); } catch { toast("Diese Datei ist keine gültige Sicherung."); return; }
  try {
    toast("Sicherung wird eingelesen …");
    const n = await window.PP.importData(obj);
    toast(`${plural(n, "Pflanze", "Pflanzen")} eingelesen`);
  } catch (e) { toast(e && e.code === "bad_file" ? "Diese Datei ist keine gültige Sicherung." : writeMsg(e)); }
}
function render() {
  const v = view();
  document.querySelectorAll("nav.bottom a").forEach(a => {
    if (a.getAttribute("href") === "#" + v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  const ae = document.activeElement;
  const fid = ae && app.contains(ae) && ae.id ? ae.id : null;
  let sel = null;
  try { if (fid && typeof ae.selectionStart === "number") sel = [ae.selectionStart, ae.selectionEnd]; } catch { sel = null; }
  let h = banner();
  if (!S.loaded) h += `<p class="muted">Pflanzen werden geladen …</p>`;
  else if (!S.dbMissing || v === "profil") h += ({ heute: renderToday, pflanzen: renderPlants, neu: renderNew, plan: renderPlan, verlauf: renderHistory, profil: renderProfile })[v]();
  const keep = {};
  app.querySelectorAll("[data-keep]").forEach(el => { keep[el.dataset.keep] = el.scrollLeft; });
  const vals = {};
  app.querySelectorAll("input[data-keepval]").forEach(el => { vals[el.id] = el.value; });
  app.innerHTML = h;
  app.querySelectorAll("input[data-keepval]").forEach(el => { if (vals[el.id]) el.value = vals[el.id]; });
  app.querySelectorAll("[data-keep]").forEach(el => { if (keep[el.dataset.keep] != null) el.scrollLeft = keep[el.dataset.keep]; });
  if (fid) {
    const el = document.getElementById(fid);
    if (el) { el.focus({ preventScroll: true }); if (sel) { try { el.setSelectionRange(sel[0], sel[1]); } catch { /* not a text field */ } } }
  }
  if (S.sheet && S.sheet.mode === "detail") renderSheet();
  fillMeters();
  needNames();
  updateBadge();
}
function needNames() {
  if (!S.user || typeof S.user.profiles !== "function") return;
  const ids = new Set();
  S.plants.forEach(p => logOf(p).forEach(e => { if (typeof e.by === "string" && e.by !== S.uid && !(e.by in S.names)) ids.add(e.by); }));
  if (!ids.size) return;
  const list = [...ids];
  list.forEach(id => { S.names[id] = ""; });
  Promise.resolve(S.user.profiles(list)).then(ps => {
    list.forEach(id => { S.names[id] = (ps && ps[id] && ps[id].name) || ""; });
    render();
  }).catch(() => {});
}

/* ---------- sheet ---------- */
const sheetEl = $("#sheet"), panel = $("#sheet-panel");
let opener = null;
/* Solange ein Dialog offen ist, sind Seite und Navigation für Tastatur und Screenreader gesperrt */
function outside(off) { app.inert = off; $("nav.bottom").inert = off; }
function openSheet(mode, data) {
  if (S.sheet && S.sheet.ctl) S.sheet.ctl.abort();
  const wasOpen = !!S.sheet;
  if (!wasOpen) { const ae = document.activeElement; opener = ae && app.contains(ae) ? { el: ae, id: ae.dataset.open } : null; }
  S.sheet = Object.assign({ mode }, data || {});
  sheetEl.hidden = false;
  panel.style.transform = "";
  outside(true);
  if (wasOpen) panel.style.animation = "none"; else panel.style.animation = "";
  document.body.classList.add("locked");
  document.documentElement.classList.add("locked");
  renderSheet();
  panel.scrollTop = 0;
  panel.focus({ preventScroll: true });
}
function closeSheet() {
  if (S.sheet && S.sheet.ctl) S.sheet.ctl.abort();
  S.sheet = null;
  sheetEl.hidden = true;
  panel.style.transform = "";
  outside(false);
  /* Fokus zurück auf das Element, das den Dialog geöffnet hat (die Ansicht kann neu gezeichnet sein) */
  const back = opener && (opener.el.isConnected ? opener.el : opener.id && app.querySelector(`[data-open="${CSS.escape(opener.id)}"]`));
  opener = null;
  if (back) back.focus({ preventScroll: true });
  document.body.classList.remove("locked");
  document.documentElement.classList.remove("locked");
}
function renderSheet() {
  const s = S.sheet;
  if (!s) return;
  const fn = { add: sheetAdd, detail: sheetDetail, form: sheetForm, bulk: sheetBulk, doctor: sheetDoctor, checkin: sheetCheckin, snooze: sheetSnooze, scan: sheetScan, photocheck: sheetPhotoCheck, guide: sheetGuide, cutting: sheetCutting, timeline: sheetTimeline }[s.mode];
  const r = fn(s);
  const top = panel.scrollTop, heroLeft = ($("#sheet-panel .hero") || {}).scrollLeft || 0;
  panel.innerHTML = `<div class="sheet-head"><span class="grab" aria-hidden="true"></span><h2 id="sheet-title">${esc(r.title)}</h2><button class="icon-btn" data-close aria-label="Schliessen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button></div><div class="sheet-body">${r.body}</div>`;
  if (s.mode === "detail" || s.mode === "timeline") panel.scrollTop = top;
  if (s.mode === "detail" && heroLeft) $("#sheet-panel .hero").scrollLeft = heroLeft;
  if (r.bind) r.bind();
  fillMeters();
}
function spark(hs) {
  const w = 280, h = 64, px = 8, py = 8, n = hs.length;
  const x = i => px + (n === 1 ? 0 : i * (w - 2 * px) / (n - 1));
  const y = v => py + (5 - v) * (h - 2 * py) / 4;
  const hv = e => clampInt(e.health, 1, 5, 3);
  const pts = hs.map((e, i) => `${x(i).toFixed(1)},${y(hv(e)).toFixed(1)}`).join(" ");
  const grid = [1, 3, 5].map(v => `<line x1="0" x2="${w}" y1="${y(v)}" y2="${y(v)}" class="sp-grid" vector-effect="non-scaling-stroke"/>`).join("");
  const last = hs[n - 1];
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" role="img" aria-label="Gesundheit der letzten ${n} Check-ins">${grid}<polyline points="${pts}" class="sp-line" vector-effect="non-scaling-stroke"/><circle cx="${x(n - 1)}" cy="${y(hv(last))}" r="4.5" class="sp-dot"/></svg>
    <p class="muted small">Skala 1 kritisch bis 5 prächtig · zuletzt ${fmtDate(last.d)}: ${HEALTH[hv(last)]}</p>`;
}
function logItem(e) {
  const type = EV[e.type] ? e.type : "x";
  const hl = PHOTO_TYPES.includes(e.type) && e.health ? ` · ${HEALTH[clampInt(e.health, 1, 5, 3)]}` : "";
  const extra = (e.type === "skip" && e.days ? ` um ${plural(clampInt(e.days, 1, 14, 1), "Tag", "Tage")}` : "") + (TREND[e.trend] ? ` · ${TREND[e.trend]}` : "");
  return `<li><span class="dot ${type}" aria-hidden="true"></span><div><strong>${esc(EV[e.type] || "Eintrag")}${extra}${hl}</strong> <span class="muted small">${fmtDate(e.d)}, ${esc(who(e.by))}</span>${e.note ? `<p class="small">${esc(str(e.note, 500))}</p>` : ""}</div></li>`;
}
function photosOf(p) {
  const out = [], seen = new Set();
  logOf(p).forEach(e => {
    [e.photoId].concat(Array.isArray(e.photoIds) ? e.photoIds : []).forEach(pid => {
      if (typeof pid === "string" && !seen.has(pid)) { seen.add(pid); out.push({ id: pid, d: validYmd(e.d) ? e.d : "", e }); }
    });
  });
  if (typeof p.photoId === "string" && !seen.has(p.photoId)) out.push({ id: p.photoId, d: str(p.createdAt, 10), e: null });
  return out;
}
function sheetDetail(s) {
  const p = getP(s.id);
  if (!p) return { title: "Pflanze", body: `<p class="muted">Wird geladen …</p>` };
  const d = dueIn(p), log = logOf(p), W = S.canWrite, m = moisture(p), wet = inWater(p);
  const hs = log.filter(e => PHOTO_TYPES.includes(e.type) && e.health).slice(0, 12).reverse();
  const fd = clampInt(p.fertilizeDays, 0, 365, 0);
  const photos = photosOf(p);
  const hint = W ? intervalHint(p) : null;
  const parent = p.parentId ? getP(p.parentId) : null;
  const kids = S.plants.filter(x => x.parentId === p.id).sort(byName);
  const quick = [];
  const q = (act, icon, label, on) => quick.push(`<button data-act="${act}"${on ? ` class="on"` : ""}>${icon}<span>${label}</span></button>`);
  if (W && wet) q("potted", IC.repot, "Eingetopft");
  if (W && !wet) q("fert", IC.fert, "Gedüngt", fertDue(p) !== null && fertDue(p) <= 0);
  if (canPhotoCheck()) q("photocheck", IC.photo, "Foto-Check", (photoDueIn(p) ?? 1) <= 0);
  if (S.sample) q("doctor", IC.doctor, "Doktor", !!p.health && p.health <= 2);
  if (W) q("checkin", IC.heart, "Check-in");
  const menu = [];
  const m2 = (act, icon, label, cls = "", dis = false) => menu.push(`<li><button data-act="${act}"${cls ? ` class="${cls}"` : ""}${dis ? " disabled" : ""}>${icon}<span>${label}</span></button></li>`);
  if (S.sample) m2("guide", IC.book, "Anleitung: Umtopfen und Erde");
  if (W && !wet) { m2("repot", IC.repot, "Heute umgetopft"); m2("cutting", IC.cutting, "Ableger erfassen"); }
  if (W) m2("edit", IC.pen, "Angaben bearbeiten");
  if (W && S.sample) { const busy = sketchJobs.has(p.id); m2("resketch", IC.sketch, busy ? "Skizze wird gezeichnet …" : cleanSketch(p.sketch) ? "Skizze neu zeichnen" : "Skizze zeichnen", "", busy); }
  if (W) m2("delete", IC.trash, s.confirmDel ? "Ja, endgültig löschen" : "Pflanze löschen", s.confirmDel ? "danger sure" : "danger");
  const meterText = wet ? (d <= 0 ? "Wasser wechseln" : `Wasser wechseln ${dueText(d)}`) : !validYmd(p.lastWatered) ? "Noch nie gegossen erfasst" : d <= 0 ? "Die Erde ist trocken" : `Noch etwa ${plural(d, "Tag", "Tage")} feucht`;
  const base = clampInt(p.intervalDays, 1, 90, 7), eff = interval(p);
  const seasonNote = !wet && eff !== base && S.settings.seasonal !== false ? ` (an den ${season().name} angepasst)` : "";
  const rn = SC.repotNext(p, today()), rd = repotDue(p);
  const repotText = wet ? "nach dem Bewurzeln" : rn === null ? "keine Erinnerung" : rd <= 0 ? "jetzt fällig" : `ab ${fmtDate(rn)}`;
  const lastRepot = validYmd(p.lastRepotted) ? `, zuletzt ${fmtDate(p.lastRepotted)}` : "";
  const fertText = fd ? `alle ${fd} Tage${validYmd(p.lastFertilized) ? `, zuletzt ${fmtDate(p.lastFertilized)}` : ""}${S.settings.seasonal !== false && SC.restMonth(today()) ? " (Winterpause bis Ende Februar)" : ""}` : "pausiert";
  const art = [p.photoId ? `<img class="hero-img" src="${esc(photoUrl(p.photoId))}" alt="Foto von ${esc(nm(p))}">` : "", cleanSketch(p.sketch) || !p.photoId ? thumb(p, "hero-img") : ""].filter(Boolean);
  const line = (label, value) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`;
  const body = `
    <div class="hero hscroll${art.length > 1 ? " two-up" : ""}" data-keep="hero">${art.join("")}</div>
    <div class="ident">
      ${p.species ? `<p class="sp">${esc(str(p.species, 80))}</p>` : ""}
      <p class="muted">${esc([str(p.room, 60) || "Kein Raum erfasst", p.health ? `Zustand ${HEALTH[clampInt(p.health, 1, 5, 3)].toLowerCase()}` : ""].filter(Boolean).join(" · "))}</p>
      ${wet || (validYmd(p.snoozeUntil) && p.snoozeUntil > today()) || (rd !== null && rd <= 0) ? `<div class="chips">${wet ? `<span class="chip c-water">Ableger im Wasser</span>` : ""}${validYmd(p.snoozeUntil) && p.snoozeUntil > today() ? `<span class="chip c-dry">Verschoben bis ${fmtDate(p.snoozeUntil)}</span>` : ""}${rd !== null && rd <= 0 ? `<span class="chip c-dry">Umtopfen fällig</span>` : ""}</div>` : ""}
      ${parent ? `<p class="small">Ableger von <button class="linkish" data-act="open-plant" data-id="${esc(parent.id)}">${esc(nm(parent))}</button></p>` : ""}
    </div>
    <section class="panel status">
      <div class="meter-row"><strong>${esc(meterText)}</strong><span class="muted">${d < 0 ? `<span class="late">${esc(dueText(d))}</span>` : d > 0 ? fmtDate(nextWater(p)) : "heute"}</span></div>
      <div class="meter-bar" data-m="${m.toFixed(3)}" data-id="${esc(p.id)}" role="img" aria-label="Substratfeuchte ${Math.round(m * 100)} Prozent"><i style="width:${((S.prevM[p.id] ?? 0) * 100).toFixed(1)}%"></i></div>
      ${W ? `<div class="btn-row grow"><button class="btn${d <= 0 ? " water" : ""}" data-act="water">${wet ? "Wasser gewechselt" : "Gegossen"}</button>${!wet && d <= 1 ? `<button class="btn" data-act="snooze">Noch feucht</button>` : ""}</div>` : ""}
    </section>
    ${hint ? hintHtml(p, hint) : ""}
    ${quick.length ? `<div class="quick">${quick.join("")}</div>` : ""}
    ${wet ? `<p class="note">Wasser jede Woche wechseln. Sobald die Wurzeln 3 bis 5 cm lang sind, in kleine Töpfe mit lockerer Erde setzen und «Eingetopft» antippen. Dann gilt der normale Giessplan.</p>` : ""}
    <section><h3>Pflege</h3>
    ${p.careNote ? `<p class="carenote">${esc(str(p.careNote, 300))}</p>` : ""}
    <dl class="facts">
      ${line(wet ? "Wasser wechseln" : "Giessen", `alle ${eff} Tage${wet ? "" : `, ${amountText(p).toLowerCase().replace("wasser", "Wasser").replace("menge", "Menge")}`}${seasonNote}`)}
      ${line(wet ? "Zuletzt gewechselt" : "Zuletzt gegossen", validYmd(p.lastWatered) ? `${ago(p.lastWatered)}${diffDays(p.lastWatered, today()) > 1 ? `, ${fmtDate(p.lastWatered)}` : ""}` : "noch nie")}
      ${line("Licht", p.light || "–")}
      ${p.spot ? line("Standort", str(p.spot, 200)) : ""}
      ${wet ? "" : line("Düngen", fertText)}
      ${line("Umtopfen", repotText + lastRepot)}
      ${canPhotoCheck() && photoDueIn(p) !== null ? line("Foto-Check", photoDueIn(p) <= 0 ? "fällig" : dueText(photoDueIn(p))) : ""}
    </dl></section>
    ${hs.length >= 2 ? `<section><h3>Gesundheit</h3>${spark(hs)}</section>` : ""}
    <section><div class="sec-head"><h3>Foto-Zeitstrahl</h3>${photos.length || (W && S.assets) ? `<button class="linkish" data-act="timeline">${photos.length ? `Alle ${photos.length} ansehen` : "Erstes Foto hinzufügen"}</button>` : ""}</div>
      ${photos.length ? `<div class="gallery hscroll">${photos.slice(0, 12).map(x => `<figure data-act="timeline" data-photo="${esc(x.id)}"><img src="${esc(photoUrl(x.id))}" alt="Foto vom ${fmtDate(x.d)}" loading="lazy"><figcaption>${fmtDate(x.d)}</figcaption></figure>`).join("")}</div>` : `<p class="muted small">Fotografiere die Pflanze ab und zu aus dem gleichen Winkel. So siehst du, wie sie wächst, und der Pflanzendoktor kann zwei Fotos vergleichen.</p>`}</section>
    ${kids.length ? `<section><h3>Ableger</h3><ul class="kids">${kids.map(k => `<li><button class="linkish" data-act="open-plant" data-id="${esc(k.id)}">${esc(nm(k))}</button> <span class="muted small">${inWater(k) ? "im Wasser" : "eingetopft"}${validYmd(str(k.createdAt, 10)) ? `, seit ${fmtDate(str(k.createdAt, 10))}` : ""}</span></li>`).join("")}</ul></section>` : ""}
    <section><h3>Verlauf</h3>${log.length ? `<ul class="log">${log.slice(0, 15).map(logItem).join("")}</ul>` : `<p class="muted">Noch keine Einträge.</p>`}</section>
    ${menu.length ? `<ul class="menu surface">${menu.join("")}</ul>` : ""}`;
  return { title: nm(p), body };
}

/* ---------- Ableger ---------- */
function sheetCutting(s) {
  const p = getP(s.id) || {};
  return {
    title: `Ableger von ${nm(p)}`,
    body: `<form class="form" id="cutform" novalidate>
      <div class="field"><label for="ct-name">Name</label><input id="ct-name" maxlength="60" value="${esc(`Ableger ${nm(p)}`)}" autocomplete="off"></div>
      <div class="two">
        <div class="field"><label for="ct-n">Wie viele?</label><select id="ct-n">${[1, 2, 3, 4, 5, 6].map(i => `<option${i === 1 ? " selected" : ""}>${i}</option>`).join("")}</select></div>
        <div class="field"><label for="ct-room">Raum</label><input id="ct-room" list="ct-rooms" maxlength="60" value="${esc(str(p.room, 60))}" autocomplete="off"><datalist id="ct-rooms">${roomList().map(r => `<option value="${esc(r)}"></option>`).join("")}</datalist></div>
      </div>
      <fieldset class="field"><legend>Wie bewurzelst du sie?</legend>
        <label class="inline"><input type="radio" name="ct-stage" value="wasser" checked> Im Wasserglas: Erinnerung, jede Woche das Wasser zu wechseln</label>
        <label class="inline"><input type="radio" name="ct-stage" value="erde"> Direkt in Erde: normaler Giessplan, Erde leicht feucht halten</label>
      </fieldset>
      <p class="muted small">Jeder Ableger wird eine eigene Pflanze mit Art, Licht und Giessmenge der Mutterpflanze. Gedüngt wird erst, wenn er gut eingewurzelt ist.</p>
      <p id="ct-err" class="err" role="alert"></p>
      <div class="btn-row"><button class="btn primary" type="submit" id="ct-save">Ableger anlegen</button><button class="btn ghost" type="button" data-act="back">Zurück</button></div>
    </form>`,
    bind: () => $("#cutform").addEventListener("submit", saveCutting)
  };
}
async function saveCutting(e) {
  e.preventDefault();
  const s = S.sheet, p = getP(s.id), btn = $("#ct-save"), err = $("#ct-err");
  if (!p) return;
  const name = str($("#ct-name").value, 56) || `Ableger ${nm(p)}`;
  const n = clampInt($("#ct-n").value, 1, 6, 1);
  const stage = (($('#cutform input[name="ct-stage"]:checked') || {}).value) === "erde" ? "erde" : "wasser";
  const room = str($("#ct-room").value, 60);
  btn.disabled = true; btn.textContent = "Lege an …"; err.textContent = "";
  try {
    const ids = [];
    for (let i = 0; i < n; i++) {
      const data = {
        name: n > 1 ? `${name} ${i + 1}` : name, species: str(p.species, 80), room, light: p.light || "Hell, indirekt", amount: p.amount || "Mittel",
        intervalDays: stage === "erde" ? Math.max(1, Math.round(interval(p) * 0.7)) : interval(p), fertilizeDays: 0, repotMonths: 12,
        careNote: stage === "erde" ? "Ableger: Erde gleichmässig leicht feucht halten, hell, aber ohne direkte Sonne." : "", parentId: p.id, lastWatered: today()
      };
      if (stage === "wasser") data.stage = "wasser";
      ids.push(await createPlant(data, [mkEntry("born", { note: `Ableger von ${nm(p)}${stage === "wasser" ? ", im Wasser" : ", in Erde"}` })]));
    }
    await writePlant(p.id, cur => ({ log: pushLog(cur, mkEntry("cutting", { note: n > 1 ? `${n} Ableger: ${name}` : name })) }));
    if (S.sheet === s) openSheet("detail", { id: ids.length === 1 ? ids[0] : p.id });
    toast(n > 1 ? `${n} Ableger angelegt` : `${name} angelegt`);
  } catch (ex) {
    if (S.sheet !== s) return;
    btn.disabled = false; btn.textContent = "Ableger anlegen";
    err.textContent = writeMsg(ex);
  }
}
function potted(id) {
  const p = getP(id);
  if (!p) return;
  const entry = mkEntry("potted");
  writePlant(id, cur => ({ stage: { __delete__: true }, lastWatered: today(), lastRepotted: today(), intervalRef: today(), intervalSetAt: new Date().toISOString(), log: pushLog(cur, entry) }))
    .then(() => toast(`${nm(p)} eingetopft. Ab jetzt gilt der Giessplan.`)).catch(writeErr);
}

/* ---------- Foto-Zeitstrahl ---------- */
const photoKey = x => String((x.e && x.e.t) || x.d || "");
function sheetTimeline(s) {
  const p = getP(s.id);
  if (!p) return { title: "Fotos", body: `<p class="muted">Wird geladen …</p>` };
  const photos = photosOf(p), W = S.canWrite;
  s.sel = (s.sel || []).filter(id => photos.some(x => x.id === id));
  const sel = s.sel.map(id => photos.find(x => x.id === id)).sort((a, b) => photoKey(a).localeCompare(photoKey(b))); // älteres zuerst
  const canCompare = !!(S.sample && S.imgLimits && (S.imgLimits.maxCount || 1) >= 2);
  let cmp = "";
  if (sel.length === 2) {
    const [older, newer] = sel;
    const gap = older.d && newer.d ? diffDays(older.d, newer.d) : null;
    cmp = `<section class="compare" id="cmp"><div class="cmp-pair">${[older, newer].map(x => `<figure><img src="${esc(photoUrl(x.id))}" alt="Foto vom ${fmtDate(x.d)}"><figcaption>${fmtDate(x.d)}</figcaption></figure>`).join("")}</div>
      <p class="muted small">${gap !== null ? `${plural(gap, "Tag", "Tage")} dazwischen. ` : ""}${canCompare ? "Der Pflanzendoktor kann beschreiben, was sich verändert hat." : ""}</p>
      ${s.cmpBusy ? `<p class="status" role="status">Der Pflanzendoktor vergleicht die zwei Fotos …</p>` : s.cmpErr ? `<p class="err">${esc(s.cmpErr)}</p>` : ""}
      ${s.cmp ? compareHtml(s.cmp, s) : ""}
      <div class="btn-row">${canCompare && !s.cmpBusy && !s.cmp ? `<button class="btn primary sm" data-act="tl-compare">Vom Pflanzendoktor vergleichen lassen</button>` : ""}<button class="btn ghost sm" data-act="tl-clear">Auswahl aufheben</button></div></section>`;
  }
  const items = photos.map(x => {
    const e = x.e || {};
    const on = s.sel.includes(x.id);
    const label = e.type ? (EV[e.type] || "Foto") : "Titelbild";
    const conf = s.delId === x.id;
    return `<li class="tl-item${on ? " on" : ""}">
      <button class="tl-img" type="button" data-act="tl-sel" data-photo="${esc(x.id)}" aria-pressed="${on}" aria-label="Foto vom ${fmtDate(x.d)} ${on ? "abwählen" : "zum Vergleich wählen"}"><img src="${esc(photoUrl(x.id))}" alt="" loading="lazy">${on ? `<span class="tl-mark" aria-hidden="true">${IC.check}</span>` : ""}</button>
      <div class="tl-main"><p class="tl-date"><b>${x.d ? esc(dateFmt(x.d, { day: "numeric", month: "long", year: "numeric" })) : "Ohne Datum"}</b> <span class="muted small">${esc(ago(x.d))}</span></p>
        <p class="small"><span class="muted">${esc(label)}${e.by ? `, ${esc(who(e.by))}` : ""}</span> ${PHOTO_TYPES.includes(e.type) && e.health ? healthChip(e.health) : ""}${TREND[e.trend] ? ` <span class="chip c-mute">${esc(TREND[e.trend])}</span>` : ""}</p>
        ${e.note ? `<p class="small tl-note">${esc(str(e.note, 400))}</p>` : ""}
        ${W ? `<div class="btn-row">${p.photoId === x.id ? `<span class="muted small">Titelbild</span>` : `<button class="linkish" data-act="tl-cover" data-photo="${esc(x.id)}">Als Titelbild</button>`}<button class="linkish danger" data-act="tl-del" data-photo="${esc(x.id)}">${conf ? "Wirklich löschen?" : "Löschen"}</button></div>` : ""}
      </div></li>`;
  }).join("");
  return {
    title: `Fotos: ${nm(p)}`,
    body: `${W && S.assets ? `<div class="btn-row grow"><input id="tl-cam" class="vh" type="file" accept="image/*" capture="environment"><label class="btn primary" for="tl-cam">${CAM_ICON}Foto aufnehmen</label><input id="tl-lib" class="vh" type="file" accept="image/*"><label class="btn" for="tl-lib">Aus Fotos wählen</label></div>
        <div class="field"><label for="tl-note">Notiz zum nächsten Foto (optional)</label><input id="tl-note" data-keepval maxlength="200" placeholder="z. B. Zwei neue Blätter" autocomplete="off"></div>` : ""}
      ${s.upBusy ? `<p class="status" role="status">Foto wird hochgeladen …</p>` : ""}
      ${photos.length >= 2 ? `<p class="muted small">${s.sel.length === 2 ? "" : s.sel.length === 1 ? "Wähle noch ein zweites Foto zum Vergleichen." : "Tippe zwei Fotos an, um sie nebeneinander zu vergleichen."}</p>` : ""}
      ${cmp}
      ${photos.length ? `<ol class="timeline">${items}</ol>` : `<p class="muted">Noch keine Fotos. Fotografiere die ganze Pflanze bei Tageslicht, möglichst immer aus dem gleichen Winkel.</p>`}
      <div class="btn-row"><button class="btn ghost" data-act="back">Zur Pflanze</button></div>`
  };
}
function comparePrompt(p, older, newer, gap) {
  return `Du bist eine erfahrene Pflanzendoktorin. Vergleiche zwei Fotos derselben Zimmerpflanze: ${nm(p)}${p.species ? ` (${str(p.species, 80)})` : ""}.
Bild 1 ist das neuere Foto vom ${fmtDate(newer.d)}. Bild 2 ist das ältere vom ${fmtDate(older.d)}${gap !== null ? `, ${gap} Tage früher` : ""}.
Raum: ${str(p.room, 60) || "unbekannt"}. Giessen alle ${interval(p)} Tage, Menge ${p.amount || "unbekannt"}, Licht laut Profil: ${p.light || "unbekannt"}.
Beschreibe, was sich verändert hat: Wachstum (neue Blätter, Triebe, Grösse), Farbe, Blattverlust, Flecken, Schädlinge. Beurteile den Zustand auf Bild 1 und ob er besser oder schlechter geworden ist. Achte darauf, dass Licht und Winkel der Fotos verschieden sein können.
Du darfst Produkte vom Schweizer Pflanzenshop feey empfehlen, aber nur aus dieser Liste und nur wenn sie wirklich passen:
${feeyList()}
Antworte nur mit JSON in dieser Form:
{"health": ganze Zahl 1 bis 5 für Bild 1, "trend": "besser" | "gleich" | "schlechter" | "unklar", "growth": "Wachstum in einem Satz", "changes": ["sichtbare Veränderungen, höchstens 4"], "summary": "Fazit in 1 bis 2 Sätzen", "actions": ["konkrete nächste Schritte, höchstens 3"], "products": [{"id": "ID aus der feey-Liste", "why": "wofür, max. 80 Zeichen"}]}
Schreibe Schweizer Hochdeutsch (ss statt ß).`;
}
function compareHtml(r, s) {
  const tr = { besser: "c-ok", gleich: "c-mute", schlechter: "c-crit" }[r.trend];
  return `<div class="ai">
    <div class="chips">${healthChip(r.health)}${tr ? `<span class="chip ${tr}">${esc(TREND[r.trend])}</span>` : ""}</div>
    <p>${esc(r.summary)}</p>
    ${r.growth ? `<p><strong>Wachstum:</strong> ${esc(r.growth)}</p>` : ""}
    ${r.changes.length ? `<div><h3>Was sich verändert hat</h3><ul>${r.changes.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
    ${r.actions.length ? `<div><h3>Das kannst du tun</h3><ol>${r.actions.map(c => `<li>${esc(c)}</li>`).join("")}</ol></div>` : ""}
    ${productsHtml(r.products)}
    ${S.canWrite ? `<div class="btn-row"><button class="btn sm" data-act="tl-cmp-save"${s.cmpSaved ? " disabled" : ""}>${s.cmpSaved ? "Im Verlauf gespeichert" : "Im Verlauf speichern"}</button></div>` : ""}
  </div>`;
}
async function runCompare() {
  const s = S.sheet, p = getP(s.id);
  if (!p || !s.sel || s.sel.length !== 2) return;
  const photos = photosOf(p);
  const [older, newer] = s.sel.map(id => photos.find(x => x.id === id)).sort((a, b) => photoKey(a).localeCompare(photoKey(b)));
  s.cmpBusy = true; s.cmpErr = ""; s.cmp = null; s.cmpSaved = false; renderSheet();
  try {
    const blobs = [];
    for (const x of [newer, older]) { const r = await fetch(photoUrl(x.id)); if (!r.ok) throw { code: "unavailable" }; blobs.push(await r.blob()); }
    const gap = older.d && newer.d ? diffDays(older.d, newer.d) : null;
    const o = await S.sample.json(comparePrompt(p, older, newer, gap), { modelTier: "default", images: blobs, cache: false, feature: "compare" });
    if (S.sheet !== s) return;
    const list = (a, n) => (Array.isArray(a) ? a : []).map(x => str(x, 240)).filter(Boolean).slice(0, n);
    s.cmp = { health: clampInt(o && o.health, 1, 5, 3), trend: ["besser", "gleich", "schlechter"].includes(o && o.trend) ? o.trend : "unklar", growth: str(o && o.growth, 300),
      changes: list(o && o.changes, 4), summary: str(o && o.summary, 500) || "Kein eindeutiger Unterschied.", actions: list(o && o.actions, 3), products: normProducts(o && o.products),
      newerId: newer.id, newerD: newer.d, olderD: older.d };
  } catch (e) { if (S.sheet !== s) return; s.cmpErr = aiErr(e); }
  s.cmpBusy = false;
  if (S.sheet === s) renderSheet();
}
async function saveCompare(btn) {
  const s = S.sheet, r = s && s.cmp;
  if (!r) return;
  btn.disabled = true;
  try {
    const latest = (photosOf(getP(s.id) || {})[0] || {}).id === r.newerId;
    const entry = mkEntry("doctor", { health: r.health, note: `Vergleich ${fmtDate(r.olderD)} mit ${fmtDate(r.newerD)}: ${r.summary}${r.growth ? ` ${r.growth}` : ""}` });
    if (r.trend !== "unklar") entry.trend = r.trend;
    await writePlant(s.id, cur => Object.assign({ log: pushLog(cur, entry) }, latest ? { health: r.health } : {}));
    s.cmpSaved = true;
    if (S.sheet === s) renderSheet();
    toast("Vergleich im Verlauf gespeichert");
  } catch (e) { btn.disabled = false; writeErr(e); }
}
async function timelineUpload(file) {
  const s = S.sheet;
  if (!s || s.mode !== "timeline" || !file) return;
  const note = str(($("#tl-note") || {}).value || "", 200);
  s.upBusy = true; renderSheet();
  try {
    const photoId = await uploadPhoto(file);
    const extra = { photoId };
    if (note) extra.note = note;
    const entry = mkEntry("photo", extra);
    await writePlant(s.id, cur => Object.assign({ log: pushLog(cur, entry) }, cur.photoId ? {} : { photoId }));
    const el = $("#tl-note"); if (el) el.value = "";
    toast("Foto gespeichert");
  } catch (e) { toast(e && e.code === "quota_exceeded" ? writeMsg(e) : "Das Foto konnte nicht hochgeladen werden."); }
  s.upBusy = false;
  if (S.sheet === s) renderSheet();
}
async function timelineDelete(pid) {
  const s = S.sheet;
  if (s.delId !== pid) { s.delId = pid; renderSheet(); return; }
  s.delId = null;
  try {
    await writePlant(s.id, cur => {
      const log = logOf(cur).map(e => {
        if (e.photoId !== pid && !(Array.isArray(e.photoIds) && e.photoIds.includes(pid))) return e;
        const x = Object.assign({}, e);
        if (x.photoId === pid) delete x.photoId;
        if (Array.isArray(x.photoIds)) { x.photoIds = x.photoIds.filter(i => i !== pid); if (!x.photoIds.length) delete x.photoIds; if (!x.photoId && x.photoIds) x.photoId = x.photoIds[0]; }
        return x;
      }).filter(e => !(e.type === "photo" && !e.photoId && !e.note));
      const patch = { log };
      if (cur.photoId === pid) { const next = photosOf(Object.assign({}, cur, { log, photoId: undefined }))[0]; patch.photoId = next ? next.id : { __delete__: true }; }
      return patch;
    });
    const stillUsed = S.plants.some(p => photosOf(p).some(x => x.id === pid));
    if (!stillUsed) window.PP.deletePhoto(pid).catch(() => {});
    s.sel = (s.sel || []).filter(i => i !== pid);
    toast("Foto gelöscht");
  } catch (e) { writeErr(e); }
  if (S.sheet === s) renderSheet();
}
function sheetSnooze(s) {
  const p = getP(s.id) || {};
  return {
    title: "Erde noch feucht?",
    body: `<p class="muted">Dann warte noch mit ${esc(nm(p))}. Steck einen Finger 2 bis 3 cm tief in die Erde: Fühlt sie sich kühl und feucht an, braucht die Pflanze noch kein Wasser. Wann soll die App wieder fragen?</p>
      <div class="btn-row grow">
        <button class="btn primary" data-act="snooze-n" data-days="1">Morgen</button>
        <button class="btn" data-act="snooze-n" data-days="2">In 2 Tagen</button>
        <button class="btn" data-act="snooze-n" data-days="3">In 3 Tagen</button>
      </div>
      <p class="muted small">Wenn du öfter verschiebst, schlägt die App ein längeres Giessintervall vor.</p>`
  };
}
function repotOptions(v) {
  const opts = [[12, "jedes Jahr"], [24, "alle 2 Jahre"], [36, "alle 3 Jahre"], [48, "alle 4 Jahre"], [0, "keine Erinnerung"]];
  if (!opts.some(o => o[0] === v)) opts.unshift([v, `alle ${v} Monate`]);
  return opts.map(([m, l]) => `<option value="${m}"${m === v ? " selected" : ""}>${l}</option>`).join("");
}
function sheetForm(s) {
  const p = (s.id && getP(s.id)) || s.prefill || {};
  const rooms = [...new Set(S.plants.map(x => str(x.room, 60)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "de"));
  const opt = (arr, v) => arr.map(o => `<option${o === v ? " selected" : ""}>${esc(o)}</option>`).join("");
  const last = validYmd(p.lastWatered) ? p.lastWatered : (s.id ? "" : today());
  return {
    title: s.id ? `${nm(p)} bearbeiten` : "Neue Pflanze",
    body: `<form class="form" id="pform" novalidate>
      <div class="field"><label for="f-name">Name</label><input id="f-name" maxlength="60" value="${esc(p.name)}" placeholder="z. B. Monstera" autocomplete="off"></div>
      <div class="two">
        <div class="field"><label for="f-species">Art</label><input id="f-species" maxlength="80" value="${esc(p.species)}" placeholder="z. B. Monstera deliciosa" autocomplete="off"></div>
        <div class="field"><label for="f-room">Raum</label><input id="f-room" list="f-rooms" maxlength="60" value="${esc(p.room)}" placeholder="z. B. Wohnzimmer" autocomplete="off"><datalist id="f-rooms">${rooms.map(r => `<option value="${esc(r)}"></option>`).join("")}</datalist></div>
      </div>
      ${S.sample ? `<div class="suggest"><button type="button" class="btn" data-act="suggest">Pflege von Claude vorschlagen lassen</button><span id="sug-status" class="muted small" role="status"></span></div>` : ""}
      <div class="two">
        <div class="field"><label for="f-interval">${inWater(p) ? "Wasser wechseln alle … Tage" : "Giessen alle … Tage"}</label><input id="f-interval" type="number" inputmode="numeric" min="1" max="90" value="${esc(s.id && getP(s.id) ? interval(p) : (p.intervalDays ?? 7))}"${inWater(p) ? " disabled" : ""}></div>
        <div class="field"><label for="f-amount">Menge</label><select id="f-amount">${opt(AMOUNT, p.amount || "Mittel")}</select></div>
        <div class="field"><label for="f-light">Lichtbedarf</label><select id="f-light">${opt(LIGHT, p.light || "Hell, indirekt")}</select></div>
        <div class="field"><label for="f-fert">Düngen alle … Tage</label><input id="f-fert" type="number" inputmode="numeric" min="0" max="365" value="${esc(p.fertilizeDays ?? 0)}"><span class="muted small">0 = pausiert</span></div>
      </div>
      <div class="field"><label for="f-last">Zuletzt gegossen</label><input id="f-last" type="date" max="${today()}" value="${esc(last)}"></div>
      <div class="two">
        <div class="field"><label for="f-repot">Umtopfen</label><select id="f-repot">${repotOptions(s.id ? SC.repotEvery(p) : clampInt(p.repotMonths, 0, 60, 24))}</select></div>
        <div class="field"><label for="f-lastrepot">Zuletzt umgetopft</label><input id="f-lastrepot" type="date" max="${today()}" value="${esc(validYmd(p.lastRepotted) ? p.lastRepotted : "")}"></div>
      </div>
      ${p.spot ? `<p class="muted small"><strong>Standort:</strong> ${esc(str(p.spot, 200))}</p>` : ""}
      <div class="field"><label for="f-note">Hinweis für die Vertretung</label><textarea id="f-note" maxlength="300" placeholder="z. B. Nur von unten giessen, Untersetzer nach 15 Minuten leeren.">${esc(p.careNote)}</textarea></div>
      ${S.assets ? `<div class="field"><span class="flabel">Foto</span><input id="f-photo" class="vh" type="file" accept="image/*"><label class="btn" for="f-photo">${CAM_ICON}<span>${p.photoId ? "Foto ersetzen" : "Foto wählen"}</span></label></div>` : ""}
      <p id="f-err" class="err" role="alert"></p>
      <div class="btn-row"><button class="btn primary" type="submit" id="f-save">Speichern</button>${s.id ? `<button class="btn" type="button" data-act="back">Abbrechen</button>` : `<button class="btn" type="button" data-close>Abbrechen</button>`}</div>
    </form>`,
    bind: () => $("#pform").addEventListener("submit", saveForm)
  };
}
async function saveForm(e) {
  e.preventDefault();
  const s = S.sheet, btn = $("#f-save"), err = $("#f-err");
  const name = str($("#f-name").value, 60);
  if (!name) { err.textContent = "Bitte gib der Pflanze einen Namen."; $("#f-name").focus(); return; }
  const data = {
    name, species: str($("#f-species").value, 80), room: str($("#f-room").value, 60),
    intervalDays: clampInt($("#f-interval").value, 1, 90, 7),
    amount: AMOUNT.includes($("#f-amount").value) ? $("#f-amount").value : "Mittel",
    light: LIGHT.includes($("#f-light").value) ? $("#f-light").value : "Hell, indirekt",
    fertilizeDays: clampInt($("#f-fert").value, 0, 365, 0),
    repotMonths: clampInt($("#f-repot").value, 0, 60, 24),
    careNote: str($("#f-note").value, 300)
  };
  const last = $("#f-last").value, lastRepot = $("#f-lastrepot").value;
  if (validYmd(lastRepot)) data.lastRepotted = lastRepot;
  else if (s.id) data.lastRepotted = { __delete__: true };
  btn.disabled = true; btn.textContent = "Speichere …"; err.textContent = "";
  try {
    const file = $("#f-photo") && $("#f-photo").files[0];
    if (file) { btn.textContent = "Lade Foto hoch …"; data.photoId = await uploadPhoto(file); }
    if (s.id) {
      const cur = getP(s.id);
      data.lastWatered = validYmd(last) ? last : { __delete__: true };
      if (cur && inWater(cur)) delete data.intervalDays;
      else if (cur && interval(cur) !== data.intervalDays) { data.intervalSetAt = new Date().toISOString(); data.intervalRef = today(); }
      else if (cur) delete data.intervalDays; // unverändert: Grundwert und Bezugsmonat behalten
      if (cur && cur.lastWatered !== last) data.snoozeUntil = { __delete__: true };
      await writePlant(s.id, () => data);
      if (S.sheet === s) openSheet("detail", { id: s.id });
      toast("Gespeichert");
    } else {
      if (validYmd(last)) data.lastWatered = last;
      const id = await createPlant(data);
      if (S.sheet === s) openSheet("detail", { id });
      toast(`${name} hinzugefügt`);
    }
  } catch (ex) {
    if (ex && ex.code === "invalid_argument") { S.canWrite = false; render(); }
    if (S.sheet !== s) return;
    btn.disabled = false; btn.textContent = "Speichern";
    err.textContent = ex && ex.code ? writeMsg(ex) : "Das Foto konnte nicht hochgeladen werden. Versuch es ohne Foto oder mit einem anderen.";
  }
}
async function formSuggest() {
  const s = S.sheet, st = $("#sug-status");
  const name = str($("#f-name").value, 60), species = str($("#f-species").value, 80);
  if (!name && !species) { st.textContent = "Gib zuerst Name oder Art ein."; return; }
  st.textContent = "Claude überlegt …";
  try {
    const o = await S.sample.json(profilePrompt([{ name: name || species, species, room: str($("#f-room").value, 60) }]), { modelTier: "quick", feature: "profile" });
    if (S.sheet !== s) return;
    const r = normalizeProfile(Array.isArray(o) ? o[0] : o, { name, species });
    if (!species && r.species) $("#f-species").value = r.species;
    $("#f-interval").value = r.intervalDays;
    $("#f-amount").value = r.amount;
    $("#f-light").value = r.light;
    $("#f-fert").value = r.fertilizeDays;
    if (!$("#f-note").value.trim() && r.careNote) $("#f-note").value = r.careNote;
    if (!s.id) $("#f-repot").innerHTML = repotOptions(r.repotMonths);
    st.textContent = `Vorschlag eingesetzt: alle ${r.intervalDays} Tage, Menge ${r.amount.toLowerCase()}. Du kannst alles anpassen.`;
  } catch (e) { if (S.sheet === s) st.textContent = aiErr(e); }
}

function sheetBulk(s) {
  return {
    title: "Mehrere erfassen",
    body: `<div class="form">
      <div class="field"><label for="b-text">Eine Pflanze pro Zeile, optional mit Raum nach einem Komma</label>
        <textarea id="b-text" rows="8" placeholder="Monstera, Wohnzimmer&#10;Geigenfeige, Wohnzimmer&#10;Bogenhanf, Schlafzimmer&#10;Basilikum, Küche">${esc(s.text || "")}</textarea></div>
      <div class="field"><label for="b-last">Wann hast du sie zuletzt gegossen?</label>
        <select id="b-last"><option value="today">Heute: erste Erinnerung nach dem Intervall</option><option value="due">Weiss nicht: heute alle prüfen</option></select></div>
      <button class="btn primary" type="button" data-act="bulk-suggest" id="b-go">${S.sample ? "Pflege vorschlagen lassen" : "Vorschau"}</button>
      <div id="b-out" aria-live="polite"></div>
    </div>`
  };
}
function parseLine(l) {
  const i = l.indexOf(",");
  return { name: str(i < 0 ? l : l.slice(0, i), 60), room: i < 0 ? "" : str(l.slice(i + 1), 60) };
}
function bulkPreview(items) {
  return `<p class="muted small">Prüfe die Vorschläge. Alles lässt sich später pro Pflanze anpassen.</p>
    <ul class="surface">${items.map((x, i) => `<li class="pickrow"><input type="checkbox" id="b-${i}" checked><div class="task-main"><label for="b-${i}" class="task-name">${esc(x.name)}</label>${x.species ? `<span class="sp">${esc(x.species)}</span>` : ""}<span class="task-meta">${esc([x.room, `alle ${x.intervalDays} Tage`, x.amount, x.light].filter(Boolean).join(" · "))}${x.fertilizeDays ? ` · düngen alle ${x.fertilizeDays} Tage` : ""}</span>${x.careNote ? `<span class="ev-note">${esc(x.careNote)}</span>` : ""}</div></li>`).join("")}</ul>
    <button class="btn primary block" type="button" data-act="bulk-create" id="b-create" style="margin-top:12px">${plural(items.length, "Pflanze", "Pflanzen")} anlegen</button>`;
}
async function bulkSuggest() {
  const s = S.sheet, out = $("#b-out"), go = $("#b-go");
  s.text = $("#b-text").value;
  const lines = s.text.split("\n").map(l => l.trim()).filter(Boolean).map(parseLine).filter(x => x.name).slice(0, 40);
  if (!lines.length) { out.innerHTML = `<p class="err">Schreib mindestens eine Pflanze ins Feld.</p>`; return; }
  if (!S.sample) { s.items = lines.map(x => normalizeProfile({}, x)); out.innerHTML = bulkPreview(s.items); return; }
  go.disabled = true;
  out.innerHTML = `<p class="status">Claude stellt ${lines.length} Pflegeprofile zusammen …</p>`;
  try {
    const arr = await S.sample.json(profilePrompt(lines), { modelTier: "quick", feature: "profile" });
    if (S.sheet !== s) return;
    const a = Array.isArray(arr) ? arr : [];
    s.items = lines.map((x, i) => normalizeProfile(a[i], x));
    out.innerHTML = bulkPreview(s.items);
  } catch (e) {
    if (S.sheet === s) out.innerHTML = `<p class="err">${esc(aiErr(e))}</p>`;
  } finally { if (S.sheet === s) go.disabled = false; }
}
async function bulkCreate() {
  const s = S.sheet, btn = $("#b-create");
  if (!s.items) return;
  const chosen = s.items.filter((_, i) => $("#b-" + i) && $("#b-" + i).checked);
  if (!chosen.length) return;
  const mode = $("#b-last").value;
  btn.disabled = true;
  let n = 0;
  try {
    for (const x of chosen) {
      btn.textContent = `Lege an … ${n + 1} von ${chosen.length}`;
      const data = Object.assign({}, x);
      if (mode === "today") data.lastWatered = today();
      await createPlant(data);
      n++;
    }
    closeSheet();
    location.hash = mode === "due" ? "#heute" : "#pflanzen";
    toast(`${plural(n, "Pflanze", "Pflanzen")} angelegt`);
  } catch (e) {
    if (e && e.code === "invalid_argument") { S.canWrite = false; render(); }
    if (S.sheet !== s) return;
    s.items = chosen.slice(n);
    $("#b-out").innerHTML = `<p class="err">${n} von ${chosen.length} angelegt. ${esc(writeMsg(e))}</p>` + bulkPreview(s.items);
  }
}

function sheetDoctor(s) {
  const p = getP(s.id) || {};
  const img = !!S.imgLimits;
  return {
    title: "Pflanzendoktor",
    body: `<div class="form">
      <p class="muted">${img ? `Fotografiere ${esc(nm(p))} ganz und nah beim Problem, etwa Blätter oder Erde. ` : ""}Beschreib kurz, was dir auffällt. Claude bezieht Giessverlauf, Standort und Jahreszeit mit ein.</p>
      ${img ? `<div class="field"><span class="flabel" id="d-count">${docCountText(s)}</span>
        <div class="thumbs" id="d-thumbs">${docThumbs(s)}</div>
        <div class="btn-row grow" id="d-add"${(s.photos || []).length >= docMax() ? " hidden" : ""}>
          <input id="d-cam" class="vh" type="file" accept="image/*" capture="environment"><label class="btn" for="d-cam">${CAM_ICON}Foto aufnehmen</label>
          <input id="d-lib" class="vh" type="file" accept="image/*" multiple><label class="btn" for="d-lib">Aus Fotos wählen</label>
        </div></div>` : ""}
      <div class="field"><label for="d-text">Was fällt dir auf?</label><textarea id="d-text" rows="3" placeholder="z. B. Untere Blätter werden gelb, Erde riecht muffig."></textarea></div>
      <div class="btn-row"><button class="btn primary" type="button" data-act="doc-run" id="d-go">Diagnose starten</button><button class="btn" type="button" data-act="doc-stop" id="d-stop" hidden>Stopp</button><button class="btn ghost" type="button" data-act="back">Zurück</button></div>
      <div id="d-out" aria-live="polite"></div>
    </div>`
  };
}
function docMax() { return Math.max(1, Math.min(4, (S.imgLimits && S.imgLimits.maxCount) || 1)); }
function docCountText(s) {
  const n = (s.photos || []).length, max = docMax();
  return n ? `Fotos: ${n} von ${max}${n < max ? ". Du kannst weitere aufnehmen." : ""}` : `Fotos (bis zu ${max})`;
}
function docThumbs(s) {
  return (s.photos || []).map((x, i) => `<figure><img src="${esc(x.url)}" alt="Foto ${i + 1}"><button class="del" type="button" data-act="doc-photo-del" data-i="${i}" aria-label="Foto ${i + 1} entfernen">✕</button></figure>`).join("");
}
function docPhotosUpdate(s) {
  if (S.sheet !== s) return;
  const t = $("#d-thumbs"), add = $("#d-add"), c = $("#d-count");
  if (t) t.innerHTML = docThumbs(s);
  if (add) add.hidden = (s.photos || []).length >= docMax();
  if (c) c.textContent = docCountText(s);
}
async function docAddFiles(files) {
  const s = S.sheet;
  if (!s || s.mode !== "doctor") return;
  s.photos = s.photos || [];
  const room = docMax() - s.photos.length;
  const pick = [...files].slice(0, Math.max(0, room));
  for (const f of pick) {
    const blob = await shrink(f, 1600);
    if (S.sheet !== s) return;
    if (s.photos.length >= docMax()) break;
    s.photos.push({ blob, url: URL.createObjectURL(blob) });
    docPhotosUpdate(s);
  }
  if (files.length > pick.length) toast(`Höchstens ${docMax()} Fotos pro Diagnose`);
}
function diagHtml(r, p) {
  const urg = r.urgency === "hoch" ? "c-crit" : r.urgency === "mittel" ? "c-dry" : "c-ok";
  const showInt = r.intervalDays && r.intervalDays !== interval(p);
  return `<div class="ai">
    <div class="chips">${healthChip(r.health)}<span class="chip ${urg}">Dringlichkeit ${esc(r.urgency)}</span></div>
    <p>${esc(r.summary)}</p>
    ${r.causes.length ? `<div><h3>Mögliche Ursachen</h3><ul>${r.causes.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
    ${r.actions.length ? `<div><h3>Das kannst du tun</h3><ol>${r.actions.map(c => `<li>${esc(c)}</li>`).join("")}</ol></div>` : ""}
    ${productsHtml(r.products)}
    ${S.canWrite ? `<div class="btn-row"><button class="btn primary" type="button" data-act="doc-save" id="d-save">Im Verlauf speichern</button>${showInt ? `<button class="btn" type="button" data-act="doc-interval" id="d-int">Giessen alle ${r.intervalDays} statt ${interval(p)} Tage</button>` : ""}</div>` : ""}
  </div>`;
}
async function doctorRun() {
  const s = S.sheet, p = getP(s.id);
  if (!p) return;
  const out = $("#d-out"), go = $("#d-go"), stop = $("#d-stop");
  const blobs = (s.photos || []).map(x => x.blob).slice(0, docMax());
  const text = str($("#d-text").value, 600);
  if (!blobs.length && !text) { out.innerHTML = `<p class="err">Füge ein Foto hinzu oder beschreib, was dir auffällt.</p>`; return; }
  go.disabled = true; stop.hidden = false;
  out.innerHTML = `<p class="status">Claude schaut sich die Pflanze an. Das kann bis zu einer Minute dauern …</p>`;
  s.ctl = new AbortController();
  try {
    s.blobs = blobs;
    const opts = { modelTier: "default", signal: s.ctl.signal, cache: false, feature: "doctor" };
    if (blobs.length) opts.images = blobs;
    const r = await S.sample.json(doctorPrompt(p, text, blobs.length), opts);
    if (S.sheet !== s) return;
    s.result = normalizeDiag(r);
    out.innerHTML = diagHtml(s.result, getP(s.id) || p);
  } catch (e) {
    if (S.sheet !== s) return;
    out.innerHTML = e && e.code === "cancelled" ? "" : `<p class="err">${esc(aiErr(e))}</p>`;
  } finally {
    if (S.sheet === s) { go.disabled = false; go.textContent = "Nochmals analysieren"; stop.hidden = true; }
  }
}
async function doctorSave() {
  const s = S.sheet, r = s.result, btn = $("#d-save");
  if (!r || !getP(s.id)) return;
  btn.disabled = true; btn.textContent = "Speichere …";
  try {
    const ids = [];
    if (s.blobs && S.assets) {
      for (const b of s.blobs) { try { ids.push(await uploadPhoto(b, true)); } catch { /* skip this photo */ } }
    }
    const photoId = ids[0] || null;
    const extra = { health: r.health, note: r.summary + (r.actions[0] ? ` Nächster Schritt: ${r.actions[0]}` : "") };
    if (photoId) extra.photoId = photoId;
    if (ids.length > 1) extra.photoIds = ids;
    const entry = mkEntry("doctor", extra);
    await writePlant(s.id, cur => {
      const patch = { health: r.health, log: pushLog(cur, entry) };
      if (photoId && !cur.photoId) patch.photoId = photoId;
      return patch;
    });
    if (S.sheet === s) btn.textContent = "Gespeichert";
    toast("Diagnose im Verlauf gespeichert");
  } catch (e) {
    if (S.sheet === s) { btn.disabled = false; btn.textContent = "Im Verlauf speichern"; }
    writeErr(e);
  }
}
async function setInterval_(id, days, btn, doneText) {
  if (btn) btn.disabled = true;
  try {
    await writePlant(id, () => ({ intervalDays: days, intervalRef: today(), intervalSetAt: new Date().toISOString() }));
    if (btn && doneText) btn.textContent = doneText;
    toast(`Giessintervall jetzt alle ${days} Tage`);
  } catch (e) { if (btn) btn.disabled = false; writeErr(e); }
}

function sheetCheckin(s) {
  const p = getP(s.id) || {};
  const h = clampInt(p.health, 0, 5, 0) || 3;
  return {
    title: "Check-in",
    body: `<form class="form" id="cform" novalidate>
      <fieldset class="field"><legend>Wie geht es ${esc(nm(p))}?</legend>
        <div class="seg">${[1, 2, 3, 4, 5].map(i => `<input type="radio" name="health" id="h-${i}" value="${i}"${i === h ? " checked" : ""}><label for="h-${i}">${HEALTH[i]}</label>`).join("")}</div>
      </fieldset>
      <div class="field"><label for="c-note">Notiz</label><textarea id="c-note" rows="3" maxlength="500" placeholder="z. B. Neues Blatt, Spitzen braun, Schädlinge gesehen"></textarea></div>
      ${S.assets ? `<div class="field"><span class="flabel">Foto für den Zeitstrahl</span><input id="c-photo" class="vh" type="file" accept="image/*"><label class="btn" for="c-photo">${CAM_ICON}<span>Foto wählen</span></label></div>
      <label class="inline"><input type="checkbox" id="c-cover"${p.photoId ? "" : " checked"}> Als Titelbild verwenden</label>` : ""}
      <p id="c-err" class="err" role="alert"></p>
      <div class="btn-row"><button class="btn primary" type="submit" id="c-save">Check-in speichern</button><button class="btn ghost" type="button" data-act="back">Zurück</button></div>
    </form>`,
    bind: () => $("#cform").addEventListener("submit", saveCheckin)
  };
}
async function saveCheckin(e) {
  e.preventDefault();
  const s = S.sheet, btn = $("#c-save"), err = $("#c-err");
  const sel = $('#cform input[name="health"]:checked');
  const health = clampInt(sel ? sel.value : 3, 1, 5, 3);
  const note = str($("#c-note").value, 500);
  btn.disabled = true; btn.textContent = "Speichere …"; err.textContent = "";
  try {
    let photoId = null;
    const file = $("#c-photo") && $("#c-photo").files[0];
    if (file) { btn.textContent = "Lade Foto hoch …"; photoId = await uploadPhoto(file); }
    const cover = photoId && $("#c-cover") && $("#c-cover").checked;
    const extra = { health };
    if (note) extra.note = note;
    if (photoId) extra.photoId = photoId;
    const entry = mkEntry("check", extra);
    await writePlant(s.id, cur => {
      const patch = { health, log: pushLog(cur, entry) };
      if (cover) patch.photoId = photoId;
      return patch;
    });
    if (S.sheet === s) openSheet("detail", { id: s.id });
    toast("Check-in gespeichert");
  } catch (ex) {
    if (ex && ex.code === "invalid_argument") { S.canWrite = false; render(); }
    if (S.sheet !== s) return;
    btn.disabled = false; btn.textContent = "Check-in speichern";
    err.textContent = ex && ex.code ? writeMsg(ex) : "Das Foto konnte nicht hochgeladen werden. Versuch es ohne Foto.";
  }
}

/* ---------- add by photo ---------- */
function sheetAdd() {
  return {
    title: "Pflanzen hinzufügen",
    body: `<div class="pick">
      ${canScan() ? `<button class="btn primary big" data-act="add-scan">${CAM_ICON}Mit Foto erfassen</button><p class="muted small">Claude erkennt die Art und schlägt die Pflege vor. Du wählst nur den Raum.</p>` : ""}
      <button class="btn" data-act="add-manual">Ohne Foto erfassen</button>
      <button class="btn" data-act="add-bulk">Mehrere als Liste erfassen</button>
    </div>`
  };
}
function roomList() { return [...new Set(S.plants.map(x => str(x.room, 60)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "de")); }
function sheetScan(s) {
  const stage = s.stage || "pick";
  if (stage === "pick") return {
    title: "Pflanze fotografieren",
    body: `<div class="camera-hero">
      <p>Fotografiere die ganze Pflanze bei Tageslicht, Blätter gut sichtbar. Claude erkennt die Art und schlägt die Pflege vor.</p>
      <div class="pick">${camButtons("scan")}</div>
    </div>
    ${s.count ? `<p class="muted small">In dieser Runde erfasst: ${plural(s.count, "Pflanze", "Pflanzen")}.</p>` : ""}`
  };
  if (stage === "busy") return {
    title: "Pflanze wird erkannt",
    body: `<div class="preview busy">${s.preview ? `<img src="${esc(s.preview)}" alt="Dein Foto">` : ""}<span class="scanline" aria-hidden="true"></span></div>
      <p class="status" role="status">Claude bestimmt Art und Pflege. Das dauert meist 10 bis 40 Sekunden …</p>
      <div class="btn-row"><button class="btn ghost" data-act="scan-stop">Abbrechen</button></div>`
  };
  if (stage === "error") return {
    title: "Nicht erkannt",
    body: `${s.preview ? `<div class="preview"><img src="${esc(s.preview)}" alt="Dein Foto"></div>` : ""}
      <p class="err">${esc(s.error || "Das hat nicht geklappt.")}</p>
      <div class="pick">${camButtons("scan")}</div>
      <button class="btn ghost" data-act="scan-manual">Ohne Foto-Erkennung erfassen</button>`
  };
  const d = s.draft, rooms = roomList();
  const conf = { hoch: ["c-ok", "Sicher erkannt"], mittel: ["c-dry", "Ziemlich sicher"], tief: ["c-crit", "Unsicher"] }[d.confidence];
  const opt = (arr, v) => arr.map(o => `<option${o === v ? " selected" : ""}>${esc(o)}</option>`).join("");
  return {
    title: "Neue Pflanze",
    body: `<div class="preview"><img src="${esc(s.preview)}" alt="Dein Foto"></div>
    <div class="panel">
      <div class="chips"><span class="chip ${conf[0]}">${conf[1]}</span>${healthChip(d.health)}</div>
      <div class="field"><label for="s-name">Name</label><input id="s-name" maxlength="60" value="${esc(d.name)}" autocomplete="off"></div>
      ${d.species ? `<p class="sp" style="font-size:1.25rem">${esc(d.species)}</p>` : ""}
      ${d.alternatives.length ? `<p class="muted small">Oder ist es eher …</p><div class="pills pills-wrap">${d.alternatives.map((a, i) => `<button class="pill" type="button" data-act="scan-alt" data-i="${i}">${esc(a.name)}</button>`).join("")}</div><p id="s-alt-status" class="muted small" role="status"></p>` : ""}
      ${d.healthNote ? `<p class="note">${esc(d.healthNote)}</p>` : ""}
    </div>
    ${d.spot ? `<p class="note"><strong>Bester Standort:</strong> ${esc(d.spot)}</p>` : ""}
    <fieldset class="field"><legend style="font-size:1.0625rem">In welchem Raum steht sie?</legend>
      ${rooms.length ? `<div class="pills pills-wrap" id="s-rooms">${rooms.map(r => `<button type="button" class="pill" data-act="scan-room" data-room="${esc(r)}" aria-pressed="${d.room === r}">${esc(r)}${r === d.suggestedRoom ? " · passt gut" : ""}</button>`).join("")}</div>` : ""}
      <input id="s-room" maxlength="60" placeholder="${rooms.length ? "Oder neuen Raum eintippen" : "z. B. Wohnzimmer"}" value="${esc(rooms.includes(d.room) ? "" : d.room)}" autocomplete="off" aria-label="Raum">
    </fieldset>
    <div class="panel compact">
      <p><strong>Claude schlägt vor</strong></p>
      <div class="profile-line" id="s-profile">${profileChips(d)}</div>
      ${d.careNote ? `<p class="small">${esc(d.careNote)}</p>` : ""}
    </div>
    <details class="adjust"><summary>Vorschlag anpassen</summary>
      <div class="form">
        <div class="two">
          <div class="field"><label for="s-interval">Giessen alle … Tage</label><input id="s-interval" type="number" inputmode="numeric" min="1" max="90" value="${d.intervalDays}"></div>
          <div class="field"><label for="s-amount">Menge</label><select id="s-amount">${opt(AMOUNT, d.amount)}</select></div>
          <div class="field"><label for="s-light">Lichtbedarf</label><select id="s-light">${opt(LIGHT, d.light)}</select></div>
          <div class="field"><label for="s-fert">Düngen alle … Tage</label><input id="s-fert" type="number" inputmode="numeric" min="0" max="365" value="${d.fertilizeDays}"><span class="muted small">0 = pausiert</span></div>
        </div>
        <div class="field"><label for="s-note">Hinweis für die Vertretung</label><textarea id="s-note" maxlength="300">${esc(d.careNote)}</textarea></div>
      </div>
    </details>
    <div class="field"><label for="s-last">Zuletzt gegossen</label><select id="s-last"><option value="today">Heute</option><option value="due">Weiss nicht: heute prüfen</option></select></div>
    ${S.sample ? `<label class="inline"><input type="checkbox" id="s-new"${s.fromNew ? " checked" : ""}> Gerade gekauft: Anleitung für die ersten Wochen, Umtopfen und Erde zeigen</label>` : ""}
    <p id="s-err" class="err" role="alert"></p>
    <div class="actions"><button class="btn primary" data-act="scan-save" data-next="1">Speichern und nächste</button><button class="btn" data-act="scan-save">Speichern</button></div>`
  };
}
function profileChips(d) {
  return `<span class="chip c-water">alle ${d.intervalDays} Tage giessen</span><span class="chip c-mute">Menge ${esc(d.amount.toLowerCase())}</span><span class="chip c-mute">${esc(d.light)}</span><span class="chip c-mute">${d.fertilizeDays ? `düngen alle ${d.fertilizeDays} Tage` : "Düngen pausiert"}</span>`;
}
function syncScan(s) {
  const d = s.draft;
  if (!d || !$("#s-name")) return;
  d.name = str($("#s-name").value, 60) || d.name;
  const typed = str($("#s-room").value, 60);
  if (typed) d.room = typed;
  d.intervalDays = clampInt($("#s-interval").value, 1, 90, d.intervalDays);
  d.amount = AMOUNT.includes($("#s-amount").value) ? $("#s-amount").value : d.amount;
  d.light = LIGHT.includes($("#s-light").value) ? $("#s-light").value : d.light;
  d.fertilizeDays = clampInt($("#s-fert").value, 0, 365, d.fertilizeDays);
  d.careNote = str($("#s-note").value, 300);
}
async function startScan(file) {
  const s = S.sheet;
  if (!s || !file) return;
  if (s.preview) { try { URL.revokeObjectURL(s.preview); } catch { /* ignore */ } }
  s.stage = "busy"; s.blob = null; s.preview = "";
  renderSheet();
  s.blob = await shrink(file, 1600);
  if (S.sheet !== s) return;
  s.preview = URL.createObjectURL(s.blob);
  renderSheet();
  s.ctl = new AbortController();
  try {
    const r = await S.sample.json(identifyPrompt(), { modelTier: "default", images: [s.blob], signal: s.ctl.signal, cache: false, feature: "scan" });
    if (S.sheet !== s) return;
    if (r && typeof r === "object" && r.error && !r.species) {
      s.stage = "error"; s.error = `Auf dem Foto ist keine Pflanze zu erkennen (${str(r.error, 140)}). Versuch es mit mehr Abstand und Licht.`;
    } else {
      s.draft = normalizeScan(r); s.stage = "result";
    }
  } catch (e) {
    if (S.sheet !== s) return;
    s.stage = "error"; s.error = e && e.code === "cancelled" ? "Abgebrochen." : aiErr(e);
  }
  renderSheet();
}
async function scanAlt(i, btn) {
  const s = S.sheet, d = s.draft, a = d && d.alternatives[i];
  if (!a) return;
  syncScan(s);
  const st = $("#s-alt-status");
  btn.disabled = true;
  if (st) st.textContent = `Lade Pflege für ${a.name} …`;
  try {
    const o = await S.sample.json(profilePrompt([{ name: a.name, species: a.species }]), { modelTier: "quick", feature: "profile" });
    if (S.sheet !== s) return;
    const prof = normalizeProfile(Array.isArray(o) ? o[0] : o, { name: a.name, species: a.species, room: d.room });
    const old = { name: d.name, species: d.species };
    Object.assign(d, prof, { confidence: "hoch" });
    d.alternatives = d.alternatives.filter((_, j) => j !== i).concat(old.name ? [old] : []).slice(0, 2);
    renderSheet();
  } catch (e) {
    if (S.sheet !== s) return;
    btn.disabled = false;
    if (st) st.textContent = aiErr(e);
  }
}
async function scanSave(next, btn) {
  const s = S.sheet, d = s.draft, err = $("#s-err");
  syncScan(s);
  const name = str($("#s-name").value, 60);
  if (!name) { err.textContent = "Bitte gib der Pflanze einen Namen."; $("#s-name").focus(); return; }
  if (!d.room) { err.textContent = "Wähl noch einen Raum."; ($("#s-rooms .pill") || $("#s-room")).focus(); return; }
  panel.querySelectorAll('[data-act="scan-save"]').forEach(b => { b.disabled = true; });
  btn.textContent = "Speichere …"; err.textContent = "";
  try {
    let photoId = null;
    if (S.assets && s.blob) { btn.textContent = "Lade Foto hoch …"; photoId = await uploadPhoto(s.blob, true); }
    const data = { name, species: d.species, room: d.room, intervalDays: d.intervalDays, amount: d.amount, light: d.light, fertilizeDays: d.fertilizeDays, repotMonths: d.repotMonths, careNote: d.careNote };
    if (d.spot) data.spot = d.spot;
    const isNew = !!($("#s-new") && $("#s-new").checked);
    if (isNew) data.lastRepotted = today(); // frisch gekauft: Umtopf-Plan ab heute
    if (photoId) data.photoId = photoId;
    if (d.health) data.health = d.health;
    if ($("#s-last").value === "today") data.lastWatered = today();
    const extra = {};
    if (d.health) extra.health = d.health;
    if (d.healthNote) extra.note = d.healthNote;
    if (photoId) extra.photoId = photoId;
    const id = await createPlant(data, [mkEntry("scan", extra)]);
    if (S.sample) makeSketch(id, s.blob).catch(() => {});
    S.lastRoom = d.room;
    if (s.preview) { try { URL.revokeObjectURL(s.preview); } catch { /* ignore */ } }
    if (S.sheet !== s) return;
    if (next) { openSheet("scan", { count: (s.count || 0) + 1, fromNew: s.fromNew }); toast(`${name} gespeichert`); }
    else if (isNew && S.sample) { openGuide({ id, isNew: true }); toast(`${name} hinzugefügt`); }
    else { openSheet("detail", { id }); toast(`${name} hinzugefügt`); }
  } catch (ex) {
    if (ex && ex.code === "invalid_argument") { S.canWrite = false; render(); }
    if (S.sheet !== s) return;
    panel.querySelectorAll('[data-act="scan-save"]').forEach(b => { b.disabled = false; });
    btn.textContent = btn.dataset.next ? "Speichern und nächste" : "Speichern";
    err.textContent = ex && ex.code ? writeMsg(ex) : "Das Foto konnte nicht hochgeladen werden. Versuch es nochmals.";
  }
}

/* ---------- regular photo check ---------- */
function photoQueue(exceptId) {
  return S.plants.filter(p => p.id !== exceptId && (photoDueIn(p) ?? 1) <= 0).sort((a, b) => photoDueIn(a) - photoDueIn(b) || byName(a, b));
}
function sheetPhotoCheck(s) {
  const p = getP(s.id) || {};
  const stage = s.stage || "pick";
  if (stage === "pick" || stage === "error") {
    const last = lastPhoto(p);
    return {
      title: `Foto-Check: ${nm(p)}`,
      body: `<div class="camera-hero">
        ${last && typeof last.photoId === "string" ? `<div class="preview"><img src="${esc(photoUrl(last.photoId))}" alt="Letztes Foto vom ${fmtDate(last.d)}"></div><p class="muted small">Letztes Foto vom ${fmtDate(last.d)}. Fotografiere möglichst aus dem gleichen Winkel.</p>` : `<p>Fotografiere die ganze Pflanze bei Tageslicht. Claude beurteilt den Zustand und sagt dir, was zu tun ist.</p>`}
        ${stage === "error" ? `<p class="err">${esc(s.error || "Das hat nicht geklappt.")}</p>` : ""}
        <div class="field"><label for="pc-text">Ist dir etwas aufgefallen? (optional)</label><textarea id="pc-text" rows="2" placeholder="z. B. Blattspitzen braun">${esc(s.text || "")}</textarea></div>
        <div class="pick">${camButtons("pc")}</div>
      </div>`
    };
  }
  if (stage === "busy") return {
    title: `Foto-Check: ${nm(p)}`,
    body: `<div class="preview busy">${s.preview ? `<img src="${esc(s.preview)}" alt="Dein Foto">` : ""}<span class="scanline" aria-hidden="true"></span></div>
      <p class="status" role="status">Der Pflanzendoktor vergleicht mit dem letzten Foto. Das dauert meist bis zu einer Minute …</p>
      <div class="btn-row"><button class="btn ghost" data-act="pc-stop">Abbrechen</button></div>`
  };
  const r = s.result;
  const urg = r.urgency === "hoch" ? "c-crit" : r.urgency === "mittel" ? "c-dry" : "c-ok";
  const tr = { besser: "c-ok", gleich: "c-mute", schlechter: "c-crit" }[r.trend];
  const queue = photoQueue(s.id);
  const showInt = r.intervalDays && r.intervalDays !== interval(p);
  return {
    title: `Foto-Check: ${nm(p)}`,
    body: `<div class="preview"><img src="${esc(s.preview)}" alt="Dein Foto"></div>
    <div class="ai">
      <div class="chips">${healthChip(r.health)}${tr ? `<span class="chip ${tr}">${esc(TREND[r.trend])}</span>` : ""}<span class="chip ${urg}">Dringlichkeit ${esc(r.urgency)}</span></div>
      <p>${esc(r.summary)}</p>
      ${r.causes.length ? `<div><h3>Mögliche Ursachen</h3><ul>${r.causes.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
      ${r.actions.length ? `<div><h3>Das kannst du tun</h3><ol>${r.actions.map(c => `<li>${esc(c)}</li>`).join("")}</ol></div>` : ""}
      ${productsHtml(r.products)}
      ${showInt ? `<button class="btn" type="button" data-act="doc-interval">Giessen alle ${r.intervalDays} statt ${interval(p)} Tage</button>` : ""}
      <p class="muted small" id="pc-save" role="status">${s.saved === true ? `Im Verlauf gespeichert. Nächster Foto-Check in ${plural(photoEvery(Object.assign({}, p, { health: r.health })), "Tag", "Tagen")}.` : s.saved === false ? "Speichern hat nicht geklappt." : "Wird im Verlauf gespeichert …"}</p>
    </div>
    <div class="actions">${queue.length ? `<button class="btn primary" data-act="pc-next">Nächste: ${esc(nm(queue[0]))}</button>` : ""}<button class="btn" data-act="back">Zur Pflanze</button></div>`
  };
}
async function runPhotoCheck(file) {
  const s = S.sheet, p = getP(s && s.id);
  if (!s || !p || !file) return;
  const ta = $("#pc-text");
  s.text = ta ? str(ta.value, 400) : (s.text || "");
  s.stage = "busy"; s.preview = "";
  renderSheet();
  const cur = await shrink(file, 1600);
  if (S.sheet !== s) return;
  s.blob = cur;
  s.preview = URL.createObjectURL(cur);
  renderSheet();
  const images = [cur];
  const last = lastPhoto(p);
  let prevDate = null;
  const max = (S.imgLimits && S.imgLimits.maxCount) || 1;
  if (last && typeof last.photoId === "string" && max > 1) {
    try {
      const res = await fetch(photoUrl(last.photoId));
      if (res.ok) { images.push(await res.blob()); prevDate = last.d; }
    } catch { /* compare without the previous photo */ }
  }
  s.ctl = new AbortController();
  try {
    const raw = await S.sample.json(doctorPrompt(p, s.text, images.length, prevDate), { modelTier: "default", images, signal: s.ctl.signal, cache: false, feature: "photocheck" });
    if (S.sheet !== s) return;
    s.result = normalizeDiag(raw);
    s.stage = "result";
    renderSheet();
    savePhotoCheck(s, p.id);
  } catch (e) {
    if (S.sheet !== s) return;
    s.stage = "error";
    s.error = e && e.code === "cancelled" ? "Abgebrochen. Du kannst es nochmals versuchen." : aiErr(e);
    renderSheet();
  }
}
async function savePhotoCheck(s, id) {
  const r = s.result;
  try {
    const photoId = await uploadPhoto(s.blob, true);
    const extra = { health: r.health, photoId, note: r.summary + (r.actions[0] ? ` Nächster Schritt: ${r.actions[0]}` : "") };
    if (r.trend !== "unklar") extra.trend = r.trend;
    const entry = mkEntry("doctor", extra);
    await writePlant(id, cur => ({ health: r.health, photoId, log: pushLog(cur, entry) }));
    s.saved = true;
  } catch (e) {
    s.saved = false;
    if (e && e.code) writeErr(e);
  }
  if (S.sheet === s) {
    const el = $("#pc-save");
    if (el) el.textContent = s.saved ? `Im Verlauf gespeichert. Nächster Foto-Check in ${plural(photoEvery(Object.assign({}, getP(id) || {}, { health: r.health })), "Tag", "Tagen")}.` : "Speichern hat nicht geklappt. Prüfe die Verbindung.";
  }
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg, actionLabel, action) {
  const t = $("#toast");
  t.innerHTML = `<span>${esc(msg)}</span>${actionLabel ? `<button type="button">${esc(actionLabel)}</button>` : ""}`;
  t.hidden = false;
  if (actionLabel) t.querySelector("button").onclick = () => { t.hidden = true; clearTimeout(toastTimer); action(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, actionLabel ? 6000 : 3000);
}

/* ---------- events ---------- */
async function copyPlan(btn) {
  const text = planText();
  const ta = $("#plan-text");
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Kopiert"; toast("Plan kopiert. Füg ihn in eine Nachricht ein.");
    setTimeout(() => { if (btn.isConnected) btn.textContent = "Text kopieren"; }, 3000);
  } catch {
    if (ta) { ta.hidden = false; ta.value = text; ta.focus(); ta.select(); }
    btn.textContent = "Text unten markieren und kopieren";
  }
}
app.addEventListener("click", e => {
  if (e.target.closest("label, input, select, textarea")) return;
  if (e.target.closest("summary")) return;
  const st = e.target.closest("[data-export],[data-acct]");
  if (st) {
    if (st.hasAttribute("data-export")) return doExport(st);
    return acctAction(st.dataset.acct, st);
  }
  const t = e.target.closest("[data-find],[data-have],[data-guide],[data-guide-name],[data-adopt],[data-fert-all],[data-water],[data-snooze],[data-fert],[data-doctor],[data-water-all],[data-water-room],[data-month],[data-month-toggle],[data-sort],[data-clear-filter],[data-hist-more],[data-share-plan],[data-new],[data-bulk],[data-scan],[data-add],[data-sketch-all],[data-sketch-stop],[data-photo-every],[data-day],[data-room],[data-copy-plan],[data-scan-new],[data-repot],[data-repot-later],[data-open]");
  if (!t) return;
  if (t.hasAttribute("data-find")) return runFinder();
  if (t.hasAttribute("data-have")) { const n = str(S.finder.have, 60); if (n) openGuide({ name: n }); else { const el = $("#n-have"); if (el) el.focus(); } return; }
  if (t.hasAttribute("data-guide")) return openGuide({ id: t.dataset.guide });
  if (t.hasAttribute("data-guide-name") || t.hasAttribute("data-adopt")) {
    const x = S.finder.result && S.finder.result[clampInt(t.dataset.guideName ?? t.dataset.adopt, 0, 9, 0)];
    if (!x) return;
    return t.hasAttribute("data-adopt") ? openSheet("form", { prefill: { name: x.name, species: x.species, room: S.finder.room } }) : openGuide({ name: x.name, species: x.species });
  }
  if (t.hasAttribute("data-fert-all")) return fertAll();
  if (t.hasAttribute("data-repot")) return tick(t, t.dataset.repot, repot);
  if (t.hasAttribute("data-repot-later")) return repotLater(t.dataset.repotLater);
  if (t.hasAttribute("data-scan")) return openSheet("scan", {});
  if (t.hasAttribute("data-scan-new")) return openSheet("scan", { fromNew: true });
  if (t.hasAttribute("data-add")) return openSheet("add", {});
  if (t.hasAttribute("data-sketch-all")) return sketchAll();
  if (t.hasAttribute("data-sketch-stop")) { if (S.batch) { S.batch.stop = true; render(); } return; }
  if (t.hasAttribute("data-photo-every")) return savePhotoEvery(clampInt(t.dataset.photoEvery, 0, 90, 14));
  if (t.hasAttribute("data-water")) return tick(t, t.dataset.water, water);
  if (t.hasAttribute("data-snooze")) return openSheet("snooze", { id: t.dataset.snooze });
  if (t.hasAttribute("data-fert")) return tick(t, t.dataset.fert, fertilize);
  if (t.hasAttribute("data-doctor")) return openSheet("doctor", { id: t.dataset.doctor });
  if (t.hasAttribute("data-water-all")) return waterAll();
  if (t.hasAttribute("data-water-room")) return waterAll(t.dataset.waterRoom);
  if (t.hasAttribute("data-new")) return openSheet("form", {});
  if (t.hasAttribute("data-bulk")) return openSheet("bulk", {});
  if (t.hasAttribute("data-day")) {
    S.day = clampInt(t.dataset.day, 0, CAL_DAYS - 1, 0);
    if (S.month !== null) S.month = addDays(today(), S.day).slice(0, 7);
    render();
    return showDay();
  }
  if (t.hasAttribute("data-month-toggle")) { S.month = S.month === null ? addDays(today(), S.day).slice(0, 7) : null; render(); showDay("auto"); return; }
  if (t.hasAttribute("data-month")) { S.month = SC.addMonths(S.month + "-01", Number(t.dataset.month)).slice(0, 7); return render(); }
  if (t.hasAttribute("data-sort")) { S.filter.sort = t.dataset.sort; return render(); }
  if (t.hasAttribute("data-clear-filter")) { S.filter.q = ""; S.filter.room = ""; return render(); }
  if (t.hasAttribute("data-hist-more")) { S.histMax += 60; return render(); }
  if (t.hasAttribute("data-share-plan")) { navigator.share({ title: "Giessplan", text: planText() }).catch(() => {}); return; }
  if (t.hasAttribute("data-room")) { S.filter.room = t.dataset.room; return render(); }
  if (t.hasAttribute("data-copy-plan")) return copyPlan(t);
  if (t.hasAttribute("data-open")) return openSheet("detail", { id: t.dataset.open });
});
function showDay(behavior = "smooth") {
  const b = app.querySelector(`.strip [data-day="${S.day}"]`);
  if (b && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "center", behavior });
}
/* Aufgeklappte Gruppen merken, damit sie beim Neuzeichnen offen bleiben */
app.addEventListener("toggle", e => { const g = e.target.dataset && e.target.dataset.group; if (g) S.open[e.target.open ? "add" : "delete"](g); }, true);
app.addEventListener("keydown", e => {
  const enterAct = { "key-in": "key-save", "join-code": "join", "hh-name": "hh-name-save", "pw-new": "pw-save" }[e.target.id];
  if (e.key === "Enter" && enterAct) { e.preventDefault(); acctAction(enterAct, e.target); return; }
  if (e.key === "Enter" && e.target.id === "n-have") { e.preventDefault(); const n = str(e.target.value, 60); if (n) openGuide({ name: n }); return; }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches("li[data-open]")) { e.preventDefault(); openSheet("detail", { id: e.target.dataset.open }); }
});
app.addEventListener("input", e => {
  if (e.target.id === "search") { S.filter.q = e.target.value; render(); }
  syncFinder(e.target);
});
const FINDER_KEYS = { "n-light": "light", "n-effort": "effort", "n-size": "size", "n-room": "room", "n-wish": "wish", "n-have": "have" };
function syncFinder(el) {
  if (!el || !el.id) return;
  if (FINDER_KEYS[el.id]) S.finder[FINDER_KEYS[el.id]] = str(el.value, 160);
  if (el.id === "n-pets") S.finder.pets = !!el.checked;
}
document.addEventListener("wheel", e => {
  const el = e.target.closest && e.target.closest(".hscroll");
  if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  const max = el.scrollWidth - el.clientWidth;
  if (max <= 0) return;
  const next = Math.max(0, Math.min(max, el.scrollLeft + e.deltaY));
  if (next === el.scrollLeft) return;
  el.scrollLeft = next;
  e.preventDefault();
}, { passive: false });
app.addEventListener("change", e => {
  syncFinder(e.target);
  if (e.target.id === "imp-file") { const f = e.target.files && e.target.files[0]; if (f) doImport(f); e.target.value = ""; return; }
  if (e.target.dataset && e.target.dataset.photocheck) {
    const file = e.target.files && e.target.files[0];
    if (file) { openSheet("photocheck", { id: e.target.dataset.photocheck }); runPhotoCheck(file); }
    e.target.value = "";
    return;
  }
  if (e.target.id === "plan-from" || e.target.id === "plan-to") {
    const r = planRange();
    S.plan = { from: $("#plan-from").value || r.from, to: $("#plan-to").value || r.to };
    if (S.plan.to < S.plan.from) S.plan.to = S.plan.from;
    render();
  }
});
panel.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) return closeSheet();
  const a = e.target.closest("[data-act]");
  const s = S.sheet;
  if (!a || !s) return;
  const id = s.id;
  switch (a.dataset.act) {
    case "water": water(id); break;
    case "snooze": openSheet("snooze", { id, from: "detail" }); break;
    case "snooze-n": snooze(id, clampInt(a.dataset.days, 1, 14, 1)); if (s.from === "detail") openSheet("detail", { id }); else closeSheet(); break;
    case "fert": fertilize(id); break;
    case "repot": repot(id); break;
    case "potted": potted(id); break;
    case "cutting": openSheet("cutting", { id }); break;
    case "open-plant": openSheet("detail", { id: a.dataset.id }); break;
    case "timeline": openSheet("timeline", { id, sel: [] }); break;
    case "tl-sel": {
      const pid = a.dataset.photo;
      s.sel = s.sel || [];
      if (s.sel.includes(pid)) s.sel = s.sel.filter(x => x !== pid);
      else { s.sel.push(pid); if (s.sel.length > 2) s.sel.shift(); }
      s.cmp = null; s.cmpErr = ""; s.cmpSaved = false; s.delId = null;
      renderSheet();
      if (s.sel.length === 2) { const c = $("#cmp"); if (c && c.scrollIntoView) c.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      break;
    }
    case "tl-clear": s.sel = []; s.cmp = null; s.cmpErr = ""; renderSheet(); break;
    case "tl-compare": runCompare(); break;
    case "tl-cmp-save": saveCompare(a); break;
    case "tl-cover": writePlant(id, () => ({ photoId: a.dataset.photo })).then(() => { toast("Titelbild geändert"); if (S.sheet === s) renderSheet(); }).catch(writeErr); break;
    case "tl-del": timelineDelete(a.dataset.photo); break;
    case "checkin": openSheet("checkin", { id }); break;
    case "doctor": openSheet("doctor", { id }); break;
    case "guide": openGuide({ id }); break;
    case "guide-run": runGuide(); break;
    case "guide-adopt": openSheet("form", { prefill: { name: s.name, species: s.species || "", room: S.finder.room } }); break;
    case "edit": openSheet("form", { id }); break;
    case "back": openSheet("detail", { id }); break;
    case "delete":
      if (!s.confirmDel) { s.confirmDel = true; renderSheet(); } else deletePlant(id);
      break;
    case "hint-accept": setInterval_(id, clampInt(a.dataset.days, 1, 90, 7), a); break;
    case "hint-dismiss":
      a.disabled = true;
      writePlant(id, () => ({ intervalSetAt: new Date().toISOString() })).catch(writeErr);
      break;
    case "suggest": formSuggest(); break;
    case "photocheck": openSheet("photocheck", { id }); break;
    case "add-scan": openSheet("scan", {}); break;
    case "add-manual": openSheet("form", {}); break;
    case "add-bulk": openSheet("bulk", {}); break;
    case "resketch":
      a.disabled = true; a.textContent = "Skizze wird gezeichnet …";
      makeSketch(id).then(() => toast("Neue Skizze gespeichert")).catch(e => toast(e && e.code === "bad_svg" ? "Die Skizze ist nicht gelungen. Versuch es nochmals." : aiErr(e)));
      break;
    case "pc-next": { const q = photoQueue(id); if (q.length) openSheet("photocheck", { id: q[0].id }); break; }
    case "pc-stop": case "scan-stop": if (s.ctl) s.ctl.abort(); break;
    case "scan-manual": openSheet("form", {}); break;
    case "scan-room":
      s.draft.room = a.dataset.room;
      $("#s-room").value = "";
      panel.querySelectorAll("#s-rooms .pill").forEach(b => b.setAttribute("aria-pressed", String(b === a)));
      $("#s-err").textContent = "";
      break;
    case "scan-alt": scanAlt(clampInt(a.dataset.i, 0, 1, 0), a); break;
    case "scan-save": scanSave(!!a.dataset.next, a); break;
    case "bulk-suggest": bulkSuggest(); break;
    case "bulk-create": bulkCreate(); break;
    case "doc-run": doctorRun(); break;
    case "doc-photo-del": {
      const i = clampInt(a.dataset.i, 0, 3, 0);
      const x = s.photos && s.photos[i];
      if (x) { try { URL.revokeObjectURL(x.url); } catch { /* ignore */ } s.photos.splice(i, 1); docPhotosUpdate(s); }
      break;
    }
    case "doc-stop": if (s.ctl) s.ctl.abort(); break;
    case "doc-save": doctorSave(); break;
    case "doc-interval": if (s.result && s.result.intervalDays) setInterval_(id, s.result.intervalDays, a, `Giessintervall jetzt ${s.result.intervalDays} Tage`); break;
  }
});
panel.addEventListener("change", e => {
  const s = S.sheet, id = e.target.id;
  if (!s) return;
  const file = e.target.files && e.target.files[0];
  if ((id === "f-photo" || id === "c-photo") && file) { const l = panel.querySelector(`label.btn[for="${id}"] span`); if (l) l.textContent = "Foto gewählt, antippen zum Ändern"; }
  if ((id === "scan-cam" || id === "scan-lib") && file) startScan(file);
  if ((id === "pc-cam" || id === "pc-lib") && file) runPhotoCheck(file);
  if ((id === "tl-cam" || id === "tl-lib") && file) { timelineUpload(file); e.target.value = ""; }
  if ((id === "d-cam" || id === "d-lib") && e.target.files.length) { docAddFiles([...e.target.files]); e.target.value = ""; }
});
panel.addEventListener("input", e => {
  const s = S.sheet;
  if (s && s.mode === "scan" && e.target.id === "s-room" && e.target.value.trim()) {
    s.draft.room = str(e.target.value, 60);
    panel.querySelectorAll("#s-rooms .pill").forEach(b => b.setAttribute("aria-pressed", "false"));
  }
  if (s && s.mode === "scan" && /^s-(interval|amount|light|fert)$/.test(e.target.id)) {
    syncScan(s);
    const pr = $("#s-profile");
    if (pr) pr.innerHTML = profileChips(s.draft);
  }
});
async function saveSetting(patch, msg) {
  if (!S.canWrite) return;
  const prev = S.settings;
  S.settings = Object.assign({}, S.settings, patch);
  render();
  try { await S.db.doc("settings/app").set(Object.assign({}, S.settings)); toast(msg); }
  catch (e) { S.settings = prev; render(); writeErr(e); }
}
const savePhotoEvery = v => saveSetting({ photoCheckDays: v }, v ? `Foto-Check alle ${v} Tage` : "Foto-Check ausgeschaltet");
/* Tippen neben den Dialog schliesst ihn, ausser es stehen schon Eingaben drin */
sheetEl.addEventListener("click", e => { if (e.target === sheetEl && !(S.sheet && S.sheet.dirty)) closeSheet(); });
panel.addEventListener("input", () => { if (S.sheet) S.sheet.dirty = true; });
/* Am Kopf nach unten ziehen schliesst den Dialog */
let drag = null;
panel.addEventListener("pointerdown", e => {
  if (!e.isPrimary || !e.target.closest(".sheet-head") || e.target.closest("button")) return;
  drag = { y: e.clientY, t: e.timeStamp, dy: 0 };
  try { panel.setPointerCapture(e.pointerId); } catch { /* geht auch ohne */ }
});
panel.addEventListener("pointermove", e => {
  if (!drag) return;
  drag.dy = Math.max(0, e.clientY - drag.y) * (S.sheet && S.sheet.dirty ? 0.2 : 1);
  panel.style.transition = "none";
  panel.style.transform = drag.dy ? `translateY(${drag.dy}px)` : "";
});
function dragEnd(e) {
  if (!drag) return;
  const { dy, t } = drag, fast = dy > 40 && dy / Math.max(1, e.timeStamp - t) > 0.6;
  drag = null;
  panel.style.transition = "";
  if (e.type === "pointerup" && !(S.sheet && S.sheet.dirty) && (dy > 120 || fast)) closeSheet(); else panel.style.transform = "";
}
panel.addEventListener("pointerup", dragEnd);
panel.addEventListener("pointercancel", dragEnd);
document.addEventListener("keydown", e => { if (e.key === "Escape" && S.sheet) closeSheet(); });
window.addEventListener("hashchange", () => { window.scrollTo(0, 0); render(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && S.loaded) render(); });

/* ---------- start ---------- */
(async function init() {
  render();
  const timer = setTimeout(() => { S.stale = true; if (!S.loaded) S.loaded = true; render(); }, 10000);
  const use = n => (window.claude && typeof window.claude.use === "function") ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
  const [db, user, assets, sample] = await Promise.all([use("db"), use("user"), use("assets"), use("sample")]);
  S.db = db; S.user = user; S.assets = assets; S.sample = sample;
  if (user) {
    try { S.uid = await user.id(); } catch { S.uid = null; }
    try { const c = await user.can("data.write"); if (c === false) S.canWrite = false; } catch { /* keep inputs */ }
  }
  if (sample) { try { const l = await sample.limits(); S.imgLimits = (l && l.images) || null; } catch { S.imgLimits = null; } }
  if (!db) { clearTimeout(timer); S.dbMissing = true; S.canWrite = false; S.loaded = true; render(); return; }
  db.doc("settings/app").onSnapshot(snap => {
    const d = snap.exists ? snap.data() : {};
    S.settings = { photoCheckDays: clampInt(d && d.photoCheckDays, 0, 90, 14), seasonal: !(d && d.seasonal === false) };
    if (S.loaded) render();
  }, () => {});
  db.collection("plants").onSnapshot(snap => {
    S.plants = snap.docs.map(d => Object.assign({ id: d.id }, d.data()));
    S.loaded = true;
    if (!snap.metadata.fromCache) { clearTimeout(timer); S.stale = false; }
    render();
  }, err => {
    clearTimeout(timer);
    S.loaded = true; S.stale = false;
    S.dbError = (err && err.code) || "unavailable";
    render();
  });
})();
