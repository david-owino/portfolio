import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests against a production build.
 * - Runs on the locally installed Google Chrome (channel "chrome"); no browser download.
 * - Builds into .next-e2e with the contact form enabled, pointed at a local mock email server.
 *
 *   npm run test:e2e
 */
const PORT = 4173;
const MOCK_EMAIL_PORT = 4599;
const e2eEnv = {
  NEXT_DIST_DIR: ".next-e2e",
  RESEND_API_KEY: "re_e2e_dummy_key",
  CONTACT_TO_EMAIL: "owner@example.com",
  CONTACT_API_URL: `http://127.0.0.1:${MOCK_EMAIL_PORT}/emails`,
  NEXT_PUBLIC_SITE_URL: "https://example.com",
};

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  // Two workers keep runs reliable on modest machines; raise this on a fast CI runner.
  workers: 2,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: `http://127.0.0.1:${PORT}`, channel: "chrome", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  webServer: [
    {
      command: `node tests/e2e/mock-email-server.mjs`,
      url: `http://127.0.0.1:${MOCK_EMAIL_PORT}`,
      env: { MOCK_EMAIL_PORT: String(MOCK_EMAIL_PORT) },
      reuseExistingServer: false,
    },
    {
      command: `npx next build && npx next start -p ${PORT} -H 127.0.0.1`,
      url: `http://127.0.0.1:${PORT}`,
      env: e2eEnv,
      timeout: 600_000,
      reuseExistingServer: false,
    },
  ],
});
