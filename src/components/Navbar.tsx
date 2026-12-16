import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

import type { AgencyRoutePath } from '../config/servicePages';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onStartProject: () => void;
  currentPath?: AgencyRoutePath;
  onNavigateHomeSection?: (hash: string) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#studio' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  onStartProject,
  currentPath = '/',
  onNavigateHomeSection,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (currentPath !== '/' && onNavigateHomeSection) {
      e?.preventDefault();
      onNavigateHomeSection(href);
      return;
    }
    if (e) {
      e.preventDefault();
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] nav-liquid-glass rounded-full ${
          scrolled ? 'max-w-4xl px-5 py-2.5' : 'max-w-6xl px-6 py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href={currentPath === '/' ? '#top' : '/'}
            onClick={(e) => {
              if (currentPath !== '/' && onNavigateHomeSection) {
                e.preventDefault();
                onNavigateHomeSection('');
              }
            }}
            className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B4DFF] rounded-sm"
          >
            {AGENCY_CONFIG.brand.wordmark}
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-secondary)]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={currentPath === '/' ? link.href : `/${link.href}`}
                onClick={(e) => handleNavClick(link.href, e)}
                className="hover:text-[var(--text-primary)] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2B4DFF] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onStartProject}
              className="hidden md:inline-flex items-center justify-center btn-blue rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B4DFF]"
            >
              Start a Project
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-black/10 dark:border-white/15 text-[var(--text-primary)] bg-white/75 dark:bg-slate-900/75 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2B4DFF]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mt-3 mx-auto max-w-md glass-surface-strong liquid-rim rounded-[2rem] p-5 flex flex-col gap-3">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={currentPath === '/' ? link.href : `/${link.href}`}
                onClick={(e) => handleNavClick(link.href, e)}
                className="px-4 py-3 rounded-2xl text-base font-medium text-[var(--text-primary)] hover:bg-[#2B4DFF]/8 dark:hover:bg-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="h-px bg-black/10 dark:bg-white/10 my-1" />

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/10 dark:border-white/15 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#2B4DFF]" /> : <Moon className="w-4 h-4 text-[#2B4DFF]" />}
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartProject();
              }}
              className="btn-blue rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              Start a Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
