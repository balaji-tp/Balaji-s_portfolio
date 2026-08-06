'use client';

import { useState, useEffect, useRef, type ReactNode } from 'react';
import InteractiveCard from './InteractiveCard';

/* ── Type definitions ── */
interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: ReactNode;
  sourceUrl: string;
}

/* ── SVG Icon components ── */
const FinanceIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const GlobeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
    <path d="M12 2a14.5 14.5 0 0 1 0 20" />
  </svg>
);

const MedicalIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <path d="M2 12h4l3 9L15 3l3 9h4" />
  </svg>
);

const SignalIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <path d="M2 12a10 10 0 0 1 10-10" />
    <path d="M2 12a14 14 0 0 0 14 14" />
    <path d="M6 12a6 6 0 0 1 6-6" />
    <path d="M6 12a10 10 0 0 0 10 10" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const CpuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" rx="1" />
    <path d="M15 2v2" />
    <path d="M15 20v2" />
    <path d="M2 15h2" />
    <path d="M2 9h2" />
    <path d="M20 15h2" />
    <path d="M20 9h2" />
    <path d="M9 2v2" />
    <path d="M9 20v2" />
  </svg>
);

const HeartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

/* ── Project data ── */
const projects: Project[] = [
  {
    title: 'Selavu.Ai',
    description:
      'An AI-powered expense tracking and financial analytics dashboard designed to automatically categorize transactions, analyze spending patterns, and provide personalized budgeting insights.',
    tags: ['Next.js', 'TypeScript', 'AI/ML', 'SQL'],
    icon: <FinanceIcon />,
    sourceUrl: 'https://github.com/balaji-tp',
  },
  {
    title: 'AI-Smart-Travel-Logger',
    description:
      'An intelligent travel recording application integrating location tracking, automated activity journaling, and generative contextual mapping.',
    tags: ['AI/ML', 'Location APIs', 'React', 'Node.js'],
    icon: <GlobeIcon />,
    sourceUrl: 'https://github.com/balaji-tp',
  },
  {
    title: 'Early_Alzheimers_detection_using_MRI_Deep_learning',
    description:
      'A deep learning classification framework trained on structural brain MRI scans to identify early-stage Alzheimer\'s disease with high specificity and sensitivity.',
    tags: ['Deep Learning', 'Python', 'TensorFlow', 'Medical Imaging'],
    icon: <MedicalIcon />,
    sourceUrl: 'https://github.com/balaji-tp',
  },
  {
    title: 'AI-Based Personal Health and Fitness Tracking Companion App (Infosys)',
    description:
      'An intelligent health monitoring companion application developed using machine learning algorithms to track daily fitness metrics, analyze diet regimes, and provide personalized health recommendations.',
    tags: ['AI/ML', 'Python', 'React Native', 'HealthTech'],
    icon: <HeartIcon />,
    sourceUrl: 'https://github.com/balaji-tp',
  },
  {
    title: 'Smart Torch with Location & SOS Broadcast',
    description:
      'A physical embedded systems prototype leveraging microcontrollers and sensor configurations to broadcast localized safety coordinates and automated SOS signals in critical states.',
    tags: ['Embedded C', 'Microcontrollers', 'GPS', 'IoT'],
    icon: <SignalIcon />,
    sourceUrl: 'https://github.com/balaji-tp',
  },
  {
    title: 'Embedded Systems Control Suites',
    description:
      'A comprehensive repository of micro-applications managing real-time hardware execution matrices, sensor data ingestion, and direct algorithmic system overrides.',
    tags: ['C', 'Sensors', 'RTOS', 'Hardware'],
    icon: <CpuIcon />,
    sourceUrl: 'https://github.com/balaji-tp',
  },
];

/* ── Tag color mapping ── */
const tagColorMap: Record<string, string> = {
  'Next.js': 'bg-lime/10 text-lime border-lime/20',
  TypeScript: 'bg-blue-400/10 text-blue-400 border-blue-400/20',
  'Cloud Run': 'bg-purple-400/10 text-purple-400 border-purple-400/20',
  'Gemini AI': 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
  'AI/ML': 'bg-purple-400/10 text-purple-400 border-purple-400/20',
  'Location APIs': 'bg-blue-400/10 text-blue-400 border-blue-400/20',
  React: 'bg-lime/10 text-lime border-lime/20',
  'Node.js': 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
  NLP: 'bg-purple-400/10 text-purple-400 border-purple-400/20',
  Python: 'bg-blue-400/10 text-blue-400 border-blue-400/20',
  Analytics: 'bg-lime/10 text-lime border-lime/20',
  'Embedded C': 'bg-orange-400/10 text-orange-400 border-orange-400/20',
  Microcontrollers: 'bg-red-400/10 text-red-400 border-red-400/20',
  GPS: 'bg-blue-400/10 text-blue-400 border-blue-400/20',
  IoT: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
  C: 'bg-orange-400/10 text-orange-400 border-orange-400/20',
  Sensors: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
  RTOS: 'bg-red-400/10 text-red-400 border-red-400/20',
  Hardware: 'bg-white/[0.06] text-text-secondary border-border-default',
  'React Native': 'bg-blue-400/10 text-blue-400 border-blue-400/20',
  HealthTech: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
  'Deep Learning': 'bg-purple-400/10 text-purple-400 border-purple-400/20',
  TensorFlow: 'bg-orange-400/10 text-orange-400 border-orange-400/20',
  'Medical Imaging': 'bg-blue-400/10 text-blue-400 border-blue-400/20',
  SQL: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
};

function getTagColor(tag: string): string {
  return tagColorMap[tag] ?? 'bg-white/[0.04] text-text-muted border-border-subtle';
}

/* ── Project Card ── */
interface ProjectCardProps {
  project: Project;
  index: number;
  isVisible: boolean;
}

function ProjectCard({ project, index, isVisible }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <InteractiveCard
      className={`
        relative flex flex-col bg-white/[0.02] border border-border-subtle rounded-[24px] p-5 sm:p-7
        transition-all duration-500 ease-out h-full
        ${isHovered ? 'bg-white/[0.04] border-border-hover' : ''}
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{
        transitionDelay: isVisible ? `${index * 120}ms` : '0ms',
      }}
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-full h-full flex flex-col justify-between"
      >
        {/* Icon — top-right */}
        <div
          className={`
            absolute top-5 right-5 text-text-faint
            transition-all duration-300
            ${isHovered ? 'text-lime/60 scale-110 rotate-6' : ''}
          `}
        >
          {project.icon}
        </div>

        {/* Title */}
        <h3 className="pr-10 text-[17px] sm:text-[18px] font-bold text-text-primary leading-snug mb-2">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[13px] sm:text-[14px] leading-[1.6] text-text-secondary mb-5 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`
                inline-block rounded-full border px-2.5 py-0.5
                text-[10px] sm:text-[11px] font-medium tracking-wide
                ${getTagColor(tag)}
              `}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Source link */}
        <a
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            group/link mt-auto inline-flex items-center gap-1
            text-[13px] font-medium text-lime transition-colors duration-200
            hover:text-lime-bright
          `}
        >
          View Source
          <span className="inline-block transition-transform duration-200 group-hover/link:translate-x-1">
            →
          </span>
        </a>
      </div>
    </InteractiveCard>
  );
}

/* ── Projects Section ── */
export default function Projects() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-16 md:py-32 px-4 sm:px-6 md:px-10 max-w-[1325px] mx-auto overflow-hidden"
    >
      {/* Section heading */}
      <div
        className={`
          flex flex-col items-center text-center md:items-start md:text-left gap-3 sm:gap-4 mb-10 md:mb-14 transition-all duration-700
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
        `}
      >
        <span className="section-tag">// PROJECTS</span>
        <h2 className="text-[32px] sm:text-[36px] md:text-[48px] font-bold tracking-tight text-text-primary">
          Engineering Showcase
        </h2>
        <p className="text-text-muted text-[14px] sm:text-[15px] max-w-[460px] leading-relaxed">
          A curated collection of systems I&apos;ve designed and built.
        </p>
      </div>

      {/* Project grid — 3-col desktop */}
      <div className="grid grid-cols-1 gap-5 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <div key={project.title}>
            <ProjectCard project={project} index={i} isVisible={isVisible} />
          </div>
        ))}
      </div>

      {/* Subtle background glow behind the grid */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[600px]
                    -translate-x-1/2 -translate-y-1/2 rounded-full
                    bg-lime/[0.02] blur-[120px]"
        aria-hidden="true"
      />
    </section>
  );
}
