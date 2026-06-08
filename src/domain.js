export const statuses = [
  "Shortlisted",
  "Ready to Apply",
  "Applied",
  "Needs Follow Up",
  "Interviewing",
  "Rejected",
  "Archived",
];

export const seedApplications = [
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
    notes:
      "Strong fintech, React, TypeScript, performance, design-system, and product ownership match.",
    createdAt: "2026-06-08T08:00:00.000Z",
    updatedAt: "2026-06-08T08:00:00.000Z",
  },
  {
    id: "seed-atlas",
    company: "Atlas Health",
    role: "Frontend Platform Engineer",
    url: "https://example.com/jobs/platform",
    source: "Referral",
    status: "Interviewing",
    location: "Remote Global",
    fit: 9,
    nextStep: "Prepare examples of component governance and accessibility work.",
    notes:
      "Good fit for platform thinking, shared UI systems, testing, and cross-team enablement.",
    createdAt: "2026-06-07T11:30:00.000Z",
    updatedAt: "2026-06-09T07:15:00.000Z",
  },
  {
    id: "seed-bright",
    company: "BrightLedger",
    role: "React Native Engineer",
    url: "https://example.com/jobs/mobile",
    source: "Remote Board",
    status: "Ready to Apply",
    location: "Remote MENA",
    fit: 8,
    nextStep: "Tailor resume bullets around mobile release quality.",
    notes:
      "Solid React Native and TypeScript match; needs more investigation around team maturity.",
    createdAt: "2026-06-06T09:45:00.000Z",
    updatedAt: "2026-06-06T09:45:00.000Z",
  },
];

const statusWeight = {
  "Needs Follow Up": 0,
  Interviewing: 1,
  "Ready to Apply": 2,
  Shortlisted: 3,
  Applied: 4,
  Rejected: 5,
  Archived: 6,
};

export function normalizeApplication(input, options = {}) {
  const existing = options.existing ?? null;
  const now = options.now ?? new Date().toISOString();
  const company = requiredText(input.company, "Company");
  const role = requiredText(input.role, "Role");
  const status = statuses.includes(input.status) ? input.status : "Shortlisted";
  const fit = clampFit(input.fit);

  return {
    id: existing?.id ?? options.id ?? crypto.randomUUID(),
    company,
    role,
    url: cleanText(input.url),
    source: cleanText(input.source) || "Other",
    status,
    location: cleanText(input.location),
    fit,
    nextStep: cleanText(input.nextStep),
    notes: cleanText(input.notes),
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

export function filterApplications(applications, filters = {}) {
  const query = cleanText(filters.query).toLowerCase();
  const status = cleanText(filters.status);
  const minFit = Number(filters.minFit || 0);

  return applications.filter((application) => {
    const haystack = [
      application.company,
      application.role,
      application.location,
      application.source,
      application.status,
      application.nextStep,
      application.notes,
    ]
      .join(" ")
      .toLowerCase();

    return (
      (!query || haystack.includes(query)) &&
      (!status || application.status === status) &&
      (!minFit || application.fit >= minFit)
    );
  });
}

export function summarizeApplications(applications) {
  return applications.reduce(
    (summary, application) => {
      summary.total += 1;
      summary.highFit += application.fit >= 8 ? 1 : 0;
      summary.followUp += application.status === "Needs Follow Up" ? 1 : 0;
      summary.interviewing += application.status === "Interviewing" ? 1 : 0;
      summary.applied += application.status === "Applied" ? 1 : 0;
      return summary;
    },
    {
      total: 0,
      highFit: 0,
      followUp: 0,
      interviewing: 0,
      applied: 0,
    },
  );
}

export function sortApplications(applications) {
  return [...applications].sort((left, right) => {
    const statusDelta =
      (statusWeight[left.status] ?? 99) - (statusWeight[right.status] ?? 99);
    if (statusDelta !== 0) return statusDelta;

    const fitDelta = right.fit - left.fit;
    if (fitDelta !== 0) return fitDelta;

    return right.updatedAt.localeCompare(left.updatedAt);
  });
}

export function updateApplicationStatus(applications, id, status, now = new Date().toISOString()) {
  if (!statuses.includes(status)) return applications;

  return applications.map((application) =>
    application.id === id
      ? {
          ...application,
          status,
          updatedAt: now,
        }
      : application,
  );
}

export function deleteApplication(applications, id) {
  return applications.filter((application) => application.id !== id);
}

export function toCsv(applications) {
  const headers = [
    "Company",
    "Role",
    "Source",
    "Status",
    "Fit",
    "Location",
    "URL",
    "Next Step",
    "Notes",
    "Updated At",
  ];

  const rows = applications.map((application) => [
    application.company,
    application.role,
    application.source,
    application.status,
    application.fit,
    application.location,
    application.url,
    application.nextStep,
    application.notes,
    application.updatedAt,
  ]);

  return [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}

function cleanText(value) {
  return String(value ?? "").trim();
}

function requiredText(value, label) {
  const text = cleanText(value);
  if (!text) {
    throw new Error(`${label} is required.`);
  }

  return text;
}

function clampFit(value) {
  const fit = Number(value);
  if (!Number.isFinite(fit)) return 1;
  return Math.min(10, Math.max(1, Math.round(fit)));
}

function csvCell(value) {
  const text = String(value ?? "");
  if (!/[",\n]/.test(text)) return text;
  return `"${text.replaceAll('"', '""')}"`;
}
