# Verification Log

## Automated Checks

Command:

```bash
npm test
```

Result on 2026-06-09:

```text
tests 6
pass 6
fail 0
```

Expected coverage:

- Summary counters.
- Query, status, and fit filters.
- Required-field validation.
- Fit score normalization.
- Valid and invalid status updates.
- Queue sorting.
- CSV escaping for commas, quotes, and newlines.

## Manual Checks

- Add a new application and confirm it appears at the top when actionable.
- Edit an application and confirm `createdAt` is preserved.
- Change status from the card and confirm counters update.
- Filter by status and minimum fit together.
- Export CSV and inspect the downloaded file.
- Resize below 560px and confirm controls stack without overlap.

Browser smoke result on 2026-06-09:

- Added a sample application and confirmed the total counter updated from 3 to 4.
- Searched for the sample company and confirmed only the matching card remained.
- Checked desktop and 390px mobile widths for horizontal overflow.
- Confirmed no browser console errors were reported.

## Safety Checks

- The repository uses sanitized seed data.
- There is no job scraping, login automation, resume upload, or application submission.
- The app stores data only in local browser storage.
