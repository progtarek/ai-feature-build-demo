import assert from "node:assert/strict";
import test from "node:test";
import {
  filterApplications,
  normalizeApplication,
  seedApplications,
  sortApplications,
  summarizeApplications,
  toCsv,
  updateApplicationStatus,
} from "../src/domain.js";

test("summarizes application states", () => {
  const summary = summarizeApplications(seedApplications);

  assert.equal(summary.total, 3);
  assert.equal(summary.highFit, 3);
  assert.equal(summary.followUp, 1);
  assert.equal(summary.interviewing, 1);
});

test("filters by query, status, and minimum fit", () => {
  const results = filterApplications(seedApplications, {
    query: "react",
    status: "Ready to Apply",
    minFit: 8,
  });

  assert.equal(results.length, 1);
  assert.equal(results[0].company, "BrightLedger");
});

test("normalizes and validates user input", () => {
  const application = normalizeApplication(
    {
      company: "  SignalWorks  ",
      role: "Frontend Lead",
      fit: 12,
      status: "Unknown",
    },
    {
      id: "fixed-id",
      now: "2026-06-09T10:00:00.000Z",
    },
  );

  assert.equal(application.id, "fixed-id");
  assert.equal(application.company, "SignalWorks");
  assert.equal(application.status, "Shortlisted");
  assert.equal(application.fit, 10);
  assert.throws(() => normalizeApplication({ company: "", role: "Engineer" }));
});

test("updates only valid statuses", () => {
  const updated = updateApplicationStatus(
    seedApplications,
    "seed-bright",
    "Applied",
    "2026-06-09T12:00:00.000Z",
  );

  assert.equal(updated.find((item) => item.id === "seed-bright").status, "Applied");
  assert.equal(
    updateApplicationStatus(updated, "seed-bright", "Maybe").find(
      (item) => item.id === "seed-bright",
    ).status,
    "Applied",
  );
});

test("sorts actionable applications first", () => {
  const sorted = sortApplications(seedApplications);

  assert.equal(sorted[0].status, "Needs Follow Up");
  assert.equal(sorted[1].status, "Interviewing");
});

test("exports CSV with escaping", () => {
  const csv = toCsv([
    {
      company: 'ACME "Labs"',
      role: "Frontend, Platform",
      source: "Referral",
      status: "Applied",
      fit: 8,
      location: "Remote",
      url: "https://example.com",
      nextStep: "Wait",
      notes: "Line one\nLine two",
      updatedAt: "2026-06-09T12:00:00.000Z",
    },
  ]);

  assert.match(csv, /"ACME ""Labs"""/);
  assert.match(csv, /"Frontend, Platform"/);
  assert.match(csv, /"Line one\nLine two"/);
});
