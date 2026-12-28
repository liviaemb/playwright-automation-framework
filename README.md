# Playwright Automation Framework

Behavior-driven automation for [SauceDemo](https://www.saucedemo.com/) using Playwright, TypeScript, Page Objects, typed fixtures and Allure Report 3.

## Stack and coverage

- BDD/Gherkin features in `tests/features/`; Given/When/Then bindings in `tests/steps/`.
- Validated `config/env.yaml` containing **only public demo credentials**, with environment-variable overrides.
- Browser matrix: desktop Chromium, Firefox, WebKit and mobile Chromium.
- Playwright HTML/JUnit and Allure Report 3 from **one test execution**.
- Per-test isolation, screenshots and traces retained on failure.

### Covered behavior

Authentication: positive login, invalid credentials, locked user, missing password and logout.

Product catalog: catalog size, sort order by name and price (both directions), product details and return navigation.

Scenarios are independent. Each scenario is expected to execute once in each of the four browser projects, without duplicates. Test count and results are established by GitHub Actions, not estimated.

## Run

Prerequisites: Node.js 24, internet connectivity and browser dependencies.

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

`npm test` invokes `bddgen` before Playwright through `pretest`. Test reports are uploaded as CI artifacts. Use `npx playwright test --grep @smoke` after generating specs for a focused run.

## YAML

`config/env.yaml` defines a public target URL and three **demo-only** accounts: standard, locked and invalid. For a different environment, use `BASE_URL`, `TEST_ENV`, `DEMO_USERNAME` and `DEMO_PASSWORD`. Keep private credentials out of source control and diagnostic attachments.

## Architecture

`src/pages/` contains UI interactions, `src/fixtures/` provides typed per-test dependencies, `src/config/` validates the test environment, and `tests/steps/` contains assertions and behavior definitions.

See [docs/architecture.md](docs/architecture.md). This framework is not affiliated with Sauce Labs.

## CI

GitHub Actions runs lint, TypeScript, BDD generation, test discovery and browser tests, then generates/upload Allure HTML, raw results and Playwright artifacts. Results depend on external SauceDemo availability.

Next: cart and checkout E2E coverage, advanced data-driven regression and quality gates. Licensed under MIT.
