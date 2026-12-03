import { expect, test } from "@playwright/test";
import { CASE_STUDIES, PAGES } from "./helpers";

test.describe("routes", () => {
  for (const path of PAGES) {
    test(`${path} renders with one h1 and no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(errors).toEqual([]);
    });
  }

  test("projects without a case study have no page", async ({ page }) => {
    expect((await page.goto("/projects/ai-explainer"))?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("doesn't exist");
  });

  test("unknown URLs return a helpful 404", async ({ page }) => {
    expect((await page.goto("/nope"))?.status()).toBe(404);
    await page.getByRole("link", { name: /back home/i }).click();
    await expect(page).toHaveURL("/");
  });

  test("every project card links to a working case study", async ({ page }) => {
    await page.goto("/");
    for (const slug of CASE_STUDIES) {
      const link = page.locator(`#projects a[href="/projects/${slug}"]`);
      await expect(link).toHaveCount(1);
    }
    await expect(page.locator('#projects a[href="/projects/ai-explainer"]')).toHaveCount(0);
  });

  test("case study pages chain to the next one and back to projects", async ({ page }) => {
    await page.goto("/projects/kadi");
    await page.getByRole("navigation", { name: "Next case study" }).getByRole("link").click();
    await expect(page).toHaveURL(/\/projects\/4u2-marketplace$/);
    await page.getByRole("link", { name: "All projects" }).click();
    await expect(page).toHaveURL(/\/#projects$/);
  });

  test("external links open safely in a new tab", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const unsafe = await page.$$eval('a[target="_blank"]', (as) =>
        as.filter((a) => !/noopener/.test(a.getAttribute("rel") ?? "")).map((a) => a.getAttribute("href")),
      );
      expect(unsafe, path).toEqual([]);
    }
  });

  test("internal links all resolve", async ({ page, request }) => {
    await page.goto("/");
    const hrefs = await page.$$eval("a[href^='/']", (as) => [...new Set(as.map((a) => a.getAttribute("href")!.split("#")[0]!))]);
    for (const href of hrefs) expect((await request.get(href || "/")).status(), href).toBe(200);
    const anchors = await page.$$eval("a[href*='#']", (as) => [...new Set(as.map((a) => a.getAttribute("href")!.split("#")[1]!))]);
    for (const id of anchors) await expect(page.locator(`[id="${id}"]`), `#${id}`).toHaveCount(1);
  });
});
