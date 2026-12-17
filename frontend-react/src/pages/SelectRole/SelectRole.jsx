import { usePage } from "../../hooks/usePage.js";
import css from "./SelectRole.css?inline";
import setupPage from "./SelectRole.page.js";

export default function SelectRole() {
  usePage({
    title: "Select Your Role | VentrixCarros",
    description: "Choose how you will use VentrixCarros AI Job Portal.",
    css,
    bodyClass: "",
    setup: setupPage,
  });

  return (
    <div className="role-shell">
      <header className="role-header">
        <a className="role-brand" href="/" aria-label="VentrixCarros home">
          <img
            src="/logo.jpeg"
            alt="VentrixCarros logo"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
          <span>VentrixCarros</span>
        </a>
      </header>

      <main className="role-main">
        <section className="role-card" aria-labelledby="selectRoleTitle">
          <div className="role-eyebrow">ALMOST DONE</div>
          <h1 id="selectRoleTitle">How will you use VentrixCarros?</h1>
          <p className="role-subtitle">
            Choose your account type to set up your workspace.
          </p>

          <div
            id="roleMessage"
            className="role-message"
            role="alert"
            aria-live="polite"
          ></div>

          <form id="selectRoleForm">
            <div className="role-options" role="radiogroup" aria-labelledby="selectRoleTitle">
              <label className="role-option">
                <input
                  type="radio"
                  name="role"
                  value="JOB_SEEKER"
                  defaultChecked
                />
                <span className="role-option-content">
                  <strong>Job seeker</strong>
                  <small>
                    Explore jobs, track applications, build resumes, and practice interviews.
                  </small>
                </span>
              </label>

              <label className="role-option">
                <input type="radio" name="role" value="COMPANY" />
                <span className="role-option-content">
                  <strong>Employer / Company</strong>
                  <small>
                    Manage company hiring and post open positions on VentrixCarros.
                  </small>
                </span>
              </label>
            </div>

            <button
              type="submit"
              id="continueRoleButton"
              className="role-submit"
            >
              Continue to dashboard
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
