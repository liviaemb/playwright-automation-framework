# Quality engineering framework

## BDD approach

`playwright-bdd` generates native Playwright tests from human-readable Gherkin features. There is no extra imperative test suite duplicating the scenarios. Steps are reusable across authentication and catalog features. `@smoke`, `@positive`, `@negative`, `@sorting` and `@details` tags identify the behaviors.

## Code organization

- `tests/features/` — business-level behavior specifications.
- `tests/steps/` — Given/When/Then bindings and web-first assertions.
- `src/pages/` — Page Object Model encapsulating selectors and interactions.
- `src/fixtures/` — isolated page-object instances per scenario.
- `src/config/` and `config/env.yaml` — typed config plus externalized public demo environment.

Every scenario uses a fresh Playwright browser context. Dynamic sorting expectations are derived from the displayed catalog rather than fragile absolute product positions. UI tests do not rely on hardcoded delays.

## Reporting

Allure Report 3, Playwright HTML and JUnit consume the same execution. Each feature/scenario is capitalized; retries are attempts, not unique scenarios. CI artifacts preserve failure diagnostics for 14 days.

## Scope and limitations

The application is a public demo and can be temporarily unavailable. No payment or real user data is involved. Account names and passwords in env.yaml are publicly documented demonstration examples, not private secrets.

Do not claim all WCAG criteria are covered by current tests. Future phases will add cart/checkout, more robust data strategies, negative edge cases and CI quality gates.
