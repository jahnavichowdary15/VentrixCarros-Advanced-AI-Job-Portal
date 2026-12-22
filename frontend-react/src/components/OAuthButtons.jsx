import { useEffect, useState } from "react";
import { API_ORIGIN } from "../config.js";

// Set while the user is away on the Google or LinkedIn page. If they come back
// to this page without finishing (Back button, or closing the consent screen),
// the flag is still here and we say that sign-in was cancelled.
const PENDING_KEY = "ventrixOAuthPending";
const PROVIDER_NAMES = { google: "Google", linkedin: "LinkedIn" };

export default function OAuthButtons({
  googleLabel = "Continue with Google",
  linkedinLabel = "Continue with LinkedIn",
}) {
  const [cancelled, setCancelled] = useState("");

  useEffect(() => {
    function checkReturn() {
      const provider = sessionStorage.getItem(PENDING_KEY);
      if (!provider) return;
      sessionStorage.removeItem(PENDING_KEY);
      // The login page already shows the server's message when there is one.
      if (new URLSearchParams(window.location.search).get("error")) return;
      setCancelled(`${PROVIDER_NAMES[provider] || "Social"} sign-in was cancelled. You can try again or log in with your email.`);
    }
    function onPageShow(event) {
      if (event.persisted) checkReturn();
    }
    checkReturn();
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  function startOAuth(provider) {
    setCancelled("");
    sessionStorage.setItem(PENDING_KEY, provider);
    window.location.assign(`${API_ORIGIN}/api/v1/auth/${provider}`);
  }

  return (
    <>
    {cancelled && (
      <p className="oauth-cancelled" role="alert" style={{ margin: "0 0 12px", padding: "10px 12px", borderRadius: "10px", background: "#fef2f2", color: "#b91c1c", fontSize: "0.85rem", fontWeight: 600 }}>
        {cancelled}
      </p>
    )}
    <div className="social-buttons">
      <button
        type="button"
        className="social-button social-button--google"
        onClick={() => startOAuth("google")}
      >
        <svg
          className="social-icon"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3.02c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.11A12 12 0 0 0 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.29 14.28A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.28V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l4-3.11Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.11C6.23 6.88 8.88 4.77 12 4.77Z"
          />
        </svg>
        <span>{googleLabel}</span>
      </button>

      <button
        type="button"
        className="social-button social-button--linkedin"
        onClick={() => startOAuth("linkedin")}
      >
        <svg
          className="social-icon"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"
          />
        </svg>
        <span>{linkedinLabel}</span>
      </button>
    </div>
    </>
  );
}
