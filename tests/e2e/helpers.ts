import type { Page } from "@playwright/test";

export const PAGES = ["/", "/projects/jipange", "/projects/kadi", "/projects/4u2-marketplace"] as const;
export const CASE_STUDIES = ["jipange", "kadi", "4u2-marketplace"] as const;

/** Show scroll-reveal content immediately and skip motion, so checks see the final layout. */
export async function settle(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
}

export const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 768;
