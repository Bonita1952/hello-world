// Generates original, on-brand placeholder images (SVG) for the site.
// These are authored here (no third-party assets), so they're free to use.
// Swap them for Harmony's real photos by replacing the files in /public/img.
//
// Run: node scripts/gen-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(__dirname, "../public/img");
mkdirSync(outDir, { recursive: true });

const CREAM = "#f7f4ec";

// A simple camera glyph to signal "photo placeholder", drawn in a 100x100 box.
function cameraIcon(color, opacity) {
  return `<g fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="4.5" stroke-linejoin="round">
      <rect x="18" y="34" width="64" height="42" rx="8"/>
      <circle cx="50" cy="55" r="13"/>
      <path d="M38 34 l5 -8 h14 l5 8" fill="${color}" fill-opacity="${opacity}" stroke="none"/>
    </g>`;
}

function svg({ w, h, c1, c2, label }) {
  const short = Math.min(w, h);
  const iconScale = (short * 0.34) / 100; // icon ~34% of short side
  const iconX = w / 2 - (100 * iconScale) / 2;
  const iconY = h / 2 - (100 * iconScale) / 2 - short * 0.04;
  const chipW = Math.max(label.length * (short * 0.019) + short * 0.14, short * 0.3);
  const chipH = short * 0.11;
  const chipX = w / 2 - chipW / 2;
  const chipY = h - chipH - short * 0.09;
  const fontSize = short * 0.05;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Placeholder image">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <circle cx="${w / 2}" cy="${h * 0.46}" r="${short * 0.42}" fill="${CREAM}" fill-opacity="0.06"/>
  <g transform="translate(${iconX} ${iconY}) scale(${iconScale})">${cameraIcon(CREAM, 0.85)}</g>
  <g>
    <rect x="${chipX}" y="${chipY}" width="${chipW}" height="${chipH}" rx="${chipH / 2}" fill="${CREAM}" fill-opacity="0.14"/>
    <text x="${w / 2}" y="${chipY + chipH / 2}" text-anchor="middle" dominant-baseline="central"
      font-family="'IBM Plex Sans', system-ui, sans-serif" font-size="${fontSize}" font-weight="600"
      letter-spacing="0.5" fill="${CREAM}" fill-opacity="0.92">${label}</text>
  </g>
</svg>`;
}

const images = [
  // hero (wide)
  { file: "hero-1.svg", w: 1600, h: 900, c1: "#1b2a4a", c2: "#c88f16", label: "Sample photo · students & instruments" },
  { file: "hero-2.svg", w: 1600, h: 900, c1: "#141f38", c2: "#2c3e63", label: "Sample photo · voice & performance" },
  { file: "hero-3.svg", w: 1600, h: 900, c1: "#26365a", c2: "#e0a526", label: "Sample photo · community & giving" },
  // stories (square)
  { file: "story-1.svg", w: 600, h: 600, c1: "#1b2a4a", c2: "#2c3e63", label: "First chords" },
  { file: "story-2.svg", w: 600, h: 600, c1: "#2c3e63", c2: "#c88f16", label: "On stage" },
  { file: "story-3.svg", w: 600, h: 600, c1: "#1b2a4a", c2: "#e0a526", label: "Friendships" },
  { file: "story-4.svg", w: 600, h: 600, c1: "#141f38", c2: "#2c3e63", label: "Giving back" },
  // news (landscape)
  { file: "news-1.svg", w: 800, h: 500, c1: "#1b2a4a", c2: "#2c3e63", label: "Registration" },
  { file: "news-2.svg", w: 800, h: 500, c1: "#2c3e63", c2: "#c88f16", label: "New class" },
  { file: "news-3.svg", w: 800, h: 500, c1: "#141f38", c2: "#e0a526", label: "Fright Night" },
];

for (const img of images) {
  writeFileSync(resolve(outDir, img.file), svg(img), "utf8");
  console.log("wrote", img.file);
}
console.log(`\nGenerated ${images.length} placeholder images in public/img/`);
