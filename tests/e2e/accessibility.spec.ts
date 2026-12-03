import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { isMobile, PAGES, settle } from "./helpers";

const audit = (page: import("@playwright/test").Page) =>
  new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();

const summarise = (violations: Awaited<ReturnType<typeof audit>>["violations"]) =>
  violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);

test.describe("accessibility (axe, WCAG 2.1 AA)", () => {
  // axe walks the whole DOM; give it room on slower machines (triples the timeout).
  test.slow();
  test.beforeEach(async ({ page }) => settle(page));

  for (const path of PAGES) {
    test(`${path} has no violations`, async ({ page }) => {
      await page.goto(path);
      const { violations } = await audit(page);
      expect(summarise(violations)).toEqual([]);
    });
  }

  test("open mobile menu has no violations", async ({ page }) => {
    test.skip(!isMobile(page), "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const { violations } = await audit(page);
    expect(summarise(violations)).toEqual([]);
  });

  test("contact form with errors has no violations", async ({ page }) => {
    await page.goto("/#contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
    const { violations } = await audit(page);
    expect(summarise(violations)).toEqual([]);
  });

  test("every image has alt text and every icon-only control has a name", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      expect(await page.locator("img:not([alt])").count(), path).toBe(0);
      const unnamed = await page.$$eval("a, button", (els) =>
        els.filter((el) => (el as HTMLElement).offsetParent !== null && !(el.textContent?.trim() || el.getAttribute("aria-label"))).length,
      );
      expect(unnamed, path).toBe(0);
    }
  });
});
