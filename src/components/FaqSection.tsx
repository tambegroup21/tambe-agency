import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="py-20 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-12">
          <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
            Questions &amp; Answers
          </p>
          <h2 className="font-display font-bold text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
            Clear answers before we start.
          </h2>
        </div>

        <div className="space-y-3.5">
          {AGENCY_CONFIG.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="glass-surface liquid-rim rounded-[1.75rem] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2B4DFF]"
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
  );
};
