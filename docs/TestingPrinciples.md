# Shared testing principles

A passing test demonstrates a real user or Agent scenario and observes externally visible results plus persisted state where relevant. Test code follows [CODE_PRINCIPLES.md](../CODE_PRINCIPLES.md), including OO, DRY and separation of concerns.

- Use actual service entry points, real protocol clients, isolated Worker/D1 and browser flows where relevant. Reuse shared fixtures and transport helpers. Cover distinct behaviors rather than duplicating tests by method or layer.
- Use test doubles only at external boundaries that cannot be exercised with isolated authorized accounts. Record exactly what is substituted. A simulated provider, HTTP submission or CI smoke does not prove actual external execution or delivery.
- For a regression, write the correct scenario first and observe the intended assertion fail (RED). Fix the cause and run the same scenario (GREEN), then neighboring and full regression suites. Retain the regression and record evidence in the PR.
- Refactors preserve the published contract. After logic tests pass, review Rule 20 semantic vertical spacing; formatting-only changes preserve behavior. Rerun relevant validation.
- Use isolated test identities and data. Real external delivery and destructive operations require explicit authorization. Production smoke verifies service health and security boundaries; actual user acceptance is a separate gate.

Each repository owns its domain-specific acceptance scenarios, commands and release workflow.
