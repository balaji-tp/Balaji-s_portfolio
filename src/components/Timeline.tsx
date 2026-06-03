'use client';

import { useEffect, useRef } from 'react';
import InteractiveCard from './InteractiveCard';

type CategoryType = 'Leadership' | 'Sports' | 'Academic' | 'Competition' | 'Education' | 'Experience';

interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  category: CategoryType;
}

const timelineData: TimelineEntry[] = [
  {
    year: '2025',
    title: 'Infosys Internship — AI Health & Fitness Companion',
    description:
      'Completed an engineering internship at Infosys, designing and developing the AI-Based Personal Health and Fitness Tracking Companion App. Implemented predictor analytics and user logging services.',
    category: 'Experience',
  },
  {
    year: '2025',
    title: 'National Paper Presentation — 1st Prize',
    description:
      'Secured 1st Prize at a national-level paper presentation, showcasing original research and technical innovation in electronics & communication.',
    category: 'Academic',
  },
  {
    year: '2025',
    title: 'RBI Quiz — State Representative',
    description:
      'Represented the state in the Reserve Bank of India quiz competition, competing against top participants from across the region.',
    category: 'Competition',
  },
  {
    year: '2023–2027',
    title: 'B.E. Electronics & Communication Engineering',
    description:
      'Pursuing a Bachelor of Engineering in Electronics & Communication, building a strong foundation in signal processing, embedded systems, and communication technologies.',
    category: 'Education',
  },
  {
    year: '2022–2023',
    title: 'Higher Secondary Education',
    description:
      'Completed higher secondary education with a focus on mathematics and science, laying the groundwork for a career in engineering.',
    category: 'Education',
  },
];

const categoryStyles: Record<CategoryType, string> = {
  Leadership: 'bg-lime/10 text-lime border border-lime/30',
  Sports: 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/30',
  Academic: 'bg-blue-400/10 text-blue-400 border border-blue-400/30',
  Competition: 'bg-purple-400/10 text-purple-400 border border-purple-400/30',
  Education: 'bg-white/[0.06] text-text-secondary border border-border-default',
  Experience: 'bg-lime/10 text-lime border border-lime/30',
};

export default function Timeline() {
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemsRef.current.forEach((el) => {
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('opacity-100', 'translate-x-0');
            el.classList.remove('opacity-0', '-translate-x-8', 'translate-x-8');
            observer.unobserve(el);
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <section id="timeline" className="py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[920px] mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center gap-5 mb-16">
          <span className="section-tag">
            // Journey
          </span>
          <h2 className="text-[36px] md:text-[48px] font-bold tracking-tight text-center text-text-primary leading-[1.1]">
            Milestones & Laurels
          </h2>
          <p className="text-text-muted text-[15px] text-center max-w-md leading-relaxed">
            A chronicle of achievements, growth, and the pursuit of excellence.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 md:-translate-x-[0.5px] w-[1px] bg-border-subtle" />

          <div className="flex flex-col gap-10 md:gap-14">
            {timelineData.map((entry, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className="relative flex items-start md:items-center"
                >
                  {/* Glowing dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10">
                    <div className="w-3 h-3 rounded-full bg-lime shadow-[0_0_10px_rgba(163,230,53,0.6)] ring-4 ring-bg" />
                  </div>

                  {/* Desktop layout */}
                  <div className="hidden md:flex w-full items-center">
                    {isLeft ? (
                      <>
                        <div className="w-1/2 pr-10">
                          <div
                            ref={(el) => {
                              itemsRef.current[index] = el;
                            }}
                            className="opacity-0 -translate-x-8 transition-all duration-700 ease-out"
                          >
                            <TimelineCard entry={entry} />
                          </div>
                        </div>
                        <div className="w-1/2" />
                      </>
                    ) : (
                      <>
                        <div className="w-1/2" />
                        <div className="w-1/2 pl-10">
                          <div
                            ref={(el) => {
                              itemsRef.current[index] = el;
                            }}
                            className="opacity-0 translate-x-8 transition-all duration-700 ease-out"
                          >
                            <TimelineCard entry={entry} />
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Mobile layout */}
                  <div className="md:hidden pl-12 w-full">
                    <div
                      ref={(el) => {
                        if (!itemsRef.current[index]) {
                          itemsRef.current[index] = el;
                        }
                      }}
                      className="opacity-0 -translate-x-8 transition-all duration-700 ease-out"
                    >
                      <TimelineCard entry={entry} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ entry }: { entry: TimelineEntry }) {
  return (
    <InteractiveCard className="group bg-white/[0.02] border border-border-subtle rounded-[24px] p-5 md:p-6 hover:bg-white/[0.04] hover:border-white/[0.16] transition-all duration-300">
      <div className="flex items-center gap-3 mb-3">
        <span
          className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide ${categoryStyles[entry.category]}`}
        >
          {entry.category}
        </span>
        <span className="text-[12px] font-mono text-lime bg-lime/10 px-2 py-0.5 rounded-md">
          {entry.year}
        </span>
      </div>
      <h3 className="text-[17px] font-bold text-text-primary mb-2 leading-snug">
        {entry.title}
      </h3>
      <p className="text-[14px] text-text-secondary leading-[1.6]">
        {entry.description}
      </p>
    </InteractiveCard>
  );
}
