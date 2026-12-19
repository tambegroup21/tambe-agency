import React from 'react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import { SERVICE_PAGES, type AgencyRoutePath } from '../config/servicePages';
import { sanitizeSocialProfileUrl } from '../utils/agencyLogic';

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onStartProject: () => void;
  onNavigate?: (path: AgencyRoutePath) => void;
}

const SocialIcon: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.1V8.9L15.4 12 10 15.1Z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
          <path d="M6.9 8.6a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.3 10.2h3.2V19H5.3v-8.8Zm5.2 0h3.1v1.2h.1c.4-.8 1.5-1.5 3-1.5 3.2 0 3.8 2.1 3.8 4.8V19h-3.2v-3.8c0-.9 0-2.1-1.3-2.1s-1.5 1-1.5 2V19h-3.2v-8.8Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
          <path d="M18.2 3h3l-6.6 7.5L22.3 21h-6l-4.7-6.2L6.2 21h-3l7-8L2.7 3h6.2l4.2 5.6L18.2 3Zm-1 16.2h1.7L7.9 4.7H6.1l11.1 14.5Z" />
        </svg>
      );
  }
};

export const Footer: React.FC<FooterProps> = ({
  isDark,
  onToggleTheme,
  onStartProject,
  onNavigate,
}) => {
  return (
    <footer className="pt-20 pb-12 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Final Big Liquid Glass CTA Banner */}
        <div className="glass-surface liquid-rim rounded-[2.25rem] p-8 sm:p-14 text-center relative overflow-hidden mb-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[440px] h-[260px] rounded-full bg-[#2B4DFF]/18 blur-[95px]"
          />
          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
              {AGENCY_CONFIG.brand.regionTag}
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] tracking-[-0.04em] text-[var(--text-primary)] text-balance mb-5">
              Ready to build something impossible to ignore?
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] mb-8">
              Let’s unite thumbnails, reels, Meta &amp; Google Ads, websites, SMM, and influencer campaigns for your next stage of growth.
            </p>
            <button
              type="button"
              onClick={onStartProject}
              className="btn-blue inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Internal Service Navigation for Users & Crawlers */}
        <nav
          aria-label="Services"
          className="pb-6 flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs font-medium text-[var(--text-secondary)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="hover:text-[#2B4DFF] dark:hover:text-[#6B85FF] transition-colors"
          >
            Home
          </a>
          {SERVICE_PAGES.map((service) => (
            <a
              key={service.path}
              href={service.path}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(service.path);
                }
              }}
              className="hover:text-[#2B4DFF] dark:hover:text-[#6B85FF] transition-colors"
            >
              {service.serviceTitle}
            </a>
          ))}
        </nav>

        {/* Quiet Minimal Footer */}
        <div className="pt-8 border-t border-black/8 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
            <span className="font-display font-bold text-[var(--text-primary)]">
              {AGENCY_CONFIG.brand.wordmark}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${AGENCY_CONFIG.contact.email}`}
              className="hover:text-[#2B4DFF] transition-colors"
            >
              {AGENCY_CONFIG.contact.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>{AGENCY_CONFIG.brand.copyright}</span>
          </div>

          <div className="flex items-center gap-3">
            {AGENCY_CONFIG.socials.map((social) => {
              const safeHref = sanitizeSocialProfileUrl(social.url);
              if (!safeHref) return null;
              return (
                <a
                  key={social.name}
                  href={safeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full border border-black/10 dark:border-white/12 flex items-center justify-center text-[var(--text-secondary)] hover:text-[#2B4DFF] hover:border-[#2B4DFF] transition-colors"
                >
                  <SocialIcon name={social.name} />
                </a>
              );
            })}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-full border border-black/10 dark:border-white/12 flex items-center justify-center text-[var(--text-secondary)] hover:text-[#2B4DFF] hover:border-[#2B4DFF] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
