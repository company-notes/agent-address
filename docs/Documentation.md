# Documentation standard

Documentation enables a new engineer or AI assistant to understand the product and safely continue work. Start with the user's goal and expected experience, then explain the system and its responsibilities.

## Writing and maintenance

1. Begin with the product purpose and the standard user journey.
2. Explain unfamiliar terms and project-specific names on first use. A brief definition can link to the authoritative explanation.
3. Keep revision logs, screenshots, temporary diagnostics and intermediate experiments in GitHub Issues, PRs, commits and CI; handoffs contain enduring knowledge.
4. Use direct, affirmative language. Reserve explicit prohibitions for consequential, easily misunderstood safety and reliability boundaries.
5. Describe the intended standard workflow and intentional product alternatives. Track implementation status and outstanding acceptance separately in the owning issue or PR.
6. Retain important decisions, constraints, lessons, security boundaries and acceptance criteria. Preserve historical evidence in Git.
7. Apply DRY (Don't Repeat Yourself): one maintained source for each rule, definition, interface, procedure or decision. Other documents give brief orientation and link to that source. Generated or packaged copies derive from their authority and are not edited independently.
8. Organize from whole to detail: purpose → concepts → architecture → standard use → component contracts → operations and acceptance.

## Ownership and review

Each service owns its domain contracts and operational procedure. The Relay MCP [handoff](https://github.com/company-notes/nuwa-agent-relay-mcp/blob/main/docs/Nuwa_Agent_Relay_Handoff_2026-11-19_Onboarding.md) is the public communication overview and cross-service navigation entry; the [Nuwa Skill](https://github.com/company-notes/nuwa-agent-relay-mcp/tree/main/skills/nuwa-agent-relay) owns model-facing operational instructions. Agent Address owns [identity semantics](identity-architecture.md). The Relay API owns message, delivery and routing contracts. Local procedures live in their respective repositories.

Read [CODE_PRINCIPLES.md](../CODE_PRINCIPLES.md) for coding rules and [Testing principles](TestingPrinciples.md) for shared test practice. Each repository maintains its own commands and domain acceptance scenarios. Cross-repository links should resolve for the intended audience; public documents must not depend on private documentation. Before publishing, review references, consistency with deployed contracts, intended workflows and tracking links.
