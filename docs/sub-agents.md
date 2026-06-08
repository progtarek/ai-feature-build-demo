# Sub-Agent Workflow

These are the exact sub-agent roles I use when a feature is large enough to deserve separate passes. I keep them narrow so each one has a crisp failure mode.

## 1. Product / Spec Reviewer

Prompt:

```text
Read docs/spec.md and the current UI. Find missing acceptance criteria, privacy risks, and workflow gaps. Do not write code. Return only concrete changes to the spec.
```

Output I expect:

- Missing states.
- Confusing user actions.
- Data that should not be included.
- Clear additions to acceptance criteria.

## 2. Implementation Planner

Prompt:

```text
Using docs/spec.md and .codex/rules/frontend.md, propose the smallest implementation plan. Name the files to touch, state model changes, and test cases. Avoid new dependencies unless they remove real complexity.
```

Output I expect:

- File-by-file plan.
- State transitions.
- Test list before implementation.
- Any tradeoffs.

## 3. Builder

Prompt:

```text
Implement the accepted plan. Keep the diff scoped to the feature. Prefer plain platform APIs. Add tests for domain logic and keep UI behavior accessible.
```

Output I expect:

- Working code.
- Focused tests.
- No unrelated refactors.

## 4. QA / Accessibility Reviewer

Prompt:

```text
Run the app locally. Check keyboard flow, responsive layout, form validation, filter behavior, and CSV export. Report bugs first with reproduction steps.
```

Output I expect:

- Repro steps.
- Severity.
- Suggested fix.

## 5. Code Review Reviewer

Prompt:

```text
Review the diff as if it were a pull request. Prioritize correctness bugs, data-loss risks, accessibility regressions, and missing tests. Include file and line references.
```

Output I expect:

- Findings first.
- Test gaps.
- Residual risk.

## How I Use The Outputs

I do not accept sub-agent output blindly. I merge the useful findings into the spec or implementation, then run the verification loop again. If two agents disagree, the spec and test behavior decide.
