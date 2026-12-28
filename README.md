# Playwright Automation Framework

A portfolio-quality, maintainable end-to-end automation framework built with **Playwright**, **TypeScript**, and GitHub Actions.

**System under test:** [SauceDemo](https://www.saucedemo.com/), a public demonstration storefront. This repository is not affiliated with Sauce Labs.

## Phase 1 — Foundation & Architecture

- Four execution projects: desktop Chromium, Firefox, WebKit and mobile Chromium.
- Typed fixtures, focused Page Objects and centralized configuration.
- One independent public-demo authentication smoke scenario, executed once per browser project.
- Browser diagnostics: traces and screenshots on failures, plus a local Playwright HTML report.
- GitHub Actions quality gates for lint, typecheck and browser tests.

## Run locally

Prerequisites: Node.js 24 and npm. Internet access is required to install dependencies, download browsers and access SauceDemo.

```sh
npm install
npx playwright install --with-deps
npm run lint
npm run typecheck
npm test
npm run report:open
```

For one browser: `npx playwright test --project=chromium-desktop`.

## Design

- `src/pages/`: page objects with semantic/data-test selectors and user actions.
- `src/fixtures/`: typed Playwright fixtures, instantiated per test.
- `src/config/`: validated base URL and public-demo configuration.
- `src/data/`: explicitly fictional/public demo data.
- `tests/authentication/`: user-oriented tests and web-first assertions.

Avoid sleeps, test-order coupling and credentials from private systems. The documented SauceDemo credentials are public demo inputs; never commit private credentials.

## Quality and limitations

The test is a smoke check, not a complete commerce regression suite. No test result is claimed until an actual browser run completes. A failing external application or unavailable browser download is reported as such. Do not confuse launch failures with application assertion failures.

Phase 2 adds authentication and product catalog coverage. No checkout suite is included yet.

Licensed under MIT; see [LICENSE](LICENSE).
