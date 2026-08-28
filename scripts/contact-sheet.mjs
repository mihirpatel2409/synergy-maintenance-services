/**
 * Builds labelled contact sheets from a folder of candidate JPEGs so a batch of
 * photos can be reviewed in a few images instead of one request per file.
 *
 * Run: node scripts/contact-sheet.mjs <srcDir> <outPrefix> [minBytes]
 */
import sharp from "sharp";
import fs from "fs";
import path from "path";

const [srcDir, outPrefix, minBytesArg] = process.argv.slice(2);
const MIN = Number(minBytesArg ?? 100000);

const CELL_W = 340;
const CELL_H = 240;
const LABEL_H = 26;
const COLS = 5;
const ROWS = 4;
const PER_SHEET = COLS * ROWS;

const files = fs
  .readdirSync(srcDir)
  .filter((f) => /\.(jpe?g|png)$/i.test(f))
  .filter((f) => fs.statSync(path.join(srcDir, f)).size >= MIN)
  .sort();

console.log(`${files.length} candidates >= ${MIN} bytes`);

for (let sheet = 0; sheet * PER_SHEET < files.length; sheet += 1) {
  const batch = files.slice(sheet * PER_SHEET, (sheet + 1) * PER_SHEET);
  const composites = [];

  for (let i = 0; i < batch.length; i += 1) {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const left = col * CELL_W;
    const top = row * (CELL_H + LABEL_H);

    try {
      const buf = await sharp(path.join(srcDir, batch[i]), { failOn: "none" })
        .rotate()
        .resize(CELL_W - 4, CELL_H - 4, { fit: "cover" })
        .jpeg({ quality: 78 })
        .toBuffer();
      composites.push({ input: buf, left: left + 2, top: top + 2 });
    } catch {
      console.log("skip (unreadable)", batch[i]);
      continue;
    }

    const label = batch[i].replace(/\.(jpe?g|png)$/i, "");
    const svg = Buffer.from(
      `<svg width="${CELL_W}" height="${LABEL_H}"><rect width="100%" height="100%" fill="#0b1a2b"/>` +
        `<text x="6" y="18" font-family="monospace" font-size="15" fill="#7ee0b0">${label}</text></svg>`,
    );
    composites.push({ input: svg, left, top: top + CELL_H });
  }

  const out = `${outPrefix}-${String(sheet + 1).padStart(2, "0")}.jpg`;
  await sharp({
    create: {
      width: COLS * CELL_W,
      height: ROWS * (CELL_H + LABEL_H),
      channels: 3,
      background: "#05101d",
    },
  })
    .composite(composites)
    .jpeg({ quality: 80 })
    .toFile(out);
  console.log("wrote", out, batch.length, "cells");
}
