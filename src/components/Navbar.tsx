'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'Timeline', href: '#timeline', sectionId: 'timeline' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // --- Scroll detection ---
  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // --- IntersectionObserver for active section ---
  useEffect(() => {
    const sectionElements: Element[] = NAV_LINKS.map((link) =>
      document.getElementById(link.sectionId)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    observerRef.current = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        if (visibleEntries.length > 0) {
          // Pick the entry with the highest intersection ratio
          const mostVisible = visibleEntries.reduce((prev, curr) =>
            curr.intersectionRatio > prev.intersectionRatio ? curr : prev
          );
          setActiveSection(mostVisible.target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sectionElements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  // --- Body scroll lock ---
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // --- Smooth scroll handler with custom transition ---
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string): void => {
      e.preventDefault();
      setIsMobileMenuOpen(false);

      // Dispatch portal transition event
      const event = new CustomEvent('portal-navigate', { detail: { sectionId } });
      window.dispatchEvent(event);
    },
    []
  );

  // --- Toggle mobile menu ---
  const toggleMobileMenu = useCallback((): void => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  return (
    <>
      {/* ========== NAVBAR ========== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-black/80 backdrop-blur-[20px] border-b border-border-subtle'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          {/* --- Logo --- */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="select-none font-sans text-[18px] font-bold uppercase tracking-wider text-text-primary transition-opacity duration-300 hover:opacity-80"
          >
            BALAJI&nbsp;<span className="text-lime">T P</span>
          </a>

          {/* --- Desktop Nav Links --- */}
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.sectionId}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.sectionId)}
                  className={`text-[15px] font-semibold transition-all duration-300 pb-1 ${
                    activeSection === link.sectionId
                      ? 'text-lime border-b-2 border-lime'
                      : 'text-text-muted hover:text-white border-b-2 border-transparent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* --- Mobile Hamburger Button --- */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] md:hidden"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={`block h-[2px] w-6 rounded-full bg-white transition-all duration-300 ${
                isMobileMenuOpen
                  ? 'translate-y-[8px] rotate-45'
                  : 'translate-y-0 rotate-0'
              }`}
            />
            <span
              className={`block h-[2px] w-6 rounded-full bg-white transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-[2px] w-6 rounded-full bg-white transition-all duration-300 ${
                isMobileMenuOpen
                  ? '-translate-y-[8px] -rotate-45'
                  : 'translate-y-0 rotate-0'
              }`}
            />
          </button>
        </div>
      </nav>

      {/* ========== MOBILE OVERLAY ========== */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-black/95 backdrop-blur-[20px] transition-all duration-300 md:hidden ${
          isMobileMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <ul className="flex flex-col items-center gap-10">
          {NAV_LINKS.map((link, index) => (
            <li
              key={link.sectionId}
              className="overflow-hidden"
              style={{
                transitionDelay: isMobileMenuOpen
                  ? `${index * 75}ms`
                  : '0ms',
              }}
            >
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.sectionId)}
                className={`block text-[32px] font-light transition-all duration-300 ${
                  isMobileMenuOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                } ${
                  activeSection === link.sectionId
                    ? 'text-lime'
                    : 'text-text-muted hover:text-white'
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen
                    ? `${index * 75 + 100}ms`
                    : '0ms',
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Navbar;
