/** Dev-only: rasterise selected SVGs to PNG so they can be eyeballed. */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const keys = process.argv.slice(2);
await mkdir(".preview", { recursive: true });

for (const key of keys) {
  await sharp(`public/art/${key}.svg`, { density: 144 })
    .resize(760)
    .png()
    .toFile(`.preview/${key}.png`);
  console.log(`.preview/${key}.png`);
}
