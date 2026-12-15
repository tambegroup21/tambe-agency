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

export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function validateEnquiryForm(data: EnquiryFormData): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = sanitizePhoneDigits(data.phone);
  if (digits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.serviceNeeded.trim()) {
    errors.serviceNeeded = 'Please select the service you need.';
  }

  if (!data.description.trim() || data.description.trim().length < 10) {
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
  const lines = [
    'Hello Tambe Agency, I would like to start a project.',
    '',
    `Name: ${data.name.trim()}`,
    `Business: ${data.businessName.trim() || 'Not specified'}`,
    `Phone: ${data.phone.trim()}`,
    `Email: ${data.email.trim()}`,
    `Service Needed: ${data.serviceNeeded.trim()}`,
    data.industry ? `Industry: ${data.industry.trim()}` : null,
    `Estimated Budget: ${data.budget.trim() || 'Prefer to discuss'}`,
    `Preferred Contact: ${data.preferredContact.trim() || 'WhatsApp'}`,
    `Project Brief: ${data.description.trim()}`,
    '',
    `Copy Email: ${agencyEmail}`,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildMailtoEnquiryUrl(agencyEmail: string, data: EnquiryFormData): string {
  const subject = `New Project Enquiry: ${data.serviceNeeded} — ${data.name.trim()}`;
  const body = [
    `Name: ${data.name.trim()}`,
    `Business Name: ${data.businessName.trim() || 'N/A'}`,
    `Phone: ${data.phone.trim()}`,
    `Email: ${data.email.trim()}`,
    `Service Needed: ${data.serviceNeeded.trim()}`,
    `Estimated Budget: ${data.budget.trim()}`,
    `Preferred Contact: ${data.preferredContact.trim()}`,
    data.industry ? `Industry: ${data.industry.trim()}` : null,
    '',
    'Project Description:',
    data.description.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  return `mailto:${encodeURIComponent(agencyEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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

  if (!data.serviceId.trim()) {
    errors.serviceId = 'Please pick a studio session.';
  }
  if (!data.date.trim()) {
    errors.date = 'Please choose a date.';
  }
  if (!data.slotId.trim()) {
    errors.slotId = 'Please select an available time slot.';
  }
  if (!data.clientName.trim() || data.clientName.trim().length < 2) {
    errors.clientName = 'Please enter your name.';
  }
  if (sanitizePhoneDigits(data.phone).length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (data.email.trim() && !EMAIL_REGEX.test(data.email.trim())) {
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
  const lines = [
    `Studio Booking Confirmed (${booking.reference})`,
    '',
    `Service: ${booking.serviceName}`,
    `Date: ${booking.date}`,
    `Time Slot: ${booking.slotTime} IST`,
    `Client: ${booking.clientName.trim()}`,
    `Phone: ${booking.phone.trim()}`,
    booking.email.trim() ? `Email: ${booking.email.trim()}` : null,
    booking.notes.trim() ? `Notes: ${booking.notes.trim()}` : null,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
