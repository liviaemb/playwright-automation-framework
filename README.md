# Playwright Automation Framework

[![Full suite](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml/badge.svg?branch=master&event=push)](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml?query=event%3Apush)
[![Weekly regression](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml/badge.svg?event=schedule)](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml?query=event%3Aschedule)

Behavior-driven automation for [SauceDemo](https://www.saucedemo.com/) using Playwright, TypeScript, Page Objects, typed fixtures and Allure Report 3.

## Features and quality architecture

- **Authentication:** positive and negative login, locked accounts, logout and data-driven login validation.
- **Product catalog:** inventory, sorting, Scenario Outline product details and return navigation.
- **Cart:** add/remove, multi-item behavior, badge and Scenario Outline item variations.
- **Checkout:** fictional successful order, data-driven mandatory-field validation, cancellation.
- Executable `tests/features/*.feature` files with Given/When/Then and `Scenario Outline / Examples`.
- Typed fixtures, Page Object Model and validated `config/env.yaml` using only public demo credentials.
- Four browser projects: desktop Chromium, Firefox and WebKit, and mobile Chromium.
- Allure Report 3, Safari-compatible `allure-single-file`, Playwright HTML/JUnit, screenshots/traces for failures.

- [Accessibility checks](docs/architecture.md#phase-5) with axe on login and catalog pages.

## Local commands

Use Node.js 24, npm and internet access for SauceDemo and browser downloads.

```sh
npm ci
npx playwright install --with-deps chromium firefox webkit
npm run lint
npm run typecheck
npm run test:list
npm test
npm run test:regression
npm run report:allure
npm run report:allure:single
```

Test discovery and execution from Gherkin share the same generated Playwright tests, without duplicate cases. Use `npx playwright test --grep @regression` or `--grep @smoke` after `npm run bdd:generate` for tagged runs.

## Config and security

`config/env.yaml` defines the public demo URL and publicly documented demo accounts. Use `BASE_URL`, `TEST_ENV`, `DEMO_USERNAME` and `DEMO_PASSWORD` for overrides; do not commit private credentials. Checkout contact data is fictional.

## Reporting

From a GitHub Actions run, download **`allure-single-file`** and open its `index.html` directly on macOS/Safari. Standard `allure-report` requires serving over HTTP. Artifacts follow repository access rules and expire after 14 days. Review traces before sharing.

The Actions summary separates expected, flaky, unexpected and skipped outcomes by project. Each test counts once across retries. Allure environment metadata identifies the suite, commit, trigger, runtime and workflow run.

## Documentation

See [Architecture](docs/architecture.md) and [Regression strategy](docs/regression-strategy.md). This project is not affiliated with Sauce Labs.

## CI

Pull requests and pushes to master run all 32 cases across four projects (128 executions). Mondays at 10:00 Brasília time (13:00 UTC), the scheduled job selects 15 regression cases (60 executions). The weekly badge gets its first result after the first scheduled run. Under Actions → Playwright BDD and Allure → Run workflow, choose full or regression for an on-demand run.

GitHub Actions performs lint, strict typing, Gherkin generation, discovery, four-browser execution and Allure creation. Test status is confirmed by actual CI logs. Dependencies are pinned by the committed `package-lock.json`; GitHub Actions installs with `npm ci` and npm caching.

MIT License.
