# Playwright Automation Framework

Behavior-driven automation for [SauceDemo](https://www.saucedemo.com/) using Playwright, TypeScript, Page Objects, typed fixtures and Allure Report 3.

## Stack and coverage

- Executable BDD/Gherkin in `tests/features/`, reusable Given/When/Then steps in `tests/steps/`.
- `config/env.yaml` stores only publicly documented demonstration credentials; environment overrides are available.
- Desktop Chromium, Firefox, WebKit and mobile Chromium share the same scenario definitions.
- Allure Report 3 (including Safari-friendly single-file HTML), Playwright HTML and JUnit consume a single test execution.
- Screenshots and traces are retained on failure.

### Features

- **User authentication:** successful login, invalid credentials, locked user, missing password, logout.
- **Product catalog:** display, sorting by name and price, product details and return navigation.
- **Shopping cart:** add/remove, badge count, multiple items and continue shopping.
- **Checkout:** successful fictional purchase, required customer fields and cancellation.

All tests use a fresh context. Cart and checkout scenarios use fictional data and the public test storefront only. No real orders, private accounts, payment data or contact information are involved.

## Run

Requires Node.js 24, browser installation and network access to SauceDemo.

```sh
npm install
npx playwright install --with-deps chromium firefox webkit
npm run lint
npm run typecheck
npm run test:list
npm test
npm run report:allure
npm run report:allure:single
npm run report:allure:open
```

`npm test` generates native Playwright tests from Gherkin first. A single-file Allure artifact, `allure-single-file`, is uploaded to GitHub Actions and can be opened directly in Safari by extracting its ZIP and opening `index.html`. The regular multi-file Allure site requires an HTTP server.

## Configuration

`config/env.yaml` selects the demo environment and user accounts. `BASE_URL`, `TEST_ENV`, `DEMO_USERNAME` and `DEMO_PASSWORD` override defaults. Never place private credentials into YAML or uploaded reports.

## Architecture

Page Objects live in `src/pages/`; typed fixtures in `src/fixtures/`; scenario text in `tests/features/`; reusable step definitions in `tests/steps/`. See [docs/architecture.md](docs/architecture.md).

GitHub Actions runs lint, TypeScript, BDD generation, browser tests and Allure reporting. A full passing count is only documented after the pipeline finishes successfully.

Licensed under MIT. Not affiliated with Sauce Labs.
