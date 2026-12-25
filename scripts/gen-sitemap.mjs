#!/usr/bin/env node
// Build-time sitemap for the prerendered static site (runs after `vite build`).
// Andrew, 2:09 PM ET Nov 18, 2026 (via Bernard): auto-generated sitemap (gap 1).
//
// Source of truth = the built HTML in .output/public, the same files GitHub Pages serves:
//   - every *.html page whose robots meta does NOT contain "noindex" is listed;
//   - its <loc> is its canonical URL, which must equal the URL GitHub Pages serves
//     for that file (dir/index.html -> https://localtradebids.com/dir/), so no loc 301s;
//   - noindex pages (zero-bid county+trade pages, /manage/, /thank-you/, 404) are left out.
// sitemap.xml is a sitemap index pointing at sitemap-static.xml (home + static pages)
// and sitemap-<state>.xml for every live listing state.
// lastmod = PUBLIC_PAGES_AS_OF from src/data/ltb.ts (the data export date) for the
// data-driven pages (home and everything under a live listing state) and for each
// child sitemap listed in the index. Static pages (pricing, faq, legal, ...) carry
// no lastmod, since the export date says nothing about them.
// Nothing here is committed: sitemaps exist only in the build output, so the weekday
// data refresh regenerates them on every deploy.
// Any mismatch fails the build (exit 1), which stops the Pages workflow before upload.
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const SITE_URL = "https://localtradebids.com";
export const STATIC_SITEMAP_FILE = "sitemap-static.xml";

function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.isFile() && e.name.endsWith(".html")) out.push(p);
  }
  return out;
}

/** URL GitHub Pages serves (200, no redirect) for a built HTML file. */
export function servedUrl(outDir, file) {
  const rel = relative(outDir, file).split(sep).join("/");
  if (rel === "index.html") return SITE_URL + "/";
  if (rel.endsWith("/index.html")) return SITE_URL + "/" + rel.slice(0, -"index.html".length);
  return SITE_URL + "/" + rel;
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i"));
  return m ? m[1].replace(/&amp;/g, "&") : null;
}

export function scanPages(outDir) {
  const pages = [];
  const errors = [];
  for (const file of walk(outDir).sort()) {
    const html = readFileSync(file, "utf8");
    const robotsTags = html.match(/<meta[^>]*\sname="robots"[^>]*>/gi) ?? [];
    const robots = robotsTags.map((t) => (attr(t, "content") ?? "").toLowerCase()).join(",");
    const noindex = robots.includes("noindex") || robots.includes("none");
    const served = servedUrl(outDir, file);
    if (noindex) {
      pages.push({ file, served, indexable: false });
      continue;
    }
    const canon = (html.match(/<link[^>]*\srel="canonical"[^>]*>/gi) ?? []).map((t) => attr(t, "href"));
    if (canon.length !== 1) errors.push(`${served}: indexable page has ${canon.length} canonical tags`);
    else if (canon[0] !== served) errors.push(`${served}: canonical ${canon[0]} is not the served URL`);
    pages.push({ file, served, canonical: canon[0], indexable: true });
  }
  return { pages, errors };
}

export function readDataAsOf(ltbTsPath) {
  const src = readFileSync(ltbTsPath, "utf8");
  const m = src.match(/export const PUBLIC_PAGES_AS_OF = "(\d{4}-\d{2}-\d{2})";/);
  if (!m) throw new Error(`PUBLIC_PAGES_AS_OF not found in ${ltbTsPath}`);
  return m[1];
}

export function liveListingStateSlugs(ltbTsPath) {
  const src = readFileSync(ltbTsPath, "utf8");
  const block = src.match(/export const STATES: State\[\] = \[([\s\S]*?)\];/);
  if (!block) throw new Error(`STATES not found in ${ltbTsPath}`);
  const slugs = [];
  for (const m of block[1].matchAll(/\{\s*slug:\s*"([^"]+)"[^}]*live:\s*(true|false)\s*\}/g)) {
    if (m[2] === "true") slugs.push(m[1]);
  }
  return slugs;
}

export function isDataPage(loc, liveSlugs = ["florida"]) {
  if (loc === SITE_URL + "/") return true;
  return liveSlugs.some((slug) => loc.startsWith(SITE_URL + "/" + slug + "/"));
}

export function stateSitemapFile(slug) {
  return `sitemap-${slug}.xml`;
}

export function childSitemapFiles(liveSlugs) {
  return [STATIC_SITEMAP_FILE, ...liveSlugs.map(stateSitemapFile)];
}

export function sitemapBucketForLoc(loc, liveSlugs) {
  for (const slug of liveSlugs) {
    if (loc.startsWith(SITE_URL + "/" + slug + "/")) return slug;
  }
  return "static";
}

export function partitionLocs(locs, liveSlugs) {
  const buckets = { static: [] };
  for (const slug of liveSlugs) buckets[slug] = [];
  for (const loc of locs) {
    buckets[sitemapBucketForLoc(loc, liveSlugs)].push(loc);
  }
  return buckets;
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function buildSitemapXml(locs, dataAsOf, liveSlugs = ["florida"]) {
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'];
  for (const loc of locs) {
    const lm = isDataPage(loc, liveSlugs) ? `<lastmod>${dataAsOf}</lastmod>` : "";
    lines.push(`  <url><loc>${esc(loc)}</loc>${lm}</url>`);
  }
  lines.push("</urlset>", "");
  return lines.join("\n");
}

export function buildSitemapIndexXml(childFiles, dataAsOf) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];
  for (const file of childFiles) {
    lines.push("  <sitemap>");
    lines.push(`    <loc>${esc(SITE_URL + "/" + file)}</loc>`);
    lines.push(`    <lastmod>${dataAsOf}</lastmod>`);
    lines.push("  </sitemap>");
  }
  lines.push("</sitemapindex>", "");
  return lines.join("\n");
}

function sortLocs(locs) {
  const home = SITE_URL + "/";
  return [...locs].sort((a, b) => (a === home ? -1 : b === home ? 1 : a < b ? -1 : a > b ? 1 : 0));
}

function main() {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const outDir = process.argv[2] ?? join(root, ".output", "public");
  const ltbTs = join(root, "src", "data", "ltb.ts");
  const fail = (msg) => {
    console.error(`gen-sitemap: FAILED: ${msg}`);
    process.exit(1);
  };
  if (!existsSync(join(outDir, "index.html"))) fail(`no prerendered site at ${outDir}`);
  const robotsTxt = existsSync(join(outDir, "robots.txt")) ? readFileSync(join(outDir, "robots.txt"), "utf8") : "";
  if (!robotsTxt.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) fail("robots.txt does not list the sitemap");
  const { pages, errors } = scanPages(outDir);
  if (errors.length) fail(errors.slice(0, 20).join("; "));
  const locs = sortLocs(pages.filter((p) => p.indexable).map((p) => p.canonical));
  const home = SITE_URL + "/";
  if (new Set(locs).size !== locs.length) fail("duplicate locs");
  if (!locs.includes(home)) fail("home page is not indexable");
  for (const l of locs) if (!l.startsWith(SITE_URL + "/") || !l.endsWith("/")) fail(`bad loc ${l}`);
  if (locs.length > 50000) fail("more than 50,000 URLs; split into a sitemap index");
  const dataAsOf = readDataAsOf(ltbTs);
  const liveSlugs = liveListingStateSlugs(ltbTs);
  const buckets = partitionLocs(locs, liveSlugs);
  const childFiles = childSitemapFiles(liveSlugs);
  const seen = new Set();
  for (const file of childFiles) {
    const bucket = file === STATIC_SITEMAP_FILE ? "static" : file.slice("sitemap-".length, -".xml".length);
    const childLocs = sortLocs(buckets[bucket] ?? []);
    if (childLocs.length === 0) fail(`${file} would be empty`);
    if (childLocs.length > 50000) fail(`${file} has more than 50,000 URLs`);
    for (const loc of childLocs) {
      if (seen.has(loc)) fail(`duplicate loc across child sitemaps: ${loc}`);
      seen.add(loc);
    }
    writeFileSync(join(outDir, file), buildSitemapXml(childLocs, dataAsOf, liveSlugs));
  }
  if (seen.size !== locs.length) fail("child sitemaps do not cover every indexable page");
  for (const loc of locs) if (!seen.has(loc)) fail(`indexable page missing from child sitemaps: ${loc}`);
  writeFileSync(join(outDir, "sitemap.xml"), buildSitemapIndexXml(childFiles, dataAsOf));
  const skipped = pages.filter((p) => !p.indexable).map((p) => p.served.slice(SITE_URL.length));
  console.log(
    `gen-sitemap: index of ${childFiles.length} sitemaps; ${locs.length} URLs (lastmod ${dataAsOf} on ${locs.filter((l) => isDataPage(l, liveSlugs)).length} data pages); ` +
      `${skipped.length} noindex pages left out: ${skipped.join(" ")}`,
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
