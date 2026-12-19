import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, MessageCircle, Moon, Sun } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import { hasConfiguredWhatsApp, sanitizePhoneDigits } from '../utils/agencyLogic';

interface HeroSectionProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onStartProject: () => void;
  onExploreWork: () => void;
  onOpenStudioBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isDark,
  onToggleTheme,
  onStartProject,
  onExploreWork,
  onOpenStudioBooking,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [reelImgError, setReelImgError] = useState(false);
  const [adsImgError, setAdsImgError] = useState(false);
  const [influencerImgError, setInfluencerImgError] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const handleMouseMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx * 12, y: ny * 10 });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const whatsappConfigured = hasConfiguredWhatsApp(AGENCY_CONFIG.contact.whatsappNumber);
  const whatsappDirectUrl = `https://wa.me/${sanitizePhoneDigits(AGENCY_CONFIG.contact.whatsappNumber)}?text=${encodeURIComponent(
    'Hello Tambe Agency, I would like to discuss a project.'
  )}`;
  const emailDirectUrl = `mailto:${AGENCY_CONFIG.contact.email}?subject=${encodeURIComponent(
    'Project Enquiry — Tambe Agency'
  )}`;

  return (
    <section
      id="top"
      className="relative min-h-[92vh] pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden subtle-grain"
    >
      {/* Drifting Electric Blue & Sky Refraction Orbs behind liquid glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full bg-[#2B4DFF]/18 dark:bg-[#2B4DFF]/22 blur-[115px] orb-drift-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[-80px] w-[540px] h-[540px] rounded-full bg-sky-400/20 dark:bg-sky-500/14 blur-[120px] orb-drift-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-indigo-400/15 dark:bg-indigo-600/14 blur-[105px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Focal Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-sm font-medium text-[var(--text-secondary)] tracking-tight mb-5">
              {AGENCY_CONFIG.brand.regionTag} <span aria-hidden="true">·</span> {AGENCY_CONFIG.brand.tagline}
            </p>

            <h1 className="font-display font-extrabold text-[clamp(3.35rem,6.8vw,6.25rem)] leading-[0.95] tracking-[-0.045em] text-[var(--text-primary)] text-balance">
              {AGENCY_CONFIG.hero.headlineLine1}
              <br />
              Built to{' '}
              <span className="bg-gradient-to-r from-[#4F6DFF] via-[#2B4DFF] to-[#0EA5E9] bg-clip-text text-transparent">
                grow.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg sm:text-[20px] leading-[1.6] text-[var(--text-secondary)]">
              {AGENCY_CONFIG.hero.subtext}
            </p>

            {/* Primary & Secondary Liquid Pill Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="btn-blue inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B4DFF]"
              >
                <span>{AGENCY_CONFIG.hero.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="glass-surface liquid-rim inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-[var(--text-primary)] hover:border-[#2B4DFF]/50 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B4DFF]"
              >
                <span>{AGENCY_CONFIG.hero.secondaryCta}</span>
              </button>
            </div>

            {/* Quiet Workspace & Studio Controls Row */}
            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]">
              <a
                href={whatsappConfigured ? whatsappDirectUrl : emailDirectUrl}
                target={whatsappConfigured ? '_blank' : undefined}
                rel={whatsappConfigured ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[#2B4DFF] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#2B4DFF]" />
                <span>{whatsappConfigured ? 'WhatsApp Desk' : 'Email Desk'}</span>
              </a>

              <span aria-hidden="true" className="text-black/20 dark:text-white/20">
                /
              </span>

              <button
                type="button"
                onClick={onOpenStudioBooking}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[#2B4DFF] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#2B4DFF]" />
                <span>Book Studio Slot</span>
              </button>

              <span aria-hidden="true" className="text-black/20 dark:text-white/20">
                /
              </span>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[#2B4DFF] transition-colors whitespace-nowrap cursor-pointer"
              >
                {isDark ? (
                  <>
                    <Sun className="w-4 h-4 text-[#4F6DFF]" />
                    <span>Light Canvas</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#2B4DFF]" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Floating 3-Card Curved Liquid Glass Collage */}
          <div className="lg:col-span-5 relative">
            <div className="grid grid-cols-2 gap-4 items-stretch">
              {/* Tall Card 1: Reel Editing */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.45}px, 0)`,
                }}
                className="col-span-1 row-span-2 glass-surface liquid-rim rounded-[2rem] p-2 sm:p-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className="relative h-72 sm:h-80 rounded-[1.5rem] overflow-hidden bg-gradient-to-br from-blue-50 via-white to-sky-100 dark:from-slate-800 dark:to-slate-900">
                  {!reelImgError ? (
                    <img
                      src={AGENCY_CONFIG.hero.reelStudioImage}
                      alt="Tambe Agency reel editing and vertical video production studio"
                      width={896}
                      height={1200}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setReelImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#4F6DFF]/30 to-[#2B4DFF]/20 p-4 text-center">
                      <span className="font-display font-bold text-sm text-[var(--text-primary)]">
                        Reel Editing Studio
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent pt-10 p-3.5 sm:p-4">
                    <p className="text-[11px] sm:text-xs font-medium text-sky-200">Reel Editing</p>
                    <p className="font-display text-sm font-semibold text-white leading-snug">
                      Short-Form Viral Cuts
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Meta & Google Ads */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * -0.35}px, ${parallax.y * -0.35}px, 0)`,
                }}
                className="col-span-1 glass-surface liquid-rim rounded-[2rem] p-2 sm:p-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className="relative h-[138px] sm:h-36 rounded-[1.5rem] overflow-hidden bg-gradient-to-br from-slate-100 to-blue-50 dark:from-slate-800 dark:to-slate-900">
                  {!adsImgError ? (
                    <img
                      src={AGENCY_CONFIG.hero.adsDashboardImage}
                      alt="Tambe Agency Meta and Google Ads conversion analytics dashboard"
                      width={1200}
                      height={896}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setAdsImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-200/40 to-sky-100/40 p-3 text-center">
                      <span className="font-display font-semibold text-xs">Meta &amp; Google Ads</span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent pt-8 p-3">
                    <p className="text-[11px] font-medium text-sky-200">Meta &amp; Google Ads</p>
                    <p className="font-display text-xs font-semibold text-white leading-snug">
                      ROAS &amp; Lead Funnels
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3: Influencer Marketing Agency */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.3}px, ${parallax.y * -0.25}px, 0)`,
                }}
                className="col-span-1 glass-surface liquid-rim rounded-[2rem] p-2 sm:p-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className="relative h-[138px] sm:h-36 rounded-[1.5rem] overflow-hidden bg-gradient-to-br from-slate-900 to-blue-950">
                  {!influencerImgError ? (
                    <img
                      src={AGENCY_CONFIG.hero.influencerImage}
                      alt="Tambe Agency influencer marketing creator campaign direction"
                      width={1200}
                      height={896}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setInfluencerImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2B4DFF]/30 to-slate-900 p-3 text-center">
                      <span className="font-display font-semibold text-xs text-white">
                        Influencer Marketing
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent pt-8 p-3">
                    <p className="text-[11px] font-medium text-sky-200">Influencer Agency</p>
                    <p className="font-display text-xs font-semibold text-white leading-snug">
                      Creator Collaborations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
