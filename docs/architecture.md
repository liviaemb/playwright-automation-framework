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

## Phase 4

Scenario Outlines cover input variations across login, product details, cart and checkout. CI uses npm ci with a committed lockfile. The regression subset runs with npm run test:regression.

## Phase 5

Run `npm run test:accessibility` to scan the login screen and populated catalog with axe. The checks select WCAG A and AA rules through 2.2. Each scan attaches violations and incomplete checks to the Playwright report as `axe-findings.json`. Critical violations fail the scenario. Review other findings and incomplete checks manually, including keyboard and screen reader behavior. A passing scan does not establish WCAG conformance.

Logout waits for the initial menu transition to set the hidden attribute, then uses taps on touch profiles and clicks on desktop. The test waits for the logout link to become visible before activating it.
