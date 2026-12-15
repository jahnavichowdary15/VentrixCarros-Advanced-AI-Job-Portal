// Page behaviour ported from frontend/help.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {

    const faqQuestions = document.querySelectorAll(".faq-question");
    const faqItems = document.querySelectorAll(".faq-item");
    const helpSearch = document.getElementById("helpSearch");
    const helpSearchInput = document.getElementById("helpSearchInput");
    const contactForm = document.getElementById("contactForm");
    const contactSuccess = document.getElementById("contactSuccess");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const API_BASE_URL = API_ORIGIN + "/api/v1";

    const token = localStorage.getItem("ventrixToken") || sessionStorage.getItem("ventrixToken");
    document.getElementById("loginButton").hidden = Boolean(token);
    document.getElementById("signupButton").hidden = Boolean(token);
    document.getElementById("dashboardButton").hidden = !token;
    document.getElementById("profileButton").hidden = !token;

    faqQuestions.forEach((question) => {
      question.addEventListener("click", () => {
        const currentItem = question.parentElement;
        faqItems.forEach((item) => {
          if (item !== currentItem) item.classList.remove("open");
        });
        currentItem.classList.toggle("open");
      });
    });

    helpSearch.addEventListener("submit", (event) => {
      event.preventDefault();
      const term = helpSearchInput.value.trim().toLowerCase();
      if (!term) return;
      let found = false;
      faqItems.forEach((item) => {
        const matches = item.textContent.toLowerCase().includes(term);
        item.style.display = matches ? "block" : "none";
        if (matches) { item.classList.add("open"); found = true; }
        else { item.classList.remove("open"); }
      });
      if (!found) alert("No matching help articles found. Please contact support.");
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const originalButtonText = submitButton.textContent;
      const payload = {
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        category: "Help Center",
        subject: document.getElementById("contactSubject").value.trim(),
        message: document.getElementById("contactMessage").value.trim()
      };
      contactSuccess.classList.remove("error");
      contactSuccess.classList.add("show");
      contactSuccess.textContent = "Sending your message...";
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
      try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        let result;
        try { result = await response.json(); }
        catch { throw new Error("The server returned an invalid response."); }
        if (!response.ok || result.success !== true) {
          throw new Error(result.message || "Unable to send your message. Please try again.");
        }
        contactSuccess.textContent = "Thank you! Your message has been sent successfully.";
        contactForm.reset();
      } catch (error) {
        contactSuccess.textContent = error.message || "Unable to send your message. Please try again later.";
        contactSuccess.classList.add("error");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    });
  
}
