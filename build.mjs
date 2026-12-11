// Tõmbab AikuHome Yaga kuulutused, klassifitseerib ja kirjutab dist/index.html
import fs from "node:fs";
import { classify } from "./classify.mjs";

const SHOP = 8317523, BASE = "https://www.yaga.ee";
const CACHE_FILE = process.env.CACHE_FILE || ".cache/details.json";
const H = { "user-agent": "Mozilla/5.0 (compatible; AikuHomeSiteBuilder/1.0)", accept: "application/json" };

async function getJson(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: H });
      if (r.ok) return await r.json();
      if (r.status === 404) return null;
      console.warn(`HTTP ${r.status} ${url}`);
    } catch (e) { console.warn(`ERR ${e.message} ${url}`); }
    await new Promise(r => setTimeout(r, 1500 * (i + 1)));
  }
  throw new Error("Päring ebaõnnestus: " + url);
}

// 1) kõik avaldatud kuulutused
const live = [];
for (let o = 0; ; o += 32) {
  const j = await getJson(`${BASE}/api/product/?shopId=${SHOP}&status=published&offset=${o}&limit=32`);
  const l = j?.data?.list ?? [];
  live.push(...l);
  if (l.length < 32) break;
}
if (live.length < 50) throw new Error(`Liiga vähe kuulutusi (${live.length}) – jätan olemasoleva saidi puutumata`);
console.log("avaldatud:", live.length);

// 2) detailid (pealkiri, seisukord) – ainult uutele, vanad tulevad vahemälust
let cache = {};
try { cache = JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")); } catch {}
const need = live.filter(x => !cache[x.slug]);
console.log("uusi detailpäringuid:", need.length);
let idx = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (idx < need.length) {
    const x = need[idx++];
    const j = await getJson(`${BASE}/api/product/${x.slug}`);
    const d = j?.data;
    if (!d) continue;
    const title = String(d.description || "").split("\n")[0].trim();
    cache[x.slug] = [title, d.condition?.name || ""];
  }
}));
fs.mkdirSync(CACHE_FILE.replace(/[^/]+$/, "") || ".", { recursive: true });
const liveSet = new Set(live.map(x => x.slug));
for (const s of Object.keys(cache)) if (!liveSet.has(s)) delete cache[s]; // müüdud/kustutatud
fs.writeFileSync(CACHE_FILE, JSON.stringify(cache));

// 3) klassifitseeri
const cut = t => { t = t.replace(/\s+/g, " ").trim(); if (t.length <= 72) return t; const c = t.slice(0, 72); return c.slice(0, c.lastIndexOf(" ") > 40 ? c.lastIndexOf(" ") : 72) + "…"; };
const rows = [], counts = {};
for (const x of live) {
  const d = cache[x.slug]; if (!d || !d[0]) continue;
  const cat = classify(x.slug, d[0]); if (!cat) continue;
  const img = x.images?.[0]?.fileName?.replace(/\.jpe?g$/i, "") || "";
  rows.push([x.slug, cut(d[0]), Number(x.price), d[1], img, cat]);
  counts[cat] = (counts[cat] || 0) + 1;
}
console.log("saidil:", rows.length, JSON.stringify(counts));
if (rows.length < 50) throw new Error("Klassifitseeritud ridu liiga vähe");

// 4) kirjuta leht (HTML-turvaline JSON)
const json = JSON.stringify(rows).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028|\u2029/g, "");
let html = fs.readFileSync("template.html", "utf8");
html = html.replace("/*__DATA__*/[]", json);
const stamp = new Date().toLocaleString("et-EE", { timeZone: "Europe/Tallinn" });
html = html.replace("</body>", `<!-- uuendatud ${stamp} -->\n</body>`);
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", html);
fs.writeFileSync("dist/.nojekyll", "");
