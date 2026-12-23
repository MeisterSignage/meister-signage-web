/**
 * Custom Next.js image loader for static export.
 *
 * Maps requested widths to pre-generated responsive variants under
 * public/images/. Variants are produced by scripts/generate-image-variants.mjs.
 *
 * - width <= 500  and the -400w  variant exists → use -400w.webp
 * - width <= 900  and the -800w  variant exists → use -800w.webp
 * - width <= 1200 and the -1080w variant exists → use -1080w.webp
 * - otherwise → use the original
 *
 * The variant script generates every suffix for ALL eligible images
 * (withoutEnlargement), so any width the loader maps to is guaranteed to exist.
 *
 * For non-/images/ paths (e.g. /logo.svg), the original src is always returned.
 */

type LoaderArgs = { src: string; width: number; quality?: number };

const VARIANT_PATTERN = /\.(webp|jpg|jpeg|png)$/i;

/**
 * Variants exist for /images/products/ and /images/blog/ (WebP sources) and for
 * /images/projekte/ (JPG originals with a WebP sibling of the same name). Smaller assets like /images/icons/*.webp
 * (96 px) or /images/Chris-Meister.webp don't need variants and would 404 if
 * rewritten, so we leave their src untouched.
 */
function isProjectPhoto(src: string): boolean {
  return /^\/images\/projekte\/.+\.jpg$/i.test(src);
}

function isEligible(src: string): boolean {
  return (/^\/images\/(products|blog)\/.+\.webp$/i.test(src)) || isProjectPhoto(src);
}

function rewriteSuffix(src: string, suffix: string): string {
  return src.replace(VARIANT_PATTERN, `${suffix}.webp`);
}

export default function imageLoader({ src, width }: LoaderArgs): string {
  if (!isEligible(src)) return src;

  if (width <= 500) return rewriteSuffix(src, "-400w");
  if (width <= 900) return rewriteSuffix(src, "-800w");
  if (width <= 1200) return rewriteSuffix(src, "-1080w");
  return isProjectPhoto(src) ? rewriteSuffix(src, "") : src;
}
