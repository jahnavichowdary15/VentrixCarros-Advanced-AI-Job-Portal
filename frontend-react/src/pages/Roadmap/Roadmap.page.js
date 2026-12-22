// Page behaviour ported from frontend/roadmap.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {

    const API_BASE = API_ORIGIN + "/api/v1/career-roadmaps";

    // =========================================
    // ELEMENTS
    // =========================================

    const currentRole = document.getElementById("currentRole");
    const targetRole = document.getElementById("targetRole");

    const currentRoleOther = document.getElementById("currentRoleOther");
    const targetRoleOther = document.getElementById("targetRoleOther");

    const timeGoal = document.getElementById("timeGoal");
    const skillInput = document.getElementById("skillInput");
    const addSkillButton = document.getElementById("addSkillButton");
    const selectedSkills = document.getElementById("selectedSkills");
    const careerGoal = document.getElementById("careerGoal");

    const generateButton = document.getElementById("generateButton");
    const roadmapStatus = document.getElementById("roadmapStatus");

    const roadmapEmpty = document.getElementById("roadmapEmpty");
    const roadmapLoading = document.getElementById("roadmapLoading");
    const roadmapOutput = document.getElementById("roadmapOutput");

    const roadmapTitle = document.getElementById("roadmapTitle");
    const roadmapDescription = document.getElementById("roadmapDescription");
    const roadmapDuration = document.getElementById("roadmapDuration");
    const milestoneCount = document.getElementById("milestoneCount");

    const roadmapTimeline = document.getElementById("roadmapTimeline");
    const roadmapSkillGaps = document.getElementById("roadmapSkillGaps");
    const roadmapRecommendations = document.getElementById("roadmapRecommendations");

    const saveRoadmap = document.getElementById("saveRoadmap");
    const downloadRoadmap = document.getElementById("downloadRoadmap");

    let generatedRoadmap = null;
    let currentRoadmapId = null;
    let completedMilestones = [];
    let isGenerating = false;
    let isSavingProgress = false;

    const roadmapProgressText = document.getElementById("roadmapProgressText");
    const roadmapProgressFill = document.getElementById("roadmapProgressFill");
    const roadmapHistoryList = document.getElementById("roadmapHistoryList");
    const refreshRoadmapHistory = document.getElementById("refreshRoadmapHistory");

    document.getElementById("footerYear").textContent = new Date().getFullYear();

    // =========================================
    // AUTHENTICATION
    // =========================================

    function getToken() {
      return localStorage.getItem("ventrixToken") ||
        sessionStorage.getItem("ventrixToken");
    }

    async function apiRequest(endpoint, options = {}) {
      const token = getToken();
      if (!token) throw new Error("Your login session is missing. Please log in again.");

      const method = options.method || "GET";
      const headers = { Authorization: `Bearer ${token}` };
      if (options.body !== undefined) headers["Content-Type"] = "application/json";

      const response = await fetch(`${API_BASE}${endpoint}`, {
        method,
        headers,
        ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {})
      });

      let data;
      try { data = await response.json(); }
      catch { throw new Error("The server returned an invalid response."); }

      if (!response.ok || !data.success) {
        throw new Error(data.message || `Request failed (${response.status}).`);
      }
      return data;
    }

    // =========================================
    // STATUS
    // =========================================

    function showStatus(message, isError = false) {
      roadmapStatus.textContent = message;
      roadmapStatus.className =
        "roadmap-status " + (isError ? "error" : "success");
    }

    // =========================================
    // CUSTOM ROLE INPUTS
    // =========================================

    function updateCustomRoleInputs() {
      const showCurrent = currentRole.value === "Other professional";
      const showTarget = targetRole.value === "Other";

      currentRoleOther.style.display = showCurrent ? "block" : "none";
      targetRoleOther.style.display = showTarget ? "block" : "none";

      currentRoleOther.required = showCurrent;
      targetRoleOther.required = showTarget;

      if (!showCurrent) currentRoleOther.value = "";
      if (!showTarget) targetRoleOther.value = "";
    }

    currentRole.addEventListener("change", updateCustomRoleInputs);
    targetRole.addEventListener("change", updateCustomRoleInputs);

    function getCurrentRoleValue() {
      return currentRole.value === "Other professional"
        ? currentRoleOther.value.trim()
        : currentRole.value;
    }

    function getTargetRoleValue() {
      return targetRole.value === "Other"
        ? targetRoleOther.value.trim()
        : targetRole.value;
    }

    // =========================================
    // SKILLS
    // =========================================

    function getSkills() {
      return Array.from(
        selectedSkills.querySelectorAll(".selected-skill")
      ).map(element => {
        const button = element.querySelector(".remove-skill");
        return Array.from(element.childNodes)
          .filter(node => node.nodeType === Node.TEXT_NODE)
          .map(node => node.textContent.trim())
          .join("")
          .trim();
      }).filter(Boolean);
    }

    function addSkill(skill) {
      const normalizedSkill = skill.trim();

      if (!normalizedSkill) return;

      const alreadyExists = getSkills().some(
        item => item.toLowerCase() === normalizedSkill.toLowerCase()
      );

      if (alreadyExists) {
        showStatus("This skill has already been added.", true);
        return;
      }

      const skillElement = document.createElement("span");
      skillElement.className = "selected-skill";

      const skillText = document.createTextNode(normalizedSkill);
      skillElement.appendChild(skillText);

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "remove-skill";
      removeButton.textContent = "×";
      removeButton.setAttribute("aria-label", "Remove " + normalizedSkill);

      removeButton.addEventListener("click", () => {
        skillElement.remove();
      });

      skillElement.appendChild(removeButton);
      selectedSkills.appendChild(skillElement);
    }

    selectedSkills.addEventListener("click", event => {
      if (event.target.classList.contains("remove-skill")) {
        event.target.closest(".selected-skill").remove();
      }
    });

    addSkillButton.addEventListener("click", () => {
      const skill = skillInput.value.trim();

      if (!skill) {
        skillInput.focus();
        return;
      }

      addSkill(skill);
      skillInput.value = "";
      skillInput.focus();
    });

    skillInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        addSkillButton.click();
      }
    });

    // =========================================
    // HELPERS
    // =========================================

    function createList(title, items) {
      const section = document.createElement("div");

      const heading = document.createElement("h5");
      heading.textContent = title;
      section.appendChild(heading);

      const list = document.createElement("ul");
      list.className = "task-list";

      (Array.isArray(items) ? items : []).forEach(item => {
        const li = document.createElement("li");
        li.textContent = String(item);
        list.appendChild(li);
      });

      section.appendChild(list);
      return section;
    }

    function createSimpleList(items) {
      const list = document.createElement("ul");

      (Array.isArray(items) ? items : []).forEach(item => {
        const li = document.createElement("li");
        li.textContent = String(item);
        list.appendChild(li);
      });

      return list;
    }

    // =========================================
    // DISPLAY MILESTONES AND PROGRESS
    // =========================================

    function updateProgressDisplay() {
      const total = generatedRoadmap?.milestones?.length || 0;
      const completed = completedMilestones.length;
      const percentage = total ? Math.round((completed / total) * 100) : 0;
      roadmapProgressText.textContent = `${percentage}% complete (${completed}/${total})`;
      roadmapProgressFill.style.width = `${percentage}%`;
    }

    async function persistMilestoneProgress() {
      if (!currentRoadmapId || isSavingProgress) return;
      isSavingProgress = true;
      try {
        const data = await apiRequest(`/${encodeURIComponent(currentRoadmapId)}/progress`, {
          method: "PATCH",
          body: { completedMilestones }
        });
        completedMilestones = data.progress?.completedMilestones || completedMilestones;
        updateProgressDisplay();
        showStatus(data.status === "COMPLETED"
          ? "Congratulations! You completed every milestone in this roadmap."
          : "Your milestone progress has been saved to your account.");
        loadRoadmapHistory();
      } catch (error) {
        console.error("Milestone progress update error:", error);
        showStatus(error.message || "Unable to save milestone progress.", true);
      } finally {
        isSavingProgress = false;
      }
    }

    function displayMilestones(milestones) {
      roadmapTimeline.replaceChildren();

      milestones.forEach((milestone, index) => {
        const isComplete = completedMilestones.includes(index);
        const item = document.createElement("div");
        item.className = "timeline-item" + (isComplete ? " is-complete" : "");

        const number = document.createElement("div");
        number.className = "timeline-number";
        number.textContent = isComplete ? "✓" : index + 1;

        const content = document.createElement("div");
        content.className = "timeline-content";

        const heading = document.createElement("h3");
        heading.textContent = milestone.title || "Career milestone";

        const description = document.createElement("p");
        description.textContent = milestone.description || "";

        const duration = document.createElement("small");
        duration.textContent = "Estimated time: " + (milestone.duration || "To be determined");

        content.append(heading, description, duration);

        if (Array.isArray(milestone.tasks) && milestone.tasks.length) {
          content.appendChild(createList("Tasks to complete", milestone.tasks));
        }

        if (milestone.project) {
          const project = document.createElement("div");
          project.className = "project-box";
          project.textContent = "✦ Practical project: " + milestone.project;
          content.appendChild(project);
        }

        const label = document.createElement("label");
        label.className = "milestone-complete-control";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = isComplete;
        checkbox.disabled = !currentRoadmapId;
        checkbox.addEventListener("change", async () => {
          const previous = [...completedMilestones];
          completedMilestones = checkbox.checked
            ? [...new Set([...completedMilestones, index])]
            : completedMilestones.filter(value => value !== index);
          item.classList.toggle("is-complete", checkbox.checked);
          number.textContent = checkbox.checked ? "✓" : index + 1;
          updateProgressDisplay();
          await persistMilestoneProgress();
          if (!currentRoadmapId) {
            completedMilestones = previous;
            checkbox.checked = previous.includes(index);
          }
        });
        const labelText = document.createElement("span");
        labelText.textContent = "Mark this milestone as completed";
        label.append(checkbox, labelText);
        content.appendChild(label);

        item.append(number, content);
        roadmapTimeline.appendChild(item);
      });
      updateProgressDisplay();
    }

    // =========================================
    // DISPLAY COMPLETE ROADMAP
    // =========================================

    function displayRoadmap(roadmap, progress = {}) {
      generatedRoadmap = roadmap;
      completedMilestones = Array.isArray(progress.completedMilestones)
        ? progress.completedMilestones
        : [];

      roadmapTitle.textContent = roadmap.title || "Your Career Roadmap";
      roadmapDescription.textContent = roadmap.description || "";
      roadmapDuration.textContent = roadmap.duration || "Personalized plan";
      milestoneCount.textContent = (roadmap.milestones || []).length + " milestones";

      displayMilestones(roadmap.milestones || []);

      roadmapSkillGaps.replaceChildren();
      if (roadmap.skillGaps && roadmap.skillGaps.length) {
        roadmapSkillGaps.appendChild(createSimpleList(roadmap.skillGaps));
        document.getElementById("skillGapSection").style.display = "block";
      } else {
        document.getElementById("skillGapSection").style.display = "none";
      }

      roadmapRecommendations.replaceChildren();
      if (roadmap.recommendations && roadmap.recommendations.length) {
        roadmapRecommendations.appendChild(createSimpleList(roadmap.recommendations));
      } else {
        const empty = document.createElement("p");
        empty.textContent = "No additional recommendations were provided.";
        empty.style.color = "#78839b";
        empty.style.fontSize = "12px";
        roadmapRecommendations.appendChild(empty);
      }

      roadmapEmpty.style.display = "none";
      roadmapLoading.classList.remove("show");
      roadmapOutput.classList.add("show");
      roadmapOutput.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // =========================================
    // ROADMAP HISTORY
    // =========================================

    async function loadRoadmapHistory() {
      if (!getToken()) {
        roadmapHistoryList.replaceChildren();
        const empty = document.createElement("div");
        empty.className = "history-empty";
        empty.textContent = "Log in to view your saved career roadmaps.";
        roadmapHistoryList.appendChild(empty);
        return;
      }

      roadmapHistoryList.replaceChildren();
      const loading = document.createElement("div");
      loading.className = "history-empty";
      loading.textContent = "Loading your saved roadmaps...";
      roadmapHistoryList.appendChild(loading);

      try {
        const data = await apiRequest("/history");
        roadmapHistoryList.replaceChildren();

        if (!Array.isArray(data.roadmaps) || data.roadmaps.length === 0) {
          const empty = document.createElement("div");
          empty.className = "history-empty";
          empty.textContent = "You haven't generated any career roadmaps yet.";
          roadmapHistoryList.appendChild(empty);
          return;
        }

        data.roadmaps.forEach(record => {
          const card = document.createElement("article");
          card.className = "history-card";

          const details = document.createElement("div");
          const title = document.createElement("h4");
          title.textContent = record.roadmap?.title || `Roadmap for ${record.targetRole}`;
          const meta = document.createElement("p");
          const date = record.createdAt ? new Date(record.createdAt).toLocaleString() : "Date unavailable";
          const percentage = Number(record.progress?.percentage || 0);
          meta.textContent = `${record.currentRole} → ${record.targetRole} · ${record.timeline} · ${date}`;
          const status = document.createElement("span");
          status.className = "history-status";
          status.textContent = `${record.status === "COMPLETED" ? "Completed" : "In progress"} · ${percentage}%`;
          details.append(title, meta, status);

          const openButton = document.createElement("button");
          openButton.type = "button";
          openButton.textContent = "Open roadmap";
          openButton.addEventListener("click", () => openSavedRoadmap(record.id));
          card.append(details, openButton);
          roadmapHistoryList.appendChild(card);
        });
      } catch (error) {
        console.error("Roadmap history error:", error);
        roadmapHistoryList.replaceChildren();
        const message = document.createElement("div");
        message.className = "history-empty";
        message.textContent = error.message || "Unable to load roadmap history.";
        roadmapHistoryList.appendChild(message);
      }
    }

    async function openSavedRoadmap(id) {
      try {
        const data = await apiRequest(`/${encodeURIComponent(id)}`);
        const record = data.roadmap;
        if (!record || !record.roadmap) throw new Error("Saved roadmap data is unavailable.");

        currentRoadmapId = record.id;
        currentRole.value = ["Student / Fresher", "Junior Frontend Developer", "Frontend Developer", "Career switcher", "Other professional"].includes(record.currentRole)
          ? record.currentRole : "Other professional";
        updateCustomRoleInputs();
        if (currentRole.value === "Other professional") currentRoleOther.value = record.currentRole;

        targetRole.value = ["Senior Frontend Developer", "React Developer", "Full-Stack Developer", "Product Designer", "Data Analyst", "Engineering Manager"].includes(record.targetRole)
          ? record.targetRole : "Other";
        updateCustomRoleInputs();
        if (targetRole.value === "Other") targetRoleOther.value = record.targetRole;

        timeGoal.value = record.timeline || "6–12 months";
        careerGoal.value = record.careerGoal || "";
        selectedSkills.replaceChildren();
        (Array.isArray(record.skills) ? record.skills : []).forEach(addSkill);

        displayRoadmap(record.roadmap, record.progress || {});
        showStatus("Saved roadmap loaded. Your progress is synced with your account.");
      } catch (error) {
        console.error("Open saved roadmap error:", error);
        showStatus(error.message || "Unable to open this roadmap.", true);
      }
    }

    refreshRoadmapHistory.addEventListener("click", loadRoadmapHistory);

    // =========================================
    // GENERATE ROADMAP
    // =========================================

    generateButton.addEventListener("click", generateRoadmap);

    async function generateRoadmap() {
      if (isGenerating) return;

      const token = getToken();

      if (!token) {
        showStatus("Your login session is missing. Please log in again.", true);
        return;
      }

      const actualCurrentRole = getCurrentRoleValue();
      const actualTargetRole = getTargetRoleValue();

      if (!actualCurrentRole) {
        showStatus("Please enter your current role.", true);
        currentRoleOther.focus();
        return;
      }

      if (!actualTargetRole) {
        showStatus("Please enter your target career role.", true);
        targetRoleOther.focus();
        return;
      }

      const skills = getSkills();

      if (!skills.length) {
        showStatus("Please add at least one current skill.", true);
        skillInput.focus();
        return;
      }

      const body = {
        currentRole: actualCurrentRole,
        targetRole: actualTargetRole,
        timeline: timeGoal.value,
        skills,
        careerGoal: careerGoal.value.trim()
      };

      isGenerating = true;
      generateButton.disabled = true;
      generateButton.textContent = "Creating your roadmap...";

      roadmapEmpty.style.display = "none";
      roadmapOutput.classList.remove("show");
      roadmapLoading.classList.add("show");

      roadmapStatus.className = "roadmap-status";

      try {
        const data = await apiRequest("/generate", {
          method: "POST",
          body
        });

        if (
          !data.roadmap ||
          !Array.isArray(data.roadmap.milestones) ||
          !Array.isArray(data.roadmap.skillGaps) ||
          !Array.isArray(data.roadmap.recommendations)
        ) {
          throw new Error("The AI returned an invalid roadmap.");
        }

        if (!data.roadmapId) {
          throw new Error("The server generated a roadmap but did not return its saved ID.");
        }

        currentRoadmapId = data.roadmapId;
        completedMilestones = [];
        displayRoadmap(data.roadmap, data.progress || {});
        showStatus("Your personalized AI career roadmap has been generated and saved to your account!");
        loadRoadmapHistory();

      } catch (error) {
        console.error("Career roadmap error:", error);

        roadmapLoading.classList.remove("show");
        roadmapEmpty.style.display = "flex";

        showStatus(
          error.message || "Something went wrong. Please try again.",
          true
        );

      } finally {
        isGenerating = false;
        generateButton.disabled = false;
        generateButton.textContent = "✦ Generate my AI roadmap";
      }
    }

    // =========================================
    // SAVE ROADMAP
    // Generation already saves the roadmap in MySQL.
    // =========================================

    saveRoadmap.addEventListener("click", async () => {
      if (!generatedRoadmap || !currentRoadmapId) {
        showStatus("Generate a roadmap before saving.", true);
        return;
      }
      await loadRoadmapHistory();
      showStatus("This roadmap is already saved securely to your VentrixCarros account.");
    });

    // =========================================
    // DOWNLOAD ROADMAP
    // =========================================

    downloadRoadmap.addEventListener("click", async () => {
      if (!generatedRoadmap) {
        showStatus("Generate a roadmap before downloading.", true);
        return;
      }

      try {
        // Load jsPDF only when the user clicks Download PDF.
        if (!window.jspdf || !window.jspdf.jsPDF) {
          await new Promise((resolve, reject) => {
            const script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
            script.onload = resolve;
            script.onerror = () => reject(
              new Error("Unable to load the PDF generator. Check your internet connection and try again.")
            );
            document.head.appendChild(script);
          });
        }

        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4"
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 18;
        const usableWidth = pageWidth - margin * 2;
        let y = 20;

        function addPageIfNeeded(requiredHeight = 8) {
          if (y + requiredHeight > pageHeight - margin) {
            pdf.addPage();
            y = 20;
          }
        }

        function addHeading(text) {
          addPageIfNeeded(12);
          pdf.setFont("helvetica", "bold");
          pdf.setFontSize(13);
          pdf.setTextColor(49, 84, 219);
          const wrapped = pdf.splitTextToSize(clean(text), usableWidth);
          y += 2;
          wrapped.forEach(line => {
            addPageIfNeeded(7);
            pdf.text(line, margin, y);
            y += 6;
          });
          y += 1;
        }

        // jsPDF's built-in fonts only cover basic Latin characters. Curly
        // quotes, dashes, bullets, arrows or emoji make it print the line with
        // broken spacing, which is what made the PDF look misaligned.
        function clean(text) {
          return String(text ?? "")
            .replace(/[\u2018\u2019\u201A\u2032]/g, "'")
            .replace(/[\u201C\u201D\u201E\u2033]/g, '"')
            .replace(/[\u2013\u2014\u2212]/g, "-")
            .replace(/[\u2022\u25CF\u25AA\u25E6\u2023\u2043]/g, "-")
            .replace(/[\u2192\u279C\u27A1\u21D2]/g, "->")
            .replace(/\u2026/g, "...")
            .replace(/\u20B9/g, "Rs.")
            .replace(/[\u00A0\u2000-\u200B\u202F]/g, " ")
            .normalize("NFKD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^\x20-\x7E\n]/g, "")
            .replace(/[ \t]+/g, " ")
            .trim();
        }

        // A numbered or bulleted line: the marker sits on the left and every
        // wrapped line of the text lines up after it.
        function addListItem(marker, text, options = {}) {
          const { fontSize = 10, bold = false, color = [55, 65, 81], indent = 3, gap = 2 } = options;
          pdf.setFont("helvetica", bold ? "bold" : "normal");
          pdf.setFontSize(fontSize);
          pdf.setTextColor(...color);
          const lineHeight = fontSize * 0.5;
          const markerText = clean(marker);
          const markerWidth = pdf.getTextWidth(markerText + " ");
          const wrapped = pdf.splitTextToSize(clean(text), usableWidth - indent - markerWidth);
          wrapped.forEach((line, index) => {
            addPageIfNeeded(lineHeight + 1);
            if (index === 0) pdf.text(markerText, margin + indent, y);
            pdf.text(line, margin + indent + markerWidth, y);
            y += lineHeight;
          });
          y += gap;
        }

        function addText(text, options = {}) {
          const {
            fontSize = 10,
            bold = false,
            color = [55, 65, 81],
            indent = 0,
            gap = 2
          } = options;

          pdf.setFont("helvetica", bold ? "bold" : "normal");
          pdf.setFontSize(fontSize);
          pdf.setTextColor(...color);

          const lineHeight = fontSize * 0.5;
          const wrapped = pdf.splitTextToSize(
            clean(text),
            usableWidth - indent
          );

          wrapped.forEach(line => {
            addPageIfNeeded(lineHeight + 1);
            pdf.text(line, margin + indent, y);
            y += lineHeight;
          });

          y += gap;
        }

        // Document title
        pdf.setFillColor(16, 26, 53);
        pdf.roundedRect(margin, y, usableWidth, 25, 3, 3, "F");
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(16);
        pdf.setTextColor(255, 255, 255);
        pdf.text("VENTRIXCARROS", margin + 6, y + 9);
        pdf.setFontSize(11);
        pdf.setFont("helvetica", "normal");
        pdf.text("AI CAREER ROADMAP", margin + 6, y + 17);
        y += 34;

        addHeading("CAREER PROFILE");
        addText("Current role: " + getCurrentRoleValue());
        addText("Target role: " + getTargetRoleValue());
        addText("Timeline: " + timeGoal.value);
        addText("Current skills: " + (getSkills().join(", ") || "Not provided"));
        addText("Career goal: " + (careerGoal.value.trim() || "Not provided"));
        y += 3;

        const roadmap = generatedRoadmap;

        addHeading(roadmap.title || "Your Career Roadmap");
        addText(roadmap.description || "");

        addHeading("SKILLS TO DEVELOP");
        if (Array.isArray(roadmap.skillGaps) && roadmap.skillGaps.length) {
          roadmap.skillGaps.forEach((item, index) => {
            addListItem(`${index + 1}.`, item);
          });
        } else {
          addText("No specific skill gaps provided.");
        }

        addHeading("CAREER MILESTONES");
        if (Array.isArray(roadmap.milestones) && roadmap.milestones.length) {
          roadmap.milestones.forEach((milestone, index) => {
            addPageIfNeeded(18);
            addListItem(`${index + 1}.`, milestone.title || "Career milestone",
              { fontSize: 11, bold: true, color: [16, 26, 53], indent: 0, gap: 1 }
            );
            if (milestone.duration) {
              addText("Estimated time: " + milestone.duration, {
                fontSize: 9,
                color: [65, 105, 245],
                indent: 6
              });
            }
            if (milestone.description) {
              addText(milestone.description, { indent: 6 });
            }
            if (Array.isArray(milestone.tasks) && milestone.tasks.length) {
              addText("Tasks:", { bold: true, gap: 1, indent: 6 });
              milestone.tasks.forEach(task => {
                addListItem("-", task, { indent: 9, gap: 1 });
              });
            }
            if (milestone.project) {
              addText("Practical project: " + milestone.project, {
                indent: 6,
                color: [49, 84, 219]
              });
            }
            y += 2;
          });
        } else {
          addText("No milestones provided.");
        }

        addHeading("CAREER RECOMMENDATIONS");
        if (Array.isArray(roadmap.recommendations) && roadmap.recommendations.length) {
          roadmap.recommendations.forEach((item, index) => {
            addListItem(`${index + 1}.`, item);
          });
        } else {
          addText("No additional recommendations provided.");
        }

        // Add page numbers to every page.
        const pageCount = pdf.internal.getNumberOfPages();
        for (let page = 1; page <= pageCount; page++) {
          pdf.setPage(page);
          pdf.setFont("helvetica", "normal");
          pdf.setFontSize(8);
          pdf.setTextColor(130, 140, 155);
          pdf.text(
            `VentrixCarros | Page ${page} of ${pageCount}`,
            pageWidth / 2,
            pageHeight - 8,
            { align: "center" }
          );
        }

        pdf.save("VentrixCarros-AI-Career-Roadmap.pdf");
        showStatus("Your AI career roadmap PDF has been downloaded!");

      } catch (error) {
        console.error("Roadmap PDF download error:", error);
        showStatus(
          error.message || "Unable to download the PDF. Please try again.",
          true
        );
      }
    });
    
    updateCustomRoleInputs();
    loadRoadmapHistory();
  
}
