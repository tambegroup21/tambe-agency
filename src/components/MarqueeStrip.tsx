import React from 'react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

export const MarqueeStrip: React.FC = () => {
  return (
    <section
      aria-label="Core disciplines"
      className="py-6 bg-[var(--bg-subtle)] overflow-hidden"
    >
      <div className="marquee-track items-center">
        <div className="flex items-center shrink-0">
          {AGENCY_CONFIG.marqueeItems.map((item) => (
            <div key={item} className="flex items-center shrink-0">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] px-6 whitespace-nowrap">
                {item}
              </span>
              <span aria-hidden="true" className="text-[#2B4DFF] text-lg select-none">
                ✦
              </span>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="flex items-center shrink-0">
          {AGENCY_CONFIG.marqueeItems.map((item) => (
            <div key={`dup-${item}`} className="flex items-center shrink-0">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] px-6 whitespace-nowrap">
                {item}
              </span>
              <span className="text-[#2B4DFF] text-lg select-none">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
