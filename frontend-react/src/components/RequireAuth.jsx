import { Navigate, useLocation } from "react-router-dom";
import { getToken, getUserRole, rememberRedirect } from "../auth.js";

/**
 * Wraps pages that need an account. A visitor who is not logged in is sent to
 * the login page, and comes back to the page they asked for after logging in.
 */
export default function RequireAuth({ children, seekerOnly = false }) {
  const location = useLocation();

  if (!getToken()) {
    rememberRedirect(location.pathname + location.search);
    return <Navigate to="/login?auth=required" replace />;
  }

  // Job seeker pages call job-seeker-only APIs. A company account would get
  // "permission denied" errors there, so send it to its own dashboard.
  if (seekerOnly && getUserRole() === "COMPANY") {
    return <Navigate to="/company-dashboard" replace />;
  }

  return children;
}
