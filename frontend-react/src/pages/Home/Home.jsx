import { usePage } from "../../hooks/usePage.js";
import css from "./Home.css?inline";
import setupPage from "./Home.page.js";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
export default function Home() {
  usePage({
    title: "VentrixCarros | Your AI Career Workspace",
    description:
      "VentrixCarros helps job seekers find jobs, improve resumes, prepare for interviews, and grow their careers with AI-powered tools.",
    css,
    bodyClass: "loading",
    setup: setupPage,
  });

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const shouldReduceMotion = useReducedMotion();
  const reduceProcessMotion = useReducedMotion();
  const reduceWorkspaceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease: "easeOut",
      },
    },
  };

  const tools = [
    {
      icon: "▤",
      className: "",
      title: "AI Resume Analyzer",
      description:
        "Get an ATS score, find missing keywords, and improve your resume for your target role.",
      link: "/resume",
      linkText: "Analyze your resume",
    },
    {
      icon: "⌕",
      className: "purple-tool",
      title: "AI Job Matcher",
      description:
        "Discover jobs that match your skills, experience, preferences, and career direction.",
      link: "/jobs",
      linkText: "Find matching jobs",
    },
    {
      icon: "◉",
      className: "orange-tool",
      title: "AI Mock Interview",
      description:
        "Practice technical and behavioral questions and receive structured feedback.",
      link: "/interview",
      linkText: "Practice interviews",
    },
    {
      icon: "✦",
      className: "green-tool",
      title: "Cover Letter Generator",
      description:
        "Create a personalized cover letter based on your resume and the job description.",
      link: "/cover-letter",
      linkText: "Create a cover letter",
    },
    {
      icon: "↗",
      className: "pink-tool",
      title: "Career Roadmap",
      description:
        "Turn your current skills and target role into a practical, step-by-step plan.",
      link: "/roadmap",
      linkText: "Build your roadmap",
    },
    {
      icon: "₹",
      className: "yellow-tool",
      title: "Salary Insights",
      description:
        "Explore estimated salary ranges, in-demand skills, and negotiation guidance.",
      link: "/salary",
      linkText: "Explore salary data",
    },
  ];

  const journeyHeadingAnimation = {
    hidden: {
      opacity: 0,
      y: reduceProcessMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceProcessMotion ? 0 : 0.6,
        ease: "easeOut",
      },
    },
  };

  const journeyGridAnimation = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceProcessMotion ? 0 : 0.15,
      },
    },
  };

  const journeyCardAnimation = {
    hidden: {
      opacity: 0,
      y: reduceProcessMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceProcessMotion ? 0 : 0.65,
        ease: "easeOut",
      },
    },
  };

  const workspaceHeadingVariants = {
    hidden: {
      opacity: 0,
      y: reduceWorkspaceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceWorkspaceMotion ? 0 : 0.6,
        ease: "easeOut",
      },
    },
  };

  const workspaceGridVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceWorkspaceMotion ? 0 : 0.15,
      },
    },
  };

  const workspaceCardVariants = {
    hidden: {
      opacity: 0,
      y: reduceWorkspaceMotion ? 0 : 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceWorkspaceMotion ? 0 : 0.65,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      <div
        className="loader-screen"
        id="loaderScreen"
        role="status"
        aria-live="polite"
        aria-label="Loading VentrixCarros"
      >
        <div className="loader-content">
          <div className="loader-logo">
            <span className="loader-logo-mark">V</span>
            <span>
              Ventrix
              <span>Carros</span>
            </span>
          </div>
          <div className="loader-orbit" aria-hidden="true">
            <div className="loader-core"></div>
            <span className="loader-dot dot-one"></span>
            <span className="loader-dot dot-two"></span>
            <span className="loader-dot dot-three"></span>
          </div>
          <p className="loader-text"> Preparing your career workspace </p>
          <div className="loader-progress" aria-hidden="true">
            <span></span>
          </div>
          <button type="button" className="skip-loader" id="skipLoader">
            Skip
          </button>
        </div>
      </div>
      <header className="site-header">
        <div className="container navbar">
          {/* Logo */}
          <a
            href="#home"
            className="logo"
            aria-label="VentrixCarros home"
            onClick={closeMenu}
          >
            <img
              src="/logo.jpeg"
              alt="VentrixCarros logo"
              className="header-logo-image"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mainNavigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Navigation */}
          <nav
            className={`main-navigation ${menuOpen ? "active" : ""}`}
            id="mainNavigation"
            aria-label="Main navigation"
          >
            <a href="#home" onClick={closeMenu}>
              Home
            </a>
            <a href="/jobs" onClick={closeMenu}>
              Find jobs
            </a>
            <a href="#aiTools" onClick={closeMenu}>
              AI tools
            </a>
            <a href="#howItWorks" onClick={closeMenu}>
              How it works
            </a>
            <a href="/about" onClick={closeMenu}>
              About
            </a>

            <div className="nav-actions">
              <a href="/login" className="btn btn-outline" onClick={closeMenu}>
                Log in
              </a>
              <a href="/signup" className="btn btn-primary" onClick={closeMenu}>
                Get started
              </a>
            </div>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero-section" id="home">
          <div className="hero-video-wrap">
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              {/* Mobile video */}
              <source
                src="/ventrix-job-video-mobile.mp4"
                type="video/mp4"
                media="(max-width: 767px)"
              />

              {/* Desktop video */}
              <source src="/ventrix-job-video.mp4" type="video/mp4" />
            </video>

            <div className="hero-overlay"></div>

            <div className="hero-actions">
              <a href="/signup" className="btn btn-outline">
                Create free profile
              </a>
            </div>
          </div>
        </section>
        <section className="section jobs-section" id="jobs">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow">Find your fit</p>
                <h2>Jobs matched to your direction</h2>
                <p>
                  Explore roles across technology, design, analytics, marketing,
                  and more.
                </p>
              </div>
              <a href="/jobs" className="text-link">
                View all jobs →
              </a>
            </div>
            <div className="job-grid">
              <article className="job-card">
                <div className="job-card-top"> </div>
              </article>
            </div>
          </div>
        </section>
        <motion.section
          className="section ai-tools-section"
          id="aiTools"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="container">
            <motion.div className="section-heading" variants={cardVariants}>
              <p className="eyebrow">Prepare with intelligence</p>

              <h2>
                Everything you need to <span>get hired</span>
              </h2>

              <p>
                Build stronger applications, identify your gaps, and practice
                for the moments that matter with intelligent AI-powered career
                tools.
              </p>
            </motion.div>

            <motion.div className="ai-tools-grid" variants={containerVariants}>
              {tools.map((tool, index) => (
                <motion.article
                  className="ai-tool-card"
                  key={tool.title}
                  variants={cardVariants}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -9,
                          scale: 1.015,
                          transition: { duration: 0.25 },
                        }
                  }
                >
                  <div className="ai-tool-top">
                    <div className={`ai-tool-icon ${tool.className}`}>
                      {tool.icon}
                    </div>

                    <span className="ai-badge">AI POWERED</span>
                  </div>

                  <h3>{tool.title}</h3>

                  <p>{tool.description}</p>

                  <a href={tool.link} className="tool-link">
                    {tool.linkText}
                    <span>→</span>
                  </a>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </motion.section>
        <motion.section
          className="section process-section"
          id="howItWorks"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container">
            <motion.div
              className="section-heading"
              variants={journeyHeadingAnimation}
            >
              <p className="eyebrow">A complete job-search journey</p>

              <h2>From searching to succeeding</h2>

              <p>
                Keep your job search organized and make every step more useful.
              </p>
            </motion.div>

            <motion.div
              className="process-grid"
              variants={journeyGridAnimation}
            >
              <motion.article
                className="process-card"
                variants={journeyCardAnimation}
                whileHover={
                  reduceProcessMotion
                    ? undefined
                    : {
                        y: -9,
                        transition: { duration: 0.25 },
                      }
                }
              >
                <div className="process-card-top">
                  <div className="process-icon purple-logo">1</div>
                  <span className="process-number">01</span>
                </div>

                <span className="process-step-label">STEP 01</span>

                <h3>Discover opportunities</h3>

                <p className="process-description">
                  Search and save roles that fit your skills, goals, location,
                  and preferred work style.
                </p>

                <div className="process-card-bottom">
                  <strong>Start searching</strong>
                  <a href="/jobs">
                    Find jobs <span>→</span>
                  </a>
                </div>
              </motion.article>

              <motion.article
                className="process-card"
                variants={journeyCardAnimation}
                whileHover={
                  reduceProcessMotion
                    ? undefined
                    : {
                        y: -9,
                        transition: { duration: 0.25 },
                      }
                }
              >
                <div className="process-card-top">
                  <div className="process-icon orange-logo">2</div>
                  <span className="process-number">02</span>
                </div>

                <span className="process-step-label">STEP 02</span>

                <h3>Strengthen your application</h3>

                <p className="process-description">
                  Improve your resume, generate a tailored cover letter, and
                  close important skill gaps.
                </p>

                <div className="process-card-bottom">
                  <strong>Prepare better</strong>
                  <a href="/resume">
                    Improve resume <span>→</span>
                  </a>
                </div>
              </motion.article>

              <motion.article
                className="process-card"
                variants={journeyCardAnimation}
                whileHover={
                  reduceProcessMotion
                    ? undefined
                    : {
                        y: -9,
                        transition: { duration: 0.25 },
                      }
                }
              >
                <div className="process-card-top">
                  <div className="process-icon green-logo">3</div>
                  <span className="process-number">03</span>
                </div>

                <span className="process-step-label">STEP 03</span>

                <h3>Prepare and progress</h3>

                <p className="process-description">
                  Practice interviews, track applications, and use your roadmap
                  to keep moving forward.
                </p>

                <div className="process-card-bottom">
                  <strong>Keep growing</strong>
                  <a href="/dashboard">
                    Open dashboard <span>→</span>
                  </a>
                </div>
              </motion.article>
            </motion.div>
          </div>
        </motion.section>
        <motion.section
          className="section jobs-section workspace-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="container">
            {/* Section Heading */}
            <motion.div
              className="section-heading-row workspace-heading-row"
              variants={workspaceHeadingVariants}
            >
              <div>
                <p className="eyebrow">Your workspace</p>

                <h2>Keep your search organized</h2>

                <p>
                  Everything important is available from your job-seeker
                  dashboard.
                </p>
              </div>

              <a href="/dashboard" className="text-link">
                Open dashboard <span>→</span>
              </a>
            </motion.div>

            {/* Workspace Cards */}
            <motion.div
              className="workspace-grid"
              variants={workspaceGridVariants}
            >
              {/* Saved Jobs */}
              <motion.article
                className="workspace-card"
                variants={workspaceCardVariants}
                whileHover={
                  reduceWorkspaceMotion
                    ? undefined
                    : {
                        y: -9,
                        transition: { duration: 0.25 },
                      }
                }
              >
                <div className="workspace-card-top">
                  <div className="workspace-icon purple-workspace">♡</div>
                  <span className="workspace-number">01</span>
                </div>

                <h3>Saved jobs</h3>

                <p className="workspace-description">
                  Keep interesting opportunities in one place.
                </p>

                <div className="workspace-card-bottom">
                  <strong>Review anytime</strong>

                  <a href="/saved-jobs">
                    Open saved jobs <span>→</span>
                  </a>
                </div>
              </motion.article>

              {/* Application Tracker */}
              <motion.article
                className="workspace-card"
                variants={workspaceCardVariants}
                whileHover={
                  reduceWorkspaceMotion
                    ? undefined
                    : {
                        y: -9,
                        transition: { duration: 0.25 },
                      }
                }
              >
                <div className="workspace-card-top">
                  <div className="workspace-icon orange-workspace">▤</div>
                  <span className="workspace-number">02</span>
                </div>

                <h3>Application tracker</h3>

                <p className="workspace-description">
                  Track statuses, notes, interviews, and next steps.
                </p>

                <div className="workspace-card-bottom">
                  <strong>Stay organized</strong>

                  <a href="/applications">
                    Track applications <span>→</span>
                  </a>
                </div>
              </motion.article>

              {/* Professional Profile */}
              <motion.article
                className="workspace-card"
                variants={workspaceCardVariants}
                whileHover={
                  reduceWorkspaceMotion
                    ? undefined
                    : {
                        y: -9,
                        transition: { duration: 0.25 },
                      }
                }
              >
                <div className="workspace-card-top">
                  <div className="workspace-icon green-workspace">♙</div>
                  <span className="workspace-number">03</span>
                </div>

                <h3>Professional profile</h3>

                <p className="workspace-description">
                  Keep your skills, links, goals, and preferences current.
                </p>

                <div className="workspace-card-bottom">
                  <strong>Build visibility</strong>

                  <a href="/profile">
                    Update profile <span>→</span>
                  </a>
                </div>
              </motion.article>
            </motion.div>
          </div>
        </motion.section>
        <section className="cta-section">
          <div className="cta-glow cta-glow-one"></div>
          <div className="cta-glow cta-glow-two"></div>

          <div className="container">
            <div className="cta-content">
              {/* Left Content */}
              <div className="cta-text">
                <div className="cta-eyebrow">
                  <span className="cta-eyebrow-dot"></span>
                  YOUR NEXT OPPORTUNITY IS WAITING
                </div>

                <h2>
                  Ready to move your career
                  <span> forward?</span>
                </h2>

                <p>
                  Create your free job-seeker profile and unlock a smarter way
                  to discover opportunities, improve your applications, and
                  prepare for your next big career move.
                </p>

                <div className="cta-actions">
                  <a href="/signup" className="cta-primary-btn">
                    Create free account
                    <span>→</span>
                  </a>

                  <a href="/jobs" className="cta-secondary-link">
                    Explore opportunities
                    <span>↗</span>
                  </a>
                </div>

                <div className="cta-trust">
                  <span>✓ Free to get started</span>
                  <span className="cta-trust-divider"></span>
                  <span>✓ AI-powered career tools</span>
                </div>
              </div>

              {/* Right Visual */}
              <div className="cta-visual">
                <div className="cta-visual-glow"></div>

                <div className="cta-dashboard-card">
                  <div className="cta-dashboard-header">
                    <div>
                      <span className="cta-dashboard-label">
                        YOUR CAREER JOURNEY
                      </span>
                      <h3>Ready for your next step?</h3>
                    </div>

                    <div className="cta-dashboard-icon">✦</div>
                  </div>

                  <div className="cta-progress-area">
                    <div className="cta-progress-info">
                      <span>Career readiness</span>
                      <strong>85%</strong>
                    </div>

                    <div className="cta-progress-track">
                      <div className="cta-progress-fill"></div>
                    </div>
                  </div>

                  <div className="cta-feature-list">
                    <div className="cta-feature-item">
                      <div className="cta-feature-icon cta-purple">✧</div>
                      <div>
                        <strong>AI Resume Analyzer</strong>
                        <span>Make your resume stand out</span>
                      </div>
                      <span className="cta-feature-check">✓</span>
                    </div>

                    <div className="cta-feature-item">
                      <div className="cta-feature-icon cta-orange">↗</div>
                      <div>
                        <strong>Smart Job Matching</strong>
                        <span>Discover relevant opportunities</span>
                      </div>
                      <span className="cta-feature-check">✓</span>
                    </div>

                    <div className="cta-feature-item">
                      <div className="cta-feature-icon cta-green">◎</div>
                      <div>
                        <strong>Interview Preparation</strong>
                        <span>Build confidence and improve</span>
                      </div>
                      <span className="cta-feature-check">✓</span>
                    </div>
                  </div>

                  <div className="cta-dashboard-footer">
                    <span className="cta-live-dot"></span>
                    Your career workspace is waiting
                  </div>
                </div>

                <div className="cta-floating-badge">
                  <span>✦</span>
                  AI-powered career growth
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="container footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <a
                href="#home"
                className="footer-logo"
                aria-label="VentrixCarros home"
              >
                <img
                  src="/logo.jpeg"
                  alt="VentrixCarros logo"
                  className="footer-logo-image"
                />
                <span>
                  VENTRIX<span className="footer-brand-highlight">CARROS</span>
                </span>
              </a>

              <p className="footer-description">
                Helping job seekers discover opportunities, prepare with
                confidence, and build better careers with intelligent career
                tools.
              </p>

              <div className="footer-socials">
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  in
                </a>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  ig
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  f
                </a>
              </div>
            </div>

            {/* Opportunities */}
            <div className="footer-column">
              <h3>Explore</h3>
              <a href="/jobs">Find jobs</a>
              <a href="/saved-jobs">Saved jobs</a>
              <a href="/applications">Applications</a>
              <a href="/profile">My profile</a>
            </div>

            {/* AI Tools */}
            <div className="footer-column">
              <h3>AI career tools</h3>
              <a href="/resume">Resume analyzer</a>
              <a href="/interview">Mock interview</a>
              <a href="/cover-letter">Cover letter</a>
              <a href="/roadmap">Career roadmap</a>
              <a href="/salary">Salary insights</a>
            </div>

            {/* Company */}
            <div className="footer-column">
              <h3>Company</h3>
              <a href="/about">About us</a>
              <a href="/help">Help center</a>
              <a href="/contact">Contact us</a>
              <a href="/privacy">Privacy policy</a>
              <a href="/terms">Terms of service</a>
            </div>
          </div>
        </div>

        {/* Footer Highlight */}
        <div className="container footer-highlight">
          <div className="footer-highlight-content">
            <div className="footer-highlight-icon">✦</div>
            <div>
              <h3>Your next career move starts here.</h3>
              <p>
                Discover opportunities and take the next step with confidence.
              </p>
            </div>
          </div>

          <a href="/signup" className="footer-cta-link">
            Get started <span>→</span>
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>
              © {new Date().getFullYear()} VentrixCarros. All rights reserved.
            </p>

            <p className="footer-bottom-tagline">
              Built for your next career move <span>✦</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
