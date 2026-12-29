# Playwright Automation Framework

[![Full suite](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml/badge.svg?branch=master&event=push)](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml?query=event%3Apush)
[![Weekly regression](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml/badge.svg?event=schedule)](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml?query=event%3Aschedule)

This framework tests the [SauceDemo](https://www.saucedemo.com/) shopping journey with Playwright and TypeScript. Each Gherkin scenario runs in an isolated browser context. Typed fixtures connect the steps to Page Objects.

**32 cases · 4 browser profiles · 128 executions per full run**

[Run locally](#run-locally) · [Latest CI runs](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml) · [Architecture](docs/architecture.md) · [Regression strategy](docs/regression-strategy.md)

## From a shopping cart to a test result

The screenshots below show a local Chromium desktop run and the SauceDemo cart used in the scenario. The full CI suite also runs on Firefox, WebKit and emulated mobile Chromium.

![Allure Report 3 showing all 32 Chromium desktop tests passing across five features](docs/images/allure.png)

### What happens when a shopper removes one item?

The [cart scenario](tests/features/cart.feature) starts with a backpack and a bike light. A cart count of one would still pass if the store removed the wrong product. The test also checks the name of the remaining item and the badge.

![SauceDemo cart containing a backpack and a bike light, with a badge showing two items](docs/images/cart.png)

The same Scenario Outline runs in both directions. In this example, the shopper removes the backpack. The [step definitions](tests/steps/cart.steps.ts) verify that the bike light stays in the cart.

![Playwright test report showing the steps for removing the backpack and keeping the bike light](docs/images/steps.png)

Run this example on its own with `npm test -- --project=chromium-desktop --grep "Removing Sauce Labs Backpack keeps"`.

## Coverage

| Feature | Cases | What the tests verify |
| --- | ---: | --- |
| [Authentication](tests/features/authentication.feature) | 7 | Login, invalid input, locked accounts and logout |
| [Catalog](tests/features/catalog.feature) | 9 | Inventory, sorting, product details and return navigation |
| [Cart](tests/features/cart.feature) | 9 | Product identity, counts, removal and continued shopping |
| [Checkout](tests/features/checkout.feature) | 5 | Fictional order, required fields and cancellation |
| [Accessibility](tests/features/accessibility.feature) | 2 | Critical axe findings on login and catalog screens |

Automated accessibility checks cover selected WCAG rules. Keyboard and screen reader behavior still require manual review.

## Run locally

Use Node.js 24, npm and internet access for SauceDemo and browser downloads.

```sh
npm ci
npx playwright install --with-deps chromium firefox webkit
npm run lint
npm run typecheck
npm run test:list
npm test
```

For a smaller run, choose `npm run test:smoke`, `npm run test:regression` or `npm run test:accessibility`. Each command generates the Playwright tests from Gherkin before execution.

## Reports and diagnostics

| Command | Result |
| --- | --- |
| `npm run report:open` | Open Playwright HTML to inspect individual steps, traces and failure screenshots |
| `npm run report:allure` then `npm run report:allure:open` | Serve the interactive Allure report locally |
| `npm run report:allure:single` | Create a portable report at `allure-single-file/index.html` |

From a GitHub Actions run, download **`allure-single-file`** and open its `index.html` directly on macOS/Safari. Standard `allure-report` requires serving over HTTP. Artifacts follow repository access rules and expire after 14 days. Review traces before sharing.

The Actions summary separates expected, flaky, unexpected and skipped outcomes by project. Each test counts once across retries. Allure environment metadata identifies the suite, commit, trigger, runtime and workflow run.

## CI

Pull requests and pushes to master run all 32 cases across four projects (128 executions). Mondays at 10:00 Brasília time (13:00 UTC), the scheduled job selects 15 regression cases (60 executions). The weekly badge gets its first result after the first scheduled run. Under Actions → Playwright BDD and Allure → Run workflow, choose full or regression for an on-demand run.

GitHub Actions performs lint, strict typing, Gherkin generation, discovery, four-browser execution and Allure creation. Test status is confirmed by actual CI logs. Dependencies are pinned by the committed `package-lock.json`; GitHub Actions installs with `npm ci` and npm caching.

## Config and security

`config/env.yaml` defines the public demo URL and publicly documented demo accounts. Use `BASE_URL`, `TEST_ENV`, `DEMO_USERNAME` and `DEMO_PASSWORD` for overrides; do not commit private credentials. Checkout contact data is fictional.

This project is not affiliated with Sauce Labs. [MIT License](LICENSE).
