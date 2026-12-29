import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import { appConfig } from "./src/config/environment.js";

const testDir = defineBddConfig({
  features: "tests/features/**/*.feature",
  steps: ["tests/steps/**/*.ts", "src/fixtures/test.ts"],
});

export default defineConfig({
  testDir,
  fullyParallel: true,
  use: {
    baseURL: appConfig.baseURL,
    testIdAttribute: "data-test",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ["list"],
    ["./src/reporters/quality.ts"],
    ["allure-playwright", { resultsDir: "allure-results", detail: false }],
    ["html", { outputFolder: "playwright-report", open: "never" }],
    ["junit", { outputFile: "test-results/junit.xml" }],
  ],
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox-desktop", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit-desktop", use: { ...devices["Desktop Safari"] } },
    { name: "chromium-mobile", use: { ...devices["Pixel 7"] } },
  ],
});
