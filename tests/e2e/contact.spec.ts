import { expect, test } from "@playwright/test";
import { settle } from "./helpers";

const fill = async (page: import("@playwright/test").Page, v: Partial<Record<"name" | "email" | "subject" | "message", string>>) => {
  const all = { name: "Ada Lovelace", email: "ada@example.com", subject: "A remote role", message: "Hello David, I'd like to talk about a role on our team.", ...v };
  await page.getByLabel("Name").fill(all.name);
  await page.getByRole("textbox", { name: "Email" }).fill(all.email);
  await page.getByLabel("Subject").fill(all.subject);
  await page.getByLabel("Message").fill(all.message);
};

test.describe("contact form", () => {
  test.beforeEach(async ({ page }) => {
    await settle(page);
    await page.goto("/#contact");
    // The server ignores submissions made within 3s of loading (bot protection).
    await page.waitForTimeout(3200);
  });

  test("shows accessible errors and focuses the first invalid field", async ({ page }) => {
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByLabel("Name")).toBeFocused();
    for (const label of ["Name", "Email", "Subject", "Message"]) {
      const field = page.getByRole("textbox", { name: label });
      await expect(field).toHaveAttribute("aria-invalid", "true");
      const describedBy = await field.getAttribute("aria-describedby");
      expect(describedBy).toContain("-error");
    }
    await expect(page.getByText("Please enter a valid email address")).toHaveCount(0); // empty → "Please enter your email address."
    await expect(page.getByText("Please enter your email address.")).toBeVisible();
  });

  test("validates email format and message length", async ({ page }) => {
    await fill(page, { email: "not-an-email", message: "Too short" });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("textbox", { name: "Email" })).toBeFocused();
    await expect(page.getByText(/valid email address/)).toBeVisible();
    await expect(page.getByText(/at least 20 characters/)).toBeVisible();
  });

  test("clears an error as soon as the field is fixed", async ({ page }) => {
    await page.getByRole("button", { name: "Send message" }).click();
    await page.getByLabel("Name").fill("Ada Lovelace");
    await expect(page.getByLabel("Name")).not.toHaveAttribute("aria-invalid", "true");
  });

  test("sends a valid message and confirms clearly", async ({ page }) => {
    await fill(page, {});
    await page.getByRole("button", { name: "Send message" }).click();
    const status = page.getByRole("status").filter({ hasText: "message has been sent" });
    await expect(status).toBeVisible();
    await expect(page.getByLabel("Name")).toHaveValue("");
  });

  test("reports a delivery failure honestly and keeps what was typed", async ({ page }) => {
    await fill(page, { email: "fail@example.com" });
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText(/couldn't be sent/)).toBeVisible();
    await expect(page.getByText(/has been sent/)).toHaveCount(0);
    await expect(page.getByLabel("Message")).toHaveValue("Hello David, I'd like to talk about a role on our team.");
  });

  test("the spam trap is invisible to people and assistive technology", async ({ page }) => {
    const trap = page.locator('input[name="company"]');
    await expect(trap).toHaveAttribute("tabindex", "-1");
    expect(await trap.evaluate((el) => !!el.closest('[aria-hidden="true"]'))).toBe(true);
    await expect(trap).not.toBeInViewport();
  });
});
