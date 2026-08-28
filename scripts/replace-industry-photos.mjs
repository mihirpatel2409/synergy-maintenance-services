/**
 * Overwrite public/industries/*.jpg with industry+cleaning photos.
 * Run: node scripts/replace-industry-photos.mjs
 */
import sharp from "sharp";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const TMP = path.join(ROOT, ".tmp-img-probe");
const OUT = path.join(ROOT, "public", "industries");
const SVC = path.join(ROOT, "public", "services");
const W = 2000;
const H = 1333;

async function toLandscape(src, dest, { position = "centre" } = {}) {
  const meta = await sharp(src, { failOn: "none" }).rotate().metadata();
  console.log("IN", path.basename(src), `${meta.width}x${meta.height}`);
  await sharp(src, { failOn: "none" })
    .rotate()
    .resize(W, H, { fit: "cover", position })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(dest);
  const outMeta = await sharp(dest).metadata();
  const hash = crypto.createHash("md5").update(fs.readFileSync(dest)).digest("hex");
  console.log("OUT", path.basename(dest), `${outMeta.width}x${outMeta.height}`, hash.slice(0, 12));
  return hash;
}

const jobs = [
  {
    key: "healthcare",
    src: path.join(TMP, "flickr-mop.jpg"),
    position: "centre",
    sourceUrl: "https://www.flickr.com/photos/137169575@N04/24978817211",
    shows:
      "Cleaner mopping polished corridor floor with professional flat mop and cleaning trolley",
  },
  {
    key: "government",
    src: path.join(TMP, "wiki-scrubbers.jpg"),
    position: "centre",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Floor_scrubbers.jpg",
    shows:
      "Walk-behind and robotic floor scrubbers maintaining a marble civic/admin lobby",
  },
  {
    key: "retail",
    src: path.join(TMP, "wm-pudu.jpg"),
    position: "centre",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Moscow,_PUDU_CC1_cleaning_bot_at_Perekryostok_shop,_June_2025_11.jpg",
    shows:
      "Robotic floor scrubber cleaning a supermarket aisle between stocked product shelves",
  },
  {
    key: "education",
    src: path.join(TMP, "edu-spray.jpg"),
    position: "centre",
    sourceUrl: "https://www.flickr.com/photos/157575640@N03/50614760312",
    shows:
      "Staff disinfecting an Art Room classroom door handle with electrostatic sprayer in a school hallway",
  },
  {
    key: "transport",
    src: path.join(TMP, "delta-b.jpg"),
    position: "centre",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Delta_Aircraft_Cleaning_-_49656588072.jpg",
    shows: "PPE-clad cleaner fog-disinfecting aircraft cabin seats and tray tables",
  },
  {
    key: "industrial",
    src: path.join(OUT, "industrial.jpg"),
    position: "centre",
    sourceUrl:
      "https://www.pexels.com/photo/industrial-workers-cleaning-large-floor-surface-37443412/",
    shows:
      "Industrial workers pressure-washing / scrubbing a large facility floor with hoses and PPE",
    preCopy: true,
  },
  {
    key: "manufacturing",
    src: path.join(TMP, "wiki-neo.jpg"),
    position: "centre",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Neo_2_by_Avidbots.jpg",
    shows:
      "Autonomous floor scrubber cleaning polished concrete aisle in a manufacturing/warehouse plant",
  },
  {
    key: "commercial-offices",
    src: path.join(ROOT, "public", "services", "office-cleaning.jpg"),
    position: "centre",
    sourceUrl: "local public/services/office-cleaning.jpg (cleaner mopping office lobby)",
    shows:
      "Uniformed cleaner flat-mopping a modern commercial office tower lobby corridor",
  },
  {
    key: "hospitality",
    src: path.join(TMP, "pex-6195277.jpg"),
    position: "centre",
    sourceUrl: "https://www.pexels.com/photo/6195277/",
    shows:
      "Two uniformed cleaners vacuuming and mopping a modern hotel lounge / hospitality suite",
  },
  {
    key: "public-infrastructure",
    src: path.join(TMP, "wiki-tennant1.jpg"),
    position: "attention",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:TennantSherbourne_01.jpg",
    shows:
      "Industrial floor scrubber staged on a subway/station platform for public transit maintenance",
  },
];

const report = [];
const hashes = new Set();

for (const job of jobs) {
  let src = job.src;
  if (job.preCopy) {
    const bak = path.join(TMP, "industrial-bak.jpg");
    fs.copyFileSync(src, bak);
    src = bak;
  }
  if (!fs.existsSync(src) || fs.statSync(src).size < 5000) {
    throw new Error(`Missing/bad source for ${job.key}: ${src}`);
  }
  const dest = path.join(OUT, `${job.key}.jpg`);
  const hash = await toLandscape(src, dest, { position: job.position });
  if (hashes.has(hash)) throw new Error(`Duplicate MD5 for ${job.key}`);
  hashes.add(hash);
  report.push({
    key: job.key,
    dest: `/industries/${job.key}.jpg`,
    shows: job.shows,
    sourceUrl: job.sourceUrl,
    hash,
  });
}

// Break byte-identical wrong map shared with services/rail-and-transport.jpg
fs.copyFileSync(path.join(OUT, "transport.jpg"), path.join(SVC, "rail-and-transport.jpg"));
console.log("Also updated services/rail-and-transport.jpg");

fs.writeFileSync(path.join(TMP, "industry-report.json"), JSON.stringify(report, null, 2));
console.log("\nDONE", report.length, "industries");
