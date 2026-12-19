import { dashboardPath } from "../auth.js";

// Header link shown where pages used to have "Home".
// Logged in: a back arrow to the dashboard. Logged out: the usual Home link.
function isLoggedIn() {
  try {
    return Boolean(
      localStorage.getItem("ventrixToken") || sessionStorage.getItem("ventrixToken")
    );
  } catch {
    return false;
  }
}

export default function BackToDashboard({ className = "back-link", homeLabel = "← Home" }) {
  if (isLoggedIn()) {
    return (
      <a
        href={dashboardPath()}
        className={`${className} back-to-dashboard`}
        aria-label="Back to dashboard"
        title="Back to dashboard"
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.35rem",
          lineHeight: 1,
          minWidth: "32px",
          minHeight: "32px",
          textDecoration: "none"
        }}
      >
        ←
      </a>
    );
  }

  return (
    <a href="/" className={className}>
      {homeLabel}
    </a>
  );
}
