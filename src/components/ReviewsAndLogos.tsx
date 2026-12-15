import React from 'react';
import { Star } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

export const ReviewsAndLogos: React.FC = () => {
  const marqueeReviews = [...AGENCY_CONFIG.reviews, ...AGENCY_CONFIG.reviews];

  return (
    <>
      {/* SECTION 11: CLIENT REVIEWS MARQUEE (Strictly Placeholder Content) */}
      <section id="reviews" className="py-20 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-12">
          <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
            Client Reviews
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
              Spaces reserved for verified client stories.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-sm">
              Edit <code className="font-mono-tabular text-[#2B4DFF] dark:text-[#6B85FF]">AGENCY_CONFIG.reviews</code> to paste genuine client testimonials.
            </p>
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="marquee-track-slow gap-6 px-3">
            {marqueeReviews.map((review, index) => (
              <article
                key={`${review.id}-${index}`}
                className="w-[330px] sm:w-[390px] shrink-0 glass-surface liquid-rim rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-1 text-[#2B4DFF] dark:text-[#6B85FF]" aria-label={`${review.stars} out of 5 stars`}>
                      {Array.from({ length: review.stars }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    {review.isPlaceholder && (
                      <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                        Placeholder, replace with a real client review
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-primary)]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-black/8 dark:border-white/10">
                  <div className="font-display font-bold text-sm text-[var(--text-primary)]">
                    {review.name}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                    {review.role} · {review.company}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: TRUSTED BY (8 Editable Logo Slots) */}
      <section aria-label="Trusted by partners" className="py-16 bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Trusted by growing teams
            </h2>
            <span className="text-xs text-[var(--text-secondary)]">
              8 editable logo slots in AGENCY_CONFIG.clientLogos
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {AGENCY_CONFIG.clientLogos.map((logo) => (
              <div
                key={logo.id}
                className="h-20 rounded-[1.5rem] border border-dashed border-[#2B4DFF]/20 dark:border-white/15 bg-white/70 dark:bg-slate-900/40 flex items-center justify-center px-4"
              >
                {logo.imageUrl ? (
                  <img
                    src={logo.imageUrl}
                    alt={logo.label}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="max-h-10 w-auto object-contain"
                  />
                ) : (
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    {logo.label}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
