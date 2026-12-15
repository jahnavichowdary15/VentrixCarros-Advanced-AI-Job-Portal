// Page behaviour ported from frontend/settings.html.
// It runs once after the page mounts. listen() and timers are cleaned up on unmount.
import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate, listen, unlisten, timers }) {

    const settingsName =
      document.getElementById("settingsName");

    const settingsEmail =
      document.getElementById("settingsEmail");

    const settingsPhone =
      document.getElementById("settingsPhone");

    const settingsLanguage =
      document.getElementById("settingsLanguage");

    const accountForm =
      document.getElementById("accountForm");

    const accountMessage =
      document.getElementById("accountMessage");

    const passwordForm =
      document.getElementById("passwordForm");

    const passwordMessage =
      document.getElementById("passwordMessage");

    const confirmModal =
      document.getElementById("confirmModal");

    const deleteAccountButton =
      document.getElementById("deleteAccountButton");

    const cancelDelete =
      document.getElementById("cancelDelete");

    const confirmDelete =
      document.getElementById("confirmDelete");

    const modalOverlay =
      document.getElementById("modalOverlay");

    function loadSettings() {
      settingsName.value =
        localStorage.getItem("userName") || "";

      settingsEmail.value =
        localStorage.getItem("userEmail") || "";

      settingsPhone.value =
        localStorage.getItem("userPhone") || "";

      settingsLanguage.value =
        localStorage.getItem("language") || "English";
    }

    function showMessage(element) {
      element.classList.add("show");

      timers.setTimeout(() => {
        element.classList.remove("show");
      }, 2500);
    }

    accountForm.addEventListener("submit", (event) => {
      event.preventDefault();

      localStorage.setItem(
        "userName",
        settingsName.value.trim()
      );

      localStorage.setItem(
        "userEmail",
        settingsEmail.value.trim()
      );

      localStorage.setItem(
        "userPhone",
        settingsPhone.value.trim()
      );

      localStorage.setItem(
        "language",
        settingsLanguage.value
      );

      showMessage(accountMessage);
    });

    document
      .querySelectorAll(".toggle")
      .forEach((toggle) => {
        const settingName =
          toggle.dataset.setting;

        const savedState =
          localStorage.getItem(
            "setting_" + settingName
          );

        if (savedState === "false") {
          toggle.classList.remove("active");
        } else if (savedState === "true") {
          toggle.classList.add("active");
        }

        toggle.setAttribute(
          "aria-pressed",
          String(toggle.classList.contains("active"))
        );

        toggle.addEventListener("click", () => {
          const isActive =
            toggle.classList.toggle("active");

          toggle.setAttribute(
            "aria-pressed",
            String(isActive)
          );

          localStorage.setItem(
            "setting_" + settingName,
            String(isActive)
          );
        });
      });

    document
      .querySelectorAll(".show-password")
      .forEach((button) => {
        button.addEventListener("click", () => {
          const target =
            document.getElementById(
              button.dataset.target
            );

          const isPassword =
            target.type === "password";

          target.type =
            isPassword ? "text" : "password";

          button.textContent =
            isPassword ? "Hide" : "Show";
        });
      });

    
passwordForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const currentPassword =
    document.getElementById("currentPassword").value;

  const newPassword =
    document.getElementById("newPassword").value;

  const confirmPassword =
    document.getElementById("confirmPassword").value;

  passwordMessage.classList.remove("show");
  passwordMessage.style.color = "var(--red)";

  if (!currentPassword || !newPassword || !confirmPassword) {
    passwordMessage.textContent = "Please complete all password fields.";
    passwordMessage.classList.add("show");
    return;
  }

  if (newPassword.length < 8 || newPassword.length > 72) {
    passwordMessage.textContent =
      "Your new password must contain 8–72 characters.";
    passwordMessage.classList.add("show");
    return;
  }

  if (newPassword !== confirmPassword) {
    passwordMessage.textContent =
      "The new password and confirmation do not match.";
    passwordMessage.classList.add("show");
    return;
  }

  if (currentPassword === newPassword) {
    passwordMessage.textContent =
      "Choose a new password different from your current password.";
    passwordMessage.classList.add("show");
    return;
  }

  // Your login may store the token in either storage location.
  const token =
    localStorage.getItem("ventrixToken") ||
    sessionStorage.getItem("ventrixToken");

  if (!token) {
    passwordMessage.textContent =
      "Your login session was not found. Please log in again.";
    passwordMessage.classList.add("show");
    return;
  }

  const submitButton = passwordForm.querySelector(
    'button[type="submit"]'
  );

  const originalButtonText = submitButton.textContent;
  submitButton.disabled = true;
  submitButton.textContent = "Updating...";

  try {
    const response = await fetch(
      API_ORIGIN + "/api/v1/auth/change-password",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword,
          newPassword
        })
      }
    );

    const result = await response.json();

    if (!response.ok || result.success !== true) {
      throw new Error(result.message || "Unable to change your password.");
    }

    passwordForm.reset();

    passwordMessage.textContent =
      "Password changed successfully! Use your new password next time you log in.";
    passwordMessage.style.color = "var(--green)";
    passwordMessage.classList.add("show");
  } catch (error) {
    passwordMessage.textContent =
      error.message === "Failed to fetch"
        ? "Cannot connect to the server. Make sure your backend is running."
        : error.message;

    passwordMessage.style.color = "var(--red)";
    passwordMessage.classList.add("show");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalButtonText;
  }
});

    loadSettings();
  
}
