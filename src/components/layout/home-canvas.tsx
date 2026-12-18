/**
 * The white field the About page's light sections sit on: a flat base, a slow
 * sheen sweep and an oversized sticky wordmark that scrolls behind the
 * content. Purely decorative — all of it is driven from globals.css.
 */
export function HomeCanvas() {
  return (
    <div aria-hidden className="home-canvas">
      <div className="home-canvas-pinstripe" />
      <div className="home-canvas-sheen" />
      <p className="home-canvas-wordmark">Synergy</p>
    </div>
  );
}
