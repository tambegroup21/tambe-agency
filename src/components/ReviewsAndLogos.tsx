import React from 'react';
import { ShieldCheck, Star } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

const WORKING_STANDARDS = [
  {
    code: 'OWNERSHIP',
    title: '100% Account Ownership',
    detail:
      'Meta Ads, Google Ads, analytics tags, and creative source files stay under your brand’s own accounts and billing.',
  },
  {
    code: 'TURNAROUND',
    title: 'Predictable Delivery Rhythm',
    detail:
      'YouTube thumbnails and reel edits follow clear 24–72 hour review cycles, with monthly calendars approved before posting.',
  },
  {
    code: 'REVIEW',
    title: 'Approval Before Publishing',
    detail:
      'Every ad creative, Instagram carousel, creator brief, and landing page copy deck goes through your sign-off first.',
  },
  {
    code: 'REGIONAL',
    title: 'Maharashtra & Pan-India Focus',
    detail:
      'Remote-ready studio workflow supporting Marathi, Hindi, and English content for local businesses and online brands.',
  },
  {
    code: 'TRANSPARENCY',
    title: 'Clear Reporting Without Fluff',
    detail:
      'Plain-language summaries tracking enquiry intent, watch retention, CTR, and ad spend instead of vanity impressions.',
  },
  {
    code: 'ALIGNMENT',
    title: 'One Unified Creative Team',
    detail:
      'Thumbnails, reels, websites, SMM, ads, and creators share one visual direction so campaigns feel cohesive everywhere.',
  },
];

const SUPPORTED_PLATFORMS = [
  'YouTube',
  'Instagram Reels',
  'Meta Ads',
  'Google Search Ads',
  'Facebook',
  'LinkedIn',
  'Custom React Websites',
  'WhatsApp Lead Funnels',
];

export const ReviewsAndLogos: React.FC = () => {
  const verifiedReviews = AGENCY_CONFIG.reviews.filter((review) => !review.isPlaceholder);
  const realLogos = AGENCY_CONFIG.clientLogos.filter((logo) => Boolean(logo.imageUrl));

  return (
    <>
      {/* SECTION 11: VERIFIED CLIENT REVIEWS OR HONEST AGENCY WORKING STANDARDS */}
      <section id="reviews" className="py-20 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 mb-12">
          <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
            {verifiedReviews.length > 0 ? 'Client Reviews' : 'How We Earn Trust'}
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
              {verifiedReviews.length > 0
                ? 'Feedback from teams we work with.'
                : 'Built on transparent execution and full ownership.'}
            </h2>
            {verifiedReviews.length === 0 && (
              <p className="text-sm text-[var(--text-secondary)] max-w-sm">
                We only publish verified client testimonials. Here are the operating standards every project follows from day one.
              </p>
            )}
          </div>
        </div>

        {verifiedReviews.length > 0 ? (
          <div className="overflow-hidden">
            <div className="marquee-track-slow gap-6 px-3">
              {[...verifiedReviews, ...verifiedReviews].map((review, index) => (
                <article
                  key={`${review.id}-${index}`}
                  aria-hidden={index >= verifiedReviews.length ? true : undefined}
                  className="w-[330px] sm:w-[390px] shrink-0 glass-surface liquid-rim rounded-[2rem] p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#2B4DFF] dark:text-[#6B85FF] mb-4"
                      aria-label={`${review.stars} out of 5 stars`}
                    >
                      {Array.from({ length: review.stars }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-4 h-4 fill-current" />
                      ))}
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
        ) : (
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WORKING_STANDARDS.map((item) => (
              <article
                key={item.code}
                className="glass-surface liquid-rim rounded-[2rem] p-6 sm:p-7 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-xs font-semibold tracking-wider text-[#2B4DFF] dark:text-[#6B85FF]">
                    {item.code}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#2B4DFF] dark:text-[#6B85FF]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 12: VERIFIED PARTNER LOGOS OR PLATFORMS WE EXECUTE ACROSS */}
      <section
        aria-label={realLogos.length > 0 ? 'Trusted by partners' : 'Platforms and channels we support'}
        className="py-16 bg-[var(--bg-subtle)]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {realLogos.length > 0
                ? 'Trusted by growing teams'
                : 'Platforms & channels we execute across'}
            </h2>
            {realLogos.length === 0 && (
              <span className="text-xs text-[var(--text-secondary)]">
                Coordinated content, ads &amp; web delivery
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {realLogos.length > 0
              ? realLogos.map((logo) => (
                  <div
                    key={logo.id}
                    className="h-20 rounded-[1.5rem] border border-black/8 dark:border-white/15 bg-white/70 dark:bg-slate-900/40 flex items-center justify-center px-4"
                  >
                    <img
                      src={logo.imageUrl}
                      alt={logo.label}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="max-h-10 w-auto object-contain"
                    />
                  </div>
                ))
              : SUPPORTED_PLATFORMS.map((platform) => (
                  <div
                    key={platform}
                    className="h-20 rounded-[1.5rem] border border-[#2B4DFF]/15 dark:border-white/15 bg-white/70 dark:bg-slate-900/40 flex items-center justify-center px-4 text-center"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                      {platform}
                    </span>
                  </div>
                ))}
          </div>
        </div>
      </section>
    </>
  );
};
