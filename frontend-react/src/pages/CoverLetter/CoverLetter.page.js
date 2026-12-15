// Page behaviour ported from frontend/cover-letter.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {


    const candidateName = document.getElementById("candidateName");

    const jobTitle = document.getElementById("jobTitle");

    const companyName = document.getElementById("companyName");

    const experience = document.getElementById("experience");

    const skills = document.getElementById("skills");

    const jobDescription = document.getElementById("jobDescription");



    const generateButton = document.getElementById("generateButton");

    const letterEmpty = document.getElementById("letterEmpty");

    const letterLoading = document.getElementById("letterLoading");

    const letterPreview = document.getElementById("letterPreview");

    const letterStatus = document.getElementById("letterStatus");

    const editHint = document.getElementById("editHint");



    const copyButton = document.getElementById("copyButton");
    const downloadButton = document.getElementById("downloadButton");
    const saveButton = document.getElementById("saveButton");

    // Shared API endpoint for saving, listing, and reopening cover letters.
    const COVER_LETTER_API = API_ORIGIN + "/api/v1/cover-letters";
    let savedCoverLetterId = null;



    const toneButtons = document.querySelectorAll("[data-tone]");



    const previewCandidateName =

      document.getElementById("previewCandidateName");



    const previewCompany =

      document.getElementById("previewCompany");



    const previewClosingName =

      document.getElementById("previewClosingName");



    const paragraphOne =

      document.getElementById("previewParagraphOne");



    const paragraphTwo =

      document.getElementById("previewParagraphTwo");



    const paragraphThree =

      document.getElementById("previewParagraphThree");



    let selectedTone = "Professional";

    let statusTimer;



    // Writing tone selection



    toneButtons.forEach((button) => {

      button.addEventListener("click", () => {



        toneButtons.forEach((item) => {

          item.classList.remove("selected");

          item.setAttribute("aria-pressed", "false");

        });



        button.classList.add("selected");

        button.setAttribute("aria-pressed", "true");



        selectedTone = button.dataset.tone;

      });

    });



    // Status message



    function showStatus(message) {

      letterStatus.textContent = message;

      letterStatus.classList.add("show");



      timers.clearTimeout(statusTimer);



      statusTimer = timers.setTimeout(() => {

        letterStatus.classList.remove("show");

      }, 3000);

    }





// Generate cover letter using Groq AI API



async function generateLetter() {

  const name = candidateName.value.trim();

  const role = jobTitle.value.trim();

  const company = companyName.value.trim();

  const userExperience = experience.value.trim();

  const userSkills = skills.value.trim();

  const jobDetails = jobDescription.value.trim();



  // Validate all required fields

  if (

    !name ||

    !role ||

    !company ||

    !userExperience ||

    !userSkills ||

    !jobDetails

  ) {

    showStatus("Please complete all fields before generating your cover letter.");



    const firstMissingField = [

      candidateName,

      jobTitle,

      companyName,

      experience,

      skills,

      jobDescription

    ].find((field) => !field.value.trim());



    if (firstMissingField) {

      firstMissingField.focus();

    }



    return;

  }



  // Get login token

  const token = localStorage.getItem("ventrixToken");



  if (!token) {

    showStatus("Please log in to generate your AI cover letter.");

    return;

  }



  // Show loading state

  letterEmpty.style.display = "none";

  letterPreview.classList.remove("show");

  letterLoading.classList.add("show");



  generateButton.disabled = true;

  generateButton.textContent = "Generating...";



  try {

    const response = await fetch(

      API_ORIGIN + "/api/v1/cover-letters/generate",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

          Authorization: `Bearer ${token}`

        },

        body: JSON.stringify({

          candidateName: name,

          jobTitle: role,

          companyName: company,

          experience: userExperience,

          skills: userSkills,

          jobDescription: jobDetails,

          tone: selectedTone

        })

      }

    );



    const data = await response.json();



    if (!response.ok || !data.success) {

      throw new Error(

        data.message || "Unable to generate your cover letter."

      );

    }



    if (!data.coverLetter || !data.coverLetter.trim()) {

      throw new Error("AI returned an empty cover letter.");

    }



    // Display the complete AI-generated letter

    letterPreview.textContent = data.coverLetter.trim();



    // Preserve line breaks in the generated letter

    letterPreview.style.whiteSpace = "pre-wrap";



    letterPreview.classList.add("show");



    // Show editing instructions

    editHint.style.display = "block";



    showStatus(

      "Your AI cover letter is ready. You can now edit it."

    );



  } catch (error) {

    console.error("Cover letter generation error:", error);



    letterEmpty.style.display = "flex";



    showStatus(error.message || "Something went wrong. Please try again.");



  } finally {

    letterLoading.classList.remove("show");



    generateButton.disabled = false;

    generateButton.textContent = "Generate again";

  }

}



// Generate button

generateButton.addEventListener("click", generateLetter);





    function getLetterText() {

      return letterPreview.innerText.trim();

    }



        // Save the generated or edited cover letter to the logged-in user's account.
    saveButton.addEventListener("click", async () => {
      if (!letterPreview.classList.contains("show")) {
        showStatus("Generate a cover letter before saving.");
        return;
      }

      const token = localStorage.getItem("ventrixToken") || sessionStorage.getItem("ventrixToken");
      if (!token) {
        showStatus("Please log in to save your cover letter.");
        return;
      }

      const payload = {
        candidateName: candidateName.value.trim(),
        jobTitle: jobTitle.value.trim(),
        companyName: companyName.value.trim(),
        experience: experience.value.trim(),
        skills: skills.value.trim(),
        jobDescription: jobDescription.value.trim(),
        tone: selectedTone,
        content: getLetterText()
      };

      if (!payload.candidateName || !payload.jobTitle || !payload.companyName || !payload.experience || !payload.jobDescription || !payload.content) {
        showStatus("Please complete the required details before saving.");
        return;
      }

      saveButton.disabled = true;
      saveButton.textContent = "Saving...";
      try {
        const response = await fetch(COVER_LETTER_API + (savedCoverLetterId ? "/" + encodeURIComponent(savedCoverLetterId) : ""), {
          method: savedCoverLetterId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token
          },
          body: JSON.stringify(savedCoverLetterId ? { content: payload.content } : payload)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === false) {
          throw new Error(result.message || "Unable to save your cover letter.");
        }
        const record = result.coverLetter || result.data || result;
        if (record.id) savedCoverLetterId = record.id;
        showStatus(savedCoverLetterId ? "Cover letter saved successfully." : "Cover letter saved.");
        saveButton.textContent = "Saved";
      } catch (error) {
        console.error("Save cover letter error:", error);
        showStatus(error.message || "Unable to save your cover letter.");
        saveButton.textContent = "Save letter";
      } finally {
        saveButton.disabled = false;
      }
    });

    // Reopen a saved letter when dashboard links to /cover-letter?letterId=...
    async function loadSavedCoverLetter() {
      const letterId = new URLSearchParams(window.location.search).get("letterId");
      if (!letterId) return;
      const token = localStorage.getItem("ventrixToken") || sessionStorage.getItem("ventrixToken");
      if (!token) return;
      try {
        const response = await fetch(COVER_LETTER_API + "/" + encodeURIComponent(letterId), {
          headers: { Accept: "application/json", Authorization: "Bearer " + token }
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.message || "Unable to open saved cover letter.");
        const record = result.coverLetter || result.data || result;
        savedCoverLetterId = record.id || letterId;
        candidateName.value = record.candidateName || "";
        jobTitle.value = record.jobTitle || "";
        companyName.value = record.companyName || "";
        experience.value = record.experience || "";
        skills.value = record.skills || "";
        jobDescription.value = record.jobDescription || "";
        selectedTone = record.tone || "Professional";
        letterPreview.textContent = record.content || "";
        letterPreview.style.whiteSpace = "pre-wrap";
        letterPreview.classList.add("show");
        letterEmpty.style.display = "none";
        editHint.style.display = "block";
        toneButtons.forEach((button) => {
          const selected = button.dataset.tone === selectedTone;
          button.classList.toggle("selected", selected);
          button.setAttribute("aria-pressed", String(selected));
        });
        saveButton.textContent = "Update saved letter";
        showStatus("Saved cover letter opened. You can edit and update it.");
      } catch (error) {
        console.error("Load saved cover letter error:", error);
        showStatus(error.message || "Unable to open saved cover letter.");
      }
    }
    loadSavedCoverLetter();

    // Copy cover letter



    copyButton.addEventListener("click", async () => {



      if (!letterPreview.classList.contains("show")) {

        showStatus("Generate a cover letter first.");

        return;

      }



      const text = getLetterText();



      try {



        if (navigator.clipboard && window.isSecureContext) {

          await navigator.clipboard.writeText(text);

        } else {



          const temporaryTextArea = document.createElement("textarea");



          temporaryTextArea.value = text;

          temporaryTextArea.style.position = "fixed";

          temporaryTextArea.style.opacity = "0";



          document.body.appendChild(temporaryTextArea);



          temporaryTextArea.select();



          const copied = document.execCommand("copy");



          temporaryTextArea.remove();



          if (!copied) {

            throw new Error("Copy failed");

          }

        }



        showStatus("Cover letter copied successfully.");



      } catch (error) {



        showStatus("Unable to copy. Please select and copy the text manually.");



      }



    });



    // Download PDF using browser print



    downloadButton.addEventListener("click", () => {



      if (!letterPreview.classList.contains("show")) {

        showStatus("Generate a cover letter first.");

        return;

      }



      const originalTitle = document.title;



      document.title = "VentrixCarros-Cover-Letter";



      window.print();



      document.title = originalTitle;



    });



  
}
