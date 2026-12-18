import { usePage } from "../../hooks/usePage.js";
import { motion, useReducedMotion } from "framer-motion";

import css from "./Dashboard.css?inline";
import setupPage from "./Dashboard.page.js";

// =====================================
// FRAMER MOTION VARIANTS
// =====================================

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 22,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

const sidebarVariants = {
  hidden: {
    opacity: 0,
    x: -35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const headerVariants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

// =====================================
// DASHBOARD COMPONENT
// =====================================

export default function Dashboard() {
  const shouldReduceMotion = useReducedMotion();

  usePage({
    title: "Dashboard | VentrixCarros",
    description: "AI-powered VentrixCarros job seeker dashboard.",
    css,
    bodyClass: "",
    setup: setupPage,
  });

  // Disable entrance animations for users
  // who prefer reduced motion.
  const revealProps = shouldReduceMotion
    ? {
        initial: false,
        whileInView: "visible",
      }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: {
          once: true,
          amount: 0.15,
        },
      };

  const hoverEffect = shouldReduceMotion
    ? {}
    : {
        whileHover: {
          y: -5,
          transition: { duration: 0.2 },
        },
        whileTap: {
          scale: 0.98,
        },
      };

  return (
    <>
      {/* =====================================
          HEADER
      ===================================== */}

      <motion.header
        className="site-header"
        variants={headerVariants}
        initial={shouldReduceMotion ? false : "hidden"}
        animate="visible"
      >
        <div className="container navbar">
          <a href="/" className="logo" aria-label="VentrixCarros Home">
            <img
              src="/logo.jpeg"
              alt="VentrixCarros Logo"
              className="logo-image"
            />
          </a>

          <div className="header-actions">
            <motion.a href="/" className="back-home-button" {...hoverEffect}>
              ← Home
            </motion.a>

            <motion.a
              href="/notifications"
              className="notification-button"
              aria-label="View notifications"
              {...hoverEffect}
            >
              ♧ <span className="notification-dot"></span>
            </motion.a>

            <div className="user-menu">
              <motion.a
                href="/profile"
                className="user-avatar"
                id="userAvatar"
                aria-label="Open my profile"
                title="My profile"
                whileHover={
                  shouldReduceMotion ? {} : { scale: 1.08, rotate: 5 }
                }
              >
                U
              </motion.a>

              <div className="user-info">
                <strong id="userName">User</strong>
                <small>Job seeker</small>
              </div>
            </div>

            <motion.button
              type="button"
              className="logout-button"
              id="logoutButton"
              whileHover={shouldReduceMotion ? {} : { scale: 1.04 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
            >
              Logout
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* =====================================
          DASHBOARD LAYOUT
      ===================================== */}

      <div className="dashboard-layout">
        {/* =====================================
            SIDEBAR
        ===================================== */}

        <motion.aside
          className="sidebar"
          variants={sidebarVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
        >
          <p className="sidebar-label">Job seeker workspace</p>

          <nav className="sidebar-nav" aria-label="Dashboard navigation">
            {[
              { href: "/profile", icon: "♙", label: "My profile" },
              { href: "/jobs", icon: "⌕", label: "Find jobs" },
              { href: "#careerTools", icon: "✦", label: "AI career center" },
              { href: "/applications", icon: "▤", label: "Applications" },
              { href: "/saved-jobs", icon: "♡", label: "Saved jobs" },
              { href: "/notifications", icon: "♧", label: "Notifications" },
              { href: "#overview", icon: "▦", label: "Overview", active: true },
              { href: "/settings", icon: "⚙", label: "Settings" },
              { href: "/help", icon: "?", label: "Help center" },
              { href: "/about", icon: "ⓘ", label: "About us" },
              { href: "/contact", icon: "✉", label: "Contact us" },
              { href: "/", icon: "←", label: "Back to home" },
            ].map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                className={`sidebar-link ${item.active ? "active" : ""}`}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: shouldReduceMotion ? 0 : 0.15 + index * 0.045,
                  duration: 0.3,
                }}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : { x: 5, transition: { duration: 0.2 } }
                }
              >
                <span className="sidebar-icon">{item.icon}</span>
                {item.label}
              </motion.a>
            ))}
          </nav>

          <hr className="sidebar-divider" />

          <motion.div
            className="profile-completion"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: shouldReduceMotion ? 0 : 0.7 }}
          >
            <h3>Complete your profile</h3>

            <p>A complete profile improves AI job matching.</p>

            <div className="progress-bar">
              <motion.span
                initial={shouldReduceMotion ? false : { width: 0 }}
                animate={{ width: "70%" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1,
                  delay: shouldReduceMotion ? 0 : 0.5,
                  ease: "easeOut",
                }}
              />
            </div>

            <span className="progress-text">70%</span>
          </motion.div>
        </motion.aside>

        {/* =====================================
            MAIN DASHBOARD
        ===================================== */}

        <main className="dashboard-main">
          <div className="container">
            {/* =====================================
                WELCOME SECTION
            ===================================== */}

            <motion.section
              className="welcome-card"
              id="overview"
              variants={sectionVariants}
              initial={shouldReduceMotion ? false : "hidden"}
              animate="visible"
            >
              <div>
                <p className="eyebrow">Your AI career workspace</p>

                <h1>
                  Welcome back, <span id="welcomeName">there</span>
                </h1>

                <p className="muted-text">
                  Use your AI tools to improve your profile and find your next
                  opportunity.
                </p>
              </div>

              <motion.a
                href="/jobs"
                className="welcome-action"
                {...hoverEffect}
              >
                Explore jobs
              </motion.a>
            </motion.section>

            {/* =====================================
                STATISTICS
            ===================================== */}

            <motion.section
              className="stats-grid"
              aria-label="Career statistics"
              variants={staggerContainer}
              {...revealProps}
            >
              {[
                {
                  label: "Saved jobs",
                  icon: "♡",
                  value: "0",
                  id: "savedJobsCount",
                  change: "Saved opportunities",
                },
                {
                  label: "Applications",
                  icon: "▤",
                  value: "0",
                  id: "applicationsCount",
                  change: "Submitted applications",
                },
                {
                  label: "AI resume score",
                  icon: "✦",
                  value: "72%",
                  change: "+8% this month",
                },
                {
                  label: "Profile views",
                  icon: "◉",
                  value: "28",
                  change: "+12% this month",
                },
              ].map((stat) => (
                <motion.article
                  className="stat-card"
                  key={stat.label}
                  variants={cardVariants}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -6,
                          transition: { duration: 0.2 },
                        }
                  }
                >
                  <div className="stat-card-top">
                    <span className="stat-label">{stat.label}</span>
                    <span className="stat-icon">{stat.icon}</span>
                  </div>

                  <strong className="stat-value" id={stat.id}>
                    {stat.value}
                  </strong>

                  <span className="stat-change">{stat.change}</span>
                </motion.article>
              ))}
            </motion.section>

            {/* =====================================
                AI CAREER CENTER
            ===================================== */}

            <motion.section
              className="ai-career-center"
              id="careerTools"
              variants={sectionVariants}
              {...revealProps}
            >
              <div className="section-header">
                <div>
                  <p className="eyebrow">Powered by AI</p>

                  <h2>Your AI career center</h2>

                  <p className="muted-text">
                    Improve your applications, prepare for interviews, and plan
                    your career.
                  </p>
                </div>

                <span className="ai-status">
                  <span className="ai-status-dot"></span>
                  AI ready
                </span>
              </div>

              <motion.div
                className="ai-tools-grid"
                variants={staggerContainer}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              >
                <motion.a
                  href="/resume"
                  className="ai-tool-card"
                  variants={cardVariants}
                  {...hoverEffect}
                >
                  <div className="ai-tool-top">
                    <span className="ai-tool-icon">▤</span>
                    <span className="ai-badge">Popular</span>
                  </div>

                  <h3>AI Resume Analyzer</h3>

                  <p>
                    Check your ATS score, find missing keywords, and improve
                    your resume with personalized suggestions.
                  </p>

                  <div className="tool-progress">
                    <div className="tool-progress-header">
                      <span>Current resume score</span>
                      <strong>72/100</strong>
                    </div>

                    <div className="tool-progress-bar">
                      <motion.span
                        initial={shouldReduceMotion ? false : { width: 0 }}
                        whileInView={{ width: "72%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>

                  <span className="tool-link">
                    Analyze resume <span>→</span>
                  </span>
                </motion.a>

                <motion.a
                  href="/jobs"
                  className="ai-tool-card"
                  variants={cardVariants}
                  {...hoverEffect}
                >
                  <div className="ai-tool-top">
                    <span className="ai-tool-icon purple-tool">⌕</span>
                    <span className="ai-badge">Smart match</span>
                  </div>

                  <h3>AI Job Matcher</h3>

                  <p>
                    Discover roles that match your skills, experience,
                    interests, and preferred work style.
                  </p>

                  <div className="match-preview">
                    <div className="match-circle">
                      <strong>92%</strong>
                      <small>match</small>
                    </div>

                    <div className="match-info">
                      <strong>Frontend Developer</strong>
                      <span>8 matching opportunities</span>
                    </div>
                  </div>

                  <span className="tool-link">
                    Find matching jobs <span>→</span>
                  </span>
                </motion.a>

                <motion.a
                  href="/interview"
                  className="ai-tool-card"
                  variants={cardVariants}
                  {...hoverEffect}
                >
                  <div className="ai-tool-top">
                    <span className="ai-tool-icon orange-tool">◉</span>
                    <span className="ai-badge">Practice</span>
                  </div>

                  <h3>AI Mock Interview</h3>

                  <p>
                    Practice technical and behavioral questions and receive
                    instant feedback.
                  </p>

                  <div className="interview-preview">
                    <span className="question-number">Question 4 of 10</span>

                    <div className="question-progress">
                      <span style={{ width: "40%" }}></span>
                    </div>

                    <span className="interview-role">
                      Frontend Developer interview
                    </span>
                  </div>

                  <span className="tool-link">
                    Start interview <span>→</span>
                  </span>
                </motion.a>

                <motion.a
                  href="/cover-letter"
                  className="ai-tool-card"
                  variants={cardVariants}
                  {...hoverEffect}
                >
                  <div className="ai-tool-top">
                    <span className="ai-tool-icon green-tool">✦</span>
                    <span className="ai-badge">Generator</span>
                  </div>

                  <h3>Cover Letter Generator</h3>

                  <p>
                    Create a personalized cover letter using your profile and
                    job description.
                  </p>

                  <div className="document-preview">
                    <div className="document-line long-line"></div>
                    <div className="document-line medium-line"></div>
                    <div className="document-line short-line"></div>
                    <div className="document-line long-line"></div>
                  </div>

                  <span className="tool-link">
                    Create cover letter <span>→</span>
                  </span>
                </motion.a>

                <motion.a
                  href="/roadmap"
                  className="ai-tool-card"
                  variants={cardVariants}
                  {...hoverEffect}
                >
                  <div className="ai-tool-top">
                    <span className="ai-tool-icon pink-tool">↗</span>
                    <span className="ai-badge">Personalized</span>
                  </div>

                  <h3>Career Roadmap</h3>

                  <p>
                    Get a step-by-step plan to move from your current role to
                    your target career.
                  </p>

                  <div className="roadmap-preview">
                    <div className="roadmap-step completed">
                      <span>✓</span>
                      <strong>HTML &amp; CSS</strong>
                    </div>

                    <div className="roadmap-line"></div>

                    <div className="roadmap-step active">
                      <span>2</span>
                      <strong>Advanced JavaScript</strong>
                    </div>

                    <div className="roadmap-line"></div>

                    <div className="roadmap-step">
                      <span>3</span>
                      <strong>React projects</strong>
                    </div>
                  </div>

                  <span className="tool-link">
                    View roadmap <span>→</span>
                  </span>
                </motion.a>

                <motion.a
                  href="/salary"
                  className="ai-tool-card"
                  variants={cardVariants}
                  {...hoverEffect}
                >
                  <div className="ai-tool-top">
                    <span className="ai-tool-icon yellow-tool">₹</span>
                    <span className="ai-badge">Insights</span>
                  </div>

                  <h3>Salary Insights</h3>

                  <p>
                    Explore salary estimates, in-demand skills, and negotiation
                    guidance for your target role.
                  </p>

                  <div className="salary-preview">
                    <div>
                      <span>Frontend Developer</span>
                      <strong>₹6–12 LPA</strong>
                    </div>

                    <div className="salary-bars">
                      <span style={{ height: "35%" }}></span>
                      <span style={{ height: "55%" }}></span>
                      <span style={{ height: "75%" }}></span>
                      <span style={{ height: "95%" }}></span>
                    </div>
                  </div>

                  <span className="tool-link">
                    Explore salary data <span>→</span>
                  </span>
                </motion.a>
              </motion.div>
            </motion.section>

            {/* =====================================
                PROFILE AND RECENT ACTIVITY
            ===================================== */}

            <motion.div
              className="content-grid"
              variants={staggerContainer}
              {...revealProps}
            >
              <motion.section
                className="content-card"
                variants={cardVariants}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
              >
                <div className="section-header">
                  <div>
                    <h2>My profile</h2>

                    <p className="muted-text">
                      Keep your professional information updated.
                    </p>
                  </div>

                  <a href="/profile" className="view-link">
                    Edit profile
                  </a>
                </div>

                <div className="profile-mini">
                  <div className="profile-mini-avatar" id="profileAvatar">
                    U
                  </div>

                  <div>
                    <h3 id="profileName">Your Name</h3>
                    <p id="profileRole">Frontend Developer</p>
                  </div>
                </div>

                <div className="profile-progress">
                  <motion.span
                    initial={shouldReduceMotion ? false : { width: 0 }}
                    whileInView={{ width: "70%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                  />
                </div>

                <div className="profile-progress-row">
                  <span>Profile completion</span>
                  <strong>70%</strong>
                </div>
              </motion.section>

              <motion.section
                className="content-card"
                variants={cardVariants}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
              >
                <div className="section-header">
                  <div>
                    <h2>Recent activity</h2>

                    <p className="muted-text">Your latest career actions.</p>
                  </div>

                  <a href="/notifications" className="view-link">
                    View all
                  </a>
                </div>

                <div className="activity-row">
                  <span className="activity-icon">⌕</span>

                  <div className="activity-info">
                    <strong>8 new job matches</strong>
                    <small>Frontend roles matched to your profile</small>
                  </div>
                </div>

                <div className="activity-row">
                  <span className="activity-icon">▤</span>

                  <div className="activity-info">
                    <strong>Resume score improved</strong>
                    <small>Your score increased to 72/100</small>
                  </div>
                </div>

                <div className="activity-row">
                  <span className="activity-icon">♡</span>

                  <div className="activity-info">
                    <strong>Job saved</strong>
                    <small>Frontend Developer at TechNova Solutions</small>
                  </div>
                </div>
              </motion.section>
            </motion.div>

            {/* =====================================
                SAVED COVER LETTERS
            ===================================== */}

            <motion.section
              className="content-card saved-cover-letters-card"
              id="savedCoverLettersSection"
              variants={sectionVariants}
              {...revealProps}
            >
              <div className="section-header">
                <div className="section-title-group">
                  <h2>My saved cover letters</h2>

                  <p className="muted-text">
                    View, edit, and reuse your saved cover letters.
                  </p>
                </div>

                <motion.a
                  href="/cover-letter"
                  className="view-link"
                  {...hoverEffect}
                >
                  Create new
                </motion.a>
              </div>

              <div
                id="savedCoverLettersList"
                className="saved-cover-letters-list"
              >
                <p className="muted-text">
                  Loading your saved cover letters...
                </p>
              </div>
            </motion.section>

            {/* =====================================
                SAVED JOBS AND APPLICATIONS
            ===================================== */}

            <motion.div
              className="content-grid dashboard-bottom-grid"
              variants={staggerContainer}
              {...revealProps}
            >
              {/* Saved Jobs */}

              <motion.section
                className="content-card dashboard-list-card"
                variants={cardVariants}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
              >
                <div className="section-header">
                  <div className="section-title-group">
                    <h2>Saved jobs</h2>

                    <p className="muted-text">
                      Opportunities you want to review later.
                    </p>
                  </div>

                  <a href="/saved-jobs" className="view-link">
                    View all
                  </a>
                </div>

                <div className="activity-list">
                  <div className="activity-row">
                    <span className="activity-icon">T</span>

                    <div className="activity-info">
                      <strong>Frontend Developer</strong>
                      <small>TechNova Solutions · Remote</small>
                    </div>
                  </div>

                  <div className="activity-row">
                    <span className="activity-icon">C</span>

                    <div className="activity-info">
                      <strong>Product Designer</strong>
                      <small>Creative Labs · Bengaluru</small>
                    </div>
                  </div>

                  <div className="activity-row">
                    <span className="activity-icon">G</span>

                    <div className="activity-info">
                      <strong>Data Analyst</strong>
                      <small>GrowthBase · Hyderabad</small>
                    </div>
                  </div>
                </div>
              </motion.section>

              {/* Applications */}

              <motion.section
                className="content-card dashboard-list-card"
                variants={cardVariants}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
              >
                <div className="section-header">
                  <div className="section-title-group">
                    <h2>Applications</h2>

                    <p className="muted-text">
                      Track your job-search progress.
                    </p>
                  </div>

                  <a href="/applications" className="view-link">
                    View all
                  </a>
                </div>

                <div className="activity-list">
                  <div className="activity-row">
                    <span className="activity-icon">▤</span>

                    <div className="activity-info">
                      <strong>React Developer</strong>
                      <small>CloudWorks · Under review</small>
                    </div>
                  </div>

                  <div className="activity-row">
                    <span className="activity-icon">✓</span>

                    <div className="activity-info">
                      <strong>UI/UX Design Intern</strong>
                      <small>Creative Labs · Shortlisted</small>
                    </div>
                  </div>

                  <div className="activity-row">
                    <span className="activity-icon">◷</span>

                    <div className="activity-info">
                      <strong>Marketing Associate</strong>
                      <small>GrowthBase · Submitted</small>
                    </div>
                  </div>
                </div>
              </motion.section>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  );
}
