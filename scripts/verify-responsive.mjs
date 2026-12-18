/**
 * Responsive smoke test: loads each route at four viewports, screenshots the
 * homepage, and fails on horizontal overflow or console errors.
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = "screenshots";
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: "desktop", width: 1920, height: 1080 },
  { name: "laptop", width: 1366, height: 768 },
  { name: "tablet", width: 820, height: 1180 },
  { name: "mobile", width: 390, height: 844 },
];

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/hot-pressure-washing",
  "/services/industrial-sweeping-and-scrubbing",
  "/industries",
  "/industries/healthcare",
  "/contact",
  "/careers",
];

let failures = 0;
const browser = await chromium.launch();

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });

  for (const route of ROUTES) {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });

    await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(400);

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      offenders: [...document.querySelectorAll("body *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.right > document.documentElement.clientWidth + 2;
        })
        .slice(0, 4)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`),
    }));

    // 1px of sub-pixel rounding is tolerable; anything more is a real overflow.
    const overflow = metrics.scrollWidth - metrics.clientWidth;
    const ok = overflow <= 1 && errors.length === 0;
    if (!ok) failures += 1;

    console.log(
      `${ok ? "PASS" : "FAIL"}  ${vp.name.padEnd(8)} ${route.padEnd(46)} overflow=${overflow}px${
        errors.length ? ` errors=${errors.length}` : ""
      }`,
    );
    if (overflow > 1 && metrics.offenders.length) {
      console.log("        offenders:", metrics.offenders.join(" | "));
    }
    for (const e of errors.slice(0, 3)) console.log("        error:", e.slice(0, 160));

    if (route === "/") {
      await page.screenshot({
        path: `${OUT}/home-${vp.name}.png`,
        fullPage: vp.name === "desktop",
      });
    }
    await page.close();
  }
  await context.close();
}

await browser.close();
console.log(`\n${failures === 0 ? "ALL RESPONSIVE CHECKS PASSED" : `${failures} FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
