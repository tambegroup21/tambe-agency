import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppBookingUrl,
  buildWhatsAppEnquiryUrl,
  filterProjects,
  formatSlotAvailability,
  generateBookingReference,
  makeBookingKey,
  sanitizeBookingKeys,
  sanitizeGoogleFormId,
  sanitizeSafeExternalUrl,
  stripControlChars,
  validateBookingForm,
  validateEnquiryForm,
} from './agencyLogic';
import {
  PRODUCTION_SITE_ORIGIN,
  buildRobotsTxt,
  buildSitemapXml,
  resolveProductionOrigin,
} from './seoHelpers';
import { AGENCY_CONFIG } from '../config/agencyConfig';

test('validateEnquiryForm catches missing required fields and accepts valid input', () => {
  const invalid = validateEnquiryForm({
    name: '',
    businessName: '',
    phone: '123',
    email: 'not-an-email',
    serviceNeeded: '',
    budget: 'Prefer to discuss',
    description: 'short',
    preferredContact: 'WhatsApp',
  });

  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.serviceNeeded);
  assert.ok(invalid.description);

  const valid = validateEnquiryForm({
    name: 'Aarav Deshmukh',
    businessName: 'Sahyadri Foods',
    phone: '+91 98765 43210',
    email: 'aarav@example.com',
    serviceNeeded: 'Website Developing',
    budget: '₹25,000–₹75,000',
    description: 'Need a fast storefront and WhatsApp lead workflow for our Maharashtra stores.',
    preferredContact: 'WhatsApp',
  });

  assert.deepEqual(valid, {});
});

test('buildWhatsAppEnquiryUrl encodes recipient number and structured brief', () => {
  const url = buildWhatsAppEnquiryUrl(
    '+91 98765-43210',
    {
      name: 'Riya Joshi',
      businessName: 'Joshi Dental',
      phone: '9822011223',
      email: 'riya@example.com',
      serviceNeeded: 'Meta & Google Ads',
      budget: '₹25,000–₹75,000',
      description: 'Looking for WhatsApp enquiry ads in Pune.',
      preferredContact: 'WhatsApp',
      industry: 'Healthcare',
    },
    'tambegroup21@gmail.com'
  );

  assert.ok(url.startsWith('https://wa.me/919876543210?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Name: Riya Joshi/);
  assert.match(decoded, /Service Needed: Meta & Google Ads/);
  assert.match(decoded, /Industry: Healthcare/);
  assert.match(decoded, /tambegroup21@gmail\.com/);
});

test('buildMailtoEnquiryUrl targets tambegroup21@gmail.com', () => {
  const url = buildMailtoEnquiryUrl('tambegroup21@gmail.com', {
    name: 'Kiran Patil',
    businessName: 'Patil Infra',
    phone: '9822099887',
    email: 'kiran@example.com',
    serviceNeeded: 'Influencer Marketing Agency',
    budget: '₹75,000–₹2,00,000',
    description: 'Creator collaboration launch for new residential project.',
    preferredContact: 'Email',
  });

  assert.ok(url.startsWith('mailto:tambegroup21%40gmail.com?subject='));
});

test('filterProjects returns all items for All and filters exact category matches', () => {
  const all = filterProjects(AGENCY_CONFIG.projects, 'All');
  assert.equal(all.length, AGENCY_CONFIG.projects.length);

  const websites = filterProjects(AGENCY_CONFIG.projects, 'Websites');
  assert.ok(websites.length > 0);
  assert.ok(websites.every((item) => item.category === 'Websites'));

  const influencers = filterProjects(AGENCY_CONFIG.projects, 'Influencer Marketing');
  assert.ok(influencers.length > 0);
  assert.ok(influencers.every((item) => item.category === 'Influencer Marketing'));
});

test('studio booking availability, validation, reference, and WhatsApp confirmation work end-to-end', () => {
  const dateStr = '2026-12-15';
  const booked = new Set<string>([makeBookingKey(dateStr, '11-30')]);
  const availability = formatSlotAvailability(AGENCY_CONFIG.studioBooking.timeSlots, booked, dateStr);

  assert.equal(availability.find((s) => s.id === '11-30')?.isBooked, true);
  assert.equal(availability.find((s) => s.id === '10-00')?.isBooked, false);

  const invalidBooking = validateBookingForm({
    serviceId: '',
    date: '',
    slotId: '',
    clientName: 'A',
    phone: '1234',
    email: 'bad',
    notes: '',
  });
  assert.ok(invalidBooking.serviceId);
  assert.ok(invalidBooking.slotId);
  assert.ok(invalidBooking.clientName);
  assert.ok(invalidBooking.phone);
  assert.ok(invalidBooking.email);

  const ref = generateBookingReference(dateStr, '10-00', 'Sneha Kulkarni');
  assert.equal(ref, 'TA-261215-1000-SN');

  const waBooking = buildWhatsAppBookingUrl('919800000000', {
    reference: ref,
    serviceId: 'thumbnail-reel-audit',
    serviceName: 'Thumbnail & Reel Growth Audit',
    date: dateStr,
    slotId: '10-00',
    slotTime: '10:00 AM',
    clientName: 'Sneha Kulkarni',
    phone: '9823012345',
    email: 'sneha@example.com',
    notes: 'Launching new cafe in Nashik',
  });
  assert.ok(waBooking.includes('TA-261215-1000-SN'));
});

test('security sanitizers block unsafe URLs, strip control chars, and validate booking storage', () => {
  assert.equal(sanitizeSafeExternalUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeSafeExternalUrl('data:text/html,<script>1</script>'), '');
  assert.equal(sanitizeSafeExternalUrl('http://example.com'), '');
  assert.equal(sanitizeSafeExternalUrl('https://instagram.com/tambe'), 'https://instagram.com/tambe');

  assert.equal(
    sanitizeSafeExternalUrl('https://evil.example/form', ['docs.google.com', 'forms.gle']),
    ''
  );
  assert.equal(
    sanitizeSafeExternalUrl('https://docs.google.com/forms/d/abc123/viewform', [
      'docs.google.com',
      'forms.gle',
    ]),
    'https://docs.google.com/forms/d/abc123/viewform'
  );

  assert.equal(stripControlChars('Rohan\r\nBcc:evil@example.com'), 'Rohan  Bcc:evil@example.com');
  assert.equal(sanitizeGoogleFormId('1FAIpQLSc../?evil=1'), '1FAIpQLScevil1');

  const fallback = ['2026-12-15__11-30'];
  assert.deepEqual(
    sanitizeBookingKeys(['2026-12-15__10-00', '<script>', 42, 'bad-key'], fallback),
    ['2026-12-15__10-00']
  );
  assert.deepEqual(sanitizeBookingKeys('not-an-array', fallback), fallback);
});

test('SEO helpers generate valid canonical robots.txt and sitemap.xml and reject preview or localhost origins', () => {
  assert.equal(PRODUCTION_SITE_ORIGIN, 'https://tambeagency.netlify.app');
  assert.equal(
    resolveProductionOrigin('https://ais-pre-p6nforghy5mav2j5slwmdn-238774365443.asia-southeast1.run.app/'),
    'https://tambeagency.netlify.app'
  );
  assert.equal(resolveProductionOrigin('http://localhost:3000'), 'https://tambeagency.netlify.app');
  assert.equal(resolveProductionOrigin('MY_APP_URL'), 'https://tambeagency.netlify.app');
  assert.equal(resolveProductionOrigin('https://tambeagency.netlify.app/'), 'https://tambeagency.netlify.app');

  const robots = buildRobotsTxt(PRODUCTION_SITE_ORIGIN);
  assert.equal(
    robots,
    'User-agent: *\nAllow: /\n\nSitemap: https://tambeagency.netlify.app/sitemap.xml\n'
  );

  const sitemap = buildSitemapXml(PRODUCTION_SITE_ORIGIN, '2026-12-15');
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<loc>https:\/\/tambeagency\.netlify\.app\/<\/loc>/);
  assert.match(sitemap, /<lastmod>2026-12-15<\/lastmod>/);
  assert.ok(!sitemap.includes('run.app'));
  assert.ok(!robots.includes('run.app'));
});
