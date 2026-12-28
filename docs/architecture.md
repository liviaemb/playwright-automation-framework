# Framework architecture

## Responsibilities

**Page Objects** encapsulate selectors and user actions, not business assertions. **Fixtures** provide each test with isolated, typed page-object instances. **Tests** express user behavior and use Playwright web-first assertions. **Configuration** centralizes the public target origin. **Data** contains only fictional or documented demo accounts.

The four Playwright projects share one smoke definition. They run independently, with a fresh browser context per test. Retries in CI are diagnostic and do not imply additional scenario definitions.

## Design decisions

- Prefer stable `data-test` selectors when the demo offers them, otherwise accessible role/name locators.
- Do not introduce Cucumber, data-driven abstractions, cross-test state or a custom reporting service before they are warranted.
- Never store production credentials, real customer data or private API responses in the repository.
- For flaky external demo availability, preserve the failure report and diagnose rather than blindly skipping assertions.

## Phase 2

Expand authentication positive/negative coverage and product catalog checks, add scenario-focused data structures, then revisit reporters and regression tags.
