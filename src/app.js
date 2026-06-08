import {
  deleteApplication,
  filterApplications,
  normalizeApplication,
  seedApplications,
  sortApplications,
  statuses,
  summarizeApplications,
  toCsv,
  updateApplicationStatus,
} from "./domain.js";

const storageKey = "ai-feature-build-demo:applications";

const form = document.querySelector("#applicationForm");
const formTitle = document.querySelector("#formTitle");
const list = document.querySelector("#applicationList");
const template = document.querySelector("#applicationTemplate");
const searchInput = document.querySelector("#searchInput");
const statusFilter = document.querySelector("#statusFilter");
const minFitFilter = document.querySelector("#minFitFilter");
const exportCsvButton = document.querySelector("#exportCsvButton");
const clearFiltersButton = document.querySelector("#clearFiltersButton");
const cancelEditButton = document.querySelector("#cancelEditButton");
const saveButton = document.querySelector("#saveButton");

let applications = loadApplications();
let editingId = null;

render();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    const existing = applications.find((application) => application.id === editingId);
    const entry = normalizeApplication(readForm(), { existing });

    applications = existing
      ? applications.map((application) =>
          application.id === existing.id ? entry : application,
        )
      : [entry, ...applications];

    stopEditing();
    saveApplications();
    render();
  } catch (error) {
    window.alert(error.message);
  }
});

searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);
minFitFilter.addEventListener("change", render);

clearFiltersButton.addEventListener("click", () => {
  searchInput.value = "";
  statusFilter.value = "";
  minFitFilter.value = "";
  render();
});

cancelEditButton.addEventListener("click", stopEditing);

exportCsvButton.addEventListener("click", () => {
  const csv = toCsv(sortApplications(applications));
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `applications-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
});

function render() {
  const summary = summarizeApplications(applications);
  document.querySelector("#totalCount").textContent = summary.total;
  document.querySelector("#highFitCount").textContent = summary.highFit;
  document.querySelector("#followUpCount").textContent = summary.followUp;
  document.querySelector("#interviewCount").textContent = summary.interviewing;

  const filtered = sortApplications(
    filterApplications(applications, {
      query: searchInput.value,
      status: statusFilter.value,
      minFit: minFitFilter.value,
    }),
  );

  list.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No applications match the current filters.";
    list.append(empty);
    return;
  }

  filtered.forEach((application) => {
    const card = template.content.firstElementChild.cloneNode(true);
    card.querySelector(".role").textContent = application.role;
    card.querySelector(".company").textContent = application.company;
    card.querySelector(".fit-badge").textContent = `Fit ${application.fit}/10`;
    card.querySelector(".meta").replaceChildren(
      meta(application.status),
      meta(application.source),
      meta(application.location || "Location TBD"),
    );
    card.querySelector(".next-step").textContent =
      application.nextStep || "Next step not set.";
    card.querySelector(".notes").textContent = application.notes || "No notes yet.";

    const statusSelect = card.querySelector(".status-select");
    statuses.forEach((status) => {
      const option = document.createElement("option");
      option.value = status;
      option.textContent = status;
      option.selected = status === application.status;
      statusSelect.append(option);
    });
    statusSelect.addEventListener("change", () => {
      applications = updateApplicationStatus(
        applications,
        application.id,
        statusSelect.value,
      );
      saveApplications();
      render();
    });

    const openLink = card.querySelector(".open-link");
    if (application.url) {
      openLink.href = application.url;
    } else {
      openLink.classList.add("hidden");
    }

    card.querySelector(".edit-button").addEventListener("click", () => {
      startEditing(application);
    });

    card.querySelector(".delete-button").addEventListener("click", () => {
      applications = deleteApplication(applications, application.id);
      if (editingId === application.id) stopEditing();
      saveApplications();
      render();
    });

    list.append(card);
  });
}

function readForm() {
  return {
    company: document.querySelector("#companyInput").value,
    role: document.querySelector("#roleInput").value,
    url: document.querySelector("#urlInput").value,
    source: document.querySelector("#sourceInput").value,
    status: document.querySelector("#statusInput").value,
    location: document.querySelector("#locationInput").value,
    fit: document.querySelector("#fitInput").value,
    nextStep: document.querySelector("#nextStepInput").value,
    notes: document.querySelector("#notesInput").value,
  };
}

function startEditing(application) {
  editingId = application.id;
  formTitle.textContent = "Edit Application";
  saveButton.textContent = "Update Application";
  cancelEditButton.classList.remove("hidden");

  document.querySelector("#companyInput").value = application.company;
  document.querySelector("#roleInput").value = application.role;
  document.querySelector("#urlInput").value = application.url;
  document.querySelector("#sourceInput").value = application.source;
  document.querySelector("#statusInput").value = application.status;
  document.querySelector("#locationInput").value = application.location;
  document.querySelector("#fitInput").value = String(application.fit);
  document.querySelector("#nextStepInput").value = application.nextStep;
  document.querySelector("#notesInput").value = application.notes;
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function stopEditing() {
  editingId = null;
  form.reset();
  formTitle.textContent = "Add Application";
  saveButton.textContent = "Save Application";
  cancelEditButton.classList.add("hidden");
  document.querySelector("#fitInput").value = "10";
  document.querySelector("#sourceInput").value = "LinkedIn";
  document.querySelector("#statusInput").value = "Shortlisted";
}

function meta(text) {
  const item = document.createElement("span");
  item.textContent = text;
  return item;
}

function loadApplications() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(stored) && stored.length > 0 ? stored : seedApplications;
  } catch {
    return seedApplications;
  }
}

function saveApplications() {
  localStorage.setItem(storageKey, JSON.stringify(applications));
}
