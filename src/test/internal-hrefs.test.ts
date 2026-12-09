// Build-output guard: GitHub Pages 301s /pricing to /pricing/.
// Every internal href in the prerendered HTML must already be that slash URL.
// Anchors (#...), the site root "/", and files with an extension are not page URLs.
// Run after `npm run build`.
import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../../.output/public/", import.meta.url));

function htmlFiles(dir: string, acc: string[] = []): string[] {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) htmlFiles(p, acc);
    else if (e.name.endsWith(".html")) acc.push(p);
  }
  return acc;
}

/** True when an href is an internal page URL that omits the trailing slash. */
function hrefOmitsTrailingSlash(href: string): boolean {
  if (!href || href.startsWith("#")) return false;
  if (href.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(href)) return false;
  const path = href.split(/[?#]/, 1)[0] ?? "";
  if (path === "" || path === "/" || path === "." || path === "./") return false;
  const last = path.split("/").filter(Boolean).pop() ?? "";
  if (last.includes(".")) return false;
  return !path.endsWith("/");
}

describe("hrefOmitsTrailingSlash", () => {
  it("flags page paths and skips root, anchors, extensions, and external URLs", () => {
    expect(hrefOmitsTrailingSlash("/pricing")).toBe(true);
    expect(hrefOmitsTrailingSlash("/florida/leon/roofing")).toBe(true);
    expect(hrefOmitsTrailingSlash("/terms#refund-policy")).toBe(true);
    expect(hrefOmitsTrailingSlash("/signup?plan=county")).toBe(true);
    expect(hrefOmitsTrailingSlash("/pricing/")).toBe(false);
    expect(hrefOmitsTrailingSlash("/terms/#refund-policy")).toBe(false);
    expect(hrefOmitsTrailingSlash("/signup/?plan=county")).toBe(false);
    expect(hrefOmitsTrailingSlash("/")).toBe(false);
    expect(hrefOmitsTrailingSlash("#sample-band")).toBe(false);
    expect(hrefOmitsTrailingSlash("/#sample-band")).toBe(false);
    expect(hrefOmitsTrailingSlash("/favicon.svg")).toBe(false);
    expect(hrefOmitsTrailingSlash("/assets/styles.css")).toBe(false);
    expect(hrefOmitsTrailingSlash("mailto:support@localtradebids.com")).toBe(false);
    expect(hrefOmitsTrailingSlash("https://billing.stripe.com/p/login/abc")).toBe(false);
  });
});

describe("prerendered internal hrefs", () => {
  const files = htmlFiles(OUT);

  it("points every internal page link at its trailing-slash URL", () => {
    const offenders: string[] = [];
    for (const file of files) {
      const html = readFileSync(file, "utf8");
      const rel = relative(OUT, file).split(sep).join("/");
      for (const m of html.matchAll(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
        const href = m[1] ?? m[2] ?? "";
        if (hrefOmitsTrailingSlash(href)) offenders.push(`${rel} ${href}`);
      }
    }
    expect(offenders, offenders.slice(0, 15).join("\n")).toEqual([]);
  });

  it("still emits real internal links, including the pricing nav href", () => {
    expect(files.length).toBeGreaterThan(400);
    const home = readFileSync(join(OUT, "index.html"), "utf8");
    expect(home).toContain('href="/pricing/"');
    expect(home).toContain('href="/how-it-works/"');
    expect(home).toContain('href="/florida/"');
    const pricing = readFileSync(join(OUT, "pricing/index.html"), "utf8");
    expect(pricing).toContain('href="/terms/#refund-policy"');
    const signup = readFileSync(join(OUT, "signup/index.html"), "utf8");
    expect(signup).toContain('href="/terms/"');
    expect(signup).toContain('href="/terms/#refund-policy"');
  });
});
