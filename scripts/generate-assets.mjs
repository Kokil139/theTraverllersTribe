/**
 * Generates the raster brand assets that have to be PNG:
 *   public/apple-touch-icon.png  (180x180)
 *   public/favicon-32.png        (32x32)
 *   public/og-image.png          (1200x630)
 *
 * Social scrapers do not render SVG and iOS ignores an SVG touch icon, so
 * these cannot simply reuse favicon.svg. Everything else on the site stays
 * vector.
 *
 * The share card is built on the real hero frame rather than a gradient —
 * this is a travel site, and the photograph is the argument.
 *
 * Run with: npm run assets
 */
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const STILL = path.join(ROOT, 'assets-source/images/hero-still.jpg');

/* Hex mirrors of the oklch tokens in src/index.css — sharp's SVG rasteriser
   (librsvg) has no oklch(), so these are converted once, here. */
const BRAND = {
    paper: '#fbf8f3',
    ink: '#3a3128',
    clay: '#b5622f',
    sun: '#f2b544',
    sunPale: '#fbe3ae',
};

/**
 * The mark: a sun clearing a horizon. Chosen over a monogram because two
 * letterforms at 16px are a smudge, and this silhouette survives the size.
 */
const iconSvg = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${BRAND.clay}"/>
      <stop offset="100%" stop-color="${BRAND.sun}"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="15" fill="url(#sky)"/>
  <circle cx="32" cy="30" r="12" fill="${BRAND.sunPale}"/>
  <rect x="10" y="40" width="44" height="3.4" rx="1.7" fill="${BRAND.paper}"/>
  <rect x="16" y="48" width="32" height="3.4" rx="1.7" fill="${BRAND.paper}" opacity="0.65"/>
</svg>`;

/**
 * The share card overlay: a warm scrim and the wordmark.
 *
 * The rasteriser has no access to the site's webfonts, so this asks for a
 * generic serif and leans on scale rather than the exact brand face.
 */
const ogOverlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="scrim" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="${BRAND.ink}" stop-opacity="0.82"/>
      <stop offset="55%" stop-color="${BRAND.ink}" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="${BRAND.ink}" stop-opacity="0.1"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#scrim)"/>
  <text x="72" y="404" font-family="Georgia, 'Times New Roman', serif" font-size="94"
        fill="${BRAND.paper}">The Travellers Tribe</text>
  <text x="72" y="466" font-family="Helvetica, Arial, sans-serif" font-size="30"
        fill="${BRAND.paper}" opacity="0.85">Small-group journeys to the places that change you.</text>
  <text x="72" y="556" font-family="Helvetica, Arial, sans-serif" font-size="20"
        letter-spacing="4" fill="${BRAND.sunPale}">SIXTEEN TRAVELLERS &#183; ONE LOCAL GUIDE &#183; NO CHECKLIST</text>
</svg>`;

await sharp(Buffer.from(iconSvg(180)))
    .png()
    .toFile(path.join(PUBLIC, 'apple-touch-icon.png'));

await sharp(Buffer.from(iconSvg(32)))
    .png()
    .toFile(path.join(PUBLIC, 'favicon-32.png'));

await sharp(STILL)
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .composite([{ input: Buffer.from(ogOverlay) }])
    .png({ quality: 90 })
    .toFile(path.join(PUBLIC, 'og-image.png'));

console.log('assets: apple-touch-icon.png, favicon-32.png, og-image.png');
