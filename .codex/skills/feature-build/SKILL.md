# Feature Build Skill

Use this skill when building or changing a user-facing feature in this repository.

## Workflow

1. Read `docs/spec.md`.
2. Read the relevant files in `.codex/rules/`.
3. Restate the user outcome in one sentence.
4. Confirm the acceptance criteria that will be affected.
5. Implement the smallest complete change.
6. Add or update focused tests in `tests/`.
7. Run `npm test`.
8. Manually check the UI when layout or interaction changes.
9. Summarize changed files, verification, and remaining risks.

## Quality Bar

- The feature should be useful on the first screen.
- Domain logic should be testable outside the DOM.
- Public sample data must be sanitized.
- The implementation should stay dependency-light.
- Verification should include at least one automated check and one manual UI check for visible changes.
