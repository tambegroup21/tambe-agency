import type { ProjectCategory, ProjectItem, TimeSlotOption } from '../config/agencyConfig';

export interface EnquiryFormData {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  serviceNeeded: string;
  budget: string;
  description: string;
  preferredContact: string;
  industry?: string;
}

export interface EnquiryValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
  serviceNeeded?: string;
  description?: string;
}

export interface StudioBookingData {
  serviceId: string;
  serviceName: string;
  date: string;
  slotId: string;
  slotTime: string;
  clientName: string;
  phone: string;
  email: string;
  notes: string;
}

export interface StudioBookingValidationErrors {
  serviceId?: string;
  date?: string;
  slotId?: string;
  clientName?: string;
  phone?: string;
  email?: string;
}

export interface SlotAvailabilityItem extends TimeSlotOption {
  isBooked: boolean;
  bookingKey: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const BOOKING_KEY_REGEX = /^\d{4}-\d{2}-\d{2}__[a-z0-9-]+$/i;

export function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
}

export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '').slice(0, 15);
}

export function sanitizeSafeExternalUrl(
  rawUrl: string | undefined,
  allowedHosts?: readonly string[]
): string {
  const trimmed = rawUrl?.trim() ?? '';
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return '';
    }
    if (allowedHosts && allowedHosts.length > 0) {
      const host = parsed.hostname.toLowerCase();
      const matched = allowedHosts.some(
        (allowed) => host === allowed || host.endsWith(`.${allowed}`)
      );
      if (!matched) {
        return '';
      }
    }
    return parsed.toString();
  } catch {
    return '';
  }
}

export function hasConfiguredWhatsApp(whatsappNumber: string | undefined): boolean {
  const digits = sanitizePhoneDigits(whatsappNumber ?? '');
  if (digits.length < 10) return false;
  if (digits === '919800000000' || /^910+$/.test(digits) || /^0+$/.test(digits)) {
    return false;
  }
  return true;
}

export function sanitizeSocialProfileUrl(rawUrl: string | undefined): string {
  const safe = sanitizeSafeExternalUrl(rawUrl);
  if (!safe) return '';
  try {
    const parsed = new URL(safe);
    const cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, '');
    return cleanPath.length > 0 ? safe : '';
  } catch {
    return '';
  }
}

export function sanitizeGoogleFormId(rawId: string): string {
  return rawId.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
}

export function sanitizeBookingKeys(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw)) return fallback;
  const valid = raw
    .filter((item): item is string => typeof item === 'string' && BOOKING_KEY_REGEX.test(item))
    .slice(-200);
  return valid.length > 0 ? valid : fallback;
}

export function validateEnquiryForm(data: EnquiryFormData): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};
  const cleanName = stripControlChars(data.name);
  const cleanEmail = stripControlChars(data.email);
  const cleanService = stripControlChars(data.serviceNeeded);
  const cleanDescription = stripControlChars(data.description);

  if (!cleanName || cleanName.length < 2 || cleanName.length > 100) {
    errors.name = 'Please enter your full name (2–100 characters).';
  }

  const digits = sanitizePhoneDigits(data.phone);
  if (digits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!cleanEmail || cleanEmail.length > 120 || !EMAIL_REGEX.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!cleanService || cleanService.length > 100) {
    errors.serviceNeeded = 'Please select the service you need.';
  }

  if (!cleanDescription || cleanDescription.length < 10 || cleanDescription.length > 2000) {
    errors.description = 'Please share a brief 1–2 line summary of your project.';
  }

  return errors;
}

export function buildWhatsAppEnquiryUrl(
  whatsappNumber: string,
  data: EnquiryFormData,
  agencyEmail: string
): string {
  const cleanNumber = sanitizePhoneDigits(whatsappNumber);
  const cleanIndustry = data.industry ? stripControlChars(data.industry) : '';
  const lines = [
    'Hello Tambe Agency, I would like to start a project.',
    '',
    `Name: ${stripControlChars(data.name)}`,
    `Business: ${stripControlChars(data.businessName) || 'Not specified'}`,
    `Phone: ${stripControlChars(data.phone)}`,
    `Email: ${stripControlChars(data.email)}`,
    `Service Needed: ${stripControlChars(data.serviceNeeded)}`,
    cleanIndustry ? `Industry: ${cleanIndustry}` : null,
    `Estimated Budget: ${stripControlChars(data.budget) || 'Prefer to discuss'}`,
    `Preferred Contact: ${stripControlChars(data.preferredContact) || 'WhatsApp'}`,
    `Project Brief: ${stripControlChars(data.description)}`,
    '',
    `Copy Email: ${stripControlChars(agencyEmail)}`,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildMailtoEnquiryUrl(agencyEmail: string, data: EnquiryFormData): string {
  const cleanService = stripControlChars(data.serviceNeeded);
  const cleanName = stripControlChars(data.name);
  const cleanIndustry = data.industry ? stripControlChars(data.industry) : '';
  const subject = `New Project Enquiry: ${cleanService} — ${cleanName}`;
  const body = [
    `Name: ${cleanName}`,
    `Business Name: ${stripControlChars(data.businessName) || 'N/A'}`,
    `Phone: ${stripControlChars(data.phone)}`,
    `Email: ${stripControlChars(data.email)}`,
    `Service Needed: ${cleanService}`,
    `Estimated Budget: ${stripControlChars(data.budget)}`,
    `Preferred Contact: ${stripControlChars(data.preferredContact)}`,
    cleanIndustry ? `Industry: ${cleanIndustry}` : null,
    '',
    'Project Description:',
    stripControlChars(data.description),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  return `mailto:${encodeURIComponent(stripControlChars(agencyEmail))}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function makeBookingKey(dateStr: string, slotId: string): string {
  return `${dateStr}__${slotId}`;
}

export function formatSlotAvailability(
  slots: TimeSlotOption[],
  bookedKeys: Set<string>,
  dateStr: string
): SlotAvailabilityItem[] {
  return slots.map((slot) => {
    const bookingKey = makeBookingKey(dateStr, slot.id);
    return {
      ...slot,
      bookingKey,
      isBooked: bookedKeys.has(bookingKey),
    };
  });
}

export function validateBookingForm(
  data: Omit<StudioBookingData, 'serviceName' | 'slotTime'>
): StudioBookingValidationErrors {
  const errors: StudioBookingValidationErrors = {};
  const cleanClientName = stripControlChars(data.clientName);
  const cleanEmail = stripControlChars(data.email);

  if (!stripControlChars(data.serviceId)) {
    errors.serviceId = 'Please pick a studio session.';
  }
  if (!ISO_DATE_REGEX.test(data.date.trim())) {
    errors.date = 'Please choose a valid date.';
  }
  if (!stripControlChars(data.slotId)) {
    errors.slotId = 'Please select an available time slot.';
  }
  if (!cleanClientName || cleanClientName.length < 2 || cleanClientName.length > 100) {
    errors.clientName = 'Please enter your name.';
  }
  if (sanitizePhoneDigits(data.phone).length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (cleanEmail && (cleanEmail.length > 120 || !EMAIL_REGEX.test(cleanEmail))) {
    errors.email = 'Please enter a valid email address.';
  }

  return errors;
}

export function generateBookingReference(dateStr: string, slotId: string, clientName: string): string {
  const datePart = dateStr.replace(/-/g, '').slice(2);
  const slotPart = slotId.replace(/-/g, '');
  const initials = clientName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 2)
    .padEnd(2, 'T');
  return `TA-${datePart}-${slotPart}-${initials}`;
}

export function buildWhatsAppBookingUrl(
  whatsappNumber: string,
  booking: StudioBookingData & { reference: string }
): string {
  const cleanNumber = sanitizePhoneDigits(whatsappNumber);
  const cleanEmail = stripControlChars(booking.email);
  const cleanNotes = stripControlChars(booking.notes).slice(0, 500);
  const lines = [
    `Studio Booking Confirmed (${stripControlChars(booking.reference)})`,
    '',
    `Service: ${stripControlChars(booking.serviceName)}`,
    `Date: ${stripControlChars(booking.date)}`,
    `Time Slot: ${stripControlChars(booking.slotTime)} IST`,
    `Client: ${stripControlChars(booking.clientName)}`,
    `Phone: ${stripControlChars(booking.phone)}`,
    cleanEmail ? `Email: ${cleanEmail}` : null,
    cleanNotes ? `Notes: ${cleanNotes}` : null,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
