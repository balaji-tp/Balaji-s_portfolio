'use client';

import { useEffect, useRef, useState } from 'react';
import InteractiveCard from './InteractiveCard';

/* ── Type Definitions ── */
interface Skill {
  name: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

interface Certification {
  title: string;
  platform: string;
  score: number;
  badge?: string;
}

/* ── Static Data ── */
const CODE_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-lime"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
  </svg>
);

const CHIP_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-lime"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <rect x="6" y="6" width="12" height="12" rx="1" />
    <path strokeLinecap="round" d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" />
  </svg>
);

const BRAIN_ICON = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-lime"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 2a7 7 0 0 1 5 11.9V17a2 2 0 0 1-2 2h-1v3h-4v-3H9a2 2 0 0 1-2-2v-3.1A7 7 0 0 1 12 2z"
    />
    <path strokeLinecap="round" d="M9 13h6M10 16h4" />
  </svg>
);

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Software Ecosystem',
    icon: CODE_ICON,
    skills: [
      { name: 'Java' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Next.js' },
      { name: 'SQL' },
      { name: 'Full-Stack Development' },
      { name: 'Automation Pipelines' },
    ],
  },
  {
    title: 'Hardware & Embedded',
    icon: CHIP_ICON,
    skills: [
      { name: 'Circuit Design' },
      { name: 'Embedded Systems' },
      { name: 'Internet of Things (IoT)' },
      { name: 'Microcontrollers' },
      { name: 'Sensor Integration' },
      { name: 'C Programming' },
    ],
  },
  {
    title: 'Professional Core',
    icon: BRAIN_ICON,
    skills: [
      { name: 'Analytical Problem Solving' },
      { name: 'Agile Adaptability' },
      { name: 'Dynamic Decision-Making' },
      { name: 'Technical Communication' },
      { name: 'Collaborative Leadership' },
    ],
  },
];

const CERTIFICATIONS: Certification[] = [
  {
    title: 'Programming in Java',
    platform: 'NPTEL',
    score: 86,
    badge: 'Elite+Silver',
  },
  {
    title: 'Introduction to Internet of Things',
    platform: 'NPTEL',
    score: 66,
    badge: 'Elite',
  },
  {
    title: 'Digital Circuits',
    platform: 'NPTEL',
    score: 54,
  },
];

/* ── Intersection Observer Hook ── */
function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

/* ── Sub-Components ── */
function SkillChip({ name, delay }: { name: string; delay: number }) {
  return (
    <span
      className="inline-block rounded-full border border-border-subtle bg-white/[0.03] px-4 py-1.5
                 text-[13px] text-text-secondary
                 transition-all duration-300
                 hover:border-lime/30 hover:text-lime hover:bg-lime/[0.04] cursor-default"
      style={{ animationDelay: `${delay}ms` }}
    >
      {name}
    </span>
  );
}

function SkillCategoryCard({
  category,
  index,
}: {
  category: SkillCategory;
  index: number;
}) {
  const [ref, isVisible] = useInView(0.18);

  return (
    <div ref={ref} className="h-full">
      <InteractiveCard
        className={`card-glass p-5 sm:p-7 transition-all duration-700 ease-out h-full
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        style={{ transitionDelay: `${index * 150}ms` }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-5 sm:mb-6">
          <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-[14px] bg-lime/10 border border-lime/20">
            {category.icon}
          </div>
          <h3 className="text-[17px] sm:text-[18px] font-semibold text-text-primary">{category.title}</h3>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 sm:gap-2.5">
          {category.skills.map((skill, i) => (
            <SkillChip key={skill.name} name={skill.name} delay={i * 60} />
          ))}
        </div>
      </InteractiveCard>
    </div>
  );
}

function CertificationCard({
  cert,
  index,
}: {
  cert: Certification;
  index: number;
}) {
  const [ref, isVisible] = useInView(0.2);

  return (
    <div ref={ref} className="h-full">
      <InteractiveCard
        className={`card-gradient-border p-5 sm:p-6 transition-all duration-700 ease-out h-full
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        style={{ transitionDelay: `${index * 150}ms` }}
      >
        {/* Top row: title + badge */}
        <div className="flex items-start justify-between gap-3 mb-1">
          <div className="min-w-0">
            <h4 className="text-[15px] sm:text-[16px] font-semibold text-text-primary leading-snug truncate">
              {cert.title}
            </h4>
            <span className="text-[11px] font-mono text-text-muted tracking-wider uppercase mt-0.5 block">
              {cert.platform}
            </span>
          </div>

          {cert.badge && (
            <span
              className="shrink-0 inline-flex items-center gap-1 rounded-full
                         bg-lime/10 border border-lime/30 px-2 py-0.5
                         text-[10px] sm:text-[11px] font-semibold text-lime whitespace-nowrap"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.065 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.284-3.957z" />
              </svg>
              {cert.badge}
            </span>
          )}
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[12px] text-text-muted font-medium">Score</span>
            <span className="text-sm font-mono font-bold text-lime">
              {cert.score}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className={`h-full rounded-full bg-lime transition-all duration-1000 ease-out
                ${isVisible ? '' : 'w-0'}`}
              style={{
                width: isVisible ? `${cert.score}%` : '0%',
                transitionDelay: `${index * 150 + 300}ms`,
              }}
            />
          </div>
        </div>
      </InteractiveCard>
    </div>
  );
}

/* ── Main Component ── */
export default function Skills() {
  const [sectionRef, sectionVisible] = useInView(0.08);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full py-16 md:py-32 px-4 sm:px-6 md:px-10 overflow-hidden max-w-[1325px] mx-auto"
    >
      {/* Decorative background gradient */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px]
                    rounded-full bg-lime/[0.02] blur-[120px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto">
        {/* Section Header */}
        <div
          className={`flex flex-col items-center text-center md:items-start md:text-left gap-3 sm:gap-4 mb-10 md:mb-14 transition-all duration-700 ease-out
            ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
        >
          <span className="section-tag">// TECH STACK</span>
          <h2 className="text-[32px] sm:text-[36px] md:text-[48px] font-bold tracking-tight text-text-primary leading-[1.2]">
            Technical Arsenal
          </h2>
          <p className="text-text-muted text-[14px] sm:text-[15px] max-w-[460px] leading-relaxed">
            A diverse toolkit spanning software, hardware, and professional expertise.
          </p>
        </div>

        {/* Skill Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-16 md:mb-20">
          {SKILL_CATEGORIES.map((category, i) => (
            <SkillCategoryCard key={category.title} category={category} index={i} />
          ))}
        </div>

        {/* Certified Credentials */}
        <div
          className={`transition-all duration-700 ease-out
            ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="flex flex-col items-center text-center md:items-start md:text-left gap-3 mb-8">
            <span className="section-tag">// CERTIFIED</span>
            <h3 className="text-[24px] sm:text-[28px] font-bold text-text-primary tracking-tight">
              NPTEL Credentials
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {CERTIFICATIONS.map((cert, i) => (
              <CertificationCard key={cert.title} cert={cert} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
