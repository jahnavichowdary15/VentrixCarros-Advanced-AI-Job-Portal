// Page behaviour ported from frontend/salary.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {

(() => {


  const API_BASE = API_ORIGIN + "/api/v1/salary-insights";

  const $ = (id) => document.getElementById(id);

  const form = $("salaryForm");
  const roleInput = $("jobRole");
  const locationInput = $("location");
  const skillsInput = $("skills");
  const analyzeButton = $("analyzeButton");

  const experienceButtons = [
    ...document.querySelectorAll("[data-experience]")
  ];

  let selectedExperience = "Entry level";
  let lastReport = null;
  let currentReportId = null;
  let isSaved = false;

  // Read the authenticated student's token.
  function getToken() {
    return (
      localStorage.getItem("ventrixToken") ||
      sessionStorage.getItem("ventrixToken") ||
      ""
    );
  }

  // Common authenticated API request.
  async function apiRequest(endpoint, options = {}) {
    const token = getToken();

    if (!token) {
      throw new Error("Please log in to your VentrixCarros account first.");
    }

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });

    const data = await response.json().catch(() => ({}));

    if (response.status === 401) {
      throw new Error("Your session has expired. Please log in again.");
    }

    if (!response.ok || data.success === false) {
      throw new Error(data.message || "Something went wrong. Please try again.");
    }

    return data;
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(showToast.timer);

    showToast.timer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  function formatRange(range) {
    return `₹${range.minimum}–${range.maximum} LPA`;
  }

  function setLoading(isLoading) {
    analyzeButton.disabled = isLoading;

    analyzeButton.textContent = isLoading
      ? "Generating with AI..."
      : (lastReport ? "Update salary insights →" : "Generate salary insights →");

    $("salaryLoading").classList.toggle("show", isLoading);

    if (isLoading) {
      $("salaryEmpty").hidden = true;
      $("salaryResults").classList.remove("show");
      $("comparisonSection").hidden = true;
      $("reportStatus").textContent = "Generating";
    }
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (text !== undefined) {
      element.textContent = text;
    }

    return element;
  }

  function renderSkills(skills) {
    const list = $("skillList");
    list.replaceChildren();

    if (!Array.isArray(skills) || !skills.length) {
      list.append(
        createElement("p", "history-empty", "No skill recommendations available.")
      );
      return;
    }

    skills.forEach(skill => {
      const name = String(skill.name || "Relevant skill");
      const importance = Math.max(
        0,
        Math.min(100, Number(skill.importance) || 50)
      );

      const item = createElement("div", "skill-item");

      const label = createElement("strong", "", name);

      const meter = createElement("div", "meter");
      const fill = document.createElement("span");
      fill.style.width = `${importance}%`;
      meter.append(fill);

      const score = createElement(
        "span",
        "skill-value",
        `${importance}%`
      );

      item.append(label, meter, score);
      list.append(item);
    });
  }

  function renderNextSteps(steps) {
    const ul = $("nextSteps");
    ul.replaceChildren();

    if (!Array.isArray(steps) || !steps.length) {
      ul.append(createElement("li", "", "Build relevant practical projects."));
      return;
    }

    steps.forEach(step => {
      ul.append(createElement("li", "", String(step)));
    });
  }

  function renderComparisons(relatedRoles) {
    const section = $("comparisonSection");
    const grid = $("comparisonGrid");

    grid.replaceChildren();

    if (!Array.isArray(relatedRoles) || !relatedRoles.length) {
      section.hidden = true;
      return;
    }

    relatedRoles.forEach(role => {
      const low = Number(role.minimum);
      const high = Number(role.maximum);

      if (
        !role.name ||
        !Number.isFinite(low) ||
        !Number.isFinite(high) ||
        low <= 0 ||
        high <= low
      ) {
        return;
      }

      const card = createElement("article", "compare-card");

      card.append(
        createElement("h3", "", String(role.name)),
        createElement("strong", "", `₹${low}–${high} LPA`),
        createElement(
          "p",
          "",
          String(role.description || "Related career opportunity")
        )
      );

      grid.append(card);
    });

    section.hidden = grid.children.length === 0;
  }

  function renderReport(input, report) {
    if (!report || !report.salaryRange) {
      throw new Error("The salary report data is incomplete.");
    }

    const minimum = Number(report.salaryRange.minimum);
    const maximum = Number(report.salaryRange.maximum);

    if (
      !Number.isFinite(minimum) ||
      !Number.isFinite(maximum) ||
      minimum <= 0 ||
      maximum <= minimum
    ) {
      throw new Error("The salary range in this report is invalid.");
    }

    $("salaryRole").textContent = input.jobRole || "Target role";

    $("salaryLocation").textContent =
      `${input.location || "India"} · ${input.experience || ""}`;

    $("salaryRange").textContent = formatRange({
      minimum,
      maximum
    });

    $("marketPosition").textContent =
      report.marketPerspective || "No market perspective available.";

    renderNextSteps(report.nextSteps);
    renderSkills(report.skillsToStrengthen);
    renderComparisons(report.relatedRoles);

    $("salaryEmpty").hidden = true;
    $("salaryLoading").classList.remove("show");
    $("salaryResults").classList.add("show");

    $("reportStatus").textContent =
      isSaved ? "Saved report" : "Estimate ready";
  }

  function getCurrentInput() {
    const jobRole = roleInput.value.trim();

    if (!jobRole) {
      roleInput.focus();
      throw new Error("Please enter a target job role.");
    }

    return {
      jobRole,
      location: locationInput.value,
      experience: selectedExperience,
      skills: skillsInput.value
    };
  }

  // Generate an AI salary report using the backend.
  async function generateReport() {
    try {
      const input = getCurrentInput();

      setLoading(true);

      currentReportId = null;
      isSaved = false;

      const data = await apiRequest("/generate", {
        method: "POST",
        body: JSON.stringify(input)
      });

      lastReport = {
        input: data.input,
        report: data.report
      };

      renderReport(lastReport.input, lastReport.report);

      showToast("AI salary report generated successfully.");

    } catch (error) {
      showToast(error.message);
      $("salaryLoading").classList.remove("show");

      if (!lastReport) {
        $("salaryEmpty").hidden = false;
      } else {
        $("salaryResults").classList.add("show");
      }

      $("reportStatus").textContent = "Generation failed";

    } finally {
      setLoading(false);
    }
  }

  // Save the generated report to MySQL.
  async function saveReport() {
    if (!lastReport) {
      showToast("Generate a report before saving.");
      return;
    }

    if (isSaved) {
      showToast("This report has already been saved.");
      return;
    }

    const button = $("saveInsights");
    button.disabled = true;
    button.textContent = "Saving...";

    try {
      const data = await apiRequest("/save", {
        method: "POST",
        body: JSON.stringify({
          input: lastReport.input,
          report: lastReport.report
        })
      });

      currentReportId = data.salaryInsight.id;
      isSaved = true;

      $("reportStatus").textContent = "Saved report";

      showToast("Salary report saved successfully to MySQL.");

      await loadHistory();

    } catch (error) {
      showToast(error.message);

    } finally {
      button.disabled = false;
      button.textContent = "Save report";
    }
  }

  // Retrieve saved reports from MySQL.
  async function loadHistory() {
    const historyList = $("historyList");

    historyList.replaceChildren(
      createElement("p", "history-empty", "Loading saved reports...")
    );

    try {
      const data = await apiRequest("/history", {
        method: "GET"
      });

      historyList.replaceChildren();

      if (!Array.isArray(data.salaryInsights) || !data.salaryInsights.length) {
        historyList.append(
          createElement("p", "history-empty", "No saved salary reports yet.")
        );
        return;
      }

      data.salaryInsights.forEach(item => {
        const wrapper = createElement("div", "history-item");

        const details = document.createElement("div");

        const role = item.input?.jobRole || "Salary report";
        const location = item.input?.location || "India";
        const experience = item.input?.experience || "";

        const minimum = Number(item.report?.salaryRange?.minimum);
        const maximum = Number(item.report?.salaryRange?.maximum);

        const range =
          Number.isFinite(minimum) && Number.isFinite(maximum)
            ? `₹${minimum}–${maximum} LPA`
            : "Salary range unavailable";

        details.append(
          createElement("strong", "", role),
          createElement(
            "small",
            "",
            `${location} · ${experience} · ${range}`
          ),
          createElement(
            "small",
            "",
            item.createdAt
              ? new Date(item.createdAt).toLocaleString()
              : "Saved report"
          )
        );

        const openButton = createElement("button", "", "Open report");

        openButton.type = "button";

        openButton.addEventListener("click", () => {
          openSavedReport(item.id);
        });

        wrapper.append(details, openButton);
        historyList.append(wrapper);
      });

    } catch (error) {
      historyList.replaceChildren(
        createElement("p", "history-empty", error.message)
      );
    }
  }

  // Retrieve one specific report belonging to the logged-in student.
  async function openSavedReport(id) {
    try {
      const data = await apiRequest(`/${encodeURIComponent(id)}`, {
        method: "GET"
      });

      const saved = data.salaryInsight;

      if (!saved) {
        throw new Error("Saved salary report not found.");
      }

      lastReport = {
        input: saved.input,
        report: saved.report
      };

      currentReportId = saved.id;
      isSaved = true;

      if (saved.input) {
        roleInput.value = saved.input.jobRole || "";
        locationInput.value = saved.input.location || "India";
        skillsInput.value = Array.isArray(saved.input.skills)
          ? saved.input.skills.join(", ")
          : "";

        selectedExperience = saved.input.experience || "Entry level";

        experienceButtons.forEach(button => {
          const active = button.dataset.experience === selectedExperience;

          button.classList.toggle("active", active);
          button.setAttribute("aria-pressed", String(active));
        });
      }

      renderReport(lastReport.input, lastReport.report);

      $("reportStatus").textContent = "Saved report";

      window.scrollTo({
        top: $("salaryResults").getBoundingClientRect().top + window.scrollY - 100,
        behavior: "smooth"
      });

      showToast("Saved salary report opened.");

    } catch (error) {
      showToast(error.message);
    }
  }

  // Experience selector.
  experienceButtons.forEach(button => {
    button.addEventListener("click", () => {
      selectedExperience = button.dataset.experience;

      experienceButtons.forEach(item => {
        const active = item === button;

        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
    });
  });

  // Form submission.
  form.addEventListener("submit", event => {
    event.preventDefault();
    generateReport();
  });

  // Save button.
  $("saveInsights").addEventListener("click", saveReport);

  // PDF download.
  $("downloadInsights").addEventListener("click", () => {
    if (!lastReport) {
      showToast("Generate a report before downloading.");
      return;
    }

    window.print();
  });

  // Edit profile.
  $("editProfile").addEventListener("click", () => {
    roleInput.focus();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // Refresh history.
  $("refreshHistory").addEventListener("click", loadHistory);

  // Load saved reports when the page opens.
  loadHistory();

})();

}
