# Feature Spec: Application Pipeline Tracker

## Problem

When several roles are active at once, the risky part is not saving links. The risky part is forgetting follow-ups, losing context before interviews, and applying to low-fit roles before high-fit ones.

## User Story

As a candidate managing multiple applications, I want a lightweight local tracker so I can prioritize the next best action without a spreadsheet becoming the product.

## Scope

- Add, edit, delete, and persist applications locally.
- Store company, role, source, status, location, fit score, URL, next step, and notes.
- Filter by text, status, and minimum fit score.
- Keep follow-ups and interviews at the top of the queue.
- Export the pipeline to CSV.

## Acceptance Criteria

- A user can add an application with company and role as required fields.
- A user can update status directly from the list without opening the form.
- The summary counters update after create, edit, delete, or status change.
- Filtering works across company, role, location, source, status, next step, and notes.
- Minimum fit filtering treats fit as a number from 1 to 10.
- CSV export escapes commas, quotes, and newlines correctly.
- Seed data is sanitized and does not contain private job-search history.
- The app runs without a backend or external API key.

## Non-Goals

- No automated job submission.
- No scraping behind login walls.
- No resume upload or email sending.
- No cloud sync.

## Data Model

```js
{
  id: "seed-nova",
  company: "NovaPay",
  role: "Senior Frontend Engineer",
  url: "https://example.com/jobs/frontend",
  source: "Company Site",
  status: "Needs Follow Up",
  location: "Remote EMEA",
  fit: 10,
  nextStep: "Send portfolio notes and confirm timezone overlap.",
  notes: "Strong fintech, React, TypeScript, performance, design-system, and product ownership match.",
  createdAt: "2026-06-08T08:00:00.000Z",
  updatedAt: "2026-06-08T08:00:00.000Z"
}
```
