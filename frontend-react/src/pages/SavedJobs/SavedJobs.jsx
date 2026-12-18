import { usePage } from "../../hooks/usePage.js";
import css from "./SavedJobs.css?inline";
import setupPage from "./SavedJobs.page.js";
import BackToDashboard from "../../components/BackToDashboard.jsx";

export default function SavedJobs() {
  usePage({
    title: "Saved Jobs | VentrixCarros",
    description: "",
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
      <section className="hero">
        {" "}
        <div className="container">
          {" "}
          <div className="eyebrow">Your career workspace</div>{" "}
          <h1>
            {" "}
            Your saved jobs,
            <br /> <span>all in one place.</span>{" "}
          </h1>{" "}
          <p>
            {" "}
            Keep track of interesting opportunities, compare roles, and revisit your favourite jobs whenever
            you are ready to apply.{" "}
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <main className="main-content">
        {" "}
        <div className="container">
          {" "}
          <div className="toolbar">
            {" "}
            <div>
              {" "}
              <h2>Saved jobs</h2>{" "}
              <p className="job-count" id="savedCount" aria-live="polite">
                {" "}
                6 saved opportunities{" "}
              </p>{" "}
            </div>{" "}
            <div className="toolbar-controls">
              {" "}
              <input
                type="search"
                id="searchSavedJobs"
                className="search-input"
                placeholder="Search jobs or companies..."
                aria-label="Search saved jobs"
              />{" "}
              <select id="sortSavedJobs" className="sort-select" aria-label="Sort saved jobs">
                <option value="recent">Recently saved</option>

                <option value="salary">Highest salary</option>

                <option value="title">Job title A–Z</option>
              </select>{" "}
            </div>{" "}
          </div>{" "}
          <div className="jobs-grid" id="jobsGrid" aria-live="polite"></div>{" "}
          <section className="empty-state" id="emptyState" aria-live="polite">
            {" "}
            <div className="empty-icon">♡</div> <h3 id="emptyTitle">No saved jobs found</h3>{" "}
            <p id="emptyMessage"> Try another search or explore more opportunities. </p>{" "}
            <a href="/jobs" className="find-jobs-link">
              Find jobs
            </a>{" "}
          </section>{" "}
        </div>{" "}
      </main>{" "}
      <footer className="site-footer">
        {" "}
        <div className="container footer-content">
          {" "}
          <a href="/" className="footer-brand">
            {" "}
            Ventrix
            <span>Carros</span>{" "}
          </a>{" "}
          <p>© 2026 VentrixCarros. All rights reserved.</p>{" "}
        </div>{" "}
      </footer>{" "}
    </>
  );
}
