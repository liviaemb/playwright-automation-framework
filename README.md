# Playwright Automation Framework

[![Full suite](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml/badge.svg?branch=master&event=push)](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml?query=event%3Apush)
[![Weekly regression](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml/badge.svg?event=schedule)](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml?query=event%3Aschedule)

**32 scenarios · 4 browser profiles · 128 executions per full run**

Playwright and TypeScript test the [SauceDemo](https://www.saucedemo.com/) shopping journey. Each [Gherkin scenario](tests/features) runs in an isolated browser context.

| Cart before removal | Allure · Chromium desktop |
| --- | --- |
| [![Backpack and bike light in the cart](docs/images/cart.png)](docs/images/cart.png) | [![All 32 Chromium desktop scenarios passed](docs/images/allure.png)](docs/images/allure.png) |

[See the test steps](docs/images/steps.png) that verify the bike light stays in the cart after removing the backpack.

## Coverage

| Area | Scenarios | Checks |
| --- | ---: | --- |
| Authentication | 7 | Login, locked accounts and logout |
| Catalog | 9 | Inventory, sorting and product details |
| Cart | 9 | Item identity, counts and removal |
| Checkout | 5 | Orders, required fields and cancellation |
| Accessibility | 2 | Critical axe findings on login and catalog pages |

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npx playwright install --with-deps chromium firefox webkit
npm test
npm run report:allure:single
```

Open `allure-single-file/index.html` or download the `allure-single-file` artifact from [GitHub Actions](https://github.com/liviaemb/playwright-automation-framework/actions/workflows/tests.yml).

CI runs on desktop Chromium, Firefox, WebKit and emulated mobile Chromium. Weekly regression runs 15 scenarios per profile on Mondays at 10:00 Brasília time.

[Architecture](docs/architecture.md) · [Regression strategy](docs/regression-strategy.md) · [MIT License](LICENSE)

Independent project. No affiliation with Sauce Labs.
