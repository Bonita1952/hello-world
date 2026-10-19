// Build a single-file, hash-navigated preview of the whole site from `dist/`.
//
// Why: the shared client preview (the link Cathy clicks) has to be ONE self-
// contained HTML file — Claude artifacts can't resolve absolute routes like
// /about or external /img assets across pages. So we stitch every built page
// into one file: one shared header/footer, each page as a hidden `data-page`
// section, internal links rewritten to #hash, and all CSS/JS/images inlined.
//
// Run: `npm run build && node scripts/build-preview.mjs` → writes dist/preview.html

import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname;

const PAGES = [
  ["index.html", "home"],
  ["about/index.html", "about"],
  ["programs/index.html", "programs"],
  ["events/index.html", "events"],
  ["fright-night/index.html", "fright-night"],
  ["how-to-help/index.html", "how-to-help"],
  ["register/index.html", "register"],
];
const PAGE_KEYS = PAGES.map(([, k]) => k);

const read = (p) => readFileSync(join(DIST, p), "utf8");

// --- 1. Collect all built CSS -------------------------------------------------
const cssFiles = readdirSync(join(DIST, "_astro")).filter((f) => f.endsWith(".css"));
const cssText = cssFiles.map((f) => read(join("_astro", f))).join("\n");

// --- 2. Slice out header / footer / <main> from each page --------------------
function between(html, openRe, closeTag) {
  const start = html.search(openRe);
  if (start < 0) return "";
  const end = html.indexOf(closeTag, start);
  return html.slice(start, end + closeTag.length);
}
function mainInner(html) {
  const open = '<main id="main">';
  const s = html.indexOf(open);
  const e = html.indexOf("</main>", s);
  return html.slice(s + open.length, e);
}

const homeHtml = read("index.html");
const header = between(homeHtml, /<header[\s>]/, "</header>");
const footer = between(homeHtml, /<footer[\s>]/, "</footer>");

// Collect every inline module script across pages (hero slider, small helpers),
// de-duplicated, to re-attach once at the end.
const scripts = new Set();
const scriptRe = /<script type="module">([\s\S]*?)<\/script>/g;
for (const [file] of PAGES) {
  const html = read(file);
  let m;
  while ((m = scriptRe.exec(html))) scripts.add(m[1]);
}

let pagesHtml = "";
for (const [file, key] of PAGES) {
  pagesHtml += `<section class="pv-page" data-page="${key}">${mainInner(read(file))}</section>\n`;
}

// --- 3. Rewrite internal links to hash navigation ----------------------------
// `/` -> #home, `/about` -> #about, `/about#beginning` -> #beginning,
// `/register#registration` -> #registration, `?role=x#volunteer` -> #volunteer.
const PATH_TO_KEY = {
  "/": "home",
  "/about": "about",
  "/programs": "programs",
  "/events": "events",
  "/fright-night": "fright-night",
  "/how-to-help": "how-to-help",
  "/register": "register",
};
function rewriteLinks(html) {
  return html.replace(/href="(\/[^"]*)"/g, (full, raw) => {
    let path = raw;
    let hash = "";
    const hi = path.indexOf("#");
    if (hi >= 0) {
      hash = path.slice(hi + 1);
      path = path.slice(0, hi);
    }
    path = path.split("?")[0];
    if (hash) return `href="#${hash}"`;
    const key = PATH_TO_KEY[path] ?? PATH_TO_KEY[path.replace(/\/$/, "")];
    return key ? `href="#${key}"` : full;
  });
}

// Drop the skip-to-content link (its #main target would confuse the router).
let doc = header + `<div id="pv-main">` + pagesHtml + footer + "</div>";
doc = doc.replace(/<a href="#main"[^>]*>.*?<\/a>/s, "");
doc = rewriteLinks(doc);

// --- 4. Inline every /img asset as a data URI --------------------------------
const MIME = { svg: "image/svg+xml", png: "image/png", webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg" };
const imgRefs = new Set();
for (const m of doc.matchAll(/\/img\/[A-Za-z0-9_\-./]+\.(?:svg|png|webp|jpe?g)/g)) imgRefs.add(m[0]);
for (const ref of imgRefs) {
  const ext = ref.split(".").pop().toLowerCase();
  const data = readFileSync(join(DIST, ref.slice(1))); // strip leading /
  const uri = `data:${MIME[ext]};base64,${data.toString("base64")}`;
  doc = doc.split(ref).join(uri);
}

// --- 5. Assemble the single file ---------------------------------------------
const banner =
  `<div class="pv-banner">Design preview of the <b>Harmony for Youth</b> website — ` +
  `click through the menu to review every page. Some photos &amp; copy are still ` +
  `placeholders, and forms don't submit here.</div>`;

const router = `
(function(){
  var main = document.getElementById('pv-main');
  var pages = Array.from(main.querySelectorAll('.pv-page'));
  var keys = pages.map(function(p){return p.dataset.page;});
  function show(key, scrollId){
    pages.forEach(function(p){ p.hidden = (p.dataset.page !== key); });
    var t = scrollId && document.getElementById(scrollId);
    if(t){ t.scrollIntoView(); } else { window.scrollTo(0,0); }
  }
  function route(){
    var h = (location.hash || '#home').replace(/^#/,'') || 'home';
    if(keys.indexOf(h) >= 0){ show(h); return; }
    var el = document.getElementById(h);
    if(el){ var pg = el.closest('.pv-page'); show(pg ? pg.dataset.page : 'home', h); return; }
    show('home');
  }
  window.addEventListener('hashchange', route);
  route();
  document.addEventListener('submit', function(e){
    e.preventDefault();
    alert('This is a design preview — form submissions are turned off here. On the live site, this form sends to Harmony.');
  });
})();`;

const out = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Harmony for Youth — Site Preview</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
html,body{margin:0;background:#F7F4EC}
.pv-banner{background:#141F38;color:#F7F4EC;font-family:"IBM Plex Sans",system-ui,sans-serif;font-size:12.5px;line-height:1.4;text-align:center;padding:8px 16px}
.pv-banner b{color:#E0A526}
[hidden]{display:none!important}
${cssText}
</style></head>
<body>
${banner}
<div class="min-h-screen bg-cream font-sans text-navy antialiased">
${doc}
</div>
${[...scripts].map((s) => `<script type="module">${s}</script>`).join("\n")}
<script>${router}</script>
</body></html>`;

writeFileSync(join(DIST, "preview.html"), out);
console.log(`preview.html written (${(out.length / 1024 / 1024).toFixed(2)} MB)`);
