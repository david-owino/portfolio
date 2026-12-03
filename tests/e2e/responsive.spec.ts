import { expect, test } from "@playwright/test";
import { PAGES, settle } from "./helpers";

const WIDTHS = [320, 360, 390, 768, 1024, 1280, 1440, 1920];

test.describe("responsive layout", () => {
  test.skip(({ isMobile }) => isMobile, "runs once, on the desktop project, across all widths");

  for (const path of PAGES) {
    test(`${path} has no horizontal overflow from 320px to 1920px`, async ({ page }) => {
      await settle(page);
      // One load per page, then resize: layout reflows without reloading.
      await page.setViewportSize({ width: WIDTHS[0]!, height: 900 });
      await page.goto(path);
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(50);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(sw, `${path} at ${width}px`).toBeLessThanOrEqual(width);
      }
    });
  }

  test("tap targets are at least 40px on mobile", async ({ page }) => {
    await settle(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const small = await page.$$eval("a, button", (els) =>
      els
        .filter((el) => {
          const r = el.getBoundingClientRect();
          const visible = r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden";
          // Inline text links inside running text are exempt (WCAG 2.5.8 inline exception).
          const inline = el.tagName === "A" && el.classList.contains("link") && !!el.closest("dd, p");
          // Stretched links cover their whole card or row, so their real target is that container.
          const target = el.hasAttribute("data-stretched") ? el.closest("article, li")!.getBoundingClientRect() : r;
          return visible && !inline && target.height < 40;
        })
        .map((el) => `${el.tagName} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30)}" h=${Math.round(el.getBoundingClientRect().height)}`),
    );
    expect(small).toEqual([]);
  });

  test("lime is never used for body text", async ({ page }) => {
    await settle(page);
    for (const path of PAGES) {
      await page.goto(path);
      const offenders = await page.evaluate(() => {
        const lime = "rgb(163, 255, 56)";
        return [...document.querySelectorAll("body *")]
          .filter((el) => getComputedStyle(el).color === lime)
          .map((el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent!.trim()).join(" ").trim())
          .filter((t, i, arr) => t && t.length > 24 && arr.indexOf(t) === i)
          .filter((t) => !document.querySelector("h1 em, h2 em")?.textContent?.includes(t));
      });
      expect(offenders, path).toEqual([]);
    }
  });
});
