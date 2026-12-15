import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';

interface ProcessAndIndustriesProps {
  selectedIndustry: string;
  onSelectIndustry: (industry: string) => void;
}

export const ProcessAndIndustries: React.FC<ProcessAndIndustriesProps> = ({
  selectedIndustry,
  onSelectIndustry,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = AGENCY_CONFIG.processSteps[activeStepIndex];

  return (
    <>
      {/* SECTION 9: 5-STEP PROCESS TIMELINE */}
      <section aria-label="Our process" className="py-20 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
                How We Work
              </p>
              <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] text-balance mb-5">
                Five stages from clarity to scale.
              </h2>
              <div className="glass-surface liquid-rim rounded-[2rem] p-6">
                <div className="font-mono-tabular text-xs font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-2">
                  Step {currentStep.step} · {currentStep.title}
                </div>
                <p className="text-base text-[var(--text-primary)] leading-relaxed mb-4">
                  {currentStep.summary}
                </p>
                <div className="text-xs text-[var(--text-secondary)]">
                  Deliverable: <span className="font-semibold text-[var(--text-primary)]">{currentStep.deliverable}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {AGENCY_CONFIG.processSteps.map((step, index) => {
                const isActive = index === activeStepIndex;
                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveStepIndex(index)}
                    className={`w-full text-left rounded-[2rem] p-6 transition-all duration-200 border cursor-pointer ${
                      isActive
                        ? 'glass-surface liquid-rim border-[#2B4DFF] shadow-[0_16px_38px_rgba(43,77,255,0.14)]'
                        : 'border-black/8 dark:border-white/10 bg-[var(--bg-subtle)] hover:border-[#2B4DFF]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono-tabular text-sm font-bold ${
                            isActive ? 'text-[#2B4DFF] dark:text-[#6B85FF]' : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          {step.step}
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                          {step.title}
                        </h3>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          isActive ? 'text-[#2B4DFF] translate-x-1' : 'text-[var(--text-secondary)]'
                        }`}
                      />
                    </div>
                    <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {step.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: INDUSTRIES */}
      <section aria-label="Industries we serve" className="py-16 sm:py-24 bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-2">
                Industries
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[var(--text-primary)]">
                Built for ambitious sectors across Maharashtra.
              </h2>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              Select an industry to pre-tag your project brief.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {AGENCY_CONFIG.industries.map((industry) => {
              const selected = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => onSelectIndustry(selected ? '' : industry)}
                  className={`text-left rounded-[1.5rem] px-5 py-4 border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                    selected
                      ? 'border-[#2B4DFF] bg-[#EEF2FF] dark:bg-[#2B4DFF]/20 text-[var(--text-primary)]'
                      : 'glass-surface liquid-rim hover:border-[#2B4DFF]/45 text-[var(--text-primary)]'
                  }`}
                >
                  <span className="text-sm font-semibold">{industry}</span>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      selected ? 'bg-[#2B4DFF]' : 'bg-black/15 dark:bg-white/20'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
