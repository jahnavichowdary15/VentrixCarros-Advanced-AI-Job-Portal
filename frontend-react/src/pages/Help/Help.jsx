import { usePage } from "../../hooks/usePage.js";
import css from "./Help.css?inline";
import setupPage from "./Help.page.js";
import BackToDashboard from "../../components/BackToDashboard.jsx";

export default function Help() {
  usePage({
    title: "Help Center | VentrixCarros",
    description: "Find answers and support with the VentrixCarros Help Center.",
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
          <div className="header-actions" id="headerActions">
            {" "}
            <BackToDashboard className="back-link" homeLabel="← Home" />{" "}
            <a href="/login" className="dashboard-button" id="loginButton">
              Log in
            </a>{" "}
            <a href="/signup" className="dashboard-button" id="signupButton">
              Create account
            </a>{" "}
            <a href="/dashboard" className="dashboard-button" id="dashboardButton" hidden>
              Dashboard
            </a>{" "}
            <a
              href="/profile"
              className="profile-icon"
              id="profileButton"
              aria-label="Open profile"
              title="Profile"
              hidden
            >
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
          <p className="eyebrow">Support center</p>{" "}
          <h1>
            {" "}
            How can we <span>help you?</span>{" "}
          </h1>{" "}
          <p> Find answers about jobs, AI tools, your profile, applications, and account settings. </p>{" "}
          <form className="help-search" id="helpSearch">
            {" "}
            <input type="search" id="helpSearchInput" placeholder="Search help articles..." />{" "}
            <button type="submit"> Search </button>{" "}
          </form>{" "}
        </div>{" "}
      </section>{" "}
      <main className="help-main">
        {" "}
        <div className="container">
          {" "}
          <section className="category-grid">
            {" "}
            <a href="#faq" className="category-card">
              {" "}
              <span className="category-icon">⌕</span> <h2>Finding jobs</h2>{" "}
              <p> Search, filter, save, and apply for opportunities. </p>{" "}
            </a>{" "}
            <a href="#faq" className="category-card">
              {" "}
              <span className="category-icon">✦</span> <h2>AI career tools</h2>{" "}
              <p> Learn how resume analysis and AI matching work. </p>{" "}
            </a>{" "}
            <a href="#faq" className="category-card">
              {" "}
              <span className="category-icon">♙</span> <h2>Your profile</h2>{" "}
              <p> Manage your skills, preferences, and professional details. </p>{" "}
            </a>{" "}
            <a href="#faq" className="category-card">
              {" "}
              <span className="category-icon">⚙</span> <h2>Account settings</h2>{" "}
              <p> Update security, notifications, privacy, and preferences. </p>{" "}
            </a>{" "}
          </section>{" "}
          <section id="faq">
            {" "}
            <div className="section-heading">
              {" "}
              <h2>Frequently asked questions</h2> <p> Browse answers to common questions. </p>{" "}
            </div>{" "}
            <div className="faq-list" id="faqList">
              {" "}
              <article className="faq-item">
                {" "}
                <button type="button" className="faq-question">
                  {" "}
                  How do I search for a job? <span className="faq-symbol">+</span>{" "}
                </button>{" "}
                <p className="faq-answer">
                  {" "}
                  Open the Find Jobs page, enter a job title or skill, select a location, and use filters such
                  as job type, work style, salary, and experience level.{" "}
                </p>{" "}
              </article>{" "}
              <article className="faq-item">
                {" "}
                <button type="button" className="faq-question">
                  {" "}
                  How does AI job matching work? <span className="faq-symbol">+</span>{" "}
                </button>{" "}
                <p className="faq-answer">
                  {" "}
                  The AI matcher compares your profile, skills, experience, and preferences with job
                  information. It then shows a relevance estimate and explains the skills that match.{" "}
                </p>{" "}
              </article>{" "}
              <article className="faq-item">
                {" "}
                <button type="button" className="faq-question">
                  {" "}
                  How can I improve my resume score? <span className="faq-symbol">+</span>{" "}
                </button>{" "}
                <p className="faq-answer">
                  {" "}
                  Use the AI Resume Analyzer to review your resume structure, keywords, measurable
                  achievements, project descriptions, and role-specific skills.{" "}
                </p>{" "}
              </article>{" "}
              <article className="faq-item">
                {" "}
                <button type="button" className="faq-question">
                  {" "}
                  Can I save jobs for later? <span className="faq-symbol">+</span>{" "}
                </button>{" "}
                <p className="faq-answer">
                  {" "}
                  Yes. Select the save icon on a job card. You can review saved opportunities from the Saved
                  Jobs page in your dashboard.{" "}
                </p>{" "}
              </article>{" "}
              <article className="faq-item">
                {" "}
                <button type="button" className="faq-question">
                  {" "}
                  Where can I track applications? <span className="faq-symbol">+</span>{" "}
                </button>{" "}
                <p className="faq-answer">
                  {" "}
                  Open Applications from your dashboard to record applications, update statuses, add notes,
                  and review your next steps.{" "}
                </p>{" "}
              </article>{" "}
              <article className="faq-item">
                {" "}
                <button type="button" className="faq-question">
                  {" "}
                  Are salary insights guaranteed? <span className="faq-symbol">+</span>{" "}
                </button>{" "}
                <p className="faq-answer">
                  {" "}
                  No. Salary insights are estimates for career planning. Actual compensation depends on the
                  employer, location, skills, experience, interview results, and other factors.{" "}
                </p>{" "}
              </article>{" "}
              <article className="faq-item">
                {" "}
                <button type="button" className="faq-question">
                  {" "}
                  How do I update my profile? <span className="faq-symbol">+</span>{" "}
                </button>{" "}
                <p className="faq-answer">
                  {" "}
                  Open My Profile from the dashboard and update your contact information, professional
                  summary, skills, links, and career preferences.{" "}
                </p>{" "}
              </article>{" "}
            </div>{" "}
          </section>{" "}
          <section>
            {" "}
            <div className="section-heading">
              {" "}
              <h2>Still need help?</h2> <p> Contact our support team or send us a message. </p>{" "}
            </div>{" "}
            <div className="contact-grid">
              {" "}
              <article className="contact-card">
                {" "}
                <h3>Contact support</h3>{" "}
                <p>Our team can help with account access, job listings, applications, and platform issues.</p>{" "}
                <div className="support-details">
                  {" "}
                  <p>
                    <strong>Email</strong>
                    <br />
                    <a href="mailto:ventrixtechnologies@gmail.com">ventrixtechnologies@gmail.com</a>
                  </p>{" "}
                  <p>
                    <strong>Office location</strong>
                    <br />
                    2nd floor, Hiline Complex, 205, Road No. 12, Sai Enclave, Bhola Nagar, Banjara Hills,
                    Hyderabad, Telangana 500028
                  </p>{" "}
                  <p>
                    <strong>Support hours</strong>
                    <br />
                    Monday–Friday, 9 AM–6 PM IST
                  </p>{" "}
                  <p>
                    <strong>LinkedIn</strong>
                    <br />
                    <a
                      href="https://www.linkedin.com/in/venkat-tukku-249a251aa/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit our LinkedIn profile
                    </a>
                  </p>{" "}
                </div>{" "}
              </article>{" "}
              <article className="contact-card">
                {" "}
                <h3>Send a message</h3> <p> Tell us what you need help with. </p>{" "}
                <form className="contact-form" id="contactForm">
                  {" "}
                  <input
                    type="text"
                    id="contactName"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />{" "}
                  <input
                    type="email"
                    id="contactEmail"
                    placeholder="Your email address"
                    autoComplete="email"
                    required
                  />{" "}
                  <input type="text" id="contactSubject" placeholder="Subject" required />{" "}
                  <textarea id="contactMessage" placeholder="Describe your question..." required />{" "}
                  <button type="submit">Send message</button>{" "}
                </form>{" "}
                <p className="contact-message" id="contactSuccess" role="status" aria-live="polite"></p>{" "}
              </article>{" "}
            </div>{" "}
          </section>{" "}
        </div>{" "}
      </main>{" "}
    </>
  );
}
