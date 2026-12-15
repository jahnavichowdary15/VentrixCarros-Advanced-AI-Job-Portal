import { usePage } from "../../hooks/usePage.js";
import css from "./Dashboard.css?inline";
import setupPage from "./Dashboard.page.js";

export default function Dashboard() {
  usePage({
    title: "Dashboard | VentrixCarros",
    description: "AI-powered VentrixCarros job seeker dashboard.",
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
            <a href="/" className="back-home-button">
              {" "}
              ← Home{" "}
            </a>{" "}
            <a href="/notifications" className="notification-button" aria-label="View notifications">
              {" "}
              ♧ <span className="notification-dot"></span>{" "}
            </a>{" "}
            <div className="user-menu">
              {" "}
              <a
                href="/profile"
                className="user-avatar"
                id="userAvatar"
                aria-label="Open my profile"
                title="My profile"
              >
                U
              </a>{" "}
              <div className="user-info">
                {" "}
                <strong id="userName">User</strong> <small>Job seeker</small>{" "}
              </div>{" "}
            </div>{" "}
            <button type="button" className="logout-button" id="logoutButton">
              {" "}
              Logout{" "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </header>{" "}
      <div className="dashboard-layout">
        {" "}
        <aside className="sidebar">
          {" "}
          <p className="sidebar-label">Job seeker workspace</p>{" "}
          <nav className="sidebar-nav" aria-label="Dashboard navigation">
            {" "}
            <a href="#overview" className="sidebar-link active">
              {" "}
              <span className="sidebar-icon">▦</span> Overview{" "}
            </a>{" "}
            <a href="#careerTools" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">✦</span> AI career center{" "}
            </a>{" "}
            <a href="/jobs" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">⌕</span> Find jobs{" "}
            </a>{" "}
            <a href="/profile" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">♙</span> My profile{" "}
            </a>{" "}
            <a href="/saved-jobs" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">♡</span> Saved jobs{" "}
            </a>{" "}
            <a href="/applications" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">▤</span> Applications{" "}
            </a>{" "}
            <a href="/notifications" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">♧</span> Notifications{" "}
            </a>{" "}
            <a href="/settings" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">⚙</span> Settings{" "}
            </a>{" "}
            <a href="/help" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">?</span> Help center{" "}
            </a>{" "}
            <a href="/about" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">ⓘ</span> About us{" "}
            </a>{" "}
            <a href="/contact" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">✉</span> Contact us{" "}
            </a>{" "}
            <a href="/" className="sidebar-link">
              {" "}
              <span className="sidebar-icon">←</span> Back to home{" "}
            </a>{" "}
          </nav>{" "}
          <hr className="sidebar-divider" />{" "}
          <div className="profile-completion">
            {" "}
            <h3>Complete your profile</h3> <p> A complete profile improves AI job matching. </p>{" "}
            <div className="progress-bar">
              {" "}
              <span></span>{" "}
            </div>{" "}
            <span className="progress-text">70%</span>{" "}
          </div>{" "}
        </aside>{" "}
        <main className="dashboard-main">
          {" "}
          <div className="container">
            {" "}
            <section className="welcome-card" id="overview">
              {" "}
              <div>
                {" "}
                <p className="eyebrow">Your AI career workspace</p>{" "}
                <h1>
                  {" "}
                  Welcome back, <span id="welcomeName">there</span>{" "}
                </h1>{" "}
                <p className="muted-text">
                  {" "}
                  Use your AI tools to improve your profile and find your next opportunity.{" "}
                </p>{" "}
              </div>{" "}
              <a href="/jobs" className="welcome-action">
                {" "}
                Explore jobs{" "}
              </a>{" "}
            </section>{" "}
            <section className="stats-grid" aria-label="Career statistics">
              {" "}
              <article className="stat-card">
                {" "}
                <div className="stat-card-top">
                  {" "}
                  <span className="stat-label">Saved jobs</span> <span className="stat-icon">♡</span>{" "}
                </div>{" "}
                <strong className="stat-value" id="savedJobsCount">
                  0
                </strong>{" "}
                <span className="stat-change">Saved opportunities</span>{" "}
              </article>{" "}
              <article className="stat-card">
                {" "}
                <div className="stat-card-top">
                  {" "}
                  <span className="stat-label">Applications</span> <span className="stat-icon">▤</span>{" "}
                </div>{" "}
                <strong className="stat-value" id="applicationsCount">
                  0
                </strong>{" "}
                <span className="stat-change">Submitted applications</span>{" "}
              </article>{" "}
              <article className="stat-card">
                {" "}
                <div className="stat-card-top">
                  {" "}
                  <span className="stat-label">AI resume score</span>{" "}
                  <span className="stat-icon">✦</span>{" "}
                </div>{" "}
                <strong className="stat-value">72%</strong>{" "}
                <span className="stat-change">+8% this month</span>{" "}
              </article>{" "}
              <article className="stat-card">
                {" "}
                <div className="stat-card-top">
                  {" "}
                  <span className="stat-label">Profile views</span> <span className="stat-icon">◉</span>{" "}
                </div>{" "}
                <strong className="stat-value">28</strong>{" "}
                <span className="stat-change">+12% this month</span>{" "}
              </article>{" "}
            </section>{" "}
            <section className="ai-career-center" id="careerTools">
              {" "}
              <div className="section-header">
                {" "}
                <div>
                  {" "}
                  <p className="eyebrow">Powered by AI</p> <h2>Your AI career center</h2>{" "}
                  <p className="muted-text">
                    {" "}
                    Improve your applications, prepare for interviews, and plan your career.{" "}
                  </p>{" "}
                </div>{" "}
                <span className="ai-status">
                  {" "}
                  <span className="ai-status-dot"></span> AI ready{" "}
                </span>{" "}
              </div>{" "}
              <div className="ai-tools-grid">
                {" "}
                <a href="/resume" className="ai-tool-card">
                  {" "}
                  <div className="ai-tool-top">
                    {" "}
                    <span className="ai-tool-icon">▤</span> <span className="ai-badge">Popular</span>{" "}
                  </div>{" "}
                  <h3>AI Resume Analyzer</h3>{" "}
                  <p>
                    {" "}
                    Check your ATS score, find missing keywords, and improve your resume with personalized
                    suggestions.{" "}
                  </p>{" "}
                  <div className="tool-progress">
                    {" "}
                    <div className="tool-progress-header">
                      {" "}
                      <span>Current resume score</span> <strong>72/100</strong>{" "}
                    </div>{" "}
                    <div className="tool-progress-bar">
                      {" "}
                      <span style={{ width: "72%" }}></span>{" "}
                    </div>{" "}
                  </div>{" "}
                  <span className="tool-link">
                    {" "}
                    Analyze resume <span>→</span>{" "}
                  </span>{" "}
                </a>{" "}
                <a href="/jobs" className="ai-tool-card">
                  {" "}
                  <div className="ai-tool-top">
                    {" "}
                    <span className="ai-tool-icon purple-tool">⌕</span>{" "}
                    <span className="ai-badge">Smart match</span>{" "}
                  </div>{" "}
                  <h3>AI Job Matcher</h3>{" "}
                  <p>
                    {" "}
                    Discover roles that match your skills, experience, interests, and preferred work
                    style.{" "}
                  </p>{" "}
                  <div className="match-preview">
                    {" "}
                    <div className="match-circle">
                      {" "}
                      <strong>92%</strong> <small>match</small>{" "}
                    </div>{" "}
                    <div className="match-info">
                      {" "}
                      <strong>Frontend Developer</strong> <span>8 matching opportunities</span>{" "}
                    </div>{" "}
                  </div>{" "}
                  <span className="tool-link">
                    {" "}
                    Find matching jobs <span>→</span>{" "}
                  </span>{" "}
                </a>{" "}
                <a href="/interview" className="ai-tool-card">
                  {" "}
                  <div className="ai-tool-top">
                    {" "}
                    <span className="ai-tool-icon orange-tool">◉</span>{" "}
                    <span className="ai-badge">Practice</span>{" "}
                  </div>{" "}
                  <h3>AI Mock Interview</h3>{" "}
                  <p> Practice technical and behavioral questions and receive instant feedback. </p>{" "}
                  <div className="interview-preview">
                    {" "}
                    <span className="question-number"> Question 4 of 10 </span>{" "}
                    <div className="question-progress">
                      {" "}
                      <span style={{ width: "40%" }}></span>{" "}
                    </div>{" "}
                    <span className="interview-role"> Frontend Developer interview </span>{" "}
                  </div>{" "}
                  <span className="tool-link">
                    {" "}
                    Start interview <span>→</span>{" "}
                  </span>{" "}
                </a>{" "}
                <a href="/cover-letter" className="ai-tool-card">
                  {" "}
                  <div className="ai-tool-top">
                    {" "}
                    <span className="ai-tool-icon green-tool">✦</span>{" "}
                    <span className="ai-badge">Generator</span>{" "}
                  </div>{" "}
                  <h3>Cover Letter Generator</h3>{" "}
                  <p> Create a personalized cover letter using your profile and job description. </p>{" "}
                  <div className="document-preview">
                    {" "}
                    <div className="document-line long-line"></div>{" "}
                    <div className="document-line medium-line"></div>{" "}
                    <div className="document-line short-line"></div>{" "}
                    <div className="document-line long-line"></div>{" "}
                  </div>{" "}
                  <span className="tool-link">
                    {" "}
                    Create cover letter <span>→</span>{" "}
                  </span>{" "}
                </a>{" "}
                <a href="/roadmap" className="ai-tool-card">
                  {" "}
                  <div className="ai-tool-top">
                    {" "}
                    <span className="ai-tool-icon pink-tool">↗</span>{" "}
                    <span className="ai-badge">Personalized</span>{" "}
                  </div>{" "}
                  <h3>Career Roadmap</h3>{" "}
                  <p> Get a step-by-step plan to move from your current role to your target career. </p>{" "}
                  <div className="roadmap-preview">
                    {" "}
                    <div className="roadmap-step completed">
                      {" "}
                      <span>✓</span> <strong>{"HTML & CSS"}</strong>{" "}
                    </div>{" "}
                    <div className="roadmap-line"></div>{" "}
                    <div className="roadmap-step active">
                      {" "}
                      <span>2</span> <strong>Advanced JavaScript</strong>{" "}
                    </div>{" "}
                    <div className="roadmap-line"></div>{" "}
                    <div className="roadmap-step">
                      {" "}
                      <span>3</span> <strong>React projects</strong>{" "}
                    </div>{" "}
                  </div>{" "}
                  <span className="tool-link">
                    {" "}
                    View roadmap <span>→</span>{" "}
                  </span>{" "}
                </a>{" "}
                <a href="/salary" className="ai-tool-card">
                  {" "}
                  <div className="ai-tool-top">
                    {" "}
                    <span className="ai-tool-icon yellow-tool">₹</span>{" "}
                    <span className="ai-badge">Insights</span>{" "}
                  </div>{" "}
                  <h3>Salary Insights</h3>{" "}
                  <p>
                    {" "}
                    Explore salary estimates, in-demand skills, and negotiation guidance for your target
                    role.{" "}
                  </p>{" "}
                  <div className="salary-preview">
                    {" "}
                    <div>
                      {" "}
                      <span>Frontend Developer</span> <strong>₹6–12 LPA</strong>{" "}
                    </div>{" "}
                    <div className="salary-bars">
                      {" "}
                      <span style={{ height: "35%" }}></span> <span style={{ height: "55%" }}></span>{" "}
                      <span style={{ height: "75%" }}></span> <span style={{ height: "95%" }}></span>{" "}
                    </div>{" "}
                  </div>{" "}
                  <span className="tool-link">
                    {" "}
                    Explore salary data <span>→</span>{" "}
                  </span>{" "}
                </a>{" "}
              </div>{" "}
            </section>{" "}
            <div className="content-grid">
              {" "}
              <section className="content-card">
                {" "}
                <div className="section-header">
                  {" "}
                  <div>
                    {" "}
                    <h2>My profile</h2>{" "}
                    <p className="muted-text"> Keep your professional information updated. </p>{" "}
                  </div>{" "}
                  <a href="/profile" className="view-link">
                    {" "}
                    Edit profile{" "}
                  </a>{" "}
                </div>{" "}
                <div className="profile-mini">
                  {" "}
                  <div className="profile-mini-avatar" id="profileAvatar">
                    {" "}
                    U{" "}
                  </div>{" "}
                  <div>
                    {" "}
                    <h3 id="profileName"> Your Name </h3> <p id="profileRole"> Frontend Developer </p>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="profile-progress">
                  {" "}
                  <span></span>{" "}
                </div>{" "}
                <div className="profile-progress-row">
                  {" "}
                  <span>Profile completion</span> <strong>70%</strong>{" "}
                </div>{" "}
              </section>{" "}
              <section className="content-card">
                {" "}
                <div className="section-header">
                  {" "}
                  <div>
                    {" "}
                    <h2>Recent activity</h2> <p className="muted-text"> Your latest career actions. </p>{" "}
                  </div>{" "}
                  <a href="/notifications" className="view-link">
                    {" "}
                    View all{" "}
                  </a>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">⌕</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>8 new job matches</strong>{" "}
                    <small>Frontend roles matched to your profile</small>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">▤</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>Resume score improved</strong> <small>Your score increased to 72/100</small>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">♡</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>Job saved</strong> <small>Frontend Developer at TechNova Solutions</small>{" "}
                  </div>{" "}
                </div>{" "}
              </section>{" "}
            </div>{" "}
            <section className="content-card" id="savedCoverLettersSection" style={{ marginTop: "28px" }}>
              {" "}
              <div className="section-header">
                {" "}
                <div>
                  {" "}
                  <h2>My saved cover letters</h2>{" "}
                  <p className="muted-text">View, edit, and reuse your saved cover letters.</p>{" "}
                </div>{" "}
                <a href="/cover-letter" className="view-link">
                  Create new
                </a>{" "}
              </div>{" "}
              <div id="savedCoverLettersList">
                {" "}
                <p className="muted-text">Loading your saved cover letters...</p>{" "}
              </div>{" "}
            </section>{" "}
            <div className="content-grid">
              {" "}
              <section className="content-card">
                {" "}
                <div className="section-header">
                  {" "}
                  <div>
                    {" "}
                    <h2>Saved jobs</h2>{" "}
                    <p className="muted-text"> Opportunities you want to review later. </p>{" "}
                  </div>{" "}
                  <a href="/saved-jobs" className="view-link">
                    {" "}
                    View all{" "}
                  </a>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">T</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>Frontend Developer</strong> <small>TechNova Solutions · Remote</small>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">C</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>Product Designer</strong> <small>Creative Labs · Bengaluru</small>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">G</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>Data Analyst</strong> <small>GrowthBase · Hyderabad</small>{" "}
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="content-card">
                {" "}
                <div className="section-header">
                  {" "}
                  <div>
                    {" "}
                    <h2>Applications</h2> <p className="muted-text"> Track your job-search progress. </p>{" "}
                  </div>{" "}
                  <a href="/applications" className="view-link">
                    {" "}
                    View all{" "}
                  </a>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">▤</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>React Developer</strong> <small>CloudWorks · Under review</small>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">✓</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>UI/UX Design Intern</strong> <small>Creative Labs · Shortlisted</small>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="activity-row">
                  {" "}
                  <span className="activity-icon">◷</span>{" "}
                  <div className="activity-info">
                    {" "}
                    <strong>Marketing Associate</strong> <small>GrowthBase · Submitted</small>{" "}
                  </div>{" "}
                </div>{" "}
              </section>{" "}
            </div>{" "}
          </div>{" "}
        </main>{" "}
      </div>{" "}
    </>
  );
}
