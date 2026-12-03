import { expect, test } from "@playwright/test";
import { isMobile, settle } from "./helpers";

test.describe("navigation", () => {
  test.beforeEach(async ({ page }) => settle(page));

  test("skip link is first in tab order and moves focus to the content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });

  test("desktop nav scrolls to each section and marks it current", async ({ page }) => {
    test.skip(isMobile(page), "desktop only");
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const [label, id] of [["About", "about"], ["Experience", "experience"], ["Projects", "projects"], ["Skills", "skills"], ["Contact", "contact"]]) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
      await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "true");
    }
    await nav.getByRole("link", { name: "Home", exact: true }).click();
    await expect(nav.getByRole("link", { name: "Home", exact: true })).toHaveAttribute("aria-current", "true");
  });

  test("Let's Talk is always visible and reaches the contact section", async ({ page }) => {
    await page.goto("/");
    if (isMobile(page)) await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("header").getByRole("link", { name: "Let's Talk" }).filter({ visible: true }).click();
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("case study pages mark Projects as current", async ({ page }) => {
    test.skip(isMobile(page), "desktop only");
    await page.goto("/projects/kadi");
    await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "true");
  });

  test("mobile menu: opens, traps focus, closes with Escape and restores focus", async ({ page }) => {
    test.skip(!isMobile(page), "mobile only");
    await page.goto("/");
    const button = page.getByRole("button", { name: "Open menu" });
    await button.click();
    const menu = page.locator("#mobile-nav");
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await expect(menu.getByRole("link", { name: /Home/ })).toBeFocused();
    expect(await page.locator("#main").evaluate((el) => (el as HTMLElement).inert)).toBe(true);
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => !!document.activeElement?.closest("header"))).toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    expect(await page.locator("#main").evaluate((el) => (el as HTMLElement).inert)).toBe(false);
  });

  test("mobile menu links close the menu and land on the section", async ({ page }) => {
    test.skip(!isMobile(page), "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#mobile-nav").getByRole("link", { name: /Experience/ }).click();
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expect(page).toHaveURL(/#experience$/);
    const top = await page.locator("#experience").evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(56);
    expect(top).toBeLessThanOrEqual(100);
  });
});
