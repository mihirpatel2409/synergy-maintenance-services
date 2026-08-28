/**
 * Emits the standalone logo suite into `public/brand`.
 *
 * The geometry is duplicated here rather than imported from the TSX component
 * because this script has to run under plain Node with no build step. The two
 * must stay in sync — `src/components/brand/logo-geometry.ts` is the source of
 * truth, and these constants are a mirror of it.
 *
 * Run: npm run brand:export
 */

import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "brand");

const S_PATH = "M48 21A16 11 0 1 0 32 32A16 11 0 1 1 16 43";
const S_STROKE = 9;
/* Sits clear of the S's top-right terminal — at the original centre the
   sparkle's left point cut into the stroke. */
const SPARKLE =
  "M54 4C54.78 8.16 56.34 9.72 60.5 10.5C56.34 11.28 54.78 12.84 54 17C53.22 12.84 51.66 11.28 47.5 10.5C51.66 9.72 53.22 8.16 54 4Z";

const BLUE = "#0A4DCE";
const EMERALD = "#00C875";
const NAVY = "#081C34";
const WHITE = "#FFFFFF";

function gradient(id) {
  return `<linearGradient id="${id}" x1="14" y1="8" x2="54" y2="58" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${BLUE}"/>
      <stop offset="42%" stop-color="${BLUE}"/>
      <stop offset="68%" stop-color="${EMERALD}"/>
      <stop offset="100%" stop-color="${EMERALD}"/>
    </linearGradient>`;
}

/** @param tone "brand" | "white" | "navy" */
function markBody(tone, idSuffix = "") {
  const gid = `g${idSuffix}`;
  const stroke = tone === "brand" ? `url(#${gid})` : tone === "white" ? WHITE : NAVY;
  const sparkle = tone === "brand" ? EMERALD : tone === "white" ? WHITE : NAVY;
  const defs = tone === "brand" ? `<defs>${gradient(gid)}</defs>` : "";

  return `${defs}
  <path d="${S_PATH}" stroke="${stroke}" stroke-width="${S_STROKE}" fill="none"/>
  <path d="${SPARKLE}" fill="${sparkle}"/>`;
}

function iconOnly(tone) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Synergy Maintenance Services">
  ${markBody(tone)}
</svg>`;
}

/**
 * Wordmark drawn as live text.
 *
 * Satoshi cannot be embedded here, so the stack ends in a generic `sans-serif`
 * — without it, renderers that lack the named faces fall back to a serif and
 * the lockup comes out looking like a law firm. Before sending anything to
 * print, open the file in Illustrator and convert the type to outlines using
 * the licensed Satoshi.
 */
const DISPLAY_STACK =
  "Satoshi, 'General Sans', 'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif";
const BODY_STACK = "Inter, 'Helvetica Neue', Arial, sans-serif";

function wordmark(tone, size, anchor = "start", x = 0) {
  const text = tone === "white" ? WHITE : NAVY;
  const sub = tone === "white" ? "rgba(255,255,255,0.62)" : "#3A5578";
  return `<text x="${x}" y="0" text-anchor="${anchor}" font-family="${DISPLAY_STACK}" font-weight="700" font-size="${size}" letter-spacing="${r2(size * 0.055)}" fill="${text}">SYNERGY</text>
  <text x="${x}" y="${r2(size * 0.66)}" text-anchor="${anchor}" font-family="${BODY_STACK}" font-weight="500" font-size="${r2(size * 0.235)}" letter-spacing="${r2(size * 0.056)}" fill="${sub}">MAINTENANCE SERVICES</text>`;
}

const r2 = (n) => Math.round(n * 100) / 100;

function horizontal(tone) {
  // The mark is shifted left so its own optical edge, not the 64-unit
  // artboard's empty margin, defines the lockup's left boundary.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 232 76" width="232" height="76" role="img" aria-label="Synergy Maintenance Services">
  <g transform="translate(-9 5)">${markBody(tone, "h")}</g>
  <g transform="translate(64 40)">${wordmark(tone, 26)}</g>
</svg>`;
}

function vertical(tone) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 142" width="200" height="142" role="img" aria-label="Synergy Maintenance Services">
  <g transform="translate(66 -2)">${markBody(tone, "v")}</g>
  <g transform="translate(100 108)">${wordmark(tone, 30, "middle", 0)}</g>
</svg>`;
}

/** Favicon: the mark alone, optically enlarged because small sizes eat detail. */
function favicon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <g transform="translate(32 32) scale(1.12) translate(-32 -32)">${markBody("brand", "f")}</g>
</svg>`;
}

/** App icon: mark reversed out of the brand navy, with safe-area padding. */
function appIcon() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0D2440"/>
      <stop offset="100%" stop-color="#04101F"/>
    </linearGradient>
    ${gradient("ga")}
  </defs>
  <rect width="180" height="180" rx="40" fill="url(#bg)"/>
  <g transform="translate(32 32) scale(1.8)">
    <path d="${S_PATH}" stroke="url(#ga)" stroke-width="${S_STROKE}" fill="none"/>
    <path d="${SPARKLE}" fill="${EMERALD}"/>
  </g>
</svg>`;
}

const FILES = {
  "logo-primary.svg": horizontal("brand"),
  "logo-horizontal.svg": horizontal("brand"),
  "logo-horizontal-white.svg": horizontal("white"),
  "logo-horizontal-navy.svg": horizontal("navy"),
  "logo-vertical.svg": vertical("brand"),
  "logo-vertical-white.svg": vertical("white"),
  "logo-vertical-navy.svg": vertical("navy"),
  "icon-brand.svg": iconOnly("brand"),
  "icon-white.svg": iconOnly("white"),
  "icon-navy.svg": iconOnly("navy"),
  "favicon.svg": favicon(),
  "app-icon.svg": appIcon(),
};

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  await Promise.all(
    Object.entries(FILES).map(([name, contents]) =>
      writeFile(join(OUT_DIR, name), contents, "utf8"),
    ),
  );
  console.log(`Exported ${Object.keys(FILES).length} brand files into public/brand`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
