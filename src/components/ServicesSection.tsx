import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import { SERVICE_PATH_BY_TITLE, type ServiceRoutePath } from '../config/servicePages';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
  onNavigateService?: (path: ServiceRoutePath) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onEnquireService,
  onNavigateService,
}) => {
  const [expandedId, setExpandedId] = useState<string>(AGENCY_CONFIG.services[0].id);

  return (
    <section id="services" className="py-20 sm:py-32 bg-[var(--bg-subtle)] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-100px] bottom-12 w-[480px] h-[480px] rounded-full bg-[#2B4DFF]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-80px] top-16 w-[360px] h-[360px] rounded-full bg-sky-400/12 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
              Capabilities
            </p>
            <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
              Six specialized services built to scale together.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            Thumbnails, Reel Editing, Meta &amp; Google Ads, Website Developing, SMM, and Influencer Marketing under one studio roof.
          </p>
        </div>

        {/* Balanced 3x2 Curved Liquid Glass Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AGENCY_CONFIG.services.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <article
                key={service.id}
                className="glass-surface liquid-rim rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_22px_52px_rgba(43,77,255,0.14)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <span className="font-mono-tabular text-xs font-semibold text-[#2B4DFF] dark:text-[#6B85FF]">
                      {service.number}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? '' : service.id)}
                      aria-expanded={isExpanded}
                      aria-label={`Toggle details for ${service.title}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer whitespace-nowrap"
                    >
                      <span>{isExpanded ? 'Hide scope' : 'View scope'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#2B4DFF]' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] mb-2">
                    {SERVICE_PATH_BY_TITLE[service.title] ? (
                      <a
                        href={SERVICE_PATH_BY_TITLE[service.title]}
                        onClick={(e) => {
                          if (onNavigateService) {
                            e.preventDefault();
                            onNavigateService(SERVICE_PATH_BY_TITLE[service.title]);
                          }
                        }}
                        className="hover:text-[#2B4DFF] dark:hover:text-[#6B85FF] transition-colors focus-visible:outline-2 focus-visible:outline-[#2B4DFF] rounded-sm"
                      >
                        {service.title}
                      </a>
                    ) : (
                      service.title
                    )}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-5">
                    {service.tagline}
                  </p>

                  <ul
                    hidden={!isExpanded}
                    className="space-y-2.5 mb-6 pt-4 border-t border-black/8 dark:border-white/10"
                  >
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                      >
                        <Check className="w-4 h-4 text-[#2B4DFF] dark:text-[#6B85FF] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-black/8 dark:border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[var(--text-secondary)] truncate">
                    {service.outcome}
                  </span>
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.title)}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-[#EEF2FF] dark:bg-[#2B4DFF]/20 text-[#2B4DFF] dark:text-[#849BFF] hover:bg-[#2B4DFF] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2B4DFF]"
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
