import { trackEvent } from "../../metaPixel.js";
// Page behaviour ported from frontend/contact.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {


    const contactForm = document.getElementById("contactForm");

    // "Feedback and ideas" card: pre-select Feedback and jump to the form.
    document.querySelector(".reason-card[data-feedback]")?.addEventListener("click", (event) => {
      event.preventDefault();
      document.getElementById("category").value = "Feedback";
      const subject = document.getElementById("subject");
      if (!subject.value.trim()) subject.value = "Feedback and ideas";
      contactForm.scrollIntoView({ behavior: "smooth", block: "center" });
      document.getElementById("message").focus({ preventScroll: true });
    });
    const formMessage = document.getElementById("formMessage");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const API_BASE_URL = API_ORIGIN + "/api/v1";

    document.getElementById("currentYear").textContent =
      new Date().getFullYear();

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const originalButtonText = submitButton.textContent;
      const payload = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        category: document.getElementById("category").value,
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
      };

      if (!payload.name || !payload.email || !payload.category ||
          !payload.subject || !payload.message) {
        formMessage.textContent = "Please complete all fields.";
        formMessage.classList.add("show");
        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
      formMessage.classList.remove("show");
      formMessage.textContent = "";

      try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        let result;
        try {
          result = await response.json();
        } catch {
          throw new Error("The server returned an invalid response.");
        }

        if (!response.ok || result.success !== true) {
          throw new Error(
            result.message || "Unable to send your message. Please try again."
          );
        }

        formMessage.textContent =
          "Thank you! Your message has been sent successfully.";
        trackEvent("Contact");
        formMessage.classList.add("show");
        contactForm.reset();
      } catch (error) {
        formMessage.textContent =
          error.message || "Unable to send your message. Please try again later.";
        formMessage.classList.add("show");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
      }
    });
  
}
