import { JSX } from 'react';

interface FooterLink {
  label: string;
  href: string;
}

const quickLinks: FooterLink[] = [
  { label: 'GitHub', href: 'https://github.com/balaji-tp' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/balajitpkrr/' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/balajikrr2005/' },
  { label: 'Email', href: 'mailto:balajitpkrr@gmail.com' },
];

export default function Footer(): JSX.Element {
  return (
    <footer id="footer" className="mt-16 md:mt-24">
      {/* Gradient top border */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-lime/20 to-transparent" />

      <div className="max-w-[1325px] mx-auto px-4 sm:px-6 py-10 md:py-14">
        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8">
          {/* Left — Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2.5 sm:gap-3">
            <h3 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-text-primary">
              BALAJI{' '}
              <span className="text-lime">T P</span>
            </h3>
            <p className="text-[13px] sm:text-[14px] text-text-muted leading-relaxed max-w-[280px]">
              Electronics & Communication Engineer crafting digital experiences with code and creativity.
            </p>
          </div>

          {/* Center — Quick links */}
          <div className="flex flex-col items-center md:items-center text-center gap-2.5 sm:gap-3">
            <h4 className="text-[12px] sm:text-[13px] font-semibold tracking-widest uppercase text-text-secondary mb-1">
              Links
            </h4>
            <nav className="flex flex-wrap justify-center md:flex-col items-center gap-3 md:gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="text-[13px] sm:text-[14px] text-text-muted hover:text-lime transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right — Built with */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right gap-2.5 sm:gap-3 justify-center">
            <p className="text-[12px] sm:text-[13px] text-text-faint leading-relaxed">
              Built with{' '}
              <span className="text-text-muted">Next.js</span>,{' '}
              <span className="text-text-muted">TypeScript</span> &{' '}
              <span className="text-text-muted">Tailwind CSS</span>
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-subtle mt-8 pt-6 text-center">
          <p className="text-[11px] sm:text-[12px] text-text-faint">
            © 2026 BALAJI T P. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
