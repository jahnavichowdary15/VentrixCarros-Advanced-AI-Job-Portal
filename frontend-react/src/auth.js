// Small helpers for the login state and the "come back here after login" redirect.

const REDIRECT_KEY = "ventrixRedirect";

// Only job seeker pages are remembered; a company account always goes to its dashboard.
const JOB_SEEKER_PAGES = [
  "/dashboard",
  "/profile",
  "/settings",
  "/saved-jobs",
  "/applications",
  "/notifications",
  "/resume",
  "/interview",
  "/cover-letter",
  "/roadmap",
  "/salary",
  "/job-details",
];

export function getToken() {
  return (
    localStorage.getItem("ventrixToken") ||
    sessionStorage.getItem("ventrixToken")
  );
}

function isSafePath(path) {
  return typeof path === "string" && path.startsWith("/") && !path.startsWith("//");
}

export function rememberRedirect(path) {
  if (isSafePath(path)) sessionStorage.setItem(REDIRECT_KEY, path);
}

// Returns where to go after login, and forgets the saved page.
export function takeRedirect(role, fallback) {
  const saved = sessionStorage.getItem(REDIRECT_KEY);
  sessionStorage.removeItem(REDIRECT_KEY);
  if (String(role || "").toUpperCase() !== "JOB_SEEKER" || !isSafePath(saved)) {
    return fallback;
  }
  const pathname = saved.split(/[?#]/)[0];
  return JOB_SEEKER_PAGES.includes(pathname) ? saved : fallback;
}
