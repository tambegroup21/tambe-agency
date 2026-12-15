import React, { useEffect, useRef, useState } from 'react';
import { Compass, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { AGENCY_CONFIG, type StatItem } from '../config/agencyConfig';

const TILE_ICONS = [Compass, Layers, Sparkles, TrendingUp];

const StatCounter: React.FC<{ stat: StatItem; visible: boolean }> = ({ stat, visible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible || stat.targetNumber <= 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCount(stat.targetNumber);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * stat.targetNumber));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [visible, stat.targetNumber]);

  const formatted =
    stat.targetNumber > 0 ? `${count}${stat.suffix}` : stat.displayFallback;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="font-display font-extrabold text-4xl sm:text-5xl tracking-[-0.04em] text-[var(--text-primary)] font-mono-tabular">
        {formatted}
      </div>
      <div className="text-sm font-medium text-[var(--text-secondary)]">
        {stat.label}
      </div>
      {stat.isPlaceholder && stat.targetNumber === 0 && (
        <span className="text-[11px] text-[#2B4DFF] dark:text-[#6B85FF]">
          Placeholder · edit in config
        </span>
      )}
    </div>
  );
};

export const AboutAndStats: React.FC = () => {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 sm:py-32 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-24 w-[420px] h-[420px] rounded-full bg-[#2B4DFF]/12 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
              About Tambe Agency
            </p>
            <h2 className="font-display font-bold text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
              {AGENCY_CONFIG.about.headline}
            </h2>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1.5">
                {AGENCY_CONFIG.about.thinkTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {AGENCY_CONFIG.about.thinkDescription}
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1.5">
                {AGENCY_CONFIG.about.doTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {AGENCY_CONFIG.about.doDescription}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Liquid Glass Bento Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {AGENCY_CONFIG.about.tiles.map((tile, index) => {
            const Icon = TILE_ICONS[index % TILE_ICONS.length];
            return (
              <div
                key={tile.code}
                className="group glass-surface liquid-rim rounded-[2rem] p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(43,77,255,0.14)]"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono-tabular text-xs font-semibold tracking-wider text-[#2B4DFF] dark:text-[#6B85FF]">
                    {tile.code}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#EEF2FF] dark:bg-[#2B4DFF]/20 flex items-center justify-center text-[#2B4DFF] dark:text-[#7A92FF] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
                  {tile.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {tile.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Wide Liquid Glass Stats Strip */}
        <div
          ref={statsRef}
          className="glass-surface liquid-rim rounded-[2rem] p-7 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {AGENCY_CONFIG.stats.map((stat) => (
            <StatCounter key={stat.id} stat={stat} visible={statsVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};
