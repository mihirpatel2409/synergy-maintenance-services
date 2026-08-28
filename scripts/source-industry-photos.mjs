/**
 * Searches Openverse for human-cleaner-in-context photography per industry and
 * downloads candidates into `.tmp-industry/<slug>/` alongside a manifest that
 * records licence + attribution for each file.
 *
 * Openverse ANDs every term, so queries are kept to two or three words and run
 * in batches. Wikimedia originals rate-limit aggressively, hence the backoff.
 *
 * Run: node scripts/source-industry-photos.mjs [slug ...]
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, ".tmp-industry");

const UA =
  "SynergyCleaningAssetBot/1.0 (website imagery sourcing; contact: dev@synergy.local)";

const QUERIES = {
  government: [
    "janitor hallway",
    "cleaner corridor",
    "custodian mopping",
    "office cleaner",
    "cleaning staff office",
  ],
  retail: [
    "supermarket cleaning",
    "store cleaner",
    "shop floor mopping",
    "mall cleaner",
    "grocery cleaning",
  ],
  manufacturing: [
    "factory cleaning",
    "cleaning machinery",
    "workshop sweeping",
    "plant cleaning worker",
    "washing machinery worker",
  ],
  "public-infrastructure": [
    "station cleaning",
    "platform cleaning",
    "airport cleaning",
    "terminal cleaner",
    "subway cleaning",
  ],
  education: [
    "school cleaning",
    "classroom cleaning",
    "custodian school",
    "university cleaning",
  ],
  hospitality: [
    "hotel housekeeping",
    "housekeeping cleaning",
    "hotel cleaning",
    "chambermaid",
  ],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithBackoff(url, opts = {}, tries = 4) {
  for (let attempt = 0; attempt < tries; attempt += 1) {
    const res = await fetch(url, { ...opts, headers: { "User-Agent": UA, ...opts.headers } });
    if (res.status !== 429) return res;
    const wait = 4000 * 2 ** attempt;
    console.log(`   429, waiting ${wait}ms`);
    await sleep(wait);
  }
  return fetch(url, { ...opts, headers: { "User-Agent": UA, ...opts.headers } });
}

async function search(q, page) {
  const url =
    "https://api.openverse.org/v1/images/?" +
    new URLSearchParams({
      q,
      license_type: "all-cc",
      size: "large",
      page_size: "20",
      page: String(page),
      mature: "false",
    });
  const res = await fetchWithBackoff(url);
  if (!res.ok) {
    console.log("  search failed", res.status, q);
    return [];
  }
  const json = await res.json();
  return json.results ?? [];
}

async function download(url, dest) {
  const res = await fetchWithBackoff(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 25000) throw new Error(`too small (${buf.length})`);
  fs.writeFileSync(dest, buf);
  return buf.length;
}

const slugs = process.argv.slice(2).length
  ? process.argv.slice(2)
  : Object.keys(QUERIES);

for (const slug of slugs) {
  const dir = path.join(OUT, slug);
  fs.mkdirSync(dir, { recursive: true });
  const manifestPath = path.join(dir, "manifest.json");
  const manifest = fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
    : [];
  const seen = new Set(manifest.map((m) => m.direct));
  let n = manifest.length;

  console.log(`\n=== ${slug} ===`);
  for (const q of QUERIES[slug] ?? []) {
    for (const page of [1, 2]) {
      const results = await search(q, page);
      console.log(` "${q}" p${page} -> ${results.length}`);
      for (const r of results) {
        if (!r.url || seen.has(r.url)) continue;
        if (r.width && r.height && r.width / r.height < 1.15) continue;
        if (r.width && r.width < 1100) continue;
        seen.add(r.url);
        n += 1;
        const name = `ov-${String(n).padStart(3, "0")}.jpg`;
        try {
          const bytes = await download(r.url, path.join(dir, name));
          manifest.push({
            file: name,
            title: r.title,
            creator: r.creator,
            license: `${r.license}${r.license_version ? "-" + r.license_version : ""}`,
            source: r.source,
            landing: r.foreign_landing_url,
            direct: r.url,
            dims: `${r.width}x${r.height}`,
            bytes,
            query: q,
          });
        } catch (err) {
          console.log("   skip", name, err.message);
        }
        await sleep(250);
      }
      if (results.length < 20) break;
    }
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(` saved ${manifest.length} files -> ${dir}`);
}
