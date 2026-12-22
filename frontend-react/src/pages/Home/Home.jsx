import { useEffect, useState } from "react";
import { motion, MotionConfig, useScroll, useSpring } from "framer-motion";
import { usePage } from "../../hooks/usePage.js";
import css from "./Home.css?inline";
import setupPage from "./Home.page.js";

const NAV = [
  ["Home", "#home"],
  ["Find jobs", "/jobs"],
  ["AI tools", "#aiTools"],
  ["About", "/about"],
];
const FEATURES = ["/j1.jpeg", "/j2.jpeg", "/j3.jpeg", "/j4.jpeg", "/j5.jpeg"];
const SOCIALS = [
  ["in", "LinkedIn", "https://www.linkedin.com/"],
  ["ig", "Instagram", "https://www.instagram.com/"],
  ["f", "Facebook", "https://www.facebook.com/"],
];
const COLUMNS = [
  [
    "Explore",
    [
      ["Find jobs", "/jobs"],
      ["Saved jobs", "/saved-jobs"],
      ["Applications", "/applications"],
      ["My profile", "/profile"],
    ],
  ],
  [
    "AI career tools",
    [
      ["Resume analyzer", "/resume"],
      ["Mock interview", "/interview"],
      ["Cover letter", "/cover-letter"],
      ["Career roadmap", "/roadmap"],
      ["Salary insights", "/salary"],
    ],
  ],
  [
    "Company",
    [
      ["About us", "/about"],
      ["Help center", "/help"],
      ["Contact us", "/contact"],
      ["Privacy policy", "/privacy"],
      ["Terms of service", "/terms"],
    ],
  ],
];

// Animation variants
const EASE = [0.22, 1, 0.36, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
// Cards: the outer box only fades, so the CSS fan rotation keeps working
const cardFade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};
const cardImage = {
  hidden: { scale: 0.85, y: 40 },
  visible: {
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 160, damping: 18 },
  },
};
// Play once when the element scrolls into view
const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.2 },
};
const press = { whileHover: { scale: 1.05 }, whileTap: { scale: 0.96 } };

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
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const closeMenu = () => setMenuOpen(false);

  const skipLoader = () => {
    document.getElementById("loaderScreen")?.classList.add("hide");
    document.body.classList.remove("loading");
    setReady(true);
  };

  useEffect(() => {
    const onReady = () => setReady(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("ventrix:home-ready", onReady);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!document.body.classList.contains("loading")) setReady(true);
    onScroll();
    return () => {
      window.removeEventListener("ventrix:home-ready", onReady);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="loader-screen"
        id="loaderScreen"
        role="status"
        aria-label="Loading VentrixCarros"
      >
        <div className="loader-content">
          <motion.div
            className="loader-logo"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {/* Pulsing glow behind the logo */}
            <motion.span
              className="loader-glow"
              aria-hidden="true"
              animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            {/* Floating logo with a light sweep over it */}
            <motion.div
              className="loader-float"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <img src="/logo.png" alt="VentrixCarros" />
              <motion.span
                className="loader-shine"
                aria-hidden="true"
                animate={{ backgroundPosition: ["130% 0%", "-30% 0%"] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  repeatDelay: 0.4,
                }}
              />
            </motion.div>
          </motion.div>
          <p>Preparing your career workspace</p>
          <div className="loader-progress">
            <span />
          </div>
          <button
            type="button"
            className="skip-loader"
            id="skipLoader"
            onClick={skipLoader}
          >
            Skip
          </button>
        </div>
      </div>

      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <motion.header
        className={`site-header ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="container navbar">
          <motion.a
            href="#home"
            aria-label="VentrixCarros home"
            onClick={closeMenu}
            {...press}
          >
            <img
              src="/logo.png"
              alt="VentrixCarros logo"
              className="header-logo"
            />
          </motion.a>
          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav
            className={`main-navigation ${menuOpen ? "active" : ""}`}
            aria-label="Main navigation"
          >
            {NAV.map(([label, href]) => (
              <motion.a
                key={label}
                href={href}
                onClick={closeMenu}
                whileHover={{ y: -2 }}
              >
                {label}
              </motion.a>
            ))}
            <motion.a
              href="/login"
              className="btn btn-outline"
              onClick={closeMenu}
              {...press}
            >
              Log in
            </motion.a>
            <motion.a
              href="/signup"
              className="btn btn-primary"
              onClick={closeMenu}
              {...press}
            >
              Get started
            </motion.a>
          </nav>
        </div>
      </motion.header>

      <main>
        <section className="hero-section" id="home">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/ventrix-job-video-poster.jpg"
          >
            <source
              src="/ventrix-job-video-mobile.mp4"
              type="video/mp4"
              media="(max-width: 767px)"
            />
            <source src="/ventrix-job-video.mp4" type="video/mp4" />
          </video>
          <motion.a
            href="/signup"
            className="btn btn-primary hero-cta"
            initial={{ opacity: 0, y: 40 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
            {...press}
          >
            Create free profile →
          </motion.a>
        </section>

        <section className="ai-tools-section" id="aiTools">
          <div className="container">
            <motion.div
              className="section-heading"
              variants={stagger}
              {...inView}
            >
              <motion.p className="eyebrow" variants={fadeUp}>
                Prepare with intelligence
              </motion.p>
              <motion.h2 variants={fadeUp}>
                Everything you need to <span>get hired</span>
              </motion.h2>
              <motion.p variants={fadeUp}>
                Build stronger applications, identify your gaps, and practice
                for the moments that matter with AI-powered career tools.
              </motion.p>
            </motion.div>
            <motion.div
              className="features"
              id="features"
              variants={stagger}
              {...inView}
            >
              {FEATURES.map((src, index) => (
                <motion.div
                  className="feature-card"
                  key={src}
                  variants={cardFade}
                >
                  <motion.img
                    src={src}
                    alt={`VentrixCarros feature ${index + 1}`}
                    variants={cardImage}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <motion.div
          className="container footer-grid"
          variants={stagger}
          {...inView}
        >
          <motion.div variants={fadeUp}>
            <img
              src="/logo.png"
              alt="VentrixCarros logo"
              className="footer-logo"
            />
            <p>
              Helping job seekers discover opportunities, prepare with
              confidence, and build better careers with intelligent career
              tools.
            </p>
            <div className="footer-socials">
              {SOCIALS.map(([text, label, href]) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -4 }}
                >
                  {text}
                </motion.a>
              ))}
            </div>
          </motion.div>
          {COLUMNS.map(([heading, links]) => (
            <motion.div
              className="footer-column"
              key={heading}
              variants={fadeUp}
            >
              <h3>{heading}</h3>
              {links.map(([label, href]) => (
                <motion.a key={href} href={href} whileHover={{ x: 5 }}>
                  {label}
                </motion.a>
              ))}
            </motion.div>
          ))}
        </motion.div>

        <div className="container">
          <motion.div
            className="footer-highlight"
            variants={fadeUp}
            {...inView}
          >
            <div>
              <h3>Your next career move starts here.</h3>
              <p>
                Discover opportunities and take the next step with confidence.
              </p>
            </div>
            <motion.a href="/signup" className="btn btn-outline" {...press}>
              Get started →
            </motion.a>
          </motion.div>
        </div>

        <div className="container footer-bottom">
          <p>
            © {new Date().getFullYear()} VentrixCarros. All rights reserved.
          </p>
          <p>Built for your next career move ✦</p>
        </div>
      </footer>
    </MotionConfig>
  );
}
