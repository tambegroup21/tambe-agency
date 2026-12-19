import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import {
  SERVICE_PAGES,
  type AgencyRoutePath,
  type ServicePageContent,
} from '../config/servicePages';
import { filterProjects, hasConfiguredWhatsApp, sanitizePhoneDigits } from '../utils/agencyLogic';

interface ServiceLandingPageProps {
  page: ServicePageContent;
  onNavigate: (path: AgencyRoutePath, options?: { hash?: string; preselectService?: string }) => void;
}

export const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({
  page,
  onNavigate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const relatedProjects = filterProjects(AGENCY_CONFIG.projects, page.portfolioCategory);
  const otherServices = SERVICE_PAGES.filter((item) => item.path !== page.path);
  const proseServiceName = page.serviceTitle.replace(/\s+Agency$/i, '');
  const ctaArticle = /^[aeiou]/i.test(proseServiceName) ? 'an' : 'a';
  const whatsappConfigured = hasConfiguredWhatsApp(AGENCY_CONFIG.contact.whatsappNumber);
  const whatsappDirectUrl = `https://wa.me/${sanitizePhoneDigits(
    AGENCY_CONFIG.contact.whatsappNumber
  )}?text=${encodeURIComponent(
    `Hello Tambe Agency, I would like to discuss ${page.serviceTitle}.`
  )}`;

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: AgencyRoutePath,
    options?: { hash?: string; preselectService?: string }
  ) => {
    e.preventDefault();
    onNavigate(path, options);
  };

  return (
    <div className="relative overflow-hidden subtle-grain">
      {/* Subtle Blue Refraction Orbs matching homepage aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#2B4DFF]/16 dark:bg-[#2B4DFF]/20 blur-[115px] orb-drift-a"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-[-80px] w-[460px] h-[460px] rounded-full bg-sky-400/16 dark:bg-sky-500/12 blur-[120px] orb-drift-b"
      />

      {/* Hero / Service Intro */}
      <section className="relative z-10 pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[#2B4DFF] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Tambe Agency</span>
            </a>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
            <a
              href="/#services"
              onClick={(e) => handleLinkClick(e, '/', { hash: '#services' })}
              className="hover:text-[#2B4DFF] transition-colors"
            >
              Services
            </a>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
            <span aria-current="page" className="font-semibold text-[#2B4DFF] dark:text-[#6B85FF]">
              {page.serviceTitle}
            </span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-4">
              {page.eyebrow} · {AGENCY_CONFIG.brand.regionTag}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[0.98] tracking-[-0.04em] text-[var(--text-primary)] text-balance">
              {page.h1}
            </h1>
            <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[var(--text-secondary)]">
              {page.heroSummary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="/#contact"
                onClick={(e) =>
                  handleLinkClick(e, '/', {
                    hash: '#contact',
                    preselectService: page.enquiryServiceValue,
                  })
                }
                className="btn-blue inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold whitespace-nowrap shrink-0"
              >
                <span>Start {ctaArticle} {proseServiceName} Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="/#studio"
                onClick={(e) => handleLinkClick(e, '/', { hash: '#studio' })}
                className="glass-surface liquid-rim inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-[var(--text-primary)] hover:border-[#2B4DFF]/50 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4 text-[#2B4DFF]" />
                <span>Book Studio Slot</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-[var(--text-secondary)]">
              {whatsappConfigured && (
                <>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[#2B4DFF] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#2B4DFF]" />
                    <span>WhatsApp Desk</span>
                  </a>
                  <span aria-hidden="true" className="text-black/20 dark:text-white/20">
                    /
                  </span>
                </>
              )}
              <a
                href={`mailto:${AGENCY_CONFIG.contact.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] hover:text-[#2B4DFF] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#2B4DFF]" />
                <span>{AGENCY_CONFIG.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Deliverables */}
      <section className="relative z-10 py-16 sm:py-24 bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-2">
                Service Overview
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
                How Tambe Agency approaches {proseServiceName}
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {page.overviewParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="glass-surface liquid-rim rounded-[2rem] p-6">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-3">
                Built For
              </h3>
              <ul className="space-y-2.5">
                {page.idealFor.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <Check className="w-4 h-4 text-[#2B4DFF] dark:text-[#6B85FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 glass-surface liquid-rim rounded-[2rem] p-6 sm:p-8">
            <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-2">
              Scope &amp; Deliverables
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-5">
              What is included
            </h2>
            <ul className="space-y-3.5">
              {page.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-primary)] pb-3.5 border-b border-black/8 dark:border-white/10 last:border-b-0 last:pb-0"
                >
                  <Check className="w-4 h-4 text-[#2B4DFF] dark:text-[#6B85FF] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Step Service Workflow */}
      <section className="relative z-10 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-2">
              Workflow
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
              From brief to delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.process.map((step) => (
              <article
                key={step.step}
                className="glass-surface liquid-rim rounded-[2rem] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#2B4DFF] dark:text-[#6B85FF]">
                    {step.step}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mt-3 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Portfolio / Studio Concept Examples */}
      {relatedProjects.length > 0 && (
        <section className="relative z-10 py-16 sm:py-24 bg-[var(--bg-subtle)]">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-2">
                  Visual Direction
                </p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
                  {proseServiceName} studio examples
                </h2>
              </div>
              <a
                href="/#work"
                onClick={(e) => handleLinkClick(e, '/', { hash: '#work' })}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] hover:underline"
              >
                <span>View full studio showcase</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((project) => {
                const showImage = Boolean(project.imageUrl) && !failedImages[project.id];
                return (
                  <article
                    key={project.id}
                    className="glass-surface liquid-rim rounded-[2rem] p-4 flex flex-col justify-between"
                  >
                    <div
                      className={`relative aspect-[4/3] w-full rounded-[1.5rem] overflow-hidden bg-gradient-to-br ${project.gradientClass} border border-black/5 dark:border-white/10 mb-4`}
                    >
                      {showImage && (
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} — ${project.category} concept by Tambe Agency`}
                          width={1200}
                          height={896}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 p-5 flex flex-col justify-between">
                        <span className="text-xs font-medium text-white/85">
                          {project.isPlaceholder ? 'Studio Concept' : 'Featured Work'}
                        </span>
                        <h3 className="font-display text-xl font-bold text-white">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3 px-1">
                      {project.summary}
                    </p>
                    <div className="flex items-center justify-between gap-3 px-1 pt-2 border-t border-black/8 dark:border-white/10 text-xs">
                      <span className="text-[var(--text-secondary)]">
                        {project.deliverables.join(' · ')}
                      </span>
                      <a
                        href="/#contact"
                        onClick={(e) =>
                          handleLinkClick(e, '/', {
                            hash: '#contact',
                            preselectService: page.enquiryServiceValue,
                          })
                        }
                        className="font-semibold text-[#2B4DFF] dark:text-[#6B85FF] hover:underline whitespace-nowrap"
                      >
                        Request brief
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Service FAQs */}
      <section className="relative z-10 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-2">
              Service FAQs
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
              Common questions about {proseServiceName}
            </h2>
          </div>

          <div className="space-y-3.5">
            {page.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="glass-surface liquid-rim rounded-[1.75rem] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#2B4DFF] dark:text-[#6B85FF] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    hidden={!isOpen}
                    className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Other Tambe Agency Services (Internal Links) */}
      <section className="relative z-10 py-16 sm:py-20 bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-2">
                Explore All Services
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
                Other capabilities from Tambe Agency
              </h2>
            </div>
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] hover:underline"
            >
              Back to Tambe Agency Home
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className="group glass-surface liquid-rim rounded-[1.5rem] p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-all"
              >
                <div>
                  <div className="font-display font-bold text-base text-[var(--text-primary)] group-hover:text-[#2B4DFF] transition-colors mb-1.5">
                    {item.serviceTitle}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.heroSummary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B4DFF] dark:text-[#6B85FF]">
                  <span>Explore service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
