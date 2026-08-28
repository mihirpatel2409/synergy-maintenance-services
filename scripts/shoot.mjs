/** Dev-only: capture section screenshots for visual review. */
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const url = process.argv[2] ?? "http://localhost:3000/";
const shots = process.argv.slice(3);

await mkdir(".preview", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1512, height: 950 },
  deviceScaleFactor: 1,
});

await page.goto(url, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(2500);

for (const spec of shots) {
  const [name, selector] = spec.split("=");
  try {
    if (!selector) {
      await page.screenshot({ path: `.preview/${name}.png` });
    } else {
      const el = page.locator(selector).first();
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(1400);
      await el.screenshot({ path: `.preview/${name}.png` });
    }
    console.log(`.preview/${name}.png`);
  } catch (error) {
    console.error(`FAILED ${name}: ${error.message}`);
  }
}

await browser.close();
