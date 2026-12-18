import { usePage } from "../../hooks/usePage.js";
import css from "./Applications.css?inline";
import setupPage from "./Applications.page.js";
import BackToDashboard from "../../components/BackToDashboard.jsx";

export default function Applications() {
  usePage({
    title: "Applications | VentrixCarros",
    description: "Track your job applications with VentrixCarros.",
    css,
    bodyClass: "",
    setup: setupPage,
  });

  return (
    <>
      {" "}
      <header className="site-header">
        {" "}
        <div className="container navbar">
          {" "}
          <a href="/" className="logo" aria-label="VentrixCarros Home">
            {" "}
            <img src="/logo.jpeg" alt="VentrixCarros Logo" className="logo-image" />{" "}
          </a>{" "}
          <div className="header-actions">
            {" "}
            <BackToDashboard className="back-link" homeLabel="← Home" />{" "}
            <a href="/dashboard" className="dashboard-button">
              {" "}
              Dashboard{" "}
            </a>{" "}
            <a href="/profile" className="profile-icon" aria-label="Open profile" title="Profile">
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {" "}
                <circle cx="12" cy="8" r="4"></circle> <path d="M5 21v-2a7 7 0 0 1 14 0v2"></path>{" "}
              </svg>{" "}
            </a>{" "}
          </div>{" "}
        </div>{" "}
      </header>{" "}
      <section className="page-hero">
        {" "}
        <div className="container">
          {" "}
          <p className="eyebrow">Career workspace</p>{" "}
          <h1>
            {" "}
            Stay organized from <span>application to offer.</span>{" "}
          </h1>{" "}
          <p>
            {" "}
            Track your job applications, monitor progress, and keep notes about every opportunity in one
            place.{" "}
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <main className="applications-main">
        {" "}
        <div className="container">
          {" "}
          <section className="stats-grid">
            {" "}
            <article className="stat-card">
              {" "}
              <span className="stat-label">Total applications</span>{" "}
              <strong className="stat-value" id="totalApplications">
                0
              </strong>{" "}
              <span className="stat-description">All applications</span>{" "}
            </article>{" "}
            <article className="stat-card">
              {" "}
              <span className="stat-label">Under review</span>{" "}
              <strong className="stat-value" id="reviewApplications">
                0
              </strong>{" "}
              <span className="stat-description">Awaiting response</span>{" "}
            </article>{" "}
            <article className="stat-card">
              {" "}
              <span className="stat-label">Shortlisted</span>{" "}
              <strong className="stat-value" id="shortlistedApplications">
                0
              </strong>{" "}
              <span className="stat-description">Next steps available</span>{" "}
            </article>{" "}
            <article className="stat-card">
              {" "}
              <span className="stat-label">Interviews</span>{" "}
              <strong className="stat-value" id="interviewApplications">
                0
              </strong>{" "}
              <span className="stat-description">Scheduled interviews</span>{" "}
            </article>{" "}
          </section>{" "}
          <div className="applications-toolbar">
            {" "}
            <div>
              {" "}
              <h2>Your applications</h2> <p>Keep track of your job-search progress.</p>{" "}
            </div>{" "}
            <a href="/jobs" className="add-application-button">
              + Find jobs
            </a>{" "}
          </div>{" "}
          <section className="applications-card">
            {" "}
            <table className="applications-table">
              <thead>
                <tr>
                  <th>Position</th>

                  <th>Status</th>

                  <th>Applied on</th>

                  <th>Next step</th>

                  <th>Action</th>
                </tr>
              </thead>

              <tbody id="applicationsBody"></tbody>
            </table>{" "}
            <div className="empty-state" id="emptyState">
              {" "}
              <h3>No applications yet</h3>{" "}
              <p>Add your first application to start tracking your progress.</p>{" "}
            </div>{" "}
          </section>{" "}
        </div>{" "}
      </main>{" "}
    </>
  );
}
