/**
 * Single source of truth for the Synergy mark.
 *
 * The "S" is two 270° elliptical arcs (rx 16 / ry 11) whose centres sit 22
 * units apart on the vertical axis, so the bowls meet exactly at (32, 32).
 * Drawing it as one stroked path — rather than a filled outline — is what
 * guarantees the equal thickness the brief called for; there is no place for
 * the weight to drift. Butt caps land perpendicular to a vertical tangent at
 * both terminals, which reads sharper than the rounded ends on the old mark.
 */

export const MARK_VIEWBOX = "0 0 64 64";

export const S_PATH = "M48 21A16 11 0 1 0 32 32A16 11 0 1 1 16 43";

export const S_STROKE_WIDTH = 9;

/**
 * Four-point sparkle with concave shoulders. Control points sit close to the
 * centre (≈12% of the radius) to keep the points needle-sharp; pulling them
 * further out rounds the star into a flower.
 *
 * The centre is placed so the sparkle's lower-left point clears the S's
 * top-right terminal. Nudging it inward makes the two forms collide.
 */
export const SPARKLE_CENTER = { x: 54, y: 10.5 } as const;
export const SPARKLE_RADIUS = 6.5;

function sparklePath(cx: number, cy: number, r: number): string {
  const k = r * 0.12; // shoulder offset from centre
  const m = r * 0.36; // shoulder reach along the perpendicular axis
  const p = (x: number, y: number) => `${+(cx + x).toFixed(2)} ${+(cy + y).toFixed(2)}`;

  return [
    `M${p(0, -r)}`,
    `C${p(k, -m)} ${p(m, -k)} ${p(r, 0)}`,
    `C${p(m, k)} ${p(k, m)} ${p(0, r)}`,
    `C${p(-k, m)} ${p(-m, k)} ${p(-r, 0)}`,
    `C${p(-m, -k)} ${p(-k, -m)} ${p(0, -r)}`,
    "Z",
  ].join("");
}

export const SPARKLE_PATH = sparklePath(
  SPARKLE_CENTER.x,
  SPARKLE_CENTER.y,
  SPARKLE_RADIUS,
);

/** Gradient stops. A short blend zone keeps this reading as two brand colours
 *  rather than a muddy teal midtone. */
export const GRADIENT_STOPS = [
  { offset: "0%", color: "#0A4DCE" },
  { offset: "42%", color: "#0A4DCE" },
  { offset: "68%", color: "#00C875" },
  { offset: "100%", color: "#00C875" },
] as const;

export const GRADIENT_VECTOR = { x1: 14, y1: 8, x2: 54, y2: 58 } as const;

export const WORDMARK = "SYNERGY";
export const LOCKUP_DESCRIPTOR = "Maintenance Services";
/** Markets served — rendered as the premium region badge under the descriptor. */
export const LOCKUP_REGIONS = ["AU", "NZ"] as const;
export const LOCKUP_REGION = LOCKUP_REGIONS.join(" | ");
