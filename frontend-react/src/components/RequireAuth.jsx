import { Navigate, useLocation } from "react-router-dom";
import { getToken, rememberRedirect } from "../auth.js";

/**
 * Wraps pages that need an account. A visitor who is not logged in is sent to
 * the login page, and comes back to the page they asked for after logging in.
 */
export default function RequireAuth({ children }) {
  const location = useLocation();

  if (!getToken()) {
    rememberRedirect(location.pathname + location.search);
    return <Navigate to="/login?auth=required" replace />;
  }

  return children;
}
