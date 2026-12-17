import { usePage } from "../../hooks/usePage.js";
import css from "./AuthCallback.css?inline";
import setupPage from "./AuthCallback.page.js";

export default function AuthCallback() {
  usePage({
    title: "Signing in | VentrixCarros",
    description: "Completing your VentrixCarros social sign-in.",
    css,
    bodyClass: "",
    setup: setupPage,
  });

  return (
    <div className="callback-shell">
      <div className="callback-card" role="status" aria-live="polite">
        <div className="callback-spinner" aria-hidden="true"></div>
        <h1>Signing you in…</h1>
        <p id="callbackStatus">
          Please wait while we finish connecting your account.
        </p>
      </div>
    </div>
  );
}
