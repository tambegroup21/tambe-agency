import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  hasConfiguredWhatsApp,
  validateEnquiryForm,
  type EnquiryValidationErrors,
} from '../utils/agencyLogic';
import { GoogleFormsPanel } from './GoogleFormsPanel';

interface ContactSectionProps {
  preselectedService: string;
  selectedIndustry: string;
  onClearIndustry: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  selectedIndustry,
  onClearIndustry,
}) => {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(
    preselectedService || AGENCY_CONFIG.services[0].title
  );
  const [budget, setBudget] = useState(AGENCY_CONFIG.budgets[0]);
  const [description, setDescription] = useState('');
  const [preferredContact, setPreferredContact] = useState<string>(
    AGENCY_CONFIG.contactMethods[0]
  );
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submittedLinks, setSubmittedLinks] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
    name: string;
    service: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setServiceNeeded(preselectedService);
      setSubmittedLinks(null);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = {
      name,
      businessName,
      phone,
      email,
      serviceNeeded,
      budget,
      description,
      preferredContact,
      industry: selectedIndustry || undefined,
    };

    const validation = validateEnquiryForm(formData);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const whatsappUrl = buildWhatsAppEnquiryUrl(
      AGENCY_CONFIG.contact.whatsappNumber,
      formData,
      AGENCY_CONFIG.contact.email
    );
    const mailtoUrl = buildMailtoEnquiryUrl(AGENCY_CONFIG.contact.email, formData);

    setErrors({});
    setSubmittedLinks({
      whatsappUrl,
      mailtoUrl,
      name: name.trim(),
      service: serviceNeeded,
    });
  };

  return (
    <section id="contact" className="py-20 sm:py-32 bg-[var(--bg-subtle)] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-100px] top-20 w-[440px] h-[440px] rounded-full bg-[#2B4DFF]/14 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
            Start a Project
          </p>
          <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
            Tell us what you are building.
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            Enquiries go directly to our mobile WhatsApp desk and{' '}
            <a
              href={`mailto:${AGENCY_CONFIG.contact.email}`}
              className="font-semibold text-[var(--text-primary)] underline decoration-[#2B4DFF]/60 underline-offset-4"
            >
              {AGENCY_CONFIG.contact.email}
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Agency Details + Google Forms Workspace Sync */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-surface liquid-rim rounded-[2rem] p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {AGENCY_CONFIG.brand.fullName}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  {AGENCY_CONFIG.brand.tagline}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#2B4DFF] dark:text-[#6B85FF] shrink-0 mt-1" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">Location</div>
                    <div className="text-[var(--text-secondary)]">
                      {AGENCY_CONFIG.contact.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#2B4DFF] dark:text-[#6B85FF] shrink-0 mt-1" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">Phone &amp; WhatsApp</div>
                    <div className="font-mono-tabular text-[var(--text-secondary)]">
                      {AGENCY_CONFIG.contact.phoneDisplay}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#2B4DFF] dark:text-[#6B85FF] shrink-0 mt-1" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">Email</div>
                    <a
                      href={`mailto:${AGENCY_CONFIG.contact.email}`}
                      className="text-[var(--text-secondary)] hover:text-[#2B4DFF] transition-colors"
                    >
                      {AGENCY_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#2B4DFF] dark:text-[#6B85FF] shrink-0 mt-1" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">Working Hours</div>
                    <div className="text-[var(--text-secondary)]">
                      {AGENCY_CONFIG.contact.workingHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <GoogleFormsPanel />
          </div>

          {/* Right Column: Project Enquiry Form */}
          <div className="lg:col-span-7 glass-surface liquid-rim rounded-[2rem] p-6 sm:p-8">
            {submittedLinks ? (
              <div data-testid="enquiry-confirmation" className="space-y-6 py-4">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Brief Ready to Send</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2">
                    Thank you, {submittedLinks.name}.
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    Your enquiry for <strong className="text-[var(--text-primary)]">{submittedLinks.service}</strong> is formatted and ready. Send it straight to our mobile WhatsApp or email{' '}
                    <span className="font-medium text-[var(--text-primary)]">{AGENCY_CONFIG.contact.email}</span>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  {hasConfiguredWhatsApp(AGENCY_CONFIG.contact.whatsappNumber) && (
                    <a
                      href={submittedLinks.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-blue inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Directly on WhatsApp</span>
                    </a>
                  )}

                  <a
                    href={submittedLinks.mailtoUrl}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold ${
                      hasConfiguredWhatsApp(AGENCY_CONFIG.contact.whatsappNumber)
                        ? 'border border-black/15 dark:border-white/15 text-[var(--text-primary)] hover:border-[#2B4DFF]'
                        : 'btn-blue'
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmittedLinks(null)}
                  className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4 cursor-pointer"
                >
                  Edit enquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {selectedIndustry && (
                  <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#EEF2FF] dark:bg-[#2B4DFF]/20 px-4 py-2.5 text-xs">
                    <span className="font-medium text-[var(--text-primary)]">
                      Industry tag: <strong className="text-[#2B4DFF] dark:text-[#6B85FF]">{selectedIndustry}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={onClearIndustry}
                      className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Company or brand name"
                      className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@business.com"
                      className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                    >
                      Service Needed *
                    </label>
                    <select
                      id="contact-service"
                      value={serviceNeeded}
                      onChange={(e) => setServiceNeeded(e.target.value)}
                      className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                    >
                      {AGENCY_CONFIG.services.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="Multiple / Other">Multiple / Other</option>
                    </select>
                    {errors.serviceNeeded && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.serviceNeeded}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="contact-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                    >
                      {AGENCY_CONFIG.budgets.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="contact-description"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share your goals (thumbnails, reels, ads, website, SMM, or influencer campaign)..."
                    className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-medium text-[var(--text-secondary)] mb-2">
                    Preferred Contact Method
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {AGENCY_CONFIG.contactMethods.map((method) => {
                      const active = preferredContact === method;
                      return (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPreferredContact(method)}
                          className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#2B4DFF] bg-[#2B4DFF] text-white'
                              : 'border-black/10 dark:border-white/15 text-[var(--text-primary)] hover:border-[#2B4DFF]/50'
                          }`}
                        >
                          {method}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full btn-blue rounded-full px-7 py-4 text-base font-semibold flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B4DFF]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Prepare WhatsApp &amp; Email Brief</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
