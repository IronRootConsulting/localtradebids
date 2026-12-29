// Build-output guards for the generated sitemap and trailing-slash URLs
// (Andrew, 2:09 PM ET Nov 18, 2026, via Bernard: gaps 1 and 4). Run after `npm run build`.
// Data-independent on purpose: the weekday data refresh changes which county+trade pages
// are noindex (0 open bids), so nothing here hardcodes data-driven page lists.
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { PUBLIC_PAGES_AS_OF, STATES } from "@/data/ltb";
import { isListingStateSlug } from "@/data/listingStates";
import { pageHead, breadcrumbLd, pageUrl } from "@/lib/seo";

const SITE = "https://localtradebids.com";
const OUT = fileURLToPath(new URL("../../.output/public/", import.meta.url));

function htmlFiles(dir: string, acc: string[] = []): string[] {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) htmlFiles(p, acc);
    else if (e.name.endsWith(".html")) acc.push(p);
  }
  return acc;
}
const served = (f: string) => {
  const rel = relative(OUT, f).split(sep).join("/");
  return SITE + "/" + (rel === "index.html" ? "" : rel.replace(/index\.html$/, ""));
};
const pages = htmlFiles(OUT).map((f) => {
  const html = readFileSync(f, "utf8");
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "";
  return {
    url: served(f),
    html,
    noindex: /noindex/.test(robots),
    canonical: html.match(/<link rel="canonical" href="([^"]*)"/)?.[1],
    ogUrl: html.match(/<meta property="og:url" content="([^"]*)"/)?.[1],
  };
});
const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const indexEntries = [...sitemap.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<\/sitemap>/g)].map(
  (m) => ({ loc: m[1], lastmod: m[2] }),
);
const liveSlugs = STATES.filter((s) => s.live).map((s) => s.slug);
const childFiles = ["sitemap-static.xml", ...liveSlugs.filter((s) => isListingStateSlug(s)).map((s) => `sitemap-${s}.xml`)];
const childXml = Object.fromEntries(childFiles.map((file) => [file, readFileSync(join(OUT, file), "utf8")]));
const entries = childFiles.flatMap((file) =>
  [...(childXml[file] ?? "").matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?<\/url>/g)].map((m) => ({
    loc: m[1] ?? "",
    lastmod: m[2],
    file,
  })),
);

describe("generated sitemap.xml", () => {
  it("is not a committed file (generated into the build output only)", () => {
    expect(existsSync(new URL("../../public/sitemap.xml", import.meta.url))).toBe(false);
    expect(existsSync(new URL("../../public/sitemap-static.xml", import.meta.url))).toBe(false);
    const pkg = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8"));
    expect(pkg.scripts.build).toBe("vite build && node scripts/gen-sitemap.mjs");
  });
  it("is a well-formed sitemap index whose every child parsed", () => {
    expect(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')).toBe(true);
    expect(sitemap.trim().endsWith("</sitemapindex>")).toBe(true);
    expect((sitemap.match(/<sitemap>/g) ?? []).length).toBe(indexEntries.length);
    expect(indexEntries.map((e) => e.loc)).toEqual(childFiles.map((file) => SITE + "/" + file));
    for (const e of indexEntries) expect(e.lastmod).toBe(PUBLIC_PAGES_AS_OF);
  });
  it("lists exactly the indexable built pages, each once, by its served trailing-slash URL", () => {
    const indexable = pages.filter((p) => !p.noindex).map((p) => p.url).sort();
    const locs = entries.map((e) => e.loc);
    expect(new Set(locs).size).toBe(locs.length);
    expect([...locs].sort()).toEqual(indexable);
    expect(entries.some((e) => e.loc === SITE + "/" && e.file === "sitemap-static.xml")).toBe(true);
    for (const l of locs) expect(l).toMatch(/^https:\/\/localtradebids\.com\/([a-z0-9-]+\/)*$/);
  });
  it("puts home and static pages in sitemap-static.xml and each live state in its own child sitemap", () => {
    const staticLocs = entries.filter((e) => e.file === "sitemap-static.xml").map((e) => e.loc);
    expect(staticLocs).toContain(SITE + "/");
    expect(staticLocs).toContain(SITE + "/states/");
    expect(staticLocs).toContain(SITE + "/pricing/");
    for (const loc of staticLocs) {
      expect(liveSlugs.some((slug) => loc.startsWith(SITE + "/" + slug + "/"))).toBe(false);
    }
    for (const slug of liveSlugs.filter((s) => isListingStateSlug(s))) {
      const file = `sitemap-${slug}.xml`;
      const stateLocs = entries.filter((e) => e.file === file).map((e) => e.loc);
      expect(stateLocs.some((loc) => loc === SITE + "/" + slug + "/"), slug).toBe(true);
      for (const loc of stateLocs) expect(loc.startsWith(SITE + "/" + slug + "/"), loc).toBe(true);
      const xml = childXml[file] ?? "";
      expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')).toBe(true);
      expect(xml.trim().endsWith("</urlset>")).toBe(true);
    }
    const staticXml = childXml["sitemap-static.xml"] ?? "";
    expect(staticXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')).toBe(true);
  });
  it("leaves out every noindex page", () => {
    const noindex = pages.filter((p) => p.noindex).map((p) => p.url);
    for (const p of ["/manage/", "/thank-you/", "/coming-soon/", "/404.html"]) expect(noindex).toContain(SITE + p);
    const locs = new Set(entries.map((e) => e.loc));
    for (const u of noindex) expect(locs.has(u)).toBe(false);
  });
  it("redirects /coming-soon/ to /states/ and keeps it out of the sitemap", () => {
    const html = readFileSync(join(OUT, "coming-soon/index.html"), "utf8");
    expect(html).toMatch(/noindex/);
    expect(html).toMatch(/http-equiv="refresh"/i);
    expect(html).toContain("0;url=/states/");
    expect(html).toContain('rel="canonical" href="https://localtradebids.com/states/"');
    expect(entries.some((e) => e.loc === SITE + "/coming-soon/")).toBe(false);
  });
  it("uses the data export date as lastmod on data pages and none on static pages", () => {
    expect(PUBLIC_PAGES_AS_OF).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(liveSlugs).toContain("florida");
    for (const e of entries) {
      const data =
        e.loc === SITE + "/" || liveSlugs.some((slug) => e.loc.startsWith(SITE + "/" + slug + "/"));
      expect(e.lastmod).toBe(data ? PUBLIC_PAGES_AS_OF : undefined);
    }
    for (const slug of liveSlugs.filter((s) => isListingStateSlug(s))) {
      expect(entries.some((e) => e.loc === SITE + "/" + slug + "/"), slug).toBe(true);
    }
    for (const s of STATES.filter((x) => !x.live && isListingStateSlug(x.slug))) {
      expect(entries.some((e) => e.loc === SITE + "/" + s.slug + "/"), s.slug).toBe(false);
      expect(entries.some((e) => (e.loc ?? "").startsWith(SITE + "/" + s.slug + "/")), s.slug).toBe(false);
    }
  });
  it("is listed in robots.txt", () => {
    expect(readFileSync(join(OUT, "robots.txt"), "utf8")).toContain("Sitemap: https://localtradebids.com/sitemap.xml");
  });
});

describe("trailing-slash canonical, og:url, and breadcrumb URLs", () => {
  it("pageUrl adds a trailing slash to every non-root path; home stays /", () => {
    expect(pageUrl("/")).toBe(SITE + "/");
    expect(pageUrl("/pricing")).toBe(SITE + "/pricing/");
    expect(pageUrl("/florida/leon/")).toBe(SITE + "/florida/leon/");
    const h = pageHead({ title: "t", description: "d", path: "/florida/leon/roofing" });
    expect(h.links[0]?.href).toBe(SITE + "/florida/leon/roofing/");
    expect(h.meta.find((m) => "property" in m && m.property === "og:url")).toMatchObject({ content: SITE + "/florida/leon/roofing/" });
    const b = breadcrumbLd([{ name: "Home", path: "/" }, { name: "Florida", path: "/florida" }]);
    expect(b.itemListElement.map((i) => i.item)).toEqual([SITE + "/", SITE + "/florida/"]);
  });
  it("every indexable built page has canonical = og:url = its served URL", () => {
    for (const p of pages.filter((x) => !x.noindex)) {
      expect(p.canonical, p.url).toBe(p.url);
      expect(p.ogUrl, p.url).toBe(p.url);
    }
  });
  it("every canonical, og:url, and BreadcrumbList item on any built page ends with /", () => {
    let crumbs = 0;
    for (const p of pages) {
      for (const u of [p.canonical, p.ogUrl]) if (u) expect(u, p.url).toMatch(/\/$/);
      for (const m of p.html.matchAll(/"@type":"ListItem","position":\d+,"name":"[^"]*","item":"([^"]+)"/g)) {
        crumbs++;
        expect(m[1], p.url).toMatch(/^https:\/\/localtradebids\.com\/([a-z0-9-]+\/)*$/);
      }
    }
    expect(crumbs).toBeGreaterThan(0);
  });
});
