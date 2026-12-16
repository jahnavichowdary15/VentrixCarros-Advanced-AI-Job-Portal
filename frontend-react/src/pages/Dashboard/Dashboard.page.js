// Page behaviour ported from frontend/dashboard.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {

    const API = API_ORIGIN + "/api/v1";

    // Authentication
    const token =
      localStorage.getItem("ventrixToken") ||
      sessionStorage.getItem("ventrixToken");

    const storedUser =
      localStorage.getItem("ventrixUser") ||
      sessionStorage.getItem("ventrixUser");

    let user = {};
    
    function clearAuthAndRedirect() {
  localStorage.removeItem("ventrixToken");
  localStorage.removeItem("ventrixUser");

  sessionStorage.removeItem("ventrixToken");
  sessionStorage.removeItem("ventrixUser");

  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userName");
  localStorage.removeItem("userEmail");
  localStorage.removeItem("userRole");

  navigate.replace("/login");
}
    try {
      user = storedUser ? JSON.parse(storedUser) : {};
    } catch (error) {
      console.error("Unable to read saved user information.", error);
    }

   if (!token) {
  clearAuthAndRedirect();
}

    // Common API request
    async function apiRequest(endpoint) {
      const response = await fetch(API + endpoint, {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + token
        }
      });

      let result = {};

      try {
        result = await response.json();
      } catch {
        result = {};
      }

     if (response.status === 401 || response.status === 403) {
  clearAuthAndRedirect();
  throw new Error("Your session has expired. Please log in again.");
}

if (!response.ok || result.success === false) {
  throw new Error(
    result.message || "Unable to retrieve dashboard information."
  );
}

      return result;
    }

    // Display profile photo or initials
    function renderDashboardAvatar(elementId, photoPath, initials) {
      const element = document.getElementById(elementId);
      if (!element) return;

      element.replaceChildren();

      if (photoPath) {
        const image = document.createElement("img");

        image.src = /^https?:\/\//i.test(photoPath)
          ? photoPath
          : API_ORIGIN + "" +
            (photoPath.startsWith("/") ? photoPath : "/" + photoPath);

        image.alt = "Profile photo";

        image.onerror = () => {
          element.textContent = initials || "U";
        };

        element.appendChild(image);
      } else {
        element.textContent = initials || "U";
      }
    }

    // Display the logged-in user's information
    function updateUserInformation() {
      const name = user.name || user.fullName || "User";
      const firstName = name.trim().split(/\s+/)[0] || "User";

      const initials = name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((part) => part.charAt(0))
        .join("")
        .substring(0, 2)
        .toUpperCase() || "U";

      const elements = {
        welcomeName: firstName,
        userName: name,
        profileName: name
      };

      Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
      });

      renderDashboardAvatar("userAvatar", "", initials);
      renderDashboardAvatar("profileAvatar", "", initials);
    }

    // Update profile completion using the backend value
    function updateProfileCompletion(profile) {
      const completion = Math.max(
        0,
        Math.min(100, Number(profile?.completion) || 0)
      );

      const progressBars = [
        document.querySelector(".profile-completion .progress-bar span"),
        document.querySelector(".profile-progress span")
      ];

      progressBars.forEach((bar) => {
        if (bar) bar.style.width = completion + "%";
      });

      const progressLabels = [
        document.querySelector(".profile-completion .progress-text"),
        document.querySelector(".profile-progress-row strong")
      ];

      progressLabels.forEach((label) => {
        if (label) label.textContent = completion + "%";
      });

      const profileRole = document.getElementById("profileRole");

      if (profileRole) {
        profileRole.textContent =
          profile.headline || "Add your professional headline";
      }
    }
        // Match jobs against the student's profile.
    // This is rule-based matching, not AI-generated matching.
    function calculateJobMatch(job, skills, studentLocation) {
      const jobText = [
        job.title,
        job.description,
        job.requirements
      ].join(" ").toLowerCase();

      const matchedSkills = skills.filter((skill) =>
        jobText.includes(skill.toLowerCase())
      );

      let score = skills.length
        ? Math.round((matchedSkills.length / skills.length) * 80)
        : 0;

      if (
        studentLocation &&
        job.location &&
        job.location.toLowerCase().includes(studentLocation.toLowerCase())
      ) {
        score += 20;
      }

      return {
        score: Math.min(score, 100),
        matchedSkills
      };
    }

    // Create the recommendations section
    function createRecommendationSection() {
      if (document.getElementById("liveRecommendations")) return;

      const section = document.createElement("section");

      section.id = "liveRecommendations";
      section.className = "content-card";
      section.style.marginBottom = "28px";

      section.innerHTML = `
        <div class="section-header">
          <div>
            <h2>Recommended jobs</h2>
            <p class="muted-text">
              Opportunities matched with your profile and skills.
            </p>
          </div>
          <a href="/jobs" class="view-link">Explore all jobs</a>
        </div>

        <div id="recommendationList">
          <p class="muted-text">Loading recommended jobs...</p>
        </div>
      `;

      const careerSection = document.getElementById("careerTools");

      if (careerSection) {
        careerSection.insertAdjacentElement("beforebegin", section);
      } else {
        document.querySelector(".dashboard-main .container")
          ?.prepend(section);
      }
    }

    // Render recommended jobs
    function renderRecommendations(jobs, profile) {
      const list = document.getElementById("recommendationList");

      if (!list) return;

      const skills = Array.isArray(profile.skills)
        ? profile.skills.filter(
            (skill) => typeof skill === "string" && skill.trim()
          )
        : [];

      const studentLocation = (
        profile.location || ""
      ).trim().toLowerCase();

      const recommendations = jobs.map((job) => ({
        job,
        ...calculateJobMatch(job, skills, studentLocation)
      }));

      recommendations.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;

        return new Date(b.job.createdAt) - new Date(a.job.createdAt);
      });

      const topJobs = recommendations.slice(0, 5);

     if (!topJobs.length) {
  document.getElementById("liveRecommendations")?.remove();
  return;
}

      list.innerHTML = "";

      topJobs.forEach(({ job, score, matchedSkills }) => {
        const row = document.createElement("div");
        row.className = "activity-row";

        const icon = document.createElement("span");
        icon.className = "activity-icon";
        icon.textContent = (job.title || "J").charAt(0).toUpperCase();

        const info = document.createElement("div");
        info.className = "activity-info";

        const title = document.createElement("strong");
        title.textContent = job.title || "Untitled job";

        const details = document.createElement("small");
        details.textContent = [
          job.company?.name || "Company",
          job.location || "Location not specified",
          job.jobType || ""
        ].filter(Boolean).join(" · ");

        const match = document.createElement("small");
        match.textContent =
          score + "% profile match" +
          (matchedSkills.length
            ? " · Skills: " + matchedSkills.join(", ")
            : "");

        info.append(title, details, match);

        const link = document.createElement("a");
        link.className = "view-link";
        link.href = "/jobs?jobId=" + encodeURIComponent(job.id);
        link.textContent = "View job";

        row.append(icon, info, link);
        list.appendChild(row);
      });
    }

    function renderApplicationsPreview(applications) {
  const section = Array.from(document.querySelectorAll(".content-card"))
    .find(card =>
      card.querySelector("h2")?.textContent.trim() === "Applications"
    );

  if (!section) return;

  section.querySelectorAll(".activity-row").forEach(row => row.remove());
  section.querySelectorAll(".dashboard-empty-state").forEach(el => el.remove());

  const header = section.querySelector(".section-header");
  if (!header) return;

  if (!applications.length) {
    const empty = document.createElement("p");
    empty.className = "muted-text dashboard-empty-state";
    empty.textContent = "You haven't applied for any jobs yet.";
    header.insertAdjacentElement("afterend", empty);
    return;
  }

  applications.slice(0, 3).forEach(application => {
    const job = application.job || {};

    const row = document.createElement("div");
    row.className = "activity-row";

    const icon = document.createElement("span");
    icon.className = "activity-icon";
    icon.textContent = (job.title || "J").charAt(0).toUpperCase();

    const info = document.createElement("div");
    info.className = "activity-info";

    const title = document.createElement("strong");
    title.textContent = job.title || "Job application";

    const details = document.createElement("small");

    const status = String(application.status || "SUBMITTED")
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, char => char.toUpperCase());

    details.textContent =
      `${job.company?.name || "Company"} · ${status}`;

    info.append(title, details);
    row.append(icon, info);

    header.insertAdjacentElement("afterend", row);
  });
}
        // Render cover letters saved by the authenticated student.
    async function renderSavedCoverLetters() {
      const list = document.getElementById("savedCoverLettersList");
      if (!list) return;
      try {
        const result = await apiRequest("/cover-letters");
        const letters = Array.isArray(result.coverLetters)
          ? result.coverLetters
          : Array.isArray(result.letters) ? result.letters : [];
        list.innerHTML = "";
        if (!letters.length) {
          const empty = document.createElement("p");
          empty.className = "muted-text";
          empty.textContent = "You haven't saved any cover letters yet. Generate one to see it here.";
          list.appendChild(empty);
          return;
        }
        letters.slice(0, 5).forEach((letter) => {
          const row = document.createElement("div");
          row.className = "activity-row";
          const icon = document.createElement("span");
          icon.className = "activity-icon";
          icon.textContent = "✉";
          const info = document.createElement("div");
          info.className = "activity-info";
          const title = document.createElement("strong");
          title.textContent = letter.jobTitle || "Cover letter";
          const detail = document.createElement("small");
          detail.textContent = (letter.companyName || "Company not specified") +
            (letter.updatedAt ? " · Updated " + new Date(letter.updatedAt).toLocaleDateString() : "");
          info.append(title, detail);
          const open = document.createElement("a");
          open.className = "view-link";
          open.href = "/cover-letter?letterId=" + encodeURIComponent(letter.id);
          open.textContent = "Open";
          open.style.marginLeft = "12px";
          row.append(icon, info, open);
          list.appendChild(row);
        });
      } catch (error) {
        console.error("Saved cover letters could not be loaded:", error);
        list.textContent = "Unable to load saved cover letters. Please refresh the page.";
      }
    }

    // Load dashboard information from the backend
    async function loadDashboard() {
      createRecommendationSection();

      try {
        const [
  profileResult,
  jobsResult,
  savedResult,
  applicationsResult
] = await Promise.all([
  apiRequest("/profile/me"),
  apiRequest("/jobs?limit=50"),
  apiRequest("/jobs/saved/me"),
  apiRequest("/applications/me")
]);

        const profile = profileResult.profile || {};

        const profileName =
          profile.fullName ||
          profile.name ||
          user.name ||
          user.fullName ||
          "User";

        const profileInitials = profileName
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((part) => part.charAt(0))
          .join("")
          .substring(0, 2)
          .toUpperCase() || "U";

        renderDashboardAvatar(
          "userAvatar",
          profile.profilePicture,
          profileInitials
        );

        renderDashboardAvatar(
          "profileAvatar",
          profile.profilePicture,
          profileInitials
        );

        const jobs = Array.isArray(jobsResult.jobs)
          ? jobsResult.jobs
          : [];

        const savedJobs = Array.isArray(savedResult.jobs)
          ? savedResult.jobs
          : [];
        
        const applications = Array.isArray(applicationsResult.applications)
        ? applicationsResult.applications
        : [];

        renderApplicationsPreview(applications);
        await renderSavedCoverLetters();
        
        // The person may have left the page while the data was loading.
        if (!document.getElementById("savedJobsCount")) return;

        // Update real dashboard statistics
        document.getElementById("savedJobsCount").textContent =
          savedJobs.length;

        const applicationsCount = document.getElementById("applicationsCount");

        if (applicationsCount) {
          applicationsCount.textContent = applications.length;
        }

        updateProfileCompletion(profile);
        renderRecommendations(jobs, profile);

        // Update saved jobs statistic
        const statCards = document.querySelectorAll(
          ".stats-grid .stat-card"
        );

        if (statCards[0]) {
          const value = statCards[0].querySelector(".stat-value");
          const change = statCards[0].querySelector(".stat-change");

          if (value) value.textContent = savedJobs.length;
          if (change) change.textContent = "Saved opportunities";
        }

        // Update the saved jobs preview
        const savedSection = Array.from(
          document.querySelectorAll(".content-card")
        ).find((card) =>
          card.querySelector("h2")?.textContent.trim() === "Saved jobs"
        );

        if (savedSection) {
          const oldRows = savedSection.querySelectorAll(".activity-row");
          oldRows.forEach((row) => row.remove());

          const header = savedSection.querySelector(".section-header");

          if (savedJobs.length) {
            savedJobs.slice(0, 3).forEach((job) => {
              const row = document.createElement("div");
              row.className = "activity-row";

              const icon = document.createElement("span");
              icon.className = "activity-icon";
              icon.textContent = (job.title || "J").charAt(0).toUpperCase();

              const info = document.createElement("div");
              info.className = "activity-info";

              const title = document.createElement("strong");
              title.textContent = job.title || "Untitled job";

              const company = document.createElement("small");
              company.textContent =
                (job.company?.name || "Company") +
                " · " +
                (job.location || "Location not specified");

              info.append(title, company);
              row.append(icon, info);

              header.insertAdjacentElement("afterend", row);
            });
          } else {
            const empty = document.createElement("p");
            empty.className = "muted-text";
            empty.textContent = "You haven't saved any jobs yet.";
            header.insertAdjacentElement("afterend", empty);
          }
        }

      } catch (error) {
        console.error("Dashboard loading failed:", error);

        const list = document.getElementById("recommendationList");

        if (list) {
          list.textContent =
            "Unable to load recommendations. Please refresh the page.";
        }
      }
    }

    // Logout
    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {
      logoutButton.addEventListener("click", () => {
        localStorage.removeItem("ventrixToken");
        localStorage.removeItem("ventrixUser");
        localStorage.removeItem("profileFullName");

        sessionStorage.removeItem("ventrixToken");
        sessionStorage.removeItem("ventrixUser");

        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userRole");

        navigate.replace("/login");
      });
    }

    // Sidebar active-link highlighting
    document.querySelectorAll(".sidebar-link").forEach((link) => {
      link.addEventListener("click", () => {
        document.querySelectorAll(".sidebar-link").forEach((item) => {
          item.classList.remove("active");
        });

        link.classList.add("active");
      });
    });

   async function initializeDashboard() {
  try {
    const response = await fetch(API + "/auth/me", {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + token
      }
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.success !== true || !result.user) {
      clearAuthAndRedirect();
      return;
    }

    user = result.user;

    updateUserInformation();

    await loadDashboard();

  } catch (error) {
    console.error("Dashboard authentication failed:", error);
    clearAuthAndRedirect();
  }
}

if (token) {
  initializeDashboard();
}
  
}
