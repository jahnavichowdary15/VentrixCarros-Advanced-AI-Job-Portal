import { usePage } from "../../hooks/usePage.js";
import css from "./Home.css?inline";
import setupPage from "./Home.page.js";

export default function Home() {
  usePage({
    title: "VentrixCarros | Your AI Career Workspace",
    description:
      "VentrixCarros helps job seekers find jobs, improve resumes, prepare for interviews, and grow their careers with AI-powered tools.",
    css,
    bodyClass: "loading",
    setup: setupPage,
  });

  return (
    <>
      {" "}
      <div
        className="loader-screen"
        id="loaderScreen"
        role="status"
        aria-live="polite"
        aria-label="Loading VentrixCarros"
      >
        {" "}
        <div className="loader-content">
          {" "}
          <div className="loader-logo">
            {" "}
            <span className="loader-logo-mark">V</span>{" "}
            <span>
              {" "}
              Ventrix
              <span>Carros</span>{" "}
            </span>{" "}
          </div>{" "}
          <div className="loader-orbit" aria-hidden="true">
            {" "}
            <div className="loader-core"></div> <span className="loader-dot dot-one"></span>{" "}
            <span className="loader-dot dot-two"></span> <span className="loader-dot dot-three"></span>{" "}
          </div>{" "}
          <p className="loader-text"> Preparing your career workspace </p>{" "}
          <div className="loader-progress" aria-hidden="true">
            {" "}
            <span></span>{" "}
          </div>{" "}
          <button type="button" className="skip-loader" id="skipLoader">
            {" "}
            Skip{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <header className="site-header">
        {" "}
        <div className="container navbar">
          {" "}
          <a href="#home" className="logo" aria-label="VentrixCarros home">
            {" "}
            <img
              src="/logo.jpeg"
              alt="VentrixCarros logo"
              className="header-logo-image"
              onError={function (event) {
                (function () {
                  this.style.display = "none";
                }).call(event.currentTarget);
              }}
            />{" "}
          </a>{" "}
          <button
            type="button"
            className="menu-toggle"
            id="menuToggle"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mainNavigation"
          >
            {" "}
            <span></span> <span></span> <span></span>{" "}
          </button>{" "}
          <nav className="main-navigation" id="mainNavigation" aria-label="Main navigation">
            {" "}
            <a href="#home">Home</a> <a href="/jobs">Find jobs</a> <a href="#aiTools">AI tools</a>{" "}
            <a href="#howItWorks">How it works</a> <a href="/about">About</a>{" "}
            <div className="nav-actions">
              {" "}
              <a href="/login" className="btn btn-outline">
                {" "}
                Log in{" "}
              </a>{" "}
              <a href="/signup" className="btn btn-primary">
                {" "}
                Get started{" "}
              </a>{" "}
            </div>{" "}
          </nav>{" "}
        </div>{" "}
      </header>{" "}
      <main>
        {" "}
        <section className="hero-section" id="home">
          {" "}
          <div className="container hero-grid">
            {" "}
            <div className="hero-content">
              {" "}
              <p className="eyebrow">Your AI career workspace</p>{" "}
              <h1>
                {" "}
                Find the right job. <span>Become the right candidate.</span>{" "}
              </h1>{" "}
              <p className="hero-description">
                {" "}
                Search opportunities, improve your resume, practice interviews, and build a clear career
                path—all in one job-seeker platform.{" "}
              </p>{" "}
              <div className="hero-actions">
                {" "}
                <a href="/jobs" className="btn btn-primary">
                  {" "}
                  Find your next job{" "}
                </a>{" "}
                <a href="/signup" className="btn btn-outline">
                  {" "}
                  Create free profile{" "}
                </a>{" "}
              </div>{" "}
              <div className="hero-note">
                {" "}
                <span className="pulse-dot"></span>{" "}
                <span>AI tools designed for your complete job search</span>{" "}
              </div>{" "}
            </div>{" "}
            <div className="workspace-preview-image">
              {" "}
              <img src="/background.jpeg" alt="VentrixCarros career workspace preview" loading="lazy" />{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="stats-section">
          {" "}
          <div className="container stats-grid">
            {" "}
            <div className="stat-item">
              {" "}
              <strong>25K+</strong> <span>Active job opportunities</span>{" "}
            </div>{" "}
            <div className="stat-item">
              {" "}
              <strong>8</strong> <span>AI career tools</span>{" "}
            </div>{" "}
            <div className="stat-item">
              {" "}
              <strong>85K+</strong> <span>Job seekers supported</span>{" "}
            </div>{" "}
            <div className="stat-item">
              {" "}
              <strong>4.9/5</strong> <span>Career experience rating</span>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="section jobs-section" id="jobs">
          {" "}
          <div className="container">
            {" "}
            <div className="section-heading-row">
              {" "}
              <div>
                {" "}
                <p className="eyebrow">Find your fit</p> <h2>Jobs matched to your direction</h2>{" "}
                <p> Explore roles across technology, design, analytics, marketing, and more. </p>{" "}
              </div>{" "}
              <a href="/jobs" className="text-link">
                {" "}
                View all jobs →{" "}
              </a>{" "}
            </div>{" "}
            <div className="job-grid">
              {" "}
              <article className="job-card">
                {" "}
                <div className="job-card-top"> </div>
              </article>
            </div>
          </div>
        </section>{" "}
        <section className="section ai-tools-section" id="aiTools">
          {" "}
          <div className="container">
            {" "}
            <div className="section-heading">
              {" "}
              <p className="eyebrow">Prepare with intelligence</p> <h2>Everything you need to get hired</h2>{" "}
              <p>
                {" "}
                Build stronger applications, identify your gaps, and practice for the moments that
                matter.{" "}
              </p>{" "}
            </div>{" "}
            <div className="ai-tools-grid">
              {" "}
              <article className="ai-tool-card">
                {" "}
                <div className="ai-tool-icon">▤</div> <h3>AI Resume Analyzer</h3>{" "}
                <p>
                  {" "}
                  Get an ATS score, find missing keywords, and improve your resume for your target role.{" "}
                </p>{" "}
                <a href="/resume"> Analyze your resume → </a>{" "}
              </article>{" "}
              <article className="ai-tool-card">
                {" "}
                <div className="ai-tool-icon purple-tool">⌕</div> <h3>AI Job Matcher</h3>{" "}
                <p> Discover jobs that match your skills, experience, preferences, and career direction. </p>{" "}
                <a href="/jobs"> Find matching jobs → </a>{" "}
              </article>{" "}
              <article className="ai-tool-card">
                {" "}
                <div className="ai-tool-icon orange-tool">◉</div> <h3>AI Mock Interview</h3>{" "}
                <p> Practice technical and behavioral questions and receive structured feedback. </p>{" "}
                <a href="/interview"> Practice interviews → </a>{" "}
              </article>{" "}
              <article className="ai-tool-card">
                {" "}
                <div className="ai-tool-icon green-tool">✦</div> <h3>Cover Letter Generator</h3>{" "}
                <p> Create a personalized cover letter based on your resume and the job description. </p>{" "}
                <a href="/cover-letter"> Create a cover letter → </a>{" "}
              </article>{" "}
              <article className="ai-tool-card">
                {" "}
                <div className="ai-tool-icon pink-tool">↗</div> <h3>Career Roadmap</h3>{" "}
                <p> Turn your current skills and target role into a practical, step-by-step plan. </p>{" "}
                <a href="/roadmap"> Build your roadmap → </a>{" "}
              </article>{" "}
              <article className="ai-tool-card">
                {" "}
                <div className="ai-tool-icon yellow-tool">₹</div> <h3>Salary Insights</h3>{" "}
                <p> Explore estimated salary ranges, in-demand skills, and negotiation guidance. </p>{" "}
                <a href="/salary"> Explore salary data → </a>{" "}
              </article>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="section process-section" id="howItWorks">
          {" "}
          <div className="container">
            {" "}
            <div className="section-heading">
              {" "}
              <p className="eyebrow">A complete job-search journey</p> <h2>From searching to succeeding</h2>{" "}
              <p> Keep your job search organized and make every step more useful. </p>{" "}
            </div>{" "}
            <div className="job-grid">
              {" "}
              <article className="job-card">
                {" "}
                <div className="company-logo purple-logo">1</div> <h3>Discover opportunities</h3>{" "}
                <p className="company-name">
                  {" "}
                  Search and save roles that fit your skills, goals, location, and preferred work style.{" "}
                </p>{" "}
                <div className="job-bottom">
                  {" "}
                  <strong>Start searching</strong> <a href="/jobs">Find jobs →</a>{" "}
                </div>{" "}
              </article>{" "}
              <article className="job-card">
                {" "}
                <div className="company-logo orange-logo">2</div> <h3>Strengthen your application</h3>{" "}
                <p className="company-name">
                  {" "}
                  Improve your resume, generate a tailored cover letter, and close important skill gaps.{" "}
                </p>{" "}
                <div className="job-bottom">
                  {" "}
                  <strong>Prepare better</strong> <a href="/resume">Improve resume →</a>{" "}
                </div>{" "}
              </article>{" "}
              <article className="job-card">
                {" "}
                <div className="company-logo green-logo">3</div> <h3>Prepare and progress</h3>{" "}
                <p className="company-name">
                  {" "}
                  Practice interviews, track applications, and use your roadmap to keep moving forward.{" "}
                </p>{" "}
                <div className="job-bottom">
                  {" "}
                  <strong>Keep growing</strong> <a href="/dashboard">Open dashboard →</a>{" "}
                </div>{" "}
              </article>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="section jobs-section">
          {" "}
          <div className="container">
            {" "}
            <div className="section-heading-row">
              {" "}
              <div>
                {" "}
                <p className="eyebrow">Your workspace</p> <h2>Keep your search organized</h2>{" "}
                <p> Everything important is available from your job-seeker dashboard. </p>{" "}
              </div>{" "}
              <a href="/dashboard" className="text-link">
                {" "}
                Open dashboard →{" "}
              </a>{" "}
            </div>{" "}
            <div className="job-grid">
              {" "}
              <article className="job-card">
                {" "}
                <div className="company-logo purple-logo">♡</div> <h3>Saved jobs</h3>{" "}
                <p className="company-name"> Keep interesting opportunities in one place. </p>{" "}
                <div className="job-bottom">
                  {" "}
                  <strong>Review anytime</strong> <a href="/saved-jobs">Open saved jobs</a>{" "}
                </div>{" "}
              </article>{" "}
              <article className="job-card">
                {" "}
                <div className="company-logo orange-logo">▤</div> <h3>Application tracker</h3>{" "}
                <p className="company-name"> Track statuses, notes, interviews, and next steps. </p>{" "}
                <div className="job-bottom">
                  {" "}
                  <strong>Stay organized</strong> <a href="/applications">Track applications</a>{" "}
                </div>{" "}
              </article>{" "}
              <article className="job-card">
                {" "}
                <div className="company-logo green-logo">♙</div> <h3>Professional profile</h3>{" "}
                <p className="company-name"> Keep your skills, links, goals, and preferences current. </p>{" "}
                <div className="job-bottom">
                  {" "}
                  <strong>Build visibility</strong> <a href="/profile">Update profile</a>{" "}
                </div>{" "}
              </article>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="cta-section">
          {" "}
          <div className="container cta-content">
            {" "}
            <div>
              {" "}
              <p className="eyebrow" style={{ color: "#dbeafe" }}>
                {" "}
                Your next opportunity is waiting{" "}
              </p>{" "}
              <h2>Ready to move your career forward?</h2>{" "}
              <p>
                {" "}
                Create your free job-seeker profile and start using your AI career workspace today.{" "}
              </p>{" "}
            </div>{" "}
            <a href="/signup" className="btn btn-light">
              {" "}
              Create free account{" "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
      </main>{" "}
      <footer className="site-footer">
        {" "}
        <div className="container footer-grid">
          {" "}
          <div className="footer-brand">
            {" "}
            <a href="#home" className="logo footer-logo" aria-label="VentrixCarros home">
              {" "}
              <img src="/logo.jpeg" alt="VentrixCarros logo" className="footer-logo-image" />{" "}
            </a>{" "}
            <p>
              {" "}
              Helping job seekers discover opportunities, prepare with confidence, and build better
              careers.{" "}
            </p>{" "}
          </div>{" "}
          <div className="footer-column">
            {" "}
            <h3>Find opportunities</h3> <a href="/jobs">Find jobs</a> <a href="/saved-jobs">Saved jobs</a>{" "}
            <a href="/applications">Applications</a> <a href="/profile">My profile</a>{" "}
          </div>{" "}
          <div className="footer-column">
            {" "}
            <h3>AI career tools</h3> <a href="/resume">Resume analyzer</a>{" "}
            <a href="/interview">Mock interview</a> <a href="/cover-letter">Cover letter</a>{" "}
            <a href="/roadmap">Career roadmap</a> <a href="/salary">Salary insights</a>{" "}
          </div>{" "}
          <div className="footer-column">
            {" "}
            <h3>Support</h3> <a href="/about">About us</a> <a href="/help">Help center</a>{" "}
            <a href="/contact">Contact us</a> <a href="/privacy">Privacy policy</a>{" "}
            <a href="/terms">Terms of service</a>{" "}
          </div>{" "}
        </div>{" "}
        <div className="container footer-bottom">
          {" "}
          <p> © 2026 VentrixCarros. All rights reserved. </p> <p> Built for your next career move. </p>{" "}
        </div>{" "}
      </footer>{" "}
    </>
  );
}
