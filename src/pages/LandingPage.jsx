import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Compass,
  Target,
  TrendingUp,
  BriefcaseBusiness,
  GraduationCap,
  BarChart3,
  Route,
  Lightbulb,
} from "lucide-react";

import logo from "../assets/figrit_logo.webp";
import footerLogo from "../assets/logo.jpeg";
import introVideo from "../assets/figrit-intro.mp4";
import image1 from "../assets/1.png";
import image2 from "../assets/2.png";
import image3 from "../assets/3.png";
import image4 from "../assets/4.png";
import image5 from "../assets/5.png";
import image6 from "../assets/6.png";
import image7 from "../assets/7.png";
import image8 from "../assets/8.png";
import image9 from "../assets/9.png";
import benefitsImg from "../assets/benefits.png";
import bullseye from "../assets/bullseye.png";
import chapter from "../assets/chapter.webp";
import standfor from "../assets/standfor.webp";
import vision from "../assets/visions.png";
import decode from "../assets/decode.png";
import left from "../assets/left.png";
import right from "../assets/right.png";
import align from "../assets/align.png";
import background from "../assets/background.png";

const bookingLink = "https://app.figrit.in/";
const REALITY_BASE = 100;
const REALITY_STEP = 14;
const gallery = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
];
const sectionIds = [
  "about",
  "why",
  "journey",
  "features",
  "students",
  "faq",
  "pricing",
];

const navLinks = [
  ["About", "#about"],
  ["Why FIGRIT", "#why"],
  ["How It Works", "#journey"],
  ["Features", "#features"],
  ["Pricing", "#pricing"],
  ["For Students", "#students"],
  ["FAQs", "#faq"],
];

// ============================================================
// ANIMATION UTILITIES
// ============================================================

// Animated text: words reveal one after another.
function Words({ text, className = "" }) {
  return (
    <p data-words className={`fg-words ${className}`}>
      {text.split(" ").map((word, index) => (
        <span key={index} style={{ transitionDelay: `${index * 45}ms` }}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}

/* ------------------------------------------------------------------ DATA */
const reality = [
  {
    text: "A degree is a starting point, not the finish line.",
    subtitle:
      "Your learning matters most when you can turn it into useful, real-world capability.",
    motion: "clip",
  },
  {
    text: "Having skills and knowing how to apply them are two different things.",
    subtitle:
      "Confidence grows when you understand how your strengths create value beyond the classroom.",
    motion: "left",
  },
  {
    text: "Understanding what employers expect can make a difference.",
    subtitle:
      "Clarity about real opportunities helps you prepare for the roles you actually want.",
    motion: "right",
  },
  {
    text: "Knowing where to improve helps you prepare with purpose.",
    subtitle:
      "The right direction turns uncertainty into practical progress and better decisions.",
    motion: "blur",
  },
];

const realityTones = [
  {
    card: "bg-[#f7f7f7] text-black border border-neutral-200",
    label: "text-neutral-500",
  },
  {
    card: "bg-black text-white",
    label: "text-neutral-300",
  },
  {
    card: "bg-[#e3131b] text-white",
    label: "text-white/85",
  },
  {
    card: "bg-white text-black border border-neutral-200",
    label: "text-neutral-500",
  },
];

const pillars = [
  {
    icon: Compass,
    title: "Discover Your Strengths",
    text: "Understand your existing abilities and identify where your strengths lie.",
    tone: "red",
    motion: "left",
  },
  {
    icon: BarChart3,
    title: "Assess Your Readiness",
    text: "Get insights into how your current skills align with the requirements of your chosen role.",
    tone: "light",
    motion: "right",
  },
  {
    icon: Target,
    title: "Identify Your Gaps",
    text: "Understand which areas need attention and what you can work on to improve.",
    tone: "dark",
    motion: "left",
  },
  {
    icon: TrendingUp,
    title: "Upgrade Your Potential",
    text: "Get a personalised direction to help you build relevant skills and move towards your career goals.",
    tone: "light",
    motion: "right",
  },
];

const tones = {
  red: {
    card: "bg-[#e3131b] text-white hover:shadow-[0_24px_60px_rgba(227,19,27,.35)]",
    icon: "bg-black/20",
    pill: "border-white/40",
    text: "text-white/90",
    line: "bg-white/30",
  },
  light: {
    card: "border border-neutral-200 bg-white text-black hover:border-[#e3131b]/50 hover:shadow-[0_24px_60px_rgba(0,0,0,.10)]",
    icon: "bg-[#fff0f0] text-[#e3131b]",
    pill: "border-neutral-300 text-neutral-600",
    text: "text-[#424249]",
    line: "bg-neutral-200",
  },
  dark: {
    card: "bg-black text-white hover:shadow-[0_24px_60px_rgba(0,0,0,.30)]",
    icon: "bg-white/10 text-[#ff777c]",
    pill: "border-white/25 text-white/70",
    text: "text-neutral-300",
    line: "bg-white/15",
  },
};

const journey = [
  {
    title: "Discover",
    subtitle: "Start with yourself.",
    detail:
      "Start by understanding your strengths, abilities and current skill set.",
    image: bullseye,
    motion: "left",
  },
  {
    title: "Assess",
    subtitle: "Know where you stand.",
    detail:
      "Evaluate your readiness against the expectations of your chosen career path.",
    image: standfor,
    motion: "tiltL",
  },
  {
    title: "Align",
    subtitle: "Connect your abilities with real opportunities.",
    detail:
      "Compare your abilities with real-world job requirements and identify where you stand.",
    image: align,
    motion: "skew",
  },
  {
    title: "Upgrade",
    subtitle: "Turn insights into action.",
    detail:
      "Understand your improvement areas and work towards becoming a stronger candidate.",
    image: decode,
    motion: "drop",
  },
];

const features = [
  {
    icon: BarChart3,
    title: "Career Readiness Score",
    heading: "Know Where You Stand.",
    text: "Get a readiness score that helps you understand how your current skills compare with the requirements of your chosen role.",
    tone: "red",
    motion: "tiltL",
  },
  {
    icon: BriefcaseBusiness,
    title: "Real Job Data",
    heading: "Understand What Employers Actually Expect.",
    text: "Explore skill requirements drawn from real job postings to better understand what companies look for in potential candidates.",
    tone: "light",
    motion: "skew",
  },
  {
    icon: Target,
    title: "Skill Gap Analysis",
    heading: "Identify What's Missing.",
    text: "Understand the difference between your current skill set and the skills expected for your chosen role.",
    tone: "dark",
    motion: "zoom",
  },
  {
    icon: Route,
    title: "Personalised Roadmap",
    heading: "Know What to Work On Next.",
    text: "Get guidance on the areas you can improve to move closer to your career goals.",
    tone: "light",
    motion: "drop",
  },
  {
    icon: Compass,
    title: "Career Alignment",
    heading: "Find a Direction That Matches You.",
    text: "Explore how your current capabilities align with the career opportunities you're interested in.",
    tone: "red",
    motion: "clip",
  },
];

const benefits = [
  { text: "Understand your current skill level.", motion: "left" },
  { text: "Get a career readiness score.", motion: "blur" },
  { text: "Compare your skills with real job requirements.", motion: "right" },
  { text: "Identify missing or underdeveloped skills.", motion: "rise" },
  { text: "Access personalised guidance on areas to improve.", motion: "skew" },
  {
    text: "Explore opportunities that align with your abilities.",
    motion: "clip",
  },
];

const audiences = [
  {
    icon: GraduationCap,
    title: "College Students",
    text: "Discover your strengths while you're still studying. Start preparing for the opportunities ahead.",
    motion: "drop",
  },
  {
    icon: BriefcaseBusiness,
    title: "Final-Year Students",
    text: "Move beyond classroom learning and understand what employers expect from your chosen career path.",
    motion: "flip",
  },
  {
    icon: Lightbulb,
    title: "Fresh Graduates",
    text: "Understand where you stand, identify improvement areas and take informed steps towards your first opportunity.",
    motion: "spin",
  },
  {
    icon: TrendingUp,
    title: "Early-Career Individuals",
    text: "Evaluate your current capabilities and explore ways to strengthen your professional direction.",
    motion: "zoom",
  },
];

const galleryMotion = [
  "rise",
  "flip",
  "zoom",
  "tiltL",
  "drop",
  "spin",
  "tiltR",
  "skew",
  "fan",
];

const faqs = [
  [
    "What is FIGRIT?",
    "FIGRIT is a career discovery and readiness platform that helps students and fresh graduates understand their skills, assess their readiness, identify skill gaps and explore opportunities aligned with their abilities.",
  ],
  [
    "Who can use FIGRIT?",
    "FIGRIT is designed for college students, final-year students, fresh graduates and individuals beginning their professional journey.",
  ],
  [
    "What is a Career Readiness Score?",
    "It is an indication of how your current skills compare with the requirements of your selected career role.",
  ],
  [
    "How does FIGRIT identify my skill gaps?",
    "FIGRIT compares your current skill profile with the skills required for your chosen role and highlights areas where improvement may be needed.",
  ],
  [
    "Does FIGRIT use real job requirements?",
    "FIGRIT uses information from real job postings to help you understand the skills and requirements associated with different roles.",
  ],
  [
    "Do I need work experience to use FIGRIT?",
    "FIGRIT is designed to support students and fresh graduates as well as individuals beginning their careers. Your existing abilities can help establish a starting point for your career-readiness journey.",
  ],
  [
    "Does FIGRIT guarantee a job?",
    "FIGRIT is designed to provide insights into your career readiness and help you identify areas for improvement. It does not guarantee employment or job placement.",
  ],
  [
    "How can I use FIGRIT?",
    "Register through the website to express your interest and receive information about accessing FIGRIT.",
  ],
  [
    "Is FIGRIT free to use?",
    "Please check the latest access and pricing details on the official FIGRIT platform.",
  ],
];

/* ------------------------------------------------------------- COMPONENT */
export default function Landingpage() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  const [lightbox, setLightbox] = useState(null);

  const rootRef = useRef(null);
  const barRef = useRef(null);

  // ============================================================
  // SCROLL REVEAL ANIMATIONS (progressive enhancement)
  // ============================================================

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const motionElements = Array.from(root.querySelectorAll("[data-motion]"));
    const wordElements = Array.from(root.querySelectorAll("[data-words]"));

    if (!("IntersectionObserver" in window)) {
      motionElements.forEach((element) => element.classList.add("is-visible"));
      wordElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    // Stagger adjacent animated elements.
    motionElements.forEach((element) => {
      const parent = element.parentElement;
      if (!parent) return;

      const siblings = Array.from(parent.children).filter((child) =>
        child.hasAttribute("data-motion"),
      );
      const index = siblings.indexOf(element);

      element.style.setProperty(
        "--fg-delay",
        `${Math.min(Math.max(index, 0) * 110, 440)}ms`,
      );
    });

    // Enable the hidden-before-reveal CSS only after JS is ready.
    root.classList.add("fg-motion-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    const wordsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "0px 0px -5% 0px",
      },
    );

    motionElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      // Reveal anything already visible on the initial page load.
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        element.classList.add("is-visible");
      } else {
        revealObserver.observe(element);
      }
    });

    wordElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        element.classList.add("is-visible");
      } else {
        wordsObserver.observe(element);
      }
    });

    return () => {
      revealObserver.disconnect();
      wordsObserver.disconnect();
      root.classList.remove("fg-motion-ready");
    };
  }, []);

  // ============================================================
  // HEADER + SCROLL PROGRESS
  // ============================================================

  useEffect(() => {
    let rafId = null;

    const updateScroll = () => {
      if (rafId) return;

      rafId = requestAnimationFrame(() => {
        rafId = null;

        const scrollY = window.scrollY;

        // Header background
        setScrolled((previous) => {
          const next = scrollY > 50;
          return previous === next ? previous : next;
        });

        // Scroll progress
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;

        const progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;

        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${progress})`;
        }

        // Active navigation
        let currentSection = "";

        sectionIds.forEach((id) => {
          const section = document.getElementById(id);

          if (
            section &&
            section.getBoundingClientRect().top <= window.innerHeight * 0.35
          ) {
            currentSection = id;
          }
        });

        setActive((previous) =>
          previous === currentSection ? previous : currentSection,
        );
      });
    };

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateScroll);

    updateScroll();

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);

      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    const t = setInterval(
      () => setActiveStep((s) => (s + 1) % journey.length),
      5200,
    );
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (lightbox === null) return;
      if (e.key === "ArrowRight") setLightbox((c) => (c + 1) % gallery.length);
      if (e.key === "ArrowLeft")
        setLightbox((c) => (c + gallery.length - 1) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  // Type scale: 16px for small text, 18px for lead/body paragraphs
  const wrap = "mx-auto w-[calc(100%-36px)] max-w-[1160px]";
  const hd =
    "font-['Manrope',sans-serif] font-extrabold tracking-[-.04em] leading-[1.08]";
  const eyebrow =
    "inline-flex items-center gap-2.5 text-[16px] font-extrabold uppercase tracking-[.1em] text-[#e3131b] before:content-[''] before:h-[8px] before:w-[8px] before:rounded-full before:bg-[#e3131b] before:shadow-[0_0_0_5px_rgba(227,19,27,.10)]";
  const lead = "text-[18px] font-medium leading-[1.75] text-[#29292d]";
  const body = "text-[16px] font-medium leading-[1.75] text-[#424249]";
  const h2 = `${hd} text-[clamp(34px,5vw,58px)] text-black`;
  const btnPrimary =
    "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#e3131b] px-8 py-3.5 text-[16px] font-bold text-white shadow-[0_10px_25px_rgba(227,19,27,.20)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#b80d15] hover:shadow-[0_16px_32px_rgba(227,19,27,.28)]";
  const btnGhost =
    "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-black px-8 py-3 text-[16px] font-bold text-black transition-all duration-300 hover:border-[#e3131b] hover:text-[#e3131b]";
  const load = (ms) => ({ animationDelay: `${ms}ms` });

  return (
    <div
      ref={rootRef}
      className="min-h-screen overflow-x-clip bg-white font-['DM_Sans',sans-serif] text-[16px] text-[#080808] selection:bg-[#e3131b] selection:text-white"
    >
      <style>{`
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap');

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
  }

  * {
    box-sizing: border-box;
  }

  /* =====================================
     SCROLL REVEAL ANIMATIONS
     Content remains visible unless JS has
     successfully enabled the observer.
  ===================================== */

  [data-motion] {
    --fg-delay: 0ms;
  }

  .fg-motion-ready [data-motion]:not(.is-visible) {
    opacity: 0;
    transform: translate3d(0, 42px, 0);
    filter: blur(4px);
    transition:
      opacity 760ms cubic-bezier(.22, 1, .36, 1),
      transform 900ms cubic-bezier(.22, 1, .36, 1),
      filter 760ms cubic-bezier(.22, 1, .36, 1);
    transition-delay: var(--fg-delay);
    will-change: opacity, transform, filter;
  }

  .fg-motion-ready [data-motion="rise"]:not(.is-visible) {
    transform: translate3d(0, 58px, 0) scale(.97);
  }

.fg-motion-ready [data-motion="left"]:not(.is-visible) {
    transform: translate3d(-120px, 0, 0);
}

  .fg-motion-ready [data-motion="right"]:not(.is-visible) {
    transform: translate3d(120px, 0, 0);
  }

  /* Feature cards intentionally enter from alternating sides. Keep these
     rules scoped to the cards so other reveal animations cannot override them. */
  .fg-motion-ready [data-feature-card][data-motion="left"]:not(.is-visible) {
    transform: translate3d(-96px, 0, 0);
    will-change: opacity, transform;
  }

  .fg-motion-ready [data-feature-card][data-motion="right"]:not(.is-visible) {
    transform: translate3d(96px, 0, 0);
    will-change: opacity, transform;
  }

  .fg-motion-ready [data-feature-card].is-visible {
    transform: translate3d(0, 0, 0);
  }

  .fg-motion-ready [data-motion="zoom"]:not(.is-visible) {
    transform: scale(.88);
  }

  .fg-motion-ready [data-motion="flip"]:not(.is-visible) {
    transform: perspective(1000px) rotateX(22deg) translateY(36px);
  }

  .fg-motion-ready [data-motion="tiltL"]:not(.is-visible) {
    transform: perspective(1000px) rotateY(14deg) translateX(-34px);
  }

  .fg-motion-ready [data-motion="tiltR"]:not(.is-visible) {
    transform: perspective(1000px) rotateY(-14deg) translateX(34px);
  }

  .fg-motion-ready [data-motion="spin"]:not(.is-visible) {
    transform: rotate(-7deg) scale(.92);
  }

  .fg-motion-ready [data-motion="skew"]:not(.is-visible) {
    transform: skewY(4deg) translateY(38px);
  }

  .fg-motion-ready [data-motion="drop"]:not(.is-visible) {
    transform: translate3d(0, -48px, 0);
  }

  .fg-motion-ready [data-motion="blur"]:not(.is-visible) {
    filter: blur(12px);
    transform: translate3d(0, 24px, 0);
  }

  .fg-motion-ready [data-motion="clip"]:not(.is-visible) {
    clip-path: inset(18% 0 0 0 round 18px);
    transform: translate3d(0, 24px, 0);
  }

  .fg-motion-ready [data-motion="fan"]:not(.is-visible) {
    transform: rotate(8deg) translateY(38px);
    transform-origin: center bottom;
  }

  .fg-motion-ready [data-motion].is-visible {
    opacity: 1;
    transform: none;
    filter: none;
    clip-path: none;
    transition:
      opacity 760ms cubic-bezier(.22, 1, .36, 1),
      transform 900ms cubic-bezier(.22, 1, .36, 1),
      filter 760ms cubic-bezier(.22, 1, .36, 1),
      clip-path 760ms cubic-bezier(.22, 1, .36, 1);
    transition-delay: var(--fg-delay);
  }

  /* Word-by-word reveal */
  .fg-words span {
    display: inline-block;
  }

  .fg-words span:not(:last-child) {
    margin-right: .28em;
  }

  .fg-motion-ready .fg-words:not(.is-visible) span {
    opacity: .12;
    transform: translateY(9px);
  }

  .fg-words.is-visible span {
    opacity: 1;
    transform: translateY(0);
    transition: opacity 600ms ease, transform 600ms ease;
  }

  /* =====================================
     HERO ENTRANCE
  ===================================== */

  @keyframes fg-load {
    from {
      opacity: 0;
      transform: translateY(35px);
      filter: blur(10px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
      filter: blur(0);
    }
  }

  .fg-load {
    animation: fg-load 1s cubic-bezier(.22, 1, .36, 1) both;
  }

  /* =====================================
     FLOATING ELEMENTS
  ===================================== */

  @keyframes fg-float-a {
    0%, 100% {
      transform: translateY(0) rotate(-3deg);
    }

    50% {
      transform: translateY(-22px) rotate(1deg);
    }
  }

  @keyframes fg-float-b {
    0%, 100% {
      transform: translateY(0) rotate(3deg);
    }

    50% {
      transform: translateY(20px) rotate(-1deg);
    }
  }

  @keyframes fg-float-c {
    0%, 100% {
      transform: translateY(0);
    }

    50% {
      transform: translateY(-14px);
    }
  }

  .fg-float-a {
    animation: fg-float-a 8s ease-in-out infinite;
  }

  .fg-float-b {
    animation: fg-float-b 10s ease-in-out infinite;
  }

  .fg-float-c {
    animation: fg-float-c 6s ease-in-out infinite;
  }

  /* =====================================
     HERO GLOW
  ===================================== */

  @keyframes fg-glow {
    0%, 100% {
      opacity: .45;
      transform: translateX(-50%) scale(1);
    }

    50% {
      opacity: .85;
      transform: translateX(-50%) scale(1.12);
    }
  }

  .fg-glow {
    animation: fg-glow 7s ease-in-out infinite;
  }

  /* =====================================
     MARQUEE
  ===================================== */

  @keyframes fg-marquee-left {
    from {
      transform: translateX(0);
    }

    to {
      transform: translateX(-50%);
    }
  }

  @keyframes fg-marquee-right {
    from {
      transform: translateX(-50%);
    }

    to {
      transform: translateX(0);
    }
  }

  [data-marquee="1"] {
    animation: fg-marquee-left 35s linear infinite;
    will-change: transform;
  }

  [data-marquee="-1"] {
    animation: fg-marquee-right 35s linear infinite;
    will-change: transform;
  }

  [data-marquee]:hover {
    animation-play-state: paused;
  }

  /* =====================================
     JOURNEY SLIDER
  ===================================== */

  @keyframes fg-slide {
    from {
      opacity: 0;
      transform: scale(1.04);
    }

    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .fg-slide {
    animation: fg-slide 700ms cubic-bezier(.22, 1, .36, 1) both;
  }

  /* =====================================
     SCROLL INDICATOR
  ===================================== */

  .fg-bounce {
    animation: fg-float-c 2s ease-in-out infinite;
  }

  /* =====================================
     HOVER EFFECTS
  ===================================== */

  .fg-card {
    transition:
      transform 450ms cubic-bezier(.22, 1, .36, 1),
      box-shadow 450ms ease,
      border-color 450ms ease;
  }

  .fg-card:hover {
    transform: translateY(-9px);
  }

  /* =====================================
     ACCESSIBILITY
  ===================================== */

`}</style>

      {/* Scroll progress bar */}
      <div
        ref={barRef}
        className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-gradient-to-r from-[#e3131b] to-[#ff777c]"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      {/* Navigation */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 border-b border-neutral-100 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 py-2 shadow-sm backdrop-blur-xl"
            : "bg-white/90 py-4 backdrop-blur-xl"
        }`}
      >
        <div className={`${wrap} flex items-center justify-between gap-4`}>
          <a href="#home" aria-label="FIGRIT home" className="shrink-0">
            <img
              src={logo}
              alt="FIGRIT"
              className="h-[50px] w-[130px] object-contain object-left"
            />
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className={`text-[16px] font-bold transition-colors duration-300 hover:text-[#e3131b] ${active === href.slice(1) ? "text-[#e3131b]" : "text-[#25252a]"}`}
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={bookingLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#e3131b] px-3 py-2.5 text-[14px] font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b80d15] sm:px-5 sm:py-3 sm:text-[16px]"
            >
              Get Early Access
              <ArrowUpRight size={17} className="hidden sm:block" />
            </a>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className="grid h-11 w-11 place-items-center rounded-full border border-neutral-300 bg-white lg:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mt-3 flex flex-col gap-5 border-t border-neutral-200 bg-white px-6 py-6 lg:hidden">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-[18px] font-bold hover:text-[#e3131b]"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>

      <main id="home">
        {/* ============ HERO ============ */}
        <section className="relative isolate flex min-h-screen flex-col justify-between overflow-hidden bg-[#fff8f8] pt-28 pb-8 sm:pt-32">
          {/* DESKTOP BACKGROUND IMAGE */}
          <div
            className="absolute inset-0 -z-20 hidden bg-cover bg-center md:block"
            style={{
              backgroundImage: `url(${background})`,
              backgroundPosition: "center center",
            }}
          />

          {/* DESKTOP OVERLAY */}
          <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-white via-white/95 to-white/10 md:block" />

          {/* MOBILE BACKGROUND IMAGE */}
          <div className="absolute inset-x-0 bottom-0 -z-20 h-[52svh] md:hidden">
            <img
              src={background}
              alt=""
              className="h-full w-full object-contain object-bottom"
            />
          </div>

          {/* MOBILE BACKGROUND FADE */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#fff8f8] via-[#fff8f8]/95 via-[52%] to-[#fff0f0]/10 md:hidden" />

          {/* SOFT RED GLOW */}
          <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#e3131b]/[0.06] blur-[100px]" />

          {/* HERO CONTENT */}
          <div
            className={`${wrap} relative z-10 grid items-center gap-10 md:grid-cols-[1.08fr_.92fr]`}
          >
            {/* LEFT CONTENT */}
            <div className="max-w-[680px]">
              <span className={eyebrow}>
                Understand yourself. Own your direction.
              </span>

              <h1
                style={load(150)}
                className={`${hd} mt-7 text-[clamp(36px,5.2vw,68px)] leading-[1.08] text-black`}
              >
                Your Future Needs More Than a Degree
                <span className="mt-3 block w-fit bg-[#e3131b] px-3 py-1 text-white">
                  It Needs Direction
                </span>
              </h1>

              <p style={load(300)} className={`mt-7 max-w-[610px] ${lead}`}>
                You have potential. But do you know where your strengths stand,
                what you need to improve and which opportunities are right for
                you?
              </p>

              <p style={load(400)} className={`mt-4 max-w-[590px] ${body}`}>
                FIGRIT helps you understand your skills, identify gaps and
                discover opportunities that align with your abilities.
              </p>

              {/* CTA BUTTONS */}
              <div
                style={load(550)}
                className="mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <a
                  href={bookingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnPrimary}
                >
                  FIGURE IT <ArrowUpRight size={18} />
                </a>

                <a
                  href={bookingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnGhost}
                >
                  Get Early Access
                </a>
              </div>
            </div>

            {/* DESKTOP IMAGE SPACE */}
            <div className="hidden min-h-[450px] md:block" />
          </div>

          {/* BENEFITS */}
          <div
            style={load(700)}
            className="fg-load mt-16 flex flex-wrap items-center justify-start gap-x-7 gap-y-5 border-t border-[#e3131b]/15 pt-7 md:justify-center"
          >
            <div className="text-center">
              <Target className="mx-auto mb-2 text-[#e3131b]" size={26} />
              <p className="text-xs font-bold leading-snug text-neutral-900 sm:text-sm">
                Know Your Strengths
              </p>
            </div>

            <div className="border-x border-neutral-200 px-2 text-center">
              <TrendingUp className="mx-auto mb-2 text-[#e3131b]" size={26} />
              <p className="text-xs font-bold leading-snug text-neutral-900 sm:text-sm">
                Identify Your Gaps
              </p>
            </div>

            <div className="text-center">
              <Compass className="mx-auto mb-2 text-[#e3131b]" size={26} />
              <p className="text-xs font-bold leading-snug text-neutral-900 sm:text-sm">
                Find the Right Opportunities
              </p>
            </div>
          </div>
        </section>

        {/* ============ SCROLL-DRIVEN MARQUEES ============ */}
        <div className="overflow-hidden" aria-hidden="true">
          <div className="overflow-hidden bg-black py-5 text-white">
            <div data-marquee="1" className="flex w-max">
              {Array.from({ length: 6 }).map((_, c) => (
                <div key={c} className="flex shrink-0 items-center gap-8 pr-8">
                  {[
                    "Understand Your Skills",
                    "Discover Your Direction",
                    "Own Your Next Move",
                  ].map((t) => (
                    <React.Fragment key={t}>
                      <span className="whitespace-nowrap font-['Manrope',sans-serif] text-[18px] font-extrabold uppercase tracking-[.1em]">
                        {t}
                      </span>
                      <span className="text-xl text-[#e3131b]">✳</span>
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden bg-[#e3131b] py-4 text-white">
            <div data-marquee="-1" className="flex w-max">
              {Array.from({ length: 6 }).map((_, c) => (
                <div key={c} className="flex shrink-0 items-center gap-8 pr-8">
                  {["Discover", "Assess", "Align", "Upgrade"].map((t) => (
                    <React.Fragment key={t}>
                      <span className="whitespace-nowrap font-['Manrope',sans-serif] text-[18px] font-extrabold uppercase tracking-[.1em]">
                        {t}
                      </span>
                      <span className="text-xl text-black">✳</span>
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============ INTRODUCTION ============ */}
        <section id="about" className="relative scroll-mt-20 py-24 sm:py-32">
          <div className={wrap}>
            <div className="mx-auto max-w-4xl text-center">
              <div data-motion="blur">
                <span className={eyebrow}>A clearer picture starts here</span>
                <h2 className={`${h2} mt-6 text-[clamp(34px,5.4vw,64px)]`}>
                  Your Next Move Starts With{" "}
                  <span className="text-[#e3131b]">Knowing Yourself.</span>
                </h2>
              </div>
              <Words
                className="mx-auto mt-9 max-w-[760px] font-['Manrope',sans-serif] text-[clamp(22px,3vw,32px)] font-bold leading-[1.4] tracking-tight text-black"
                text="Choosing a career is one thing. Knowing whether you're prepared for it is another."
              />
              <p
                data-motion="rise"
                className={`${body} mx-auto mt-6 max-w-[660px]`}
              >
                Your degree is only one part of your story. Your strengths,
                abilities and the skills you develop along the way matter too.
                FIGRIT helps you connect these pieces, giving you a clearer
                understanding of where you stand and where you can go next.
              </p>
            </div>

            <div className="mt-20 grid items-center gap-10 md:grid-cols-2">
              <div data-motion="clip" className="relative">
                <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-[#e3131b]/30" />
                <div className="relative overflow-hidden rounded-[28px] bg-[#f7f7f7] p-4 sm:p-6">
                  <img
                    src={vision}
                    alt="A student exploring different career paths and possibilities"
                    className="w-full rounded-[20px] object-contain"
                  />
                </div>
              </div>
              <div className="grid gap-5">
                <div data-motion="tiltL">
                  <div className="rounded-3xl border border-neutral-200 bg-[#f7f7f7] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,.08)]">
                    <p className={`${hd} text-[26px]`}>Our Mission</p>
                    <p className={`${body} mt-3`}>
                      To help students and young professionals understand their
                      potential, identify opportunities for improvement and take
                      confident steps towards their career goals.
                    </p>
                  </div>
                </div>
                <div data-motion="tiltR">
                  <div className="rounded-3xl bg-black p-8 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,.25)]">
                    <p className={`${hd} text-[26px]`}>Our Vision</p>
                    <p className="mt-3 text-[16px] font-medium leading-[1.75] text-neutral-300">
                      A future where individuals have greater clarity about
                      their abilities and the opportunities they can pursue.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ REALITY CHECK — STICKY STACKING ============ */}

        <section
          id="why"
          className="relative scroll-mt-20 bg-[#f7f7f7] py-24 sm:py-32"
        >
          <div className={wrap}>
            {/* Section Heading */}
            <div data-motion="blur" className="mb-14 max-w-3xl">
              <span className={eyebrow}>The reality check</span>

              <h2 className={`${h2} mt-5`}>
                The World Is Changing.{" "}
                <span className="text-[#e3131b]">Are You Keeping Up?</span>
              </h2>

              <p className={`${lead} mt-6`}>
                The way companies hire is evolving. Expectations are changing,
                new roles are emerging and the skills employers look for
                continue to grow.
              </p>
            </div>

            {/* Sticky Stacking Cards */}
            <div className="flex flex-col gap-8 pb-4 md:gap-10">
              {reality.map((r, i) => {
                const t = realityTones[i];

                return (
                  <div
                    key={r.text}
                    className="sticky"
                    style={{
                      top: REALITY_BASE + i * REALITY_STEP,
                    }}
                  >
                    <article
                      className={`
                relative flex min-h-[260px]
                origin-top flex-col justify-between
                overflow-hidden rounded-[28px]
                p-7 shadow-2xl will-change-transform
                sm:min-h-[300px] sm:p-10
                md:min-h-[340px] md:p-12
                ${t.card}
              `}
                    >
                      {/* Top row */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span className={`text-base font-bold ${t.label}`}>
                          THE REALITY CHECK
                        </span>
                      </div>

                      {/* Main statement */}
                      <div className="relative z-10 mt-10 max-w-4xl">
                        <h3
                          className={`
                    font-['Manrope',sans-serif]
                    text-[clamp(28px,4.5vw,48px)]
                    font-extrabold
                    leading-[1.12]
                    tracking-[-.04em]
                  `}
                        >
                          {r.text}
                        </h3>

                        <p
                          className={`mt-5 max-w-2xl text-[17px] font-medium leading-relaxed sm:text-[19px] ${t.label}`}
                        >
                          {r.subtitle}
                        </p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            {/* Closing Statement */}
            <div data-motion="zoom" className="mt-16">
              <p
                className={`
          ${hd}
          rounded-3xl bg-[#e3131b]
          px-6 py-10 text-center
          text-[clamp(24px,3.4vw,38px)]
          leading-snug text-white sm:px-12
        `}
              >
                Don't just prepare for the future.{" "}
                <span className="text-black">
                  Understand what it takes to be ready for it.
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* ============ WHAT FIGRIT DOES — parallax columns + unique card motion ============ */}
        <section className="relative overflow-hidden pb-24 pt-12 sm:pb-36 sm:pt-20">
          <div
            className="pointer-events-none absolute -inset-[10%] opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle,#d4d4d8 1px,transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className={`${wrap} relative z-10`}>
            <div
              data-motion="blur"
              className="mx-auto mb-16 max-w-3xl text-center"
            >
              <span className={eyebrow}>What FIGRIT does</span>
              <h2 className={`${h2} mt-5`}>
                Meet the Platform That Helps You{" "}
                <span className="text-[#e3131b]">
                  Figure Out Your Next Move.
                </span>
              </h2>
              <p className={`${lead} mt-6`}>
                FIGRIT brings together skill assessment, career readiness
                insights and real-world job requirements to help you understand
                your current position and identify your next steps.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
              {[
                [0, 2],
                [1, 3],
              ].map((col, ci) => (
                <div
                  key={ci}
                  className={`flex flex-col gap-8 ${ci === 1 ? "md:pt-24" : ""}`}
                >
                  {col.map((idx) => {
                    const p = pillars[idx];
                    const t = tones[p.tone];
                    const Icon = p.icon;
                    return (
                      <div key={p.title} data-motion={p.motion}>
                        <div
                          className={`group flex min-h-[380px] cursor-default flex-col justify-between rounded-[28px] p-8 shadow-xl transition-all duration-500 md:p-10 ${t.card}`}
                        >
                          <div className="flex items-start justify-between">
                            <span
                              className={`grid h-14 w-14 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110 ${t.icon}`}
                            >
                              <Icon size={26} />
                            </span>
                          </div>
                          <div>
                            <h3
                              className={`${hd} mb-4 text-[clamp(28px,3.6vw,38px)] leading-[1.08]`}
                            >
                              {p.title}
                            </h3>
                            <p
                              className={`text-[18px] font-medium leading-snug ${t.text}`}
                            >
                              {p.text}
                            </p>
                          </div>
                          <div className={`mt-8 h-px w-full ${t.line}`} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section
          id="journey"
          className="scroll-mt-20 bg-black py-24 text-white sm:py-32"
        >
          <div className={wrap}>
            <div data-motion="blur" className="mb-14 max-w-3xl">
              <span
                className={`${eyebrow} !text-[#ff777c] before:!bg-[#ff777c]`}
              >
                How it works
              </span>
              <h2
                className={`${hd} mt-5 text-[clamp(34px,5vw,58px)] text-white`}
              >
                Four Steps.{" "}
                <span className="text-[#ff777c]">A Clearer Direction.</span>
              </h2>
              <p className="mt-6 text-[18px] font-medium leading-[1.75] text-neutral-300">
                From self-discovery to career readiness. Understand where you
                stand, identify what you need and take meaningful steps towards
                your next opportunity.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-[.8fr_1.2fr]">
              <div className="flex flex-col gap-3">
                {journey.map((s, i) => (
                  <div key={s.title} data-motion={s.motion}>
                    <button
                      onClick={() => setActiveStep(i)}
                      className={`flex min-h-[96px] w-full items-center gap-4 rounded-2xl border px-6 py-4 text-left transition-all duration-500 ${activeStep === i ? "border-[#e3131b] bg-[#e3131b] shadow-[0_12px_40px_rgba(227,19,27,.3)]" : "border-white/15 bg-white/[.04] hover:border-white/40 hover:pl-8"}`}
                    >
                      <span className="flex flex-1 flex-col gap-1">
                        <strong className={`${hd} text-[22px] tracking-tight`}>
                          {s.title}
                        </strong>
                        <span
                          className={`text-[16px] font-medium ${activeStep === i ? "text-white/90" : "text-neutral-400"}`}
                        >
                          {s.subtitle}
                        </span>
                      </span>
                      <ArrowUpRight size={20} />
                    </button>
                  </div>
                ))}
              </div>

              <div data-motion="tiltR">
                <div
                  className="relative min-h-[400px] overflow-hidden rounded-3xl bg-neutral-900 sm:min-h-[480px]"
                  aria-live="polite"
                >
                  {journey.map((s, i) => (
                    <div
                      key={s.title}
                      className={`absolute inset-0 transition-all duration-700 ${activeStep === i ? "fg-slide visible opacity-100" : "invisible scale-105 opacity-0"}`}
                    >
                      <img
                        src={s.image}
                        alt={s.title}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
                      <div className="absolute bottom-20 left-6 right-6 sm:left-9 sm:right-9">
                        <h3
                          className={`${hd} mt-2 text-[clamp(30px,4vw,42px)] tracking-tight`}
                        >
                          {s.title}
                        </h3>
                        <p className="mt-3 max-w-[540px] text-[18px] font-medium leading-7 text-neutral-100">
                          {s.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div className="absolute inset-x-5 bottom-5 z-20 flex items-center justify-between">
                    <button
                      aria-label="Previous step"
                      onClick={() =>
                        setActiveStep(
                          (activeStep + journey.length - 1) % journey.length,
                        )
                      }
                      className="grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-black/40 transition hover:bg-[#e3131b]"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <div className="flex items-center gap-2">
                      {journey.map((s, i) => (
                        <button
                          key={s.title}
                          aria-label={`Show ${s.title}`}
                          onClick={() => setActiveStep(i)}
                          className={`h-1.5 rounded-full transition-all ${activeStep === i ? "w-9 bg-[#e3131b]" : "w-5 bg-white/60"}`}
                        />
                      ))}
                    </div>
                    <button
                      aria-label="Next step"
                      onClick={() =>
                        setActiveStep((activeStep + 1) % journey.length)
                      }
                      className="grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-black/40 transition hover:bg-[#e3131b]"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FEATURES — zig-zag, each card its own motion ============ */}
        <section
          id="features"
          className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32"
        >
          <div
            className="pointer-events-none absolute -inset-[10%] opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle,#d4d4d8 1px,transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className={`${wrap} relative z-10`}>
            <div data-motion="blur" className="mb-16 max-w-3xl">
              <span className={eyebrow}>Features</span>
              <h2 className={`${h2} mt-5`}>
                Everything You Need to Understand Your{" "}
                <span className="text-[#e3131b]">Career Readiness.</span>
              </h2>
              <p className={`${lead} mt-6`}>
                Go beyond assumptions. Get insights into your abilities, skill
                gaps and career direction.
              </p>
            </div>
            <div className="flex flex-col gap-8 md:gap-10">
              {features.map((f, i) => {
                const Icon = f.icon;
                const t = tones[f.tone];
                return (
                  <div
                    data-feature-card
                    key={f.title}
                    data-motion={i % 2 === 0 ? "left" : "right"}
                    className={`w-full md:w-[88%] ${
                      i % 2 === 0 ? "md:self-start" : "md:self-end"
                    }`}
                  >
                    <article
                      className={`group relative grid gap-6 overflow-hidden rounded-[28px] p-8 shadow-xl transition-all duration-500 md:grid-cols-[auto_1fr_1.1fr] md:items-center md:gap-10 md:p-10 ${t.card}`}
                    >
                      <span
                        className={`relative grid h-16 w-16 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110 ${t.icon}`}
                      >
                        <Icon size={28} />
                      </span>
                      <div className="relative">
                        <h3
                          className={`${hd} mt-1 text-[clamp(26px,3.2vw,36px)] tracking-tight`}
                        >
                          {f.title}
                        </h3>
                        <p className="mt-2 text-[18px] font-bold leading-snug">
                          {f.heading}
                        </p>
                      </div>
                      <p
                        className={`relative text-[16px] font-medium leading-[1.75] ${t.text}`}
                      >
                        {f.text}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>

            <div data-motion="rise" className="mt-14 text-center">
              <a
                href={bookingLink}
                target="_blank"
                rel="noreferrer"
                className={btnPrimary}
              >
                Discover Your Career Readiness <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* ============ PRICING SECTION ============ */}
        <section
          id="pricing"
          className="relative scroll-mt-20 overflow-hidden bg-[#f7f7f7] py-24 sm:py-32"
        >
          {/* Background decoration */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle,#d4d4d8 1px,transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className={`${wrap} relative z-10`}>
            {/* Heading */}
            <div
              data-motion="blur"
              className="mx-auto mb-16 max-w-3xl text-center"
            >
              <span className={eyebrow}>Choose Your Experience</span>

              <h2 className={`${h2} mt-5`}>
                Invest in Your{" "}
                <span className="text-[#e3131b]">Career Direction.</span>
              </h2>

              <p className={`${lead} mt-6`}>
                Start with a clear understanding of where you stand or unlock
                continuous guidance to move forward with confidence.
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="mx-auto grid max-w-5xl items-stretch gap-8 md:grid-cols-2">
              {/* FAR CARD */}
              <div data-motion="left" className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-neutral-200 bg-white p-8 shadow-[0_15px_50px_rgba(0,0,0,.05)] transition-all duration-500 hover:-translate-y-3 hover:border-[#e3131b]/40 hover:shadow-[0_25px_65px_rgba(0,0,0,.12)] md:p-10">
                  <div className="mb-7">
                    <span className="inline-flex rounded-full bg-[#fff0f0] px-4 py-2 text-[13px] font-extrabold uppercase tracking-wider text-[#e3131b]">
                      Start Here
                    </span>

                    <h3 className={`${hd} mt-6 text-[30px]`}>
                      First Analysis Report
                    </h3>

                    <p className="mt-2 text-[15px] font-medium text-neutral-500">
                      FAR — Understand where you stand.
                    </p>
                  </div>

                  {/* Price */}
                  <div className="border-b border-neutral-200 pb-8">
                    <div className="flex items-baseline gap-2">
                      <span className={`${hd} text-[52px] tracking-tight`}>
                        $10
                      </span>
                      <span className="text-[15px] font-semibold text-neutral-500">
                        / one-time
                      </span>
                    </div>

                    <p className="mt-2 text-[17px] font-bold text-[#e3131b]">
                      ₹949 INR
                    </p>

                    <p className="mt-3 text-[14px] font-medium text-neutral-500">
                      One-time payment. No recurring charges.
                    </p>
                  </div>

                  {/* Features */}
                  <div className="flex-1 py-8">
                    <p className="mb-6 text-[14px] font-extrabold uppercase tracking-wider text-neutral-500">
                      What's Included
                    </p>

                    <ul className="space-y-5">
                      {[
                        "First Analysis Report (FAR)",
                        "Personalized Baseline Insights",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            size={21}
                            className="mt-0.5 shrink-0 text-[#e3131b]"
                          />
                          <span className="text-[16px] font-semibold leading-relaxed text-[#29292d]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <a
                    href={bookingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full border-2 border-black px-6 py-3 text-[16px] font-bold text-black transition-all duration-300 hover:border-[#e3131b] hover:bg-[#e3131b] hover:text-white"
                  >
                    Get Your FAR
                    <ArrowUpRight size={19} />
                  </a>
                </article>
              </div>

              {/* TRIGGER VINEE CARD */}
              <div data-motion="right" className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border-2 border-[#e3131b] bg-black p-8 text-white shadow-[0_20px_60px_rgba(227,19,27,.15)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_75px_rgba(227,19,27,.25)] md:p-10">
                  {/* Top accent */}
                  <div className="absolute right-0 top-0 rounded-bl-2xl bg-[#e3131b] px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-wider text-white">
                    Full Experience
                  </div>

                  <div className="mb-7 pr-16">
                    <span className="inline-flex rounded-full border border-[#ff777c]/40 bg-[#e3131b]/15 px-4 py-2 text-[13px] font-extrabold uppercase tracking-wider text-[#ff777c]">
                      Go Beyond Analysis
                    </span>

                    <h3 className={`${hd} mt-6 text-[30px]`}>Trigger Vinee</h3>

                    <p className="mt-2 text-[15px] font-medium text-neutral-400">
                      Your Companion — Continuous guidance.
                    </p>
                  </div>

                  {/* Price */}
                  <div className="border-b border-white/15 pb-8">
                    <div className="flex items-baseline gap-2">
                      <span className={`${hd} text-[52px] tracking-tight`}>
                        $25
                      </span>
                      <span className="text-[15px] font-semibold text-neutral-400">
                        / one-time
                      </span>
                    </div>

                    <p className="mt-2 text-[17px] font-bold text-[#ff777c]">
                      ₹2,349 INR
                    </p>

                    <p className="mt-3 text-[14px] font-medium text-neutral-400">
                      One-time payment. No recurring charges.
                    </p>
                  </div>

                  {/* Features */}
                  <div className="flex-1 py-8">
                    <p className="mb-6 text-[14px] font-extrabold uppercase tracking-wider text-neutral-400">
                      Everything Included
                    </p>

                    <ul className="space-y-5">
                      {[
                        "First Analysis Report (FAR)",
                        "Personalized Baseline Insights",
                        "Interactive Companion Access",
                        "Real-Time Trigger Alerts & Tracking",
                        "Continuous Recommendations",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2
                            size={21}
                            className="mt-0.5 shrink-0 text-[#ff777c]"
                          />
                          <span className="text-[16px] font-semibold leading-relaxed text-neutral-100">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <a
                    href={bookingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#e3131b] px-6 py-3 text-[16px] font-bold text-white shadow-[0_10px_30px_rgba(227,19,27,.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#b80d15] hover:shadow-[0_15px_35px_rgba(227,19,27,.4)]"
                  >
                    Trigger Vinee
                    <ArrowUpRight size={19} />
                  </a>
                </article>
              </div>
            </div>

            {/* Bottom note */}
            <div data-motion="rise" className="mt-12 text-center">
              <p className="text-[14px] font-medium text-neutral-500">
                Your career journey. Your choice. Your next move.
              </p>
            </div>
          </div>
        </section>

        {/* ============ BENEFITS ============ */}
        <section className="bg-[#f7f7f7] py-24 sm:py-32">
          <div className={`${wrap} grid items-center gap-14 md:grid-cols-2`}>
            <div>
              <div data-motion="blur">
                <span className={eyebrow}>Why FIGRIT?</span>
                <h2 className={`${h2} mt-5`}>
                  Less Guesswork.{" "}
                  <span className="text-[#e3131b]">More Direction.</span>
                </h2>
                <p className={`${lead} mt-6`}>With FIGRIT, you can:</p>
              </div>
              <ul className="mt-6 grid gap-3">
                {benefits.map((b) => (
                  <li key={b.text} data-motion={b.motion}>
                    <div className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 text-[18px] font-semibold leading-snug transition-all duration-300 hover:translate-x-1 hover:border-[#e3131b]/50">
                      <CheckCircle2
                        size={22}
                        className="shrink-0 text-[#e3131b]"
                      />
                      {b.text}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div data-motion="rise" className="relative">
              <div className="absolute -inset-6 rounded-full bg-[#e3131b]/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-[28px] bg-black shadow-2xl">
                <img
                  src={benefitsImg}
                  alt="Career direction and skill development"
                  className="h-[400px] w-full object-cover sm:h-[520px]"
                />

                {/*
                <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-neutral-200 bg-white/95 p-5 shadow-xl">
                  <p className="text-[16px] font-bold text-[#e3131b]">
                    Your progress begins with clarity
                  </p>
                  <p className={`${hd} mt-1 text-[22px] tracking-tight`}>
                    Understand your skills. Discover your direction.
                  </p>
                </div>
                */}
              </div>
            </div>
          </div>
        </section>

        {/* ============ WHO IT'S FOR ============ */}
        <section id="students" className="scroll-mt-20 py-24 sm:py-32">
          <div className={wrap}>
            <div
              data-motion="blur"
              className="mx-auto mb-14 max-w-3xl text-center"
            >
              <span className={eyebrow}>Who is FIGRIT for?</span>
              <h2 className={`${h2} mt-5`}>
                Wherever You Are in Your Journey,{" "}
                <span className="text-[#e3131b]">Start Here.</span>
              </h2>
              <p className={`${lead} mt-6`}>
                Your next step may look different from someone else's. FIGRIT
                helps you understand where you are and what you can do next.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {audiences.map((a, i) => {
                const Icon = a.icon;
                return (
                  <div key={a.title} data-motion={a.motion}>
                    <article className="group flex min-h-[320px] flex-col rounded-3xl border border-neutral-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#e3131b]/50 hover:shadow-[0_24px_60px_rgba(0,0,0,.10)]">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff0f0] text-[#e3131b] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <Icon size={24} />
                      </span>
                      <h3
                        className={`${hd} mt-6 text-[24px] leading-tight tracking-tight`}
                      >
                        {a.title}
                      </h3>
                      <p className={`${body} mt-3`}>{a.text}</p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ VIDEO ============ */}
        <section className="overflow-hidden bg-black py-24 text-white sm:py-32">
          <div
            className={`${wrap} grid items-center gap-12 md:grid-cols-[.8fr_1.2fr]`}
          >
            <div data-motion="left">
              <span
                className={`${eyebrow} !text-[#ff777c] before:!bg-[#ff777c]`}
              >
                The FIGRIT mindset
              </span>
              <h2
                className={`${hd} mt-5 text-[clamp(32px,4.4vw,52px)] text-white`}
              >
                You Don't Have to Follow Someone Else's Path.
              </h2>
              <p className="mt-6 text-[18px] font-medium leading-[1.75] text-neutral-300">
                You just need to understand yours. FIGRIT helps you connect your
                abilities with real-world career requirements and make more
                informed decisions about your future.
              </p>
              <a
                href={bookingLink}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#e3131b] px-8 py-3.5 text-[16px] font-bold text-white shadow-[0_10px_25px_rgba(227,19,27,.20)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#b80d15] hover:shadow-[0_16px_32px_rgba(227,19,27,.28)]"
              >
                FIGURE IT <ArrowUpRight size={18} />
              </a>
            </div>
            <div data-motion="zoom">
              <div className="relative min-h-[300px] overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl sm:min-h-[430px]">
                <video
                  data-pscale="1.12"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover"
                >
                  <source src={introVideo} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-x-7 bottom-7">
                  <p className="text-[16px] font-bold text-[#ff777c]">
                    Your future, your direction
                  </p>
                  <p className={`${hd} mt-1 text-[28px] tracking-tight`}>
                    Make your next move count.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ GALLERY — nine tiles, nine different motions ============
                <section className="py-24 sm:py-32">
                    <div className={wrap}>
                        <div data-motion="blur" className="mb-12 max-w-3xl">
                            <span className={eyebrow}>A closer look</span>
                            <h2 className={`${h2} mt-5 text-[clamp(32px,4.4vw,52px)]`}>Explore Possibilities. <span className="text-[#e3131b]">Build Your Direction.</span></h2>
                            <p className={`${lead} mt-5`}>A glimpse into the ideas and experiences behind the FIGRIT journey.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                            {gallery.map((img, i) => (
                                <div key={img} data-motion={galleryMotion[i]}>
                                    <button onClick={() => setLightbox(i)} aria-label={`Open gallery image ${i + 1}`} className="group relative block aspect-[1.25] w-full overflow-hidden rounded-2xl bg-neutral-100 outline-none focus-visible:ring-2 focus-visible:ring-[#e3131b]">
                                        <img src={img} alt={`FIGRIT gallery ${i + 1}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[16px] font-bold text-black opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">0{i + 1} <ArrowUpRight size={14} /></span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                 */}

        {/* ============ FINAL CTA ============ */}
        <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">
          <div className={`${wrap} mx-auto max-w-6xl`}>
            <div className="relative isolate overflow-hidden rounded-[28px] bg-[#090909] px-6 py-16 text-center text-white shadow-2xl sm:rounded-[36px] sm:px-12 sm:py-24">
              {/* Background glow */}
              <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(227,19,27,0.24),transparent_68%)]" />

              <div data-motion="rise" className="relative mx-auto max-w-4xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#ff777c]/30 bg-[#e3131b]/10 px-4 py-2 text-[14px] font-bold uppercase tracking-[0.16em] text-[#ff777c] sm:text-[15px]">
                  <span className="h-2 w-2 rounded-full bg-[#ff777c]" />
                  Your next chapter starts here
                </span>

                <h2 className="mx-auto mt-8 max-w-4xl text-[36px] font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-[48px] lg:text-[58px]">
                  Your Next Chapter Starts
                  <span className="block mt-2 text-[#ff777c]">
                    With One Step.
                  </span>
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-7 text-neutral-300 sm:text-[18px] sm:leading-8">
                  Understand your strengths, discover your direction, and take
                  the next step towards a career that fits you.
                </p>

                <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <a
                    href={bookingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#e3131b] px-8 py-3 text-[16px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#c81018] hover:shadow-[0_12px_30px_rgba(227,19,27,0.3)]"
                  >
                    FIGURE IT
                    <ArrowUpRight size={19} />
                  </a>
                </div>

                <p className="mt-6 text-[14px] text-neutral-500">
                  Your future. Your direction. Your next move.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section id="faq" className="scroll-mt-20 bg-[#f7f7f7] py-24 sm:py-32">
          <div
            className={`${wrap} grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-16`}
          >
            <div
              data-motion="left"
              className="md:sticky md:top-28 md:self-start"
            >
              <span className={eyebrow}>Questions, answered</span>
              <h2 className={`${h2} mt-5 text-[clamp(34px,4.6vw,54px)]`}>
                Frequently Asked{" "}
                <span className="text-[#e3131b]">Questions.</span>
              </h2>
              <p className={`${lead} mt-6`}>
                Find out how FIGRIT can help you understand your skills,
                identify areas to improve and take your next step.
              </p>
              <a
                href={bookingLink}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex items-center gap-2 text-[16px] font-extrabold text-[#e3131b] transition-all hover:gap-3"
              >
                FIGURE IT <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="border-t border-neutral-300">
              {faqs.map(([q, a], i) => (
                <div key={q} data-motion={i % 2 === 0 ? "right" : "rise"}>
                  <article className="border-b border-neutral-300">
                    <button
                      onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}
                      aria-expanded={activeFaq === i}
                      className={`${hd} flex w-full items-center justify-between gap-5 py-5 text-left text-[18px] tracking-tight transition-colors hover:text-[#e3131b]`}
                    >
                      <span>{q}</span>
                      <ChevronDown
                        size={22}
                        className={`shrink-0 text-[#e3131b] transition-transform duration-300 ${activeFaq === i ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-500 ${activeFaq === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className={`${body} max-w-[680px] pb-6 pr-8`}>{a}</p>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="relative overflow-hidden bg-black py-16 text-white">
        <div className={`${wrap} relative z-10`}>
          <div className="flex flex-col items-start justify-between gap-12 md:flex-row md:items-end">
            <div className="w-full md:w-auto">
              <div data-motion="rise">
                <img
                  src={footerLogo}
                  alt="FIGRIT"
                  className="h-auto w-[180px] object-contain object-left sm:w-[230px]"
                />
              </div>
              <div data-motion="blur">
                <p
                  className={`${hd} mt-8 max-w-[420px] text-[20px] tracking-tight`}
                >
                  Understand Your Skills. Discover Your Direction. Own Your Next
                  Move.
                </p>
                <p className="mt-3 max-w-[420px] text-[16px] font-medium leading-7 text-neutral-300">
                  Helping students and fresh graduates understand their
                  potential, identify skill gaps and explore their next career
                  opportunities.
                </p>
                <a
                  href={bookingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-[16px] font-bold text-[#ff777c] transition-all hover:gap-3 hover:text-white"
                >
                  Ready to Figure It Out? <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-12">
              <div
                data-motion="left"
                className="flex flex-col gap-4 text-[16px] text-neutral-300"
              >
                <strong className="text-white">Quick Links</strong>
                {navLinks.slice(0, 5).map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                ))}
              </div>
              <div
                data-motion="right"
                className="flex flex-col gap-4 text-[16px] text-neutral-300"
              >
                <strong className="text-white">Stay Connected</strong>
                <p className="max-w-[230px] leading-7">
                  Follow FIGRIT on social media for updates, insights and
                  everything you need to figure out your next move.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-white/20 pt-6 text-[16px] text-neutral-400">
            © 2026 FIGRIT. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery preview"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center gap-2 bg-black/90 p-3 sm:gap-5 sm:p-10"
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close preview"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-white/10 text-white"
          >
            <X size={22} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + gallery.length - 1) % gallery.length);
            }}
            aria-label="Previous image"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/50 bg-white/10 text-white"
          >
            <ChevronLeft size={22} />
          </button>
          <img
            src={gallery[lightbox]}
            alt={`FIGRIT gallery preview ${lightbox + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-[78vw] rounded-xl object-contain"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % gallery.length);
            }}
            aria-label="Next image"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/50 bg-white/10 text-white"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
