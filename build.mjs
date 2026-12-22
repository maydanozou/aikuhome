// Tõmbab AikuHome Yaga kuulutused, klassifitseerib ja kirjutab dist/index.html
import fs from "node:fs";
import { classify, CATS } from "./classify.mjs";
import { SITE } from "./config.mjs";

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
  const la = x.listedAt ? Math.floor(Date.parse(x.listedAt) / 86400000) : 0;
  rows.push([x.slug, cut(d[0]), Number(x.price), d[1], img, cat, Number.isFinite(la) ? la : 0]);
  counts[cat] = (counts[cat] || 0) + 1;
}
console.log("saidil:", rows.length, JSON.stringify(counts));
if (rows.length < 50) throw new Error("Klassifitseeritud ridu liiga vähe");

// 4) kirjuta lehed: index.html (avaleht) ja tooted.html (kataloog)
const safe = o => JSON.stringify(o).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028|\u2029/g, "");
const read = f => fs.readFileSync(f, "utf8");
fs.mkdirSync("dist", { recursive: true });

// logo: kui repos on logo.png/jpg/webp, kasutame seda, muidu Yaga profiilipilti
let logo = "https://images.yaga.ee/_user_profile_pictures/8335458-3c36bd0954752537d74f9dc321b30f1e.jpeg?s=300";
for (const ext of ["png", "jpg", "jpeg", "webp", "svg"]) {
  if (fs.existsSync(`logo.${ext}`)) { fs.copyFileSync(`logo.${ext}`, `dist/logo.${ext}`); logo = `logo.${ext}`; break; }
}
const key = (process.env.WEB3FORMS_KEY || (fs.existsSync("contact-key.txt") ? read("contact-key.txt") : "")).replace(/[^A-Za-z0-9-]/g, "");
const ogLogo = /^https?:/.test(logo) ? logo : `https://aikuhome.ee/${logo}`;
const tokens = {
  "{{NAME}}": SITE.name, "{{COMPANY}}": SITE.company, "{{EMAIL}}": SITE.email, "{{PHONE}}": SITE.phone, "{{PHONE_TEXT}}": SITE.phoneText,
  "{{WA_URL}}": `https://wa.me/${SITE.phone.replace(/\D/g, "")}?text=${encodeURIComponent(SITE.whatsappText)}`,
  "{{FACEBOOK}}": SITE.facebook, "{{YAGA}}": SITE.yaga, "{{AIKUPRINT}}": SITE.aikuprint, "{{SITE_URL}}": SITE.url, "{{LOGO_ABS}}": ogLogo,
};
const compose = html => {
  html = html.replace(/(property="og:image" content=")\{\{LOGO\}\}/g, `$1${ogLogo}`).replace("{{CSS}}", read("shared.css")).replace("{{HEADER}}", read("header.html")).replace("{{FOOTER}}", read("footer.html")).replace("{{I18N}}", () => read("i18n.js")).replaceAll("{{LOGO}}", logo).replace("{{WEB3FORMS_KEY}}", key);
  for (const [k, v] of Object.entries(tokens)) html = html.replaceAll(k, v);
  return html;
};
const siteJs = safe({ email: SITE.email, yaga: SITE.yaga });

const usedCats = CATS.filter(c => counts[c.id]);
const catinfo = usedCats.map(c => { const f = rows.find(r => r[5] === c.id && r[4]); return { id: c.id, name: c.name, n: counts[c.id], s: f?.[0] || "", i: f?.[4] || "" }; });

fs.writeFileSync("dist/index.html", compose(read("home.html")).replace("/*__CATINFO__*/[]", safe(catinfo)));
fs.writeFileSync("dist/tooted.html", compose(read("catalog.html")).replace("/*__DATA__*/[]", safe(rows)).replace("/*__CATS__*/[]", safe(usedCats)).replace("/*__SITE__*/{}", siteJs));
fs.writeFileSync("dist/.nojekyll", "");
console.log("kirjutatud: index.html, tooted.html");
