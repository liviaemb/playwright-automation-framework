# Quality engineering framework architecture

Gherkin `.feature` scenarios are compiled into Playwright tests using `playwright-bdd`. Step definitions use typed fixtures and Page Objects; they share domain actions while each scenario gets a fresh isolated browser context.

`config/env.yaml` defines only public demo accounts. `src/data/checkout-customer.ts` contains fictional checkout fields. Private or payment information must never enter repository fixtures, screenshots or Allure attachments.

## Responsibilities

- Features express intent (Given/When/Then), not selectors.
- Steps bind intent to Page Objects and make web-first assertions.
- Page Objects encapsulate selectors and actions.
- Fixtures instantiate browser-specific page objects per test.
- The CI pipeline runs four browser projects, generating Allure single-file and multi-file HTML, JUnit and Playwright diagnostics in one test run.

## Phase 3

Shopping cart: badge, multiple items, removal and continue shopping. Checkout: valid simulated order, missing fields and cancellation. Scenarios are independent and do not create real orders.

## Next improvements

Add deterministic dependency installation using a committed npm lockfile and `npm ci`. Later phases can add data-driven edge cases, regression tags and accessibility checks. Never overstate test coverage or real-world browser compatibility based only on CI results.
