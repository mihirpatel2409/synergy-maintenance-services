/**
 * Generates the abstract architectural artwork set into `public/art`.
 *
 * These are stand-ins for the commissioned photography (office towers,
 * hospitals, trams, warehouses). They are deliberately geometric rather than
 * illustrative — no buckets, no bubbles — so the site reads as premium while
 * the real image library is being shot. Swap a file out by dropping a JPEG at
 * the same key and updating the `art` field in the content modules.
 *
 * Run: npm run art:generate
 */

import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "art");

const W = 1200;
const H = 900;

/* -------------------------------------------------------------------------
 * Deterministic randomness so regenerating never reshuffles the artwork.
 * ---------------------------------------------------------------------- */

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r2 = (n) => Math.round(n * 100) / 100;
const lerp = (a, b, t) => a + (b - a) * t;

/* -------------------------------------------------------------------------
 * Palettes. Emerald is only ever an accent — never a background wash, which
 * is what turned the first pass muddy.
 * ---------------------------------------------------------------------- */

const PALETTES = {
  midnight: { deep: "#030C18", mid: "#081C34", far: "#0E2C4E", lift: "#0A4DCE", accent: "#39B6FF", spark: "#00C875" },
  ocean: { deep: "#041028", mid: "#061C49", far: "#0B2E6B", lift: "#0A4DCE", accent: "#63C8FF", spark: "#00C875" },
  steel: { deep: "#05121F", mid: "#0D2440", far: "#1B3A5C", lift: "#3A5578", accent: "#8FB8DD", spark: "#00C875" },
  dawn: { deep: "#04142F", mid: "#072663", far: "#0F3E9E", lift: "#4B78F5", accent: "#83A4FF", spark: "#00C875" },
  slate: { deep: "#040E1A", mid: "#0A1E33", far: "#16354F", lift: "#27567F", accent: "#7FB4D9", spark: "#00C875" },
};

/* -------------------------------------------------------------------------
 * Shared layers
 * ---------------------------------------------------------------------- */

function defs(p, id) {
  return `
  <defs>
    <linearGradient id="sky-${id}" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="${p.deep}"/>
      <stop offset="45%" stop-color="${p.mid}"/>
      <stop offset="78%" stop-color="${p.far}"/>
      <stop offset="100%" stop-color="${p.mid}"/>
    </linearGradient>
    <radialGradient id="glow-${id}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${p.lift}" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="${p.lift}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="spark-${id}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${p.spark}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${p.spark}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="face-${id}" x1="0" y1="0" x2="1" y2="0.35">
      <stop offset="0%" stop-color="${p.mid}"/>
      <stop offset="52%" stop-color="${p.deep}"/>
      <stop offset="100%" stop-color="${p.mid}" stop-opacity="0.9"/>
    </linearGradient>
    <linearGradient id="sheen-${id}" x1="0" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stop-color="${p.accent}" stop-opacity="0.22"/>
      <stop offset="45%" stop-color="${p.accent}" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="${p.accent}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="haze-${id}" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="${p.far}" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="${p.far}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ground-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${p.deep}" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="${p.deep}" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="vig-${id}" cx="0.5" cy="0.45" r="0.78">
      <stop offset="55%" stop-color="${p.deep}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${p.deep}" stop-opacity="0.72"/>
    </radialGradient>
    <filter id="soft-${id}" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="70"/>
    </filter>
    <filter id="grain-${id}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>`;
}

/** Two cool light pools plus one small emerald kicker, kept low in frame. */
function aurora(id, rand) {
  return [
    `<ellipse cx="${r2(W * (0.15 + rand() * 0.25))}" cy="${r2(H * (0.1 + rand() * 0.2))}" rx="${r2(320 + rand() * 180)}" ry="${r2(240 + rand() * 120)}" fill="url(#glow-${id})" filter="url(#soft-${id})"/>`,
    `<ellipse cx="${r2(W * (0.6 + rand() * 0.32))}" cy="${r2(H * (0.14 + rand() * 0.24))}" rx="${r2(260 + rand() * 200)}" ry="${r2(200 + rand() * 140)}" fill="url(#glow-${id})" filter="url(#soft-${id})" opacity="0.75"/>`,
    `<ellipse cx="${r2(W * (0.25 + rand() * 0.5))}" cy="${r2(H * (0.62 + rand() * 0.2))}" rx="${r2(180 + rand() * 140)}" ry="${r2(120 + rand() * 80)}" fill="url(#spark-${id})" filter="url(#soft-${id})"/>`,
  ].join("");
}

function grain(id) {
  return `<rect width="${W}" height="${H}" filter="url(#grain-${id})" opacity="0.05" style="mix-blend-mode:overlay"/>`;
}

function finish(id) {
  return `<rect width="${W}" height="${H}" fill="url(#vig-${id})"/>${grain(id)}`;
}

/* -------------------------------------------------------------------------
 * Curtain wall — the detail that separates "glass tower" from "pixel art".
 * Floor plates every ~13px and mullions every ~17px give a fine enough weave
 * that the eye reads glazing rather than individual squares. Lit panels are
 * drawn as contiguous runs along a floor, which is how real buildings light.
 * ---------------------------------------------------------------------- */

function curtainWall(x, y, w, h, p, rand, intensity) {
  const floorH = 13;
  const bayW = 17;
  const rows = Math.max(4, Math.floor(h / floorH));
  const cols = Math.max(3, Math.floor(w / bayW));
  const ch = h / rows;
  const cw = w / cols;
  const out = [];

  // Lit runs.
  const lit = [];
  for (let rw = 0; rw < rows; rw += 1) {
    if (rand() > 0.55) continue;
    let c = 0;
    while (c < cols) {
      if (rand() > 0.62) {
        const run = 1 + Math.floor(rand() * 4);
        const end = Math.min(cols, c + run);
        lit.push(
          `<rect x="${r2(x + c * cw + cw * 0.14)}" y="${r2(y + rw * ch + ch * 0.2)}" width="${r2((end - c) * cw - cw * 0.28)}" height="${r2(ch * 0.56)}" fill="${p.accent}" opacity="${r2((0.08 + rand() * 0.26) * intensity)}"/>`,
        );
        c = end + 1;
      } else {
        c += 1;
      }
    }
  }
  out.push(lit.join(""));

  // Floor plates.
  const plates = [];
  for (let rw = 1; rw < rows; rw += 1) {
    plates.push(`M${r2(x)} ${r2(y + rw * ch)}h${r2(w)}`);
  }
  out.push(
    `<path d="${plates.join("")}" stroke="${p.deep}" stroke-width="1" opacity="${r2(0.5 * intensity)}" fill="none"/>`,
  );

  // Mullions.
  const mull = [];
  for (let c = 1; c < cols; c += 1) {
    mull.push(`M${r2(x + c * cw)} ${r2(y)}v${r2(h)}`);
  }
  out.push(
    `<path d="${mull.join("")}" stroke="${p.deep}" stroke-width="0.8" opacity="${r2(0.38 * intensity)}" fill="none"/>`,
  );

  return out.join("");
}

/* -------------------------------------------------------------------------
 * Archetype: TOWERS
 * ---------------------------------------------------------------------- */

function towers(id, p, rand) {
  const parts = [];
  const bands = [
    { count: 11, minH: 0.2, maxH: 0.4, wMin: 60, wMax: 120, detail: 0, hazeAfter: 0.62 },
    { count: 8, minH: 0.34, maxH: 0.6, wMin: 90, wMax: 170, detail: 0.55, hazeAfter: 0.42 },
    { count: 6, minH: 0.48, maxH: 0.86, wMin: 120, wMax: 220, detail: 1, hazeAfter: 0 },
  ];

  bands.forEach((band) => {
    let x = -70 + rand() * 50;
    const layer = [];

    for (let i = 0; i < band.count && x < W + 60; i += 1) {
      const w = r2(band.wMin + rand() * (band.wMax - band.wMin));
      const h = r2(H * (band.minH + rand() * (band.maxH - band.minH)));
      const y = r2(H - h);

      layer.push(
        `<rect x="${r2(x)}" y="${y}" width="${w}" height="${r2(h)}" fill="url(#face-${id})"/>`,
      );

      if (band.detail > 0) {
        layer.push(curtainWall(x, y, w, h, p, rand, band.detail));
        layer.push(
          `<rect x="${r2(x)}" y="${y}" width="${w}" height="${r2(h)}" fill="url(#sheen-${id})"/>`,
        );

        // Rooftop plant and a mast on the taller volumes.
        if (h > H * 0.55 && rand() > 0.4) {
          const pw = r2(w * (0.3 + rand() * 0.3));
          layer.push(
            `<rect x="${r2(x + (w - pw) / 2)}" y="${r2(y - 16)}" width="${pw}" height="16" fill="${p.deep}"/>`,
          );
          if (rand() > 0.5) {
            layer.push(
              `<rect x="${r2(x + w / 2 - 1)}" y="${r2(y - 62)}" width="2" height="46" fill="${p.deep}"/>`,
              `<circle cx="${r2(x + w / 2)}" cy="${r2(y - 64)}" r="3" fill="${p.spark}" opacity="0.9"/>`,
            );
          }
        }
      }

      // Leading-corner light catch.
      layer.push(
        `<rect x="${r2(x)}" y="${y}" width="1.5" height="${r2(h)}" fill="${p.accent}" opacity="${r2((0.2 + rand() * 0.3) * Math.max(0.4, band.detail))}"/>`,
        `<rect x="${r2(x)}" y="${y}" width="${w}" height="1.5" fill="${p.accent}" opacity="${r2(0.16 + rand() * 0.2)}"/>`,
      );

      x += w + 4 + rand() * 26;
    }

    parts.push(`<g>${layer.join("")}</g>`);

    // Atmospheric haze between bands is what actually creates the depth.
    if (band.hazeAfter > 0) {
      parts.push(
        `<rect width="${W}" height="${H}" fill="url(#haze-${id})" opacity="${band.hazeAfter}"/>`,
      );
    }
  });

  parts.push(
    `<rect x="0" y="${r2(H * 0.7)}" width="${W}" height="${r2(H * 0.3)}" fill="url(#ground-${id})" opacity="0.6"/>`,
  );

  return parts.join("");
}

/* -------------------------------------------------------------------------
 * Archetype: HORIZONTALS — rail, tram and depot infrastructure.
 * ---------------------------------------------------------------------- */

function horizontals(id, p, rand) {
  const parts = [];
  const vpx = W * (0.38 + rand() * 0.24);
  const vpy = H * 0.46;

  parts.push(
    `<ellipse cx="${r2(vpx)}" cy="${r2(vpy)}" rx="200" ry="140" fill="url(#glow-${id})" filter="url(#soft-${id})" opacity="0.9"/>`,
  );

  for (let i = 0; i < 9; i += 1) {
    const x0 = -300 + i * 220 + rand() * 60;
    parts.push(
      `<path d="M${r2(x0)} ${H} L${r2(vpx)} ${r2(vpy)}" stroke="${p.accent}" stroke-width="${r2(1 + rand() * 2.4)}" opacity="${r2(0.1 + rand() * 0.3)}" fill="none"/>`,
    );
  }

  for (let i = 0; i < 26; i += 1) {
    const t = i / 26;
    const y = r2(vpy + Math.pow(t, 2.1) * (H - vpy));
    parts.push(
      `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${p.lift}" stroke-width="${r2(0.6 + t * 3)}" opacity="${r2(0.06 + t * 0.22)}"/>`,
    );
  }

  // Overhead gantries, weighted so the nearest reads heaviest.
  for (let i = 0; i < 4; i += 1) {
    const t = i / 3;
    const x = r2(120 + i * 300 + rand() * 70);
    const top = r2(H * (0.08 + rand() * 0.1));
    const thickness = r2(5 + t * 6);
    const armW = r2(150 + t * 110);
    parts.push(
      `<g opacity="${r2(0.55 + t * 0.4)}">` +
        `<rect x="${x}" y="${top}" width="${thickness}" height="${r2(vpy + 130 - top)}" fill="${p.deep}"/>` +
        `<rect x="${r2(x - armW / 2)}" y="${top}" width="${armW}" height="${r2(thickness * 0.85)}" fill="${p.deep}"/>` +
        `<path d="M${r2(x - armW / 2 + 12)} ${r2(top + thickness)} L${x} ${r2(top + 58)} L${r2(x + armW / 2 - 12)} ${r2(top + thickness)}" stroke="${p.deep}" stroke-width="2.5" fill="none" opacity="0.8"/>` +
        `<circle cx="${r2(x + thickness / 2)}" cy="${r2(top + 22)}" r="${r2(4 + t * 3)}" fill="${p.spark}" opacity="0.85"/>` +
        `</g>`,
    );
  }

  parts.push(
    `<rect x="0" y="${r2(H * 0.82)}" width="${W}" height="${r2(H * 0.18)}" fill="${p.deep}" opacity="0.88"/>`,
    `<rect x="0" y="${r2(H * 0.82)}" width="${W}" height="4" fill="${p.spark}" opacity="0.6"/>`,
    `<rect x="0" y="${r2(H * 0.845)}" width="${W}" height="1" fill="${p.accent}" opacity="0.25"/>`,
  );

  return parts.join("");
}

/* -------------------------------------------------------------------------
 * Archetype: CORNER — a glazed building corner in two-point perspective.
 *
 * Bay positions use a rational (rather than linear) interpolation so that
 * evenly spaced structural bays compress correctly toward the vanishing
 * points. Linear spacing is what makes CGI architecture look fake.
 * ---------------------------------------------------------------------- */

/** Maps uniform world position u∈[0,1] to screen position, `d` = depth ratio. */
function perspective(u, d) {
  return (d * u) / (1 + u * (d - 1));
}

function glazedWall({ xNear, xFar, topNear, botNear, topFar, botFar }, p, rand, opts) {
  const { bays, floors, depth, litChance, brightness } = opts;
  const out = [];

  const at = (u) => {
    const s = perspective(u, depth);
    return {
      x: lerp(xNear, xFar, s),
      top: lerp(topNear, topFar, s),
      bot: lerp(botNear, botFar, s),
    };
  };

  const cols = Array.from({ length: bays + 1 }, (_, i) => at(i / bays));

  // Wall body.
  out.push(
    `<path d="M${r2(cols[0].x)} ${r2(cols[0].top)} L${r2(cols[bays].x)} ${r2(cols[bays].top)} L${r2(cols[bays].x)} ${r2(cols[bays].bot)} L${r2(cols[0].x)} ${r2(cols[0].bot)} Z" fill="url(#face-${p.id})"/>`,
  );

  // Lit panels, drawn as contiguous runs along a floor.
  const lit = [];
  for (let f = 0; f < floors; f += 1) {
    if (rand() > litChance) continue;
    let c = 0;
    while (c < bays) {
      if (rand() > 0.6) {
        const run = Math.min(bays - c, 1 + Math.floor(rand() * 4));
        const a = cols[c];
        const b = cols[c + run];
        const f0 = f / floors;
        const f1 = (f + 0.72) / floors;
        lit.push(
          `<path d="M${r2(a.x)} ${r2(lerp(a.top, a.bot, f0))} L${r2(b.x)} ${r2(lerp(b.top, b.bot, f0))} L${r2(b.x)} ${r2(lerp(b.top, b.bot, f1))} L${r2(a.x)} ${r2(lerp(a.top, a.bot, f1))} Z" fill="${p.accent}" opacity="${r2((0.07 + rand() * 0.24) * brightness)}"/>`,
        );
        c += run + 1;
      } else {
        c += 1;
      }
    }
  }
  out.push(lit.join(""));

  // Mullions.
  const mull = cols
    .slice(1, -1)
    .map((c) => `M${r2(c.x)} ${r2(c.top)}L${r2(c.x)} ${r2(c.bot)}`)
    .join("");
  out.push(
    `<path d="${mull}" stroke="${p.deep}" stroke-width="1" opacity="0.45" fill="none"/>`,
  );

  // Floor plates — straight in screen space, which is what perspective gives.
  const plates = [];
  for (let f = 1; f < floors; f += 1) {
    const t = f / floors;
    const a = cols[0];
    const b = cols[bays];
    plates.push(
      `M${r2(a.x)} ${r2(lerp(a.top, a.bot, t))}L${r2(b.x)} ${r2(lerp(b.top, b.bot, t))}`,
    );
  }
  out.push(
    `<path d="${plates.join("")}" stroke="${p.deep}" stroke-width="1.1" opacity="0.5" fill="none"/>`,
  );

  // Glazing sheen across the whole plane.
  out.push(
    `<path d="M${r2(cols[0].x)} ${r2(cols[0].top)} L${r2(cols[bays].x)} ${r2(cols[bays].top)} L${r2(cols[bays].x)} ${r2(cols[bays].bot)} L${r2(cols[0].x)} ${r2(cols[0].bot)} Z" fill="url(#sheen-${p.id})"/>`,
  );

  return out.join("");
}

function corner(id, p, rand) {
  const pal = { ...p, id };
  const parts = [];

  const cornerX = W * (0.4 + rand() * 0.16);
  const topNear = -H * 0.06;
  const botNear = H * 1.06;

  // Left plane recedes further, so it reads as the longer elevation.
  parts.push(
    glazedWall(
      {
        xNear: cornerX,
        xFar: -W * 0.04,
        topNear,
        botNear,
        topFar: H * 0.3,
        botFar: H * 0.74,
      },
      pal,
      rand,
      { bays: 22, floors: 30, depth: 3.4, litChance: 0.5, brightness: 0.8 },
    ),
  );

  parts.push(
    glazedWall(
      {
        xNear: cornerX,
        xFar: W * 1.03,
        topNear,
        botNear,
        topFar: H * 0.22,
        botFar: H * 0.8,
      },
      pal,
      rand,
      { bays: 18, floors: 30, depth: 3.0, litChance: 0.56, brightness: 1 },
    ),
  );

  // The corner mullion itself — the brightest line in the composition.
  parts.push(
    `<rect x="${r2(cornerX - 2.5)}" y="${r2(topNear)}" width="5" height="${r2(botNear - topNear)}" fill="${p.deep}"/>`,
    `<rect x="${r2(cornerX - 2.5)}" y="${r2(topNear)}" width="1.6" height="${r2(botNear - topNear)}" fill="${p.accent}" opacity="0.55"/>`,
    `<rect x="${r2(cornerX + 1.2)}" y="${r2(topNear)}" width="1.3" height="${r2(botNear - topNear)}" fill="${p.spark}" opacity="0.3"/>`,
  );

  // Ground haze so the towers do not sit on a hard edge.
  parts.push(
    `<rect x="0" y="${r2(H * 0.62)}" width="${W}" height="${r2(H * 0.38)}" fill="url(#ground-${id})" opacity="0.75"/>`,
  );

  return parts.join("");
}

/* -------------------------------------------------------------------------
 * Archetype: PLANT — industrial / manufacturing volumes.
 * ---------------------------------------------------------------------- */

function plant(id, p, rand) {
  const parts = [];
  const teeth = 8;
  const tw = W / teeth;
  const eaves = H * 0.58;
  const ridge = H * 0.4;

  // Continuous sawtooth roof: vertical rise, then a slope back down.
  let d = `M0 ${H} L0 ${r2(eaves)}`;
  for (let i = 0; i < teeth; i += 1) {
    const x0 = i * tw;
    d += ` L${r2(x0)} ${r2(ridge)} L${r2(x0 + tw)} ${r2(eaves)}`;
  }
  d += ` L${W} ${H} Z`;
  parts.push(`<path d="${d}" fill="url(#face-${id})"/>`);

  // North-light glazing on each vertical rise.
  for (let i = 0; i < teeth; i += 1) {
    const x0 = i * tw;
    parts.push(
      `<rect x="${r2(x0)}" y="${r2(ridge)}" width="${r2(tw * 0.16)}" height="${r2(eaves - ridge)}" fill="${p.accent}" opacity="${r2(0.22 + rand() * 0.2)}"/>`,
      `<path d="M${r2(x0)} ${r2(ridge)} L${r2(x0 + tw)} ${r2(eaves)}" stroke="${p.accent}" stroke-width="1.5" opacity="0.28" fill="none"/>`,
    );
  }

  // Cladding ribs across the facade.
  for (let i = 1; i < 22; i += 1) {
    parts.push(
      `<line x1="${r2((W / 22) * i)}" y1="${r2(eaves)}" x2="${r2((W / 22) * i)}" y2="${H}" stroke="${p.deep}" stroke-width="1.4" opacity="0.4"/>`,
    );
  }
  for (let i = 1; i < 5; i += 1) {
    parts.push(
      `<line x1="0" y1="${r2(eaves + ((H - eaves) / 5) * i)}" x2="${W}" y2="${r2(eaves + ((H - eaves) / 5) * i)}" stroke="${p.deep}" stroke-width="1" opacity="0.3"/>`,
    );
  }

  // Roller doors along the dock face.
  for (let i = 0; i < 4; i += 1) {
    const x = r2(90 + i * 290);
    parts.push(
      `<rect x="${x}" y="${r2(H * 0.78)}" width="130" height="${r2(H * 0.22)}" fill="${p.deep}" opacity="0.9"/>`,
      `<rect x="${x}" y="${r2(H * 0.78)}" width="130" height="3" fill="${p.accent}" opacity="0.3"/>`,
    );
  }

  // Silos in front, grounded, with elliptical crowns.
  for (let i = 0; i < 3; i += 1) {
    const x = r2(720 + i * 150 + rand() * 30);
    const w = r2(74 + rand() * 30);
    const top = r2(H * (0.2 + rand() * 0.12));
    parts.push(
      `<g>` +
        `<rect x="${x}" y="${top}" width="${w}" height="${r2(H * 0.92 - top)}" fill="${p.deep}"/>` +
        `<ellipse cx="${r2(x + w / 2)}" cy="${top}" rx="${r2(w / 2)}" ry="${r2(w * 0.16)}" fill="${p.mid}"/>` +
        `<rect x="${x}" y="${top}" width="2.5" height="${r2(H * 0.92 - top)}" fill="${p.accent}" opacity="0.35"/>` +
        Array.from({ length: 4 }, (_, k) =>
          `<line x1="${x}" y1="${r2(top + ((H * 0.92 - top) / 5) * (k + 1))}" x2="${r2(x + w)}" y2="${r2(top + ((H * 0.92 - top) / 5) * (k + 1))}" stroke="${p.mid}" stroke-width="1.6" opacity="0.55"/>`,
        ).join("") +
        `</g>`,
    );
  }

  // Hardstand with line marking.
  parts.push(
    `<rect x="0" y="${r2(H * 0.92)}" width="${W}" height="${r2(H * 0.08)}" fill="${p.deep}"/>`,
    `<rect x="${r2(W * 0.08)}" y="${r2(H * 0.955)}" width="${r2(W * 0.3)}" height="3" fill="${p.spark}" opacity="0.65"/>`,
    `<rect x="${r2(W * 0.45)}" y="${r2(H * 0.955)}" width="${r2(W * 0.2)}" height="3" fill="${p.spark}" opacity="0.4"/>`,
  );

  return parts.join("");
}

const ARCHETYPES = { towers, horizontals, corner, plant };

function compose({ id, palette, archetype, seed }) {
  const p = PALETTES[palette];
  const rand = mulberry32(seed);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${id} abstract architectural artwork">
${defs(p, id)}
  <rect width="${W}" height="${H}" fill="url(#sky-${id})"/>
  ${aurora(id, rand)}
  ${ARCHETYPES[archetype](id, p, rand)}
  ${finish(id)}
</svg>`;
}

/* -------------------------------------------------------------------------
 * Before / after pairs
 * ---------------------------------------------------------------------- */

function floorArt(state) {
  const dirty = state === "before";
  const rand = mulberry32(dirty ? 7788 : 991);
  const base = dirty ? "#585C5F" : "#93A9C2";

  const stains = Array.from({ length: dirty ? 24 : 3 }, () => {
    const cx = r2(rand() * W);
    const cy = r2(H * 0.35 + rand() * H * 0.6);
    const rx = r2(40 + rand() * 130);
    return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${r2(rx * 0.4)}" fill="#23272B" opacity="${r2((dirty ? 0.2 : 0.05) + rand() * 0.2)}" filter="url(#bl)"/>`;
  }).join("");

  const reflections = dirty
    ? ""
    : Array.from({ length: 10 }, (_, i) => {
        const x = r2(60 + i * 122);
        return `<rect x="${x}" y="${r2(H * 0.28)}" width="${r2(16 + rand() * 30)}" height="${r2(H * 0.72)}" fill="#FFFFFF" opacity="${r2(0.07 + rand() * 0.11)}"/>`;
      }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Warehouse floor ${state} restoration">
  <defs>
    <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#161A1F"/>
      <stop offset="28%" stop-color="${base}" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="${base}"/>
    </linearGradient>
    <filter id="bl"><feGaussianBlur stdDeviation="28"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#fg)"/>
  ${Array.from({ length: 13 }, (_, i) => {
    const t = i / 13;
    const y = r2(H * 0.28 + Math.pow(t, 1.8) * H * 0.72);
    return `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#161A1F" stroke-width="${r2(1 + t * 2)}" opacity="0.26"/>`;
  }).join("")}
  ${Array.from({ length: 7 }, (_, i) => {
    const x0 = r2(lerp(-260, W + 260, i / 6));
    return `<path d="M${x0} ${H} L${r2(lerp(W * 0.42, W * 0.58, i / 6))} ${r2(H * 0.28)}" stroke="#161A1F" stroke-width="1.6" opacity="0.22" fill="none"/>`;
  }).join("")}
  ${stains}
  ${reflections}
  <rect x="0" y="${r2(H * 0.6)}" width="${W}" height="6" fill="#00C875" opacity="${dirty ? 0.18 : 0.9}"/>
  <rect width="${W}" height="${H}" fill="#FFFFFF" opacity="${dirty ? 0 : 0.05}"/>
  <rect width="${W}" height="${H}" fill="#0A1A2A" opacity="${dirty ? 0.24 : 0.04}"/>
</svg>`;
}

function facadeArt(state) {
  const dirty = state === "before";
  const rand = mulberry32(dirty ? 4242 : 1357);
  const base = dirty ? "#6B6F66" : "#C4D0DE";

  const streaks = Array.from({ length: dirty ? 44 : 5 }, () => {
    const x = r2(rand() * W);
    return `<rect x="${x}" y="${r2(rand() * H * 0.3)}" width="${r2(6 + rand() * 26)}" height="${r2(200 + rand() * 620)}" fill="#33362F" opacity="${r2((dirty ? 0.13 : 0.03) + rand() * 0.17)}" filter="url(#sb)"/>`;
  }).join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Concrete facade ${state} pressure washing">
  <defs><filter id="sb"><feGaussianBlur stdDeviation="9"/></filter></defs>
  <rect width="${W}" height="${H}" fill="${base}"/>
  ${Array.from({ length: 7 }, (_, i) =>
    `<line x1="0" y1="${r2((H / 7) * i)}" x2="${W}" y2="${r2((H / 7) * i)}" stroke="#24272A" stroke-width="3" opacity="0.28"/>`,
  ).join("")}
  ${Array.from({ length: 9 }, (_, i) =>
    `<line x1="${r2((W / 9) * i)}" y1="0" x2="${r2((W / 9) * i)}" y2="${H}" stroke="#24272A" stroke-width="2" opacity="0.18"/>`,
  ).join("")}
  ${Array.from({ length: 28 }, (_, i) => {
    const col = i % 7;
    const row = Math.floor(i / 7);
    const x = r2(60 + col * 165);
    const y = r2(70 + row * 215);
    return `<rect x="${x}" y="${y}" width="96" height="132" fill="#081C34" opacity="${dirty ? 0.52 : 0.7}"/>
    <rect x="${x}" y="${y}" width="96" height="132" fill="#39B6FF" opacity="${dirty ? 0.04 : 0.28}"/>
    <rect x="${x}" y="${y}" width="96" height="3" fill="#FFFFFF" opacity="${dirty ? 0.03 : 0.22}"/>`;
  }).join("")}
  ${streaks}
  <rect width="${W}" height="${H}" fill="#081C34" opacity="${dirty ? 0.22 : 0.05}"/>
</svg>`;
}

/* -------------------------------------------------------------------------
 * Manifest
 * ---------------------------------------------------------------------- */

const ARTWORK = [
  { id: "commercial", palette: "ocean", archetype: "towers", seed: 1001 },
  { id: "highrise", palette: "midnight", archetype: "towers", seed: 1042 },
  { id: "government", palette: "steel", archetype: "towers", seed: 1077 },
  { id: "hospitality", palette: "dawn", archetype: "towers", seed: 1131 },
  { id: "transport", palette: "midnight", archetype: "horizontals", seed: 2001 },
  { id: "infrastructure", palette: "ocean", archetype: "horizontals", seed: 2044 },
  { id: "healthcare", palette: "dawn", archetype: "corner", seed: 3001 },
  { id: "retail", palette: "ocean", archetype: "corner", seed: 3055 },
  { id: "education", palette: "slate", archetype: "corner", seed: 3099 },
  { id: "industrial", palette: "steel", archetype: "plant", seed: 4001 },
  { id: "manufacturing", palette: "midnight", archetype: "plant", seed: 4066 },
  { id: "hero", palette: "midnight", archetype: "towers", seed: 5007 },
  { id: "about", palette: "ocean", archetype: "towers", seed: 5052 },
  { id: "careers", palette: "dawn", archetype: "corner", seed: 5103 },
];

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  await Promise.all(
    ARTWORK.map((spec) =>
      writeFile(join(OUT_DIR, `${spec.id}.svg`), compose(spec), "utf8"),
    ),
  );

  await Promise.all([
    writeFile(join(OUT_DIR, "ba-floor-before.svg"), floorArt("before"), "utf8"),
    writeFile(join(OUT_DIR, "ba-floor-after.svg"), floorArt("after"), "utf8"),
    writeFile(join(OUT_DIR, "ba-facade-before.svg"), facadeArt("before"), "utf8"),
    writeFile(join(OUT_DIR, "ba-facade-after.svg"), facadeArt("after"), "utf8"),
  ]);

  console.log(`Generated ${ARTWORK.length + 4} artwork files into public/art`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
