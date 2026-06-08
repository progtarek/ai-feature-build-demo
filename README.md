# AI Feature Build Demo

A small, inspectable application tracker built to show how I use AI to move from a feature idea to shipped code. The repo includes the product spec, rules files, a local skill, sub-agent prompts, implementation, and verification notes.

## What This Demonstrates

- Spec-then-build workflow with acceptance criteria before implementation.
- Repo-level AI rules for product safety, frontend quality, and verification.
- A reusable local skill for feature work.
- Sub-agent prompts for product review, implementation planning, QA, and code review.
- A working frontend feature with local persistence, filtering, status updates, CSV export, and tests.

## Run Locally

```bash
npm test
npm start
```

Then open `http://localhost:5173`.

No build step or external API key is required. The app is plain HTML, CSS, and JavaScript modules.

## Feature

The implemented feature is an application pipeline tracker for managing job opportunities:

- Add and edit applications.
- Track status, source, fit score, location, next step, and notes.
- Filter by text, status, and minimum fit score.
- Sort the queue so follow-ups and interviews stay visible.
- Export the current pipeline as CSV.
- Keep data in `localStorage`.

## AI Workflow Artifacts

- [Feature spec](docs/spec.md)
- [AI tool setup](docs/ai-setup.md)
- [Sub-agent workflow](docs/sub-agents.md)
- [Verification log](docs/verification.md)
- [Product rules](.codex/rules/product.md)
- [Frontend rules](.codex/rules/frontend.md)
- [Safety rules](.codex/rules/safety.md)
- [Feature-build skill](.codex/skills/feature-build/SKILL.md)

## Repository Layout

```text
.
├── .codex/
│   ├── rules/
│   └── skills/
├── docs/
├── src/
├── tests/
├── index.html
├── styles.css
└── package.json
```

## Verification

```bash
npm test
```

The tests cover filtering, summary counts, validation, status updates, sorting, and CSV escaping.
