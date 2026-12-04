import { expect, test } from "@playwright/test";
import { CASE_STUDIES, PAGES } from "./helpers";

const SITE = "https://example.com"; // NEXT_PUBLIC_SITE_URL in the e2e build

test.describe("SEO", () => {
  for (const path of PAGES) {
    test(`${path} has complete, unique metadata`, async ({ page }) => {
      await page.goto(path);
      const meta = (sel: string) => page.locator(sel).first().getAttribute("content");
      await expect(page).toHaveTitle(/David Owino/);
      expect((await meta('meta[name="description"]'))?.length).toBeGreaterThan(50);
      expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toBe(`${SITE}${path === "/" ? "" : path}`);
      expect(await meta('meta[property="og:title"]')).toBeTruthy();
      expect(await meta('meta[property="og:image"]')).toMatch(/^https:\/\/example\.com\/.*opengraph-image/);
      expect(await meta('meta[name="twitter:card"]')).toBe("summary_large_image");
      expect(await meta('meta[name="twitter:image"]')).toMatch(/opengraph-image/);
      expect(await page.locator("html").getAttribute("lang")).toBe("en");
      const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(jsonLd.length).toBeGreaterThan(0);
      for (const block of jsonLd) expect(() => JSON.parse(block)).not.toThrow();
    });
  }

  test("titles are unique across pages", async ({ page }) => {
    const titles = [];
    for (const path of PAGES) {
      await page.goto(path);
      titles.push(await page.title());
    }
    expect(new Set(titles).size).toBe(titles.length);
  });

  test("sitemap lists exactly the public pages on the canonical domain", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(locs.sort()).toEqual([SITE, ...CASE_STUDIES.map((s) => `${SITE}/projects/${s}`)].sort());
  });

  test("robots.txt allows indexing and points to the sitemap", async ({ request }) => {
    const txt = await (await request.get("/robots.txt")).text();
    expect(txt).toMatch(/Allow: \//);
    expect(txt).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });

  test("social images, icon and manifest are served", async ({ request }) => {
    for (const [path, type] of [
      ["/opengraph-image", "image/png"],
      ["/projects/kadi/opengraph-image", "image/png"],
      ["/icon.svg", "image/svg+xml"],
      ["/apple-icon", "image/png"],
      ["/manifest.webmanifest", "application/manifest+json"],
    ] as const) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      expect(res.headers()["content-type"], path).toContain(type);
    }
  });

  test("indexable pages carry no conflicting robots tag", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  });

  test("the 404 page is not indexable", async ({ page }) => {
    await page.goto("/nope");
    const robots = page.locator('meta[name="robots"]');
    await expect(robots).toHaveCount(1);
    expect(await robots.getAttribute("content")).toMatch(/noindex/);
  });

  test("security headers are set", async ({ request }) => {
    const h = (await request.get("/")).headers();
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["x-powered-by"]).toBeUndefined();
  });
});
