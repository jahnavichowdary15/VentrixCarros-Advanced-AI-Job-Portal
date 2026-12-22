import { usePage } from "../../hooks/usePage.js";
import css from "./Home.css?inline";
import setupPage from "./Home.page.js";
import { useEffect, useRef, useState } from "react";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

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
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleSkipLoader = () => {
    document.body.classList.remove("loading");
    setReady(true);
  };

  // Wait until the loading screen disappears.
  useEffect(() => {
    const onReady = () => setReady(true);

    window.addEventListener("ventrix:home-ready", onReady);

    if (!document.body.classList.contains("loading")) {
      setReady(true);
    }

    return () => {
      window.removeEventListener("ventrix:home-ready", onReady);
    };
  }, []);

  // Header scroll effect.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Scroll progress bar.
  const { scrollYProgress } = useScroll();

  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  // Hero video scroll animation.
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(
    heroProgress,
    [0, 1],
    [1, shouldReduceMotion ? 1 : 1.12],
  );

  const heroOpacity = useTransform(
    heroProgress,
    [0, 1],
    [1, shouldReduceMotion ? 1 : 0.35],
  );

  const ease = [0.22, 1, 0.36, 1];

  // Header animations.
  const headerVariants = {
    hidden: {
      y: shouldReduceMotion ? 0 : -90,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease,
        staggerChildren: shouldReduceMotion ? 0 : 0.07,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const navItemVariants = {
    hidden: {
      y: shouldReduceMotion ? 0 : -12,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.45,
        ease,
      },
    },
  };

  // Hero button animations.
  const heroActionsVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.45,
      },
    },
  };

  const heroButtonVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  const buttonMotion = shouldReduceMotion
    ? {}
    : {
        whileHover: {
          scale: 1.05,
          y: -2,
        },
        whileTap: {
          scale: 0.97,
        },
        transition: {
          type: "spring",
          stiffness: 400,
          damping: 22,
        },
      };

  // Footer animations.
  const footerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const footerItemVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        ease,
      },
    },
  };

  // AI tools animations.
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
        duration: shouldReduceMotion ? 0 : 0.7,
        ease,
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
  const features = [
    { id: 1, image: "/j1.jpeg" },
    { id: 2, image: "/j2.jpeg" },
    { id: 3, image: "/j3.jpeg" },
    { id: 4, image: "/j4.jpeg" },
    { id: 5, image: "/j5.jpeg" },
  ];

  return (
    <>
      {/* Loading Screen */}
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

          <p className="loader-text">Preparing your career workspace</p>

          <div className="loader-progress" aria-hidden="true">
            <span></span>
          </div>

          <button
            type="button"
            className="skip-loader"
            id="skipLoader"
            onClick={handleSkipLoader}
          >
            Skip
          </button>
        </div>
      </div>

      {/* Scroll Progress */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progressScale }}
        aria-hidden="true"
      />

      {/* Header */}
      <motion.header
        className={`site-header ${scrolled ? "scrolled" : ""}`}
        variants={headerVariants}
        initial="hidden"
        animate={ready ? "visible" : "hidden"}
      >
        <div className="container navbar">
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

          {/* Mobile Menu */}
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mainNavigation"
            onClick={() => setMenuOpen((previous) => !previous)}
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
            <motion.a
              variants={navItemVariants}
              href="#home"
              onClick={closeMenu}
            >
              Home
            </motion.a>

            <motion.a
              variants={navItemVariants}
              href="/jobs"
              onClick={closeMenu}
            >
              Find jobs
            </motion.a>

            <motion.a
              variants={navItemVariants}
              href="#aiTools"
              onClick={closeMenu}
            >
              AI tools
            </motion.a>

            <motion.a
              variants={navItemVariants}
              href="/about"
              onClick={closeMenu}
            >
              About
            </motion.a>

            <motion.div className="nav-actions" variants={navItemVariants}>
              <motion.a
                href="/login"
                className="btn btn-outline"
                onClick={closeMenu}
                {...buttonMotion}
              >
                Log in
              </motion.a>

              <motion.a
                href="/signup"
                className="btn btn-primary"
                onClick={closeMenu}
                {...buttonMotion}
              >
                Get started
              </motion.a>
            </motion.div>
          </nav>
        </div>
      </motion.header>

      <main>
        {/* Hero Section */}
        <section className="hero-section" id="home" ref={heroRef}>
          <div className="hero-video-wrap">
            <motion.video
              style={{
                scale: heroScale,
                opacity: heroOpacity,
              }}
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/ventrix-job-video-poster.jpg"
            >
              {/* Mobile Video */}
              <source
                src="/ventrix-job-video-mobile.mp4"
                type="video/mp4"
                media="(max-width: 767px)"
              />

              {/* Desktop Video */}
              <source src="/ventrix-job-video.mp4" type="video/mp4" />
            </motion.video>

            <div className="hero-overlay"></div>

            {/* Hero Actions */}
            <motion.div
              className="hero-actions"
              variants={heroActionsVariants}
              initial="hidden"
              animate={ready ? "visible" : "hidden"}
            >
              <motion.a
                href="/signup"
                className="btn btn-outline"
                variants={heroButtonVariants}
                {...buttonMotion}
              >
                Create free profile
              </motion.a>
            </motion.div>
          </div>
        </section>
        <section id="features" className="features">
          <div className="container">
            <div className="feature-grid">
              {features.map((feature) => (
                <motion.img
                  key={feature.id}
                  src={feature.image}
                  alt={`VentrixCarros feature ${feature.id}`}
                  className="feature-image"
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </section>
        {/* AI Tools Section */}
        <motion.section
          className="section ai-tools-section"
          id="aiTools"
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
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
              {tools.map((tool) => (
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
                          transition: {
                            duration: 0.25,
                          },
                        }
                  }
                >
                  <div className="ai-tool-top">
                    <motion.div
                      className={`ai-tool-icon ${tool.className}`}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : {
                              rotate: 12,
                              scale: 1.12,
                            }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 15,
                      }}
                    >
                      {tool.icon}
                    </motion.div>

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
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-main">
          <motion.div
            className="container footer-grid"
            variants={footerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
          >
            {/* Brand */}
            <motion.div className="footer-brand" variants={footerItemVariants}>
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
                  VENTRIX
                  <span className="footer-brand-highlight">CARROS</span>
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
            </motion.div>

            {/* Opportunities */}
            <motion.div className="footer-column" variants={footerItemVariants}>
              <h3>Explore</h3>
              <a href="/jobs">Find jobs</a>
              <a href="/saved-jobs">Saved jobs</a>
              <a href="/applications">Applications</a>
              <a href="/profile">My profile</a>
            </motion.div>

            {/* AI Tools */}
            <motion.div className="footer-column" variants={footerItemVariants}>
              <h3>AI career tools</h3>
              <a href="/resume">Resume analyzer</a>
              <a href="/interview">Mock interview</a>
              <a href="/cover-letter">Cover letter</a>
              <a href="/roadmap">Career roadmap</a>
              <a href="/salary">Salary insights</a>
            </motion.div>

            {/* Company */}
            <motion.div className="footer-column" variants={footerItemVariants}>
              <h3>Company</h3>
              <a href="/about">About us</a>
              <a href="/help">Help center</a>
              <a href="/contact">Contact us</a>
              <a href="/privacy">Privacy policy</a>
              <a href="/terms">Terms of service</a>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer Highlight */}
        <motion.div
          className="container footer-highlight"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 40,
            scale: shouldReduceMotion ? 1 : 0.97,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.4,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease,
          }}
        >
          <div className="footer-highlight-content">
            <div className="footer-highlight-icon">✦</div>

            <div>
              <h3>Your next career move starts here.</h3>

              <p>
                Discover opportunities and take the next step with confidence.
              </p>
            </div>
          </div>

          <motion.a
            href="/signup"
            className="footer-cta-link"
            {...buttonMotion}
          >
            Get started <span>→</span>
          </motion.a>
        </motion.div>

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
