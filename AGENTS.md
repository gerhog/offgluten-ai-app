# Offgluten agent instructions

Before working in this repository:

1. Read `PROJECT_MEMORY.md` completely.
2. Check the relevant files under `docs/` and `docs/adr/`.
3. Verify live state before changing or describing production systems.
4. Keep changes small, testable, and traceable to a commit.
5. Update `PROJECT_MEMORY.md` when a task changes implementation status, priorities, risks, or accepted decisions.

Rules:

- User-facing communication and UI copy are Russian by default.
- Code, comments, identifiers, and commit messages are English.
- GitHub is the source of truth for application code.
- The app owns auth, entitlements, billing state, durable memory, and attachments.
- n8n owns AI orchestration and must not become the source of truth for auth or billing.
- Keep ordinary chat attachments separate from the future product scanner.
- Medical output must be retrieval-grounded, cautious, and explicit about uncertainty.
- Never commit secrets, tokens, personal data, medical uploads, or production database rows.
- Do not treat historical OpenClaw notes as proof of current live state.
- Split large tasks into small, independently verifiable iterations when that reduces the risk of mistakes and token spend. Do not split small, cohesive changes without a reason. Record the outcome, the checks performed, and the next step after each stage.
