import React, { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import {
  buildWhatsAppBookingUrl,
  formatSlotAvailability,
  generateBookingReference,
  hasConfiguredWhatsApp,
  makeBookingKey,
  sanitizeBookingKeys,
  validateBookingForm,
  type StudioBookingValidationErrors,
} from '../utils/agencyLogic';

const STORAGE_KEY = 'tambe_studio_booked_slots_v1';
const SSR_FALLBACK_DATE = '2026-12-16';

function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

function loadSavedBookedKeys(defaultDate: string): string[] {
  const initialDefaults = AGENCY_CONFIG.studioBooking.initialBookedSlotIds.map((slotId) =>
    makeBookingKey(defaultDate, slotId)
  );
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialDefaults;
    const parsed = JSON.parse(raw);
    return sanitizeBookingKeys(parsed, initialDefaults);
  } catch {
    return initialDefaults;
  }
}

export const StudioBookingSection: React.FC = () => {
  const [defaultDate, setDefaultDate] = useState<string>(SSR_FALLBACK_DATE);
  const [bookedKeys, setBookedKeys] = useState<string[]>(() =>
    AGENCY_CONFIG.studioBooking.initialBookedSlotIds.map((slotId) =>
      makeBookingKey(SSR_FALLBACK_DATE, slotId)
    )
  );

  const [serviceId, setServiceId] = useState(AGENCY_CONFIG.studioBooking.services[0].id);
  const [date, setDate] = useState(SSR_FALLBACK_DATE);

  useEffect(() => {
    const today = getTodayIso();
    setDefaultDate(today);
    setDate(today);
    setBookedKeys(loadSavedBookedKeys(today));
  }, []);
  const [slotId, setSlotId] = useState('');
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<StudioBookingValidationErrors>({});
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    serviceName: string;
    date: string;
    slotTime: string;
    clientName: string;
    whatsappUrl: string;
  } | null>(null);

  const bookedSet = useMemo(() => new Set(bookedKeys), [bookedKeys]);

  const slotAvailability = useMemo(
    () => formatSlotAvailability(AGENCY_CONFIG.studioBooking.timeSlots, bookedSet, date),
    [bookedSet, date]
  );

  const selectedService = AGENCY_CONFIG.studioBooking.services.find(
    (s) => s.id === serviceId
  ) ?? AGENCY_CONFIG.studioBooking.services[0];

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm({
      serviceId,
      date,
      slotId,
      clientName,
      phone,
      email,
      notes,
    });

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const chosenSlot = AGENCY_CONFIG.studioBooking.timeSlots.find((s) => s.id === slotId);
    if (!chosenSlot) return;

    const bookingKey = makeBookingKey(date, slotId);
    const updatedKeys = Array.from(new Set([...bookedKeys, bookingKey]));
    setBookedKeys(updatedKeys);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedKeys));
    } catch {
      // Ignore storage quota errors
    }

    const reference = generateBookingReference(date, slotId, clientName);
    const whatsappUrl = buildWhatsAppBookingUrl(AGENCY_CONFIG.contact.whatsappNumber, {
      reference,
      serviceId,
      serviceName: selectedService.name,
      date,
      slotId,
      slotTime: chosenSlot.time,
      clientName,
      phone,
      email,
      notes,
    });

    setErrors({});
    setConfirmation({
      reference,
      serviceName: selectedService.name,
      date,
      slotTime: chosenSlot.time,
      clientName: clientName.trim(),
      whatsappUrl,
    });
    setSlotId('');
  };

  return (
    <section id="studio" className="py-20 sm:py-32 bg-[var(--bg-subtle)] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-16 w-[440px] h-[440px] rounded-full bg-[#2B4DFF]/14 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF] mb-3">
            Neighborhood Studio Booking
          </p>
          <h2 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
            {AGENCY_CONFIG.studioBooking.heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {AGENCY_CONFIG.studioBooking.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Service & Slot Picker */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Pick a Service */}
            <div className="glass-surface liquid-rim rounded-[2rem] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  01. Select a studio session
                </h3>
                <span className="text-xs text-[var(--text-secondary)]">
                  {AGENCY_CONFIG.contact.workingHours}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {AGENCY_CONFIG.studioBooking.services.map((service) => {
                  const selected = service.id === serviceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setServiceId(service.id);
                        setConfirmation(null);
                      }}
                      className={`text-left rounded-[1.5rem] p-4 border transition-all duration-150 cursor-pointer ${
                        selected
                          ? 'border-[#2B4DFF] bg-[#EEF2FF] dark:bg-[#2B4DFF]/18 shadow-[0_10px_28px_rgba(43,77,255,0.12)]'
                          : 'border-black/8 dark:border-white/10 bg-white/70 dark:bg-slate-900/50 hover:border-[#2B4DFF]/45'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)] mb-1.5">
                        <span className="font-mono-tabular">{service.duration}</span>
                        <span>{service.priceLabel}</span>
                      </div>
                      <div className="font-display font-bold text-base text-[var(--text-primary)] mb-1">
                        {service.name}
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {service.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Date & Open Time Slots */}
            <div className="glass-surface liquid-rim rounded-[2rem] p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                  02. Browse open time slots (IST)
                </h3>
                <div className="flex items-center gap-2">
                  <label htmlFor="studio-date" className="text-xs font-medium text-[var(--text-secondary)]">
                    Date
                  </label>
                  <input
                    id="studio-date"
                    type="date"
                    min={defaultDate}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setSlotId('');
                      setConfirmation(null);
                    }}
                    className="rounded-xl px-3 py-2 text-sm bg-white/85 dark:bg-slate-900/80 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {slotAvailability.map((slot) => {
                  const isSelected = slotId === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={slot.isBooked}
                      onClick={() => {
                        setSlotId(slot.id);
                        setErrors((prev) => ({ ...prev, slotId: undefined }));
                        setConfirmation(null);
                      }}
                      className={`rounded-2xl px-4 py-3.5 border text-left transition-all duration-150 ${
                        slot.isBooked
                          ? 'opacity-45 cursor-not-allowed border-black/6 dark:border-white/8 bg-black/5 dark:bg-white/5'
                          : isSelected
                          ? 'border-[#2B4DFF] bg-[#2B4DFF] text-white cursor-pointer shadow-sm'
                          : 'border-black/10 dark:border-white/12 bg-white/80 dark:bg-slate-900/60 hover:border-[#2B4DFF]/60 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-[11px] font-medium">
                          {slot.isBooked ? 'Booked' : slot.period}
                        </span>
                      </div>
                      <div className="font-mono-tabular font-semibold text-sm">
                        {slot.time}
                      </div>
                    </button>
                  );
                })}
              </div>
              {errors.slotId && (
                <p className="mt-3 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.slotId}
                </p>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Confirm Details or Instant Confirmation Card */}
          <div className="lg:col-span-5 glass-surface liquid-rim rounded-[2rem] p-6 sm:p-7">
            {confirmation ? (
              <div data-testid="studio-confirmation" className="space-y-5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2B4DFF] dark:text-[#6B85FF]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Instant Confirmation</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-1">
                    Slot Reserved
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    We have locked your session for {confirmation.clientName}.
                  </p>
                </div>

                <div className="rounded-2xl bg-[var(--bg-subtle)] border border-black/8 dark:border-white/10 p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--text-secondary)]">Reference</span>
                    <span className="font-mono-tabular font-semibold text-[var(--text-primary)]">
                      {confirmation.reference}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--text-secondary)]">Session</span>
                    <span className="font-medium text-[var(--text-primary)] text-right">
                      {confirmation.serviceName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--text-secondary)]">Date &amp; Time</span>
                    <span className="font-mono-tabular font-medium text-[var(--text-primary)]">
                      {confirmation.date} · {confirmation.slotTime}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {hasConfiguredWhatsApp(AGENCY_CONFIG.contact.whatsappNumber) ? (
                    <a
                      href={confirmation.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-blue inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Confirmation on WhatsApp</span>
                    </a>
                  ) : (
                    <a
                      href={`mailto:${AGENCY_CONFIG.contact.email}?subject=${encodeURIComponent(
                        `Studio Booking ${confirmation.reference} — ${confirmation.serviceName}`
                      )}&body=${encodeURIComponent(
                        `Hello Tambe Agency,\n\nI would like to confirm my studio slot.\nReference: ${confirmation.reference}\nSession: ${confirmation.serviceName}\nDate: ${confirmation.date}\nTime: ${confirmation.slotTime} IST\nName: ${confirmation.clientName}`
                      )}`}
                      className="btn-blue inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Email Booking Confirmation</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-full px-5 py-3 text-sm font-medium border border-black/15 dark:border-white/15 text-[var(--text-primary)] cursor-pointer"
                  >
                    Book Another Slot
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookSession} noValidate className="space-y-4">
                <div className="flex items-center gap-2 mb-1">
                  <CalendarCheck className="w-5 h-5 text-[#2B4DFF] dark:text-[#6B85FF]" />
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    03. Confirm your booking
                  </h3>
                </div>

                <div className="rounded-2xl bg-[var(--bg-subtle)] px-4 py-3 text-xs text-[var(--text-secondary)] flex items-center justify-between gap-2">
                  <span className="truncate font-medium text-[var(--text-primary)]">
                    {selectedService.name}
                  </span>
                  <span className="font-mono-tabular whitespace-nowrap">
                    {slotId
                      ? `${date} · ${
                          AGENCY_CONFIG.studioBooking.timeSlots.find((s) => s.id === slotId)
                            ?.time ?? ''
                        }`
                      : 'Select a slot'}
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Rohan Kulkarni"
                    className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                  />
                  {errors.clientName && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.clientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="booking-phone"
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
                    htmlFor="booking-email"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Email (optional)
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5"
                  >
                    Session Topic (optional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Reel editing batch or Meta & Google Ads"
                    className="w-full rounded-2xl px-4 py-3 text-sm bg-white/85 dark:bg-slate-900/75 border border-black/10 dark:border-white/15 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#2B4DFF]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-blue rounded-full px-6 py-3.5 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B4DFF]"
                >
                  Confirm Studio Slot
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
