# Framework architecture

## BDD layers

Gherkin `.feature` files express business behavior using Given/When/Then. `playwright-bdd` generates native Playwright specs; the original imperative smoke spec is removed so it does not execute twice.

The step definitions use typed Playwright fixtures. The page objects contain selectors and actions, not behavioral expectations. Assertions remain in the steps. Environment configuration is loaded from `config/env.yaml`, validated once and overridden with environment variables when needed.

## Reporting and CI

Allure Report 3 consumes Playwright results from the same run, not from an additional Cucumber execution. Playwright HTML/JUnit and Allure are parallel reporters. Keep the feature name and scenario name human-readable and capitalized. Screenshots and traces are preserved on failure.

## Test execution model

One scenario × four Playwright browser projects = four expected executions. CI retries are attempts, not new test definitions. Use tagged scenarios (`@smoke`, `@authentication`) to group regression coverage.

## Security

`env.yaml` contains only publicly documented SauceDemo credentials. Private credentials must be injected from secure CI variables rather than checked in. Review diagnostic attachments before sharing.

## Next phase

Expand authentication positive/negative and product catalog behavior with dedicated Gherkin features and reusable domain steps, retaining data isolation and deterministic assertions.
