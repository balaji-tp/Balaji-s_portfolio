"use client";

import { useState, useEffect, useCallback } from "react";

/* ── Constants ── */
const TITLES: readonly string[] = [
  "Creative Technologist",
  "Software Developer",
  "ECE Engineer",
  "Automation Architect",
] as const;

const TYPING_SPEED = 80; // ms per character typed
const DELETING_SPEED = 45; // ms per character deleted
const PAUSE_AFTER_TYPED = 1800; // ms to hold completed title
const PAUSE_AFTER_DELETED = 400; // ms before typing next title

/* ── Types ── */
type Phase = "typing" | "pausing" | "deleting" | "waiting";

interface ActionLink {
  label: string;
  href: string;
  variant: "outline" | "filled";
  icon: React.ReactNode;
}

/* ── SVG Icons ── */
const GitHubIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
  </svg>
);

const LinkedInIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM6.889 20.452H3.781V9h3.108v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
  </svg>
);

const LeetCodeIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.442L7.116 6.549a3.658 3.658 0 0 0-1.078 2.605v.007a3.66 3.66 0 0 0 1.078 2.608l5.406 6.107a1.374 1.374 0 0 0 1.928.064 1.381 1.381 0 0 0 .063-1.932l-5.406-6.107a.917.917 0 0 1-.27-.652v-.007c0-.244.097-.478.27-.651l5.406-6.107a1.381 1.381 0 0 0-.063-1.932 1.374 1.374 0 0 0-.967-.51v.008Zm3.31 8.14h-8.79a1.381 1.381 0 1 0 0 2.762h8.79a1.381 1.381 0 1 0 0-2.762Zm2.01 6.86H7.116a1.381 1.381 0 1 0 0 2.762H18.8a1.381 1.381 0 1 0 0-2.762Z" />
  </svg>
);

const EmailIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
    aria-hidden="true"
  >
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const MapPinIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-3.5 w-3.5"
    aria-hidden="true"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/* ── Action Links Config ── */
const ACTION_LINKS: readonly ActionLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/balaji-tp",
    variant: "outline",
    icon: <GitHubIcon />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/balajitpkrr/",
    variant: "outline",
    icon: <LinkedInIcon />,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/balajikrr2005/",
    variant: "outline",
    icon: <LeetCodeIcon />,
  },
  {
    label: "Email",
    href: "mailto:balajitpkrr@gmail.com",
    variant: "filled",
    icon: <EmailIcon />,
  },
] as const;

/* ── Typing Hook ── */
function useTypingEffect(titles: readonly string[]): string {
  const [titleIndex, setTitleIndex] = useState<number>(0);
  const [charIndex, setCharIndex] = useState<number>(0);
  const [phase, setPhase] = useState<Phase>("typing");

  const currentTitle = titles[titleIndex];

  const advanceToNextTitle = useCallback(() => {
    setTitleIndex((prev) => (prev + 1) % titles.length);
    setPhase("typing");
  }, [titles.length]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    switch (phase) {
      case "typing":
        if (charIndex < currentTitle.length) {
          timeout = setTimeout(
            () => setCharIndex((prev) => prev + 1),
            TYPING_SPEED
          );
        } else {
          setPhase("pausing");
        }
        break;

      case "pausing":
        timeout = setTimeout(() => setPhase("deleting"), PAUSE_AFTER_TYPED);
        break;

      case "deleting":
        if (charIndex > 0) {
          timeout = setTimeout(
            () => setCharIndex((prev) => prev - 1),
            DELETING_SPEED
          );
        } else {
          setPhase("waiting");
        }
        break;

      case "waiting":
        timeout = setTimeout(advanceToNextTitle, PAUSE_AFTER_DELETED);
        break;
    }

    return () => clearTimeout(timeout);
  }, [phase, charIndex, currentTitle.length, advanceToNextTitle]);

  return currentTitle.slice(0, charIndex);
}

/* ── Hero Component ── */
const Hero: React.FC = () => {
  const displayedText = useTypingEffect(TITLES);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-black px-4 pt-28 pb-8 md:px-10 md:pb-12"
    >
      {/* ── Background Grid Accent Lines (Screenshot style) ── */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] select-none" aria-hidden="true">
        <div className="absolute top-[20%] left-0 right-0 h-[1px] bg-white" />
        <div className="absolute top-[50%] left-0 right-0 h-[1px] bg-white" />
        <div className="absolute top-[80%] left-0 right-0 h-[1px] bg-white" />
        <div className="absolute left-[20%] top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-white" />
        <div className="absolute left-[80%] top-0 bottom-0 w-[1px] bg-white" />
      </div>

      {/* ── Background Glow Orbs ── */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/3 h-[500px] w-[500px] animate-float rounded-full opacity-20 blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(163,230,53,0.15) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* ── Main Graphic Center Wrapper (Overlapping Image + Large Font) ── */}
      <div className="relative z-10 my-auto flex w-full items-center justify-center">
        <div className="flex w-full max-w-[1200px] items-center justify-between gap-1 sm:gap-4 md:gap-8">
          
          {/* Left Text — PORT. */}
          <div
            className={`relative flex flex-1 justify-end transition-all duration-1000 ${
              mounted ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
            }`}
          >
            {/* Tilted Lime Accent block */}
            <div className="absolute -top-3 left-2 h-2.5 w-12 bg-lime transform -rotate-[12deg] rounded-sm sm:-top-4 sm:left-4 sm:h-4 sm:w-24 md:-top-10 md:left-8 md:h-7 md:w-36" />
            
            <h1 className="font-display text-[clamp(36px,10vw,260px)] font-black leading-none text-right uppercase tracking-tight text-white select-none">
              PORT<span className="text-lime">.</span>
            </h1>
          </div>

          {/* Center Image Container — Holographic Circular Frame */}
          <div
            className={`relative z-20 shrink-0 transition-all duration-1000 delay-200 flex items-center justify-center ${
              mounted ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
          >
            {/* Viewfinder HUD brackets */}
            <div className="absolute -inset-3 sm:-inset-5 pointer-events-none z-30 select-none">
              <div className="absolute top-0 left-0 w-3.5 h-3.5 sm:w-5 sm:h-5 border-t border-l border-lime/40" />
              <div className="absolute top-0 right-0 w-3.5 h-3.5 sm:w-5 sm:h-5 border-t border-r border-lime/40" />
              <div className="absolute bottom-0 left-0 w-3.5 h-3.5 sm:w-5 sm:h-5 border-b border-l border-lime/40" />
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 sm:w-5 sm:h-5 border-b border-r border-lime/40" />
            </div>

            {/* Rotating Tech Dash Ring */}
            <div className="absolute -inset-2 sm:-inset-2.5 rounded-full border border-dashed border-lime/30 animate-[spin_40s_linear_infinite] pointer-events-none" />

            {/* Glowing Ring Behind */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-t from-lime/20 via-blue-500/10 to-transparent blur-md opacity-70 animate-pulse pointer-events-none" />

            <div 
              className="relative w-[clamp(110px,26vw,340px)] h-[clamp(110px,26vw,340px)] rounded-full border border-lime/30 overflow-hidden bg-black flex items-center justify-center shadow-[0_0_50px_rgba(163,230,53,0.15)] group"
            >
              <img
                src="/profile.jpg"
                alt="Balaji T P"
                className="w-full h-full object-cover pointer-events-none select-none mix-blend-normal transform scale-[1.02] group-hover:scale-[1.08] transition-all duration-300"
              />
              {/* Scanline Grid overlay */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-[0.05]"
                style={{
                  backgroundImage: 'linear-gradient(rgba(163,230,53,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,0.15) 1px, transparent 1px)',
                  backgroundSize: '16px 16px'
                }} 
              />
            </div>
          </div>

          {/* Right Text — FOLIO */}
          <div
            className={`relative flex flex-1 justify-start transition-all duration-1000 ${
              mounted ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
            }`}
          >
            <h1 className="font-display text-[clamp(36px,10vw,260px)] font-black leading-none text-left uppercase tracking-tight text-white select-none">
              FOLIO
            </h1>

            {/* Lime banner below FOLIO with typing text */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-6 md:-bottom-9 md:right-8 bg-lime text-black font-mono font-bold uppercase px-2.5 py-0.5 text-[9px] sm:text-[10px] md:px-5 md:py-1.5 md:text-[14px] tracking-wider transform rotate-[1deg] rounded-sm shadow-[0_4px_12px_rgba(163,230,53,0.15)] flex items-center min-w-[100px] sm:min-w-[120px] justify-center whitespace-nowrap">
              <span>{displayedText}</span>
              <span className="ml-0.5 animate-blink bg-black w-[2px] h-[10px] md:h-[16px] inline-block align-middle" />
            </div>
          </div>

        </div>
      </div>

      {/* ── Middle: Elevator Pitch & Social Buttons (Nicely structured below the main graphic) ── */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[960px] flex-col items-center justify-between gap-6 px-4 py-8 md:flex-row md:py-8 transition-all duration-700 delay-500 ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        {/* Elevator Pitch & Badge */}
        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-white/[0.03] px-3 py-1 text-[11px] text-text-muted">
              <MapPinIcon />
              Karur, India
            </span>
          </div>
          <p className="max-w-[420px] text-[13px] md:text-[14px] leading-relaxed text-text-muted">
            An ECE undergraduate bridging the gap between hardware architecture and scalable software ecosystems. Highly proficient in full-stack web, embedded designs, and automation.
          </p>
        </div>

        {/* Buttons List */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 md:justify-end w-full md:w-auto">
          {ACTION_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className={
                link.variant === "filled"
                  ? "inline-flex items-center gap-2 rounded-[12px] bg-lime px-3.5 py-2 text-[12px] sm:text-[13px] font-semibold text-black hover:bg-lime-bright transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-2 focus:ring-offset-bg"
                  : "inline-flex items-center gap-2 rounded-[12px] border border-border-default bg-transparent px-3.5 py-2 text-[12px] sm:text-[13px] text-text-secondary hover:border-lime/40 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-border-hover"
              }
            >
              {link.icon}
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* ── Bottom ECG Line Layout & Scroll Indicator ── */}
      <div
        className={`relative z-10 w-full flex items-center justify-between select-none px-4 transition-all duration-700 delay-700 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Left pulse wave */}
        <svg
          className="hidden md:block w-[35%] h-8 text-white/10"
          viewBox="0 0 300 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
        >
          <path d="M 0 20 L 150 20 L 160 30 L 175 10 L 185 20 L 300 20" />
        </svg>

        {/* Scroll text */}
        <div className="flex flex-col items-center gap-1 mx-auto">
          <span className="text-[10px] uppercase tracking-[4px] text-text-faint animate-pulse">
            scroll
          </span>
        </div>

        {/* Right pulse wave */}
        <svg
          className="hidden md:block w-[35%] h-8 text-white/10"
          viewBox="0 0 300 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
        >
          <path d="M 0 20 L 120 20 L 130 5 L 140 35 L 150 20 L 300 20" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
