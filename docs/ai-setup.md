# AI Tool Setup

This repo documents the setup I use for AI-assisted feature work.

## Primary Coding Agent

Tool: Codex in a local workspace.

Configuration:

- The agent runs inside the repository and reads the actual files before proposing edits.
- Repo rules live in `.codex/rules/`.
- Reusable workflow instructions live in `.codex/skills/feature-build/SKILL.md`.
- I ask it to implement against the spec, then run tests and inspect the diff.
- I keep generated changes small enough to review file by file.

## Rules Files

Rules are split by concern instead of one giant instruction file:

- `.codex/rules/product.md`: product constraints, privacy rules, and non-goals.
- `.codex/rules/frontend.md`: UI, accessibility, responsive layout, and state behavior.
- `.codex/rules/safety.md`: things the agent must not automate.

## Skills

The local skill `.codex/skills/feature-build/SKILL.md` gives the agent a repeatable path:

1. Restate the user outcome.
2. Write acceptance criteria.
3. Identify risky edge cases.
4. Implement the smallest complete version.
5. Add focused tests.
6. Run verification.
7. Summarize the diff and residual risks.

## Sub-Agents

For a larger feature, I split the work into focused passes:

- Product/spec reviewer checks whether the feature solves the real workflow.
- Implementation planner maps the spec to files and state transitions.
- QA/accessibility reviewer tries to break the UI and checks keyboard/mobile behavior.
- Code-review reviewer looks for regressions, hidden complexity, and missing tests.

The prompts are in `docs/sub-agents.md`.

## Other Tools

- GitHub CLI (`gh`) creates and pushes the repository.
- Node's built-in test runner verifies domain logic.
- A local static server (`npm start`) serves the app for browser testing.
- Browser inspection is used for layout and interaction checks when the UI changes.
