// Page behaviour ported from frontend/about.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {


    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");
    const currentYear = document.getElementById("currentYear");
    const submitButton = contactForm.querySelector('button[type="submit"]');

    const API_BASE_URL = API_ORIGIN + "/api/v1";

    currentYear.textContent = new Date().getFullYear();

    // A logged-in user should see Dashboard instead of Create an account.
    const token =
      localStorage.getItem("ventrixToken") ||
      sessionStorage.getItem("ventrixToken");

    const headerLogin = document.getElementById("headerLogin");
    const headerSignup = document.getElementById("headerSignup");
    const headerDashboard = document.getElementById("headerDashboard");
    const headerProfile = document.getElementById("headerProfile");
    const accountCta = document.getElementById("accountCta");

    if (token) {
      headerLogin.hidden = true;
      headerSignup.hidden = true;
      headerDashboard.hidden = false;
      headerProfile.hidden = false;

      accountCta.href = "/dashboard";
      accountCta.textContent = "Go to Dashboard";
    } else {
      headerLogin.hidden = false;
      headerSignup.hidden = false;
      headerDashboard.hidden = true;
      headerProfile.hidden = true;

      accountCta.href = "/signup";
      accountCta.textContent = "Create an account";
    }

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const formData = new FormData(contactForm);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        subject: String(formData.get("subject") || "").trim(),
        message: String(formData.get("message") || "").trim(),
        category: "General inquiry"
      };

      formMessage.textContent = "";
      formMessage.classList.remove("show", "error");
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";

      try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok || result.success === false) {
          throw new Error(
            result.message || "We could not send your message. Please try again."
          );
        }

        formMessage.textContent =
          result.message || "Thank you! Your message has been sent successfully.";
        formMessage.classList.add("show");
        contactForm.reset();
      } catch (error) {
        console.error("Contact form submission failed:", error);
        formMessage.textContent =
          error.message ||
          "Unable to send your message right now. Please try again later.";
        formMessage.classList.add("show", "error");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send message";
      }
    });
  
}
