/** Prefix local images when the site is published under a GitHub Pages folder. */
export default function imageLoader({ src }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (typeof src === "string" && src.startsWith("/") && base && !src.startsWith(`${base}/`)) {
    return `${base}${src}`;
  }
  return src;
}
