# Agent Address contributor guidelines

Read [README.md](README.md), [docs/identity-architecture.md](docs/identity-architecture.md), and [TESTING.md](TESTING.md) before changing the identity model.

Follow [CODE_PRINCIPLES.md](CODE_PRINCIPLES.md), including OO, DRY, separation of concerns, fail-fast error handling and Rule 20 semantic vertical spacing.

Current identity is Organization → Agent → Session. Canonical addresses always have three segments. Runtime leases are separate capabilities. The HTTP API is the single adapter for domain services; MCP invokes the same controller and never duplicates core rules. Do not reintroduce V1, Host/Work or old compatibility aliases.

For bugs, test the real user scenario red before fixing it, then green. Prefer the actual OAuth Worker, D1, MCP client and Chrome browser to internal API mocks. Maintain true cross-Organization isolation and one active Runtime per Session.

Use [Operations](docs/Operations.md) for the production resource and migration contract. Production rollout and destructive data changes require explicit authorization.

Production releases are built only from verified, merged `main`. If GitHub Actions is temporarily unavailable, run the same tests locally before the authorized merge, then deploy the verified `main` commit. Never deploy a Draft PR head.

Documentation follows [the shared documentation standard](docs/Documentation.md). Shared test practice is defined in [Testing principles](docs/TestingPrinciples.md); this repository's scenarios and commands are in [TESTING.md](TESTING.md).

Read the linked shared standards in full before editing. The documentation standard's Skill/prompt exception applies to behavior-bearing artifacts, including generated publications.
