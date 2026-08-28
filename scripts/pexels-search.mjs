/**
 * Scrapes Pexels search result pages for photo IDs, then downloads large
 * renditions from the Pexels CDN into `.tmp-industry/<slug>/`.
 *
 * Run: node scripts/pexels-search.mjs <slug> "<query>" ["<query>" ...]
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, ".tmp-industry");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const HEADERS = {
  "User-Agent": UA,
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

async function searchIds(query) {
  const url = `https://www.pexels.com/search/${encodeURIComponent(query)}/?orientation=landscape`;
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) {
    console.log("  search HTTP", res.status, query);
    return [];
  }
  const body = await res.text();
  const ids = new Set();
  for (const m of body.matchAll(/images\.pexels\.com\/photos\/(\d+)\//g)) {
    ids.add(m[1]);
  }
  for (const m of body.matchAll(/pexels\.com\/photo\/[a-z0-9-]*?(\d+)\//gi)) {
    ids.add(m[1]);
  }
  return [...ids];
}

async function downloadPhoto(id, dest) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 30000) throw new Error(`too small (${buf.length})`);
  fs.writeFileSync(dest, buf);
  return buf.length;
}

const [slug, ...queries] = process.argv.slice(2);
if (!slug || queries.length === 0) {
  console.error('Usage: node scripts/pexels-search.mjs <slug> "<query>" ...');
  process.exit(1);
}

const dir = path.join(OUT, slug);
fs.mkdirSync(dir, { recursive: true });
const manifestPath = path.join(dir, "pexels.json");
const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : [];
const seen = new Set(manifest.map((m) => m.id));

for (const q of queries) {
  const ids = await searchIds(q);
  console.log(`"${q}" -> ${ids.length} ids`);
  for (const id of ids) {
    if (seen.has(id)) continue;
    seen.add(id);
    const file = `px-${id}.jpg`;
    try {
      const bytes = await downloadPhoto(id, path.join(dir, file));
      manifest.push({
        id,
        file,
        bytes,
        query: q,
        landing: `https://www.pexels.com/photo/${id}/`,
        license: "Pexels licence (royalty-free)",
      });
    } catch (err) {
      console.log("  skip", id, err.message);
    }
  }
  await new Promise((r) => setTimeout(r, 1200));
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`saved ${manifest.length} total -> ${dir}`);
