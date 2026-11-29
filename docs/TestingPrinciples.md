# Shared testing principles

A passing test demonstrates a real user or Agent scenario through the actual product entry point, observes externally visible results and verifies persisted state where relevant. These framework-independent principles apply to the Nuwa services; each repository's TESTING.md owns its actual framework, commands and acceptance scenarios. Test code follows [CODE_PRINCIPLES.md](../CODE_PRINCIPLES.md), including OO, DRY and separation of concerns.

## Testing culture and priorities

- Practice 不貳過: every observed bug gets a permanent regression test before its fix. This is a regression-first rule, not mandatory strict TDD for all new features.
- Each product maintains one focused, fast, independently runnable core end-to-end test, using the same entry point a user uses. For a browser product, drive the real browser against the live test server and complete actual login in the core flow. For HTTP, MCP or CLI products, use the real protocol/client. Cover the main success path, a meaningful variant and a basic failure; run the core flow on every change.
- Prefer real HTTP, isolated databases and real service/client behavior. Use selective unit tests for complex or frequently changed pure logic, permission branches and input combinations that the core scenario cannot cover. Integration tests exercise the actual endpoint and persistence. A browser-less API test does not prove the page, navigation, JavaScript or authentication experience works.
- Every test catches a distinct behavior. Fold unique assertions into existing scenarios when appropriate; remove redundant tests and avoid shallow method-by-method tests solely to raise coverage.

## Test design and foundation

Use realistic data and steps in the order users actually perform them. Write one scenario per test, descriptive names and short explanations; regression tests identify the observed failure or ticket. Assert meaningful response/status, user-visible behavior and persisted state. Give assertions explanatory messages where the framework supports them; keep test comments and output in English.

Keep the tests focused on scenario and assertions. Reuse shared base classes, mixins, test clients, login, data seeding, server/driver lifecycle, page objects, waits and verification helpers. Each class owns one responsibility, with one page object per screen where applicable. Keep the foundation small; test data specs and seeding belong in the domain test base rather than a proliferation of unnecessary factories. Split only when size or independent reuse justifies it. Use stable UI IDs and condition-based waits; do not rely on fixed sleeps for page loads. Always clean up servers, workers, clients, temporary state and browser sessions, including on failure. Diagnose flaky behavior with evidence rather than retrying until green. For browser/SQLite tests, use the framework's safe isolated persistence configuration; a file-backed DB avoids the shared in-memory SQLite connection problem when concurrent live-server requests otherwise share one connection.

## Real external systems

Use isolated authorized test accounts through protected environment variables. With the required configuration and explicit authorization for real side effects, exercise the actual external system; otherwise use the designated boundary substitute and report that limitation. Never mock the product's own business service, database or main client flow in an end-to-end test. Test doubles are suitable for focused pure logic and unavailable external systems, not evidence of real external delivery. Retain at least one actual authentication path. Never use production data, secrets in source or ordinary CI to send unapproved real test traffic.

Use unique run IDs to correlate real messages, receipts and external side effects. An email test matches the unique token/ID rather than just subject or unread state. Record required environment variables and actual test scope in the owning test guide/CI configuration.

## Regression workflow

1. RED: write the smallest realistic scenario asserting the correct behavior, then run it before modifying production logic. Observe a meaningful assertion failure matching the reported defect, not a missing import, typo or fixture error. If the test passes, investigate until it reproduces the defect or explicitly report that reproduction failed; do not claim a verified fix.
2. Fix the underlying cause without changing the correct assertion.
3. GREEN: run the same test and verify it passes.
4. Run surrounding tests and the focused end-to-end test; run the full suite before a release or substantial refactor. Re-run tests after refactoring. Review Rule 20 semantic vertical spacing after logic is green, then rerun relevant validation.
5. Keep the regression permanently. Record actual RED command and failure, GREEN result and neighboring/full-suite results in the PR or report. If any suite or real integration could not run, disclose it. Check the actual test summary/report, not only process exit code.

## Acceptance and release

Automated checks, packaging/dry runs, public smoke, external delivery and actual user-visible execution establish different evidence. A successful HTTP submission, mocked provider, deployment or native queue submission alone does not prove the real user scenario completed. Test on isolated identities and data; destructive and real external operations require explicit authorization. Each repository owns its scenario suite, test commands, external acceptance and release gates.

For a project without tests, first read its structure and main user flow, create minimal shared test infrastructure, establish the focused real-client end-to-end scenario, then add scenarios for the area about to change. Keep observed regressions and document reproducible commands. Avoid overbuilding test infrastructure or manufacturing passing tests by weakening assertions.
