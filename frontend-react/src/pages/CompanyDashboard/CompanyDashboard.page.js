import { API_ORIGIN } from "../../config.js";

export default function setupPage({ navigate }) {
  const token =
    localStorage.getItem("ventrixToken") ||
    sessionStorage.getItem("ventrixToken");

  function clearAuthAndRedirect() {
    localStorage.removeItem("ventrixToken");
    localStorage.removeItem("ventrixUser");
    sessionStorage.removeItem("ventrixToken");
    sessionStorage.removeItem("ventrixUser");
    navigate.replace("/login");
  }

  if (!token) {
    clearAuthAndRedirect();
    return;
  }

  const nameEl = document.getElementById("companyUserName");
  const emailEl = document.getElementById("companyUserEmail");
  const logoutBtn = document.getElementById("companyLogoutButton");

  function applyUser(user) {
    if (!user) return;
    if (user.needsRoleSelection) {
      navigate.replace("/select-role");
      return;
    }
    if (String(user.role || "").toUpperCase() !== "COMPANY") {
      navigate.replace("/dashboard");
      return;
    }
    if (nameEl) nameEl.textContent = user.name || "Employer";
    if (emailEl) emailEl.textContent = user.email || "";
  }

  try {
    const cached =
      localStorage.getItem("ventrixUser") ||
      sessionStorage.getItem("ventrixUser");
    if (cached) {
      applyUser(JSON.parse(cached));
    }
  } catch {
    // Ignore malformed cached user.
  }

  async function verifySession() {
    try {
      const response = await fetch(`${API_ORIGIN}/api/v1/auth/me`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401 || response.status === 403) {
        clearAuthAndRedirect();
        return;
      }

      const result = await response.json();
      if (response.ok && result?.success && result.user) {
        const storage = localStorage.getItem("ventrixToken")
          ? localStorage
          : sessionStorage;
        storage.setItem("ventrixUser", JSON.stringify(result.user));
        applyUser(result.user);
      }
    } catch {
      // Keep cached session if network temporarily unavailable.
    }
  }

  verifySession();

  if (logoutBtn) {
    logoutBtn.addEventListener("click", clearAuthAndRedirect);
  }
}
