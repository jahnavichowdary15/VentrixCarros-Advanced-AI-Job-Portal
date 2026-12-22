import { usePage } from "../../hooks/usePage.js";
import css from "./Home.css?inline";
import setupPage from "./Home.page.js";
import { useEffect, useState } from "react";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const features = [
  { id: 1, image: "/j1.jpeg" },
  { id: 2, image: "/j2.jpeg" },
  { id: 3, image: "/j3.jpeg" },
  { id: 4, image: "/j4.jpeg" },
  { id: 5, image: "/j5.jpeg" },
];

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

  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia("(max-width: 760px)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const update = () => setIsMobile(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const closeMenu = () => setMenuOpen(false);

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

    return () => window.removeEventListener("ventrix:home-ready", onReady);
  }, []);

  // Header scroll effect.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll progress bar.
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  const d = (value) => (reduce ? 0 : value);
  const dist = (value) => (reduce ? 0 : value);

  /* ---------- Variants ---------- */

  const headerVariants = {
    hidden: { y: dist(-90), opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: d(0.7),
        ease,
        staggerChildren: d(0.07),
        delayChildren: d(0.2),
      },
    },
  };

  const navItemVariants = {
    hidden: { y: dist(-12), opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: d(0.45), ease } },
  };

  const heroVideoVariants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 1.04 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: d(1.2), ease },
    },
  };

  const heroActionsVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: d(0.15), delayChildren: d(0.6) },
    },
  };

  const heroButtonVariants = {
    hidden: { opacity: 0, y: dist(30) },
    visible: { opacity: 1, y: 0, transition: { duration: d(0.7), ease } },
  };

  const sectionVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: d(0.1) } },
  };

  const riseVariants = {
    hidden: { opacity: 0, y: dist(35) },
    visible: { opacity: 1, y: 0, transition: { duration: d(0.7), ease } },
  };

  const footerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: d(0.1) } },
  };

  const footerItemVariants = {
    hidden: { opacity: 0, y: dist(30) },
    visible: { opacity: 1, y: 0, transition: { duration: d(0.6), ease } },
  };

  const buttonMotion = reduce
    ? {}
    : {
        whileHover: { scale: 1.05, y: -2 },
        whileTap: { scale: 0.97 },
        transition: { type: "spring", stiffness: 400, damping: 22 },
      };

  const viewportOnce = { once: true, amount: 0.15 };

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
            <img src="/logo.png" alt="VentrixCarros" />
            <span className="loader-shine" aria-hidden="true"></span>
          </div>

          <p className="loader-text">
            Loading
            <span className="loader-dots" aria-hidden="true">
              <i>.</i>
              <i>.</i>
              <i>.</i>
            </span>
          </p>

          <div className="loader-progress" aria-hidden="true">
            <span></span>
          </div>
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
          <motion.a
            href="#home"
            className="logo"
            aria-label="VentrixCarros home"
            onClick={closeMenu}
            variants={navItemVariants}
            {...(reduce
              ? {}
              : { whileHover: { scale: 1.04 }, whileTap: { scale: 0.97 } })}
          >
            <img
              src="/logo.png"
              alt="VentrixCarros logo"
              className="header-logo-image"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </motion.a>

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

      <main id="home">
        {/* Hero stays fixed while the next section slides over it */}
        <section className="hero-section">
          <div className="hero-video-wrap">
            <motion.video
              className="hero-video"
              variants={heroVideoVariants}
              initial="hidden"
              animate={ready ? "visible" : "hidden"}
              autoPlay
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="auto"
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
            <div className="hero-actions-wrap">
              <motion.div
                className="hero-actions"
                variants={heroActionsVariants}
                initial="hidden"
                animate={ready ? "visible" : "hidden"}
              >
                <motion.a
                  href="/signup"
                  className="btn btn-outline hero-btn"
                  variants={heroButtonVariants}
                  {...buttonMotion}
                >
                  Create free profile
                </motion.a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* AI Tools Section */}
        <motion.section
          className="section ai-tools-section"
          id="aiTools"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {/* Soft floating background shapes */}
          <motion.span
            className="ai-blob ai-blob-one"
            aria-hidden="true"
            animate={reduce ? undefined : { y: [0, -30, 0], x: [0, 20, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            className="ai-blob ai-blob-two"
            aria-hidden="true"
            animate={reduce ? undefined : { y: [0, 30, 0], x: [0, -25, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="container">
            <motion.div className="section-heading" variants={riseVariants}>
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

            {/* Features: cards fan out when scrolled into view */}
            <motion.div
              id="features"
              className="features"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: isMobile ? 0.1 : 0.4 }}
            >
              {features.map((feature, index) => {
                const side = index - (features.length - 1) / 2;
                const lift = {
                  y: -28,
                  rotate: 0,
                  scale: 1.12,
                  zIndex: 10,
                  transition: { type: "spring", stiffness: 260, damping: 20 },
                };

                return (
                  <motion.figure
                    key={feature.id}
                    className="feature-card"
                    variants={{
                      hidden: reduce
                        ? { opacity: 1 }
                        : isMobile
                          ? { opacity: 0, y: 60, rotate: side % 2 ? 6 : -6 }
                          : {
                              opacity: 0,
                              x: `${-side * 98}%`,
                              y: 80,
                              rotate: 0,
                              scale: 0.85,
                            },
                      visible: {
                        opacity: 1,
                        x: 0,
                        y: isMobile ? 0 : side * side * 16,
                        rotate: isMobile ? 0 : side * 5,
                        scale: 1,
                        zIndex: 5 - Math.abs(side),
                        transition: {
                          type: "spring",
                          stiffness: 90,
                          damping: 15,
                          delay: isMobile ? 0 : d(Math.abs(side) * 0.12),
                        },
                      },
                    }}
                    {...(isMobile
                      ? {
                          initial: "hidden",
                          whileInView: "visible",
                          viewport: { once: true, amount: 0.3 },
                        }
                      : reduce
                        ? {}
                        : { whileHover: lift, whileTap: lift })}
                  >
                    <img
                      src={feature.image}
                      alt={`VentrixCarros feature ${feature.id}`}
                      draggable="false"
                    />
                  </motion.figure>
                );
              })}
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
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Brand */}
            <motion.div className="footer-brand" variants={footerItemVariants}>
              <a
                href="#home"
                className="footer-logo"
                aria-label="VentrixCarros home"
              >
                <img
                  src="/logo.png"
                  alt="VentrixCarros logo"
                  className="footer-logo-image"
                />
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

            {/* Explore */}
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
          initial={{ opacity: 0, y: dist(40), scale: reduce ? 1 : 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: d(0.7), ease }}
        >
          <div className="footer-highlight-content">
            <motion.div
              className="footer-highlight-icon"
              animate={reduce ? undefined : { rotate: [0, 12, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              ✦
            </motion.div>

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
