# Playwright Automation Framework

A professional, behavior-driven Playwright + TypeScript test automation framework built for a QA Engineering portfolio.

**System under test:** [SauceDemo](https://www.saucedemo.com/), a public demonstration storefront. This project is not affiliated with Sauce Labs.

## Architecture

- **Gherkin:** real, executable `.feature` files using Given/When/Then.
- **BDD engine:** `playwright-bdd` compiles scenarios into native Playwright tests; no duplicate scripted smoke test.
- **Page Objects:** semantic/data-test selectors and user actions.
- **Typed fixtures:** isolated, reusable page-object instances.
- **Environment:** `config/env.yaml`, validated with the `yaml` parser, optional process-variable overrides.
- **Reporting:** Allure Report 3, Playwright HTML/JUnit, screenshots and traces on failure.
- **Execution matrix:** desktop Chromium, Firefox, WebKit and mobile Chromium.

## Get started

Use Node.js 24. Internet access is required to install dependencies, download browsers and reach SauceDemo.

```sh
npm install
npx playwright install chromium firefox webkit
npm run lint
npm run typecheck
npm run test:list
npm test
npm run report:allure
npm run report:allure:open
```

The first feature contains **one unique scenario** and expects **four browser executions**, not four separate scenarios. Actual pass/fail results are in GitHub Actions.

## Environment configuration

Edit `config/env.yaml` to change the public test target:

```yaml
name: demo
baseURL: https://www.saucedemo.com
users:
  standard:
    username: standard_user
    password: secret_sauce
```

Only **public demo credentials** belong in version control. For real systems, omit credentials from YAML, use GitHub Secrets, and provide `DEMO_USERNAME` / `DEMO_PASSWORD` at runtime. Override the URL with `BASE_URL` and environment label with `TEST_ENV`.

## BDD organization

- `tests/features/authentication.feature` — readable business scenario.
- `tests/steps/authentication.steps.ts` — Given/When/Then step definitions.
- `src/fixtures/test.ts` — reusable custom fixtures and BDD bindings.
- `src/pages/` — Page Objects.
- `src/config/environment.ts` — YAML parsing and configuration validation.

`npm test` runs `bddgen` through the pretest lifecycle before executing Playwright. `npm run test:list` regenerates and lists test cases.

## CI and evidence

GitHub Actions runs lint, typecheck, Gherkin generation, scenario discovery, browser tests and Allure HTML generation. Download `allure-report`, `allure-results` or `playwright-diagnostics` from the workflow's Artifacts section.

Never commit traces, reports, secrets or real customer data. Allure reports are private CI artifacts, not publicly hosted.

## Limitations

External service availability can fail independently of the framework. Do not claim an automated smoke scenario passed unless CI confirmed it. Phase 1 intentionally covers only login; later phases add catalog, cart, checkout and negative cases.

Licensed under MIT; see [LICENSE](LICENSE).
