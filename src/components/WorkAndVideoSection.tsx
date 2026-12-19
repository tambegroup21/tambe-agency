import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import {
  AGENCY_CONFIG,
  type ProjectCategory,
  type ProjectItem,
} from '../config/agencyConfig';
import { filterProjects, sanitizeSafeExternalUrl } from '../utils/agencyLogic';

interface WorkAndVideoSectionProps {
  onEnquireWork: (category: string) => void;
}

export const WorkAndVideoSection: React.FC<WorkAndVideoSectionProps> = ({
  onEnquireWork,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [videoPosterError, setVideoPosterError] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        setVideoModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleProjects = filterProjects(AGENCY_CONFIG.projects, activeCategory);

  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <>
      {/* SECTION 7: OUR WORK */}
      <section id="work" className="py-20 sm:py-32 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-12 w-[540px] h-[340px] rounded-full bg-[#2B4DFF]/10 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
                Our Work
              </p>
              <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
                Selected projects &amp; studio concepts.
              </h2>
            </div>

            {/* Interactive Liquid Glass Category Filter Bar */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 p-2 rounded-[1.5rem] glass-surface liquid-rim"
            >
              {AGENCY_CONFIG.portfolioCategories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'btn-blue shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Portfolio Grid */}
          <div
            data-testid="portfolio-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleProjects.map((project, idx) => {
              const showImage = Boolean(project.imageUrl) && !failedImages[project.id];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group text-left glass-surface liquid-rim rounded-[2rem] p-3 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_22px_52px_rgba(43,77,255,0.16)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2B4DFF]"
                >
                  {/* Visual Showcase Area */}
                  <div
                    className={`relative aspect-[4/3] w-full rounded-[1.5rem] overflow-hidden bg-gradient-to-br ${project.gradientClass} border border-black/5 dark:border-white/10`}
                  >
                    {showImage && (
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} — ${project.category} showcase by Tambe Agency`}
                        width={1200}
                        height={896}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(project.id)}
                        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    )}

                    <div
                      className={`absolute inset-0 flex flex-col justify-between p-5 ${
                        showImage
                          ? 'bg-gradient-to-t from-black/90 via-black/20 to-black/55'
                          : ''
                      }`}
                    >
                      <div
                        className={`flex items-center justify-between gap-2 text-xs ${
                          showImage ? 'text-white/90' : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        <span
                          className={`font-mono-tabular font-semibold ${
                            showImage ? 'text-white' : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-medium">
                          {project.isPlaceholder ? 'Studio Concept' : 'Case Study'}
                        </span>
                      </div>

                      <div>
                        <p
                          className={`text-xs font-medium mb-1 ${
                            showImage ? 'text-sky-200' : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          {project.category}
                        </p>
                        <p
                          className={`font-display text-lg sm:text-xl font-bold leading-snug ${
                            showImage ? 'text-white' : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {project.title}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Meta Footer */}
                  <div className="px-2.5 pt-4 pb-2 flex items-center justify-between gap-3">
                    <span className="text-xs text-[var(--text-secondary)] truncate">
                      {project.deliverables.join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B4DFF] dark:text-[#6B85FF] whitespace-nowrap shrink-0">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: VIDEO SHOWCASE */}
      <section aria-label="Video showreel" className="pb-20 sm:pb-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="glass-surface liquid-rim rounded-[2.25rem] p-3 sm:p-4 overflow-hidden">
            <div className="relative h-[320px] sm:h-[460px] rounded-[1.75rem] overflow-hidden bg-slate-900">
              {!videoPosterError ? (
                <img
                  src={AGENCY_CONFIG.videoShowcase.posterImage}
                  alt="Tambe Agency reel editing and studio production showcase"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setVideoPosterError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 flex flex-col justify-between p-6 sm:p-10">
                <div className="flex items-center justify-between text-xs font-medium text-white/85">
                  <span>{AGENCY_CONFIG.videoShowcase.durationLabel}</span>
                  <span>
                    {AGENCY_CONFIG.videoShowcase.videoUrl
                      ? 'Stream Ready'
                      : 'Request private reel deck'}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="max-w-xl">
                    <h3 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight mb-2">
                      {AGENCY_CONFIG.videoShowcase.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                      {AGENCY_CONFIG.videoShowcase.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    aria-label="Play agency showreel video"
                    className="btn-blue inline-flex items-center gap-3 rounded-full px-6 py-4 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-end"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Watch Showreel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-surface-strong liquid-rim w-full max-w-2xl rounded-[2.25rem] p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full border border-black/10 dark:border-white/15 bg-white/90 dark:bg-slate-900/90 flex items-center justify-center text-[var(--text-primary)] hover:border-[#2B4DFF] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              className={`relative aspect-[16/10] w-full rounded-[1.5rem] overflow-hidden bg-gradient-to-br ${selectedProject.gradientClass} border border-black/5 dark:border-white/10 mb-6`}
            >
              {selectedProject.imageUrl && !failedImages[selectedProject.id] && (
                <img
                  src={selectedProject.imageUrl}
                  alt={`${selectedProject.title} — ${selectedProject.category} preview`}
                  width={1200}
                  height={896}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed(selectedProject.id)}
                  className="w-full h-full object-cover"
                />
              )}
              <div
                className={`absolute inset-0 p-6 flex flex-col justify-between ${
                  selectedProject.imageUrl && !failedImages[selectedProject.id]
                    ? 'bg-gradient-to-t from-black/90 via-black/15 to-black/55'
                    : ''
                }`}
              >
                <span
                  className={`text-xs font-medium ${
                    selectedProject.imageUrl && !failedImages[selectedProject.id]
                      ? 'text-white/90'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {selectedProject.category} ·{' '}
                  {selectedProject.isPlaceholder ? 'Studio Concept' : 'Featured'}
                </span>
                <p
                  className={`font-display text-2xl font-bold ${
                    selectedProject.imageUrl && !failedImages[selectedProject.id]
                      ? 'text-white'
                      : 'text-[var(--text-primary)]'
                  }`}
                >
                  {selectedProject.title}
                </p>
              </div>
            </div>

            <h3 id="lightbox-title" className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
              {selectedProject.title}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-5">
              {selectedProject.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)] mb-7">
              <span>Deliverables:</span>
              <span>{selectedProject.deliverables.join(' · ')}</span>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-full border border-black/15 dark:border-white/15 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const category = selectedProject.category;
                  setSelectedProject(null);
                  onEnquireWork(category);
                }}
                className="btn-blue rounded-full px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Enquire about similar work
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Showcase Modal */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="glass-surface-strong liquid-rim w-full max-w-3xl rounded-[2.25rem] p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <h3 id="video-modal-title" className="font-display text-xl font-bold text-[var(--text-primary)]">
                {AGENCY_CONFIG.videoShowcase.title}
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close video modal"
                className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {sanitizeSafeExternalUrl(AGENCY_CONFIG.videoShowcase.videoUrl) ? (
              <div className="aspect-video rounded-[1.5rem] overflow-hidden bg-black">
                <iframe
                  src={sanitizeSafeExternalUrl(AGENCY_CONFIG.videoShowcase.videoUrl)}
                  title={AGENCY_CONFIG.videoShowcase.title}
                  className="w-full h-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="aspect-video rounded-[1.5rem] bg-[var(--bg-subtle)] border border-black/10 dark:border-white/10 flex flex-col items-center justify-center text-center p-8">
                <Play className="w-10 h-10 text-[#2B4DFF] mb-3" />
                <p className="font-display text-lg font-bold text-[var(--text-primary)] mb-2">
                  Showreel Available on Request
                </p>
                <p className="max-w-md text-sm text-[var(--text-secondary)] mb-5">
                  Email{' '}
                  <a
                    href={`mailto:${AGENCY_CONFIG.contact.email}?subject=${encodeURIComponent('Request: Tambe Agency Reel Editing Showreel')}`}
                    className="font-semibold text-[#2B4DFF] hover:underline"
                  >
                    {AGENCY_CONFIG.contact.email}
                  </a>{' '}
                  to receive our latest short-form reel and ad creative sample deck.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
