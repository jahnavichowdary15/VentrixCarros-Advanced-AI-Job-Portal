import { useEffect, useState } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";

import { usePage } from "../../hooks/usePage.js";
import css from "./Home.css?inline";
import setupPage from "./Home.page.js";

// Navigation links
const NAV = [
  ["Home", "#home"],
  ["Find jobs", "/jobs"],
  ["AI tools", "#aiTools"],
  ["About", "/about"],
];

// Feature images
const FEATURES = ["/j1.jpeg", "/j2.jpeg", "/j3.jpeg", "/j4.jpeg", "/j5.jpeg"];

// Social links
const SOCIALS = [
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    icon: FaFacebookF,
    label: "Facebook",
    href: "https://www.facebook.com/",
  },
];

// Footer columns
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

// Animation configuration
const EASE = [0.22, 1, 0.36, 1];

// Fade-up animation
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
};

// Stagger animation
const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// Play animation once when element enters viewport
const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: {
    once: true,
    amount: 0.2,
  },
};

// Button interaction
const press = {
  whileHover: {
    scale: 1.05,
  },
  whileTap: {
    scale: 0.96,
  },
};

// Container animation
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Image animation
const imageVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: EASE,
    },
  },
};

// Heading animation
const headingVariants = {
  hidden: {
    opacity: 0,
    y: -35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

// Text animation
const textVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: 0.15,
      ease: "easeOut",
    },
  },
};

export default function Home() {
  // Page configuration
  usePage({
    title: "VentrixCarros | Your AI Career Workspace",
    description:
      "VentrixCarros helps job seekers find jobs, improve resumes, prepare for interviews, and grow their careers with AI-powered tools.",
    css,
    bodyClass: "loading",
    setup: setupPage,
  });

  // State
  const [menuOpen, setMenuOpen] = useState(false);

  const [ready, setReady] = useState(
    () =>
      typeof document === "undefined" ||
      !document.body.classList.contains("loading"),
  );

  const [scrolled, setScrolled] = useState(false);

  // Scroll progress
  const { scrollYProgress, scrollY } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
  });

  // Close mobile navigation
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Skip loading screen
  const skipLoader = () => {
    document.getElementById("loaderScreen")?.classList.add("hide");

    document.body.classList.remove("loading");

    setReady(true);
  };

  // Scroll detection
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 12);
  });

  // Listen for page ready event
  useEffect(() => {
    const onReady = () => {
      setReady(true);
    };

    window.addEventListener("ventrix:home-ready", onReady);

    return () => {
      window.removeEventListener("ventrix:home-ready", onReady);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* ================= LOADING SCREEN ================= */}

      <div
        className="loader-screen"
        id="loaderScreen"
        role="status"
        aria-label="Loading VentrixCarros"
      >
        <div className="loader-content">
          {/* Animated logo */}

          <motion.div
            className="loader-logo"
            initial={{
              opacity: 0,
              scale: 0.8,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: EASE,
            }}
          >
            {/* Pulsing glow */}

            <motion.span
              className="loader-glow"
              aria-hidden="true"
              animate={{
                opacity: [0.4, 1, 0.4],
                scale: [0.9, 1.1, 0.9],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating logo */}

            <motion.div
              className="loader-float"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <img src="/logo.png" alt="VentrixCarros" />

              {/* Light sweep */}

              <motion.span
                className="loader-shine"
                aria-hidden="true"
                animate={{
                  backgroundPosition: ["130% 0%", "-30% 0%"],
                }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  repeatDelay: 0.4,
                }}
              />
            </motion.div>
          </motion.div>

          <p>Preparing your career workspace</p>

          {/* Progress bar */}

          <div className="loader-progress">
            <span />
          </div>

          {/* Skip button */}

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

      {/* ================= SCROLL PROGRESS ================= */}

      <motion.div
        className="scroll-progress"
        style={{
          scaleX,
        }}
        aria-hidden="true"
      />

      {/* ================= HEADER ================= */}

      <motion.header
        className={`site-header ${scrolled ? "scrolled" : ""}`}
        initial={{
          y: -80,
          opacity: 0,
        }}
        animate={
          ready
            ? {
                y: 0,
                opacity: 1,
              }
            : {
                y: -80,
                opacity: 0,
              }
        }
        transition={{
          duration: 0.6,
          ease: EASE,
        }}
      >
        <div className="container navbar">
          {/* Logo */}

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

          {/* Mobile menu toggle */}

          <button
            type="button"
            className={`menu-toggle ${menuOpen ? "active" : ""}`}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          {/* Navigation */}

          <nav
            id="main-navigation"
            className={`main-navigation ${menuOpen ? "active" : ""}`}
            aria-label="Main navigation"
          >
            {NAV.map(([label, href]) => (
              <motion.a
                key={label}
                href={href}
                onClick={closeMenu}
                whileHover={{
                  y: -2,
                }}
              >
                {label}
              </motion.a>
            ))}

            {/* Login */}

            <motion.a
              href="/login"
              className="btn btn-outline"
              onClick={closeMenu}
              {...press}
            >
              Log in
            </motion.a>

            {/* Signup */}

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

      {/* ================= MAIN CONTENT ================= */}

      <main>
        {/* Hero section */}

        <section className="hero-section" id="home">
          {/* Background video */}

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

          {/* Hero CTA */}

          <motion.a
            href="/signup"
            className="btn btn-primary hero-cta"
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={
              ready
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {
                    opacity: 0,
                    y: 40,
                  }
            }
            transition={{
              duration: 0.6,
              delay: 0.4,
              ease: EASE,
            }}
            {...press}
          >
            Create free profile →
          </motion.a>
        </section>

        {/* ================= FEATURES SECTION ================= */}

        <section id="features" className="features">
          <div className="container">
            {/* Features heading */}

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.3,
              }}
              className="features-head"
            >
              <motion.h2 variants={headingVariants}>
                Everything you need to <span>get hired</span>
              </motion.h2>

              <motion.p variants={textVariants}>
                Build stronger applications, identify your gaps, and practice
                for the moments that matter with AI-powered career tools.
              </motion.p>
            </motion.div>

            {/* Feature image grid */}

            <motion.div
              className="feature-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.2,
              }}
            >
              {FEATURES.map((feature, index) => (
                <motion.img
                  key={feature}
                  variants={imageVariants}
                  src={feature}
                  alt={`VentrixCarros feature ${index + 1}`}
                  className="feature-image"
                  loading="lazy"
                  whileHover={{
                    y: -10,
                    scale: 1.025,
                    transition: {
                      duration: 0.25,
                      ease: "easeOut",
                    },
                  }}
                />
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="site-footer">
        {/* Footer grid */}

        <motion.div
          className="container footer-grid"
          variants={stagger}
          {...inView}
        >
          {/* Brand information */}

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

            {/* Social links */}

            <div className="footer-socials">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer navigation columns */}

          {COLUMNS.map(([heading, links]) => (
            <motion.div
              className="footer-column"
              key={heading}
              variants={fadeUp}
            >
              <h3>{heading}</h3>

              {links.map(([label, href]) => (
                <motion.a
                  key={href}
                  href={href}
                  whileHover={{
                    x: 5,
                  }}
                >
                  {label}
                </motion.a>
              ))}
            </motion.div>
          ))}
        </motion.div>

        {/* Footer CTA */}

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

        {/* Footer bottom */}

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
