import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppBookingUrl,
  buildWhatsAppEnquiryUrl,
  filterProjects,
  formatSlotAvailability,
  generateBookingReference,
  hasConfiguredWhatsApp,
  makeBookingKey,
  sanitizeBookingKeys,
  sanitizeGoogleFormId,
  sanitizeSafeExternalUrl,
  sanitizeSocialProfileUrl,
  stripControlChars,
  validateBookingForm,
  validateEnquiryForm,
} from './agencyLogic';
import {
  PRODUCTION_SITE_ORIGIN,
  buildNotFoundHtml,
  buildRobotsTxt,
  buildSitemapXml,
  getCanonicalSitemapEntries,
  getRouteSeoMetadata,
  injectRouteSeoIntoHtml,
  normalizeRoutePath,
  resolveProductionOrigin,
} from './seoHelpers';
import { AGENCY_CONFIG } from '../config/agencyConfig';
import { SERVICE_PAGES } from '../config/servicePages';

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

  const sitemap = buildSitemapXml(PRODUCTION_SITE_ORIGIN, getCanonicalSitemapEntries());
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<loc>https:\/\/tambeagency\.netlify\.app\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/tambeagency\.netlify\.app\/thumbnail-designing\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/tambeagency\.netlify\.app\/reel-editing\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/tambeagency\.netlify\.app\/social-media-marketing\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/tambeagency\.netlify\.app\/meta-google-ads\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/tambeagency\.netlify\.app\/website-development\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/tambeagency\.netlify\.app\/influencer-marketing\/<\/loc>/);
  assert.match(sitemap, /<lastmod>2026-12-19<\/lastmod>/);
  assert.ok(!sitemap.includes('run.app'));
  assert.ok(!robots.includes('run.app'));
});

test('service page routing, canonical metadata, JSON-LD, 404 page, and contact guards work accurately', () => {
  assert.equal(hasConfiguredWhatsApp('919800000000'), false);
  assert.equal(hasConfiguredWhatsApp(''), false);
  assert.equal(hasConfiguredWhatsApp('919876543210'), true);
  assert.equal(sanitizeSocialProfileUrl('https://instagram.com'), '');
  assert.equal(sanitizeSocialProfileUrl('https://instagram.com/'), '');
  assert.equal(sanitizeSocialProfileUrl('https://instagram.com/tambeagency'), 'https://instagram.com/tambeagency');

  assert.equal(normalizeRoutePath('/thumbnail-designing'), '/thumbnail-designing/');
  assert.equal(normalizeRoutePath('/reel-editing/'), '/reel-editing/');
  assert.equal(normalizeRoutePath('/influencer-marketing'), '/influencer-marketing/');
  assert.equal(normalizeRoutePath('/unknown-route'), '/');
  assert.equal(SERVICE_PAGES.length, 6);

  const homeSeo = getRouteSeoMetadata('/');
  assert.ok(homeSeo.title.length <= 60, `home title too long: ${homeSeo.title.length}`);
  assert.ok(homeSeo.description.length <= 160, `home desc too long: ${homeSeo.description.length}`);

  const seenTitles = new Set<string>();
  for (const page of SERVICE_PAGES) {
    const seo = getRouteSeoMetadata(page.path);
    assert.equal(seo.canonicalUrl, `https://tambeagency.netlify.app${page.path}`);
    assert.ok(seo.title.length <= 60, `${page.path} title too long: ${seo.title.length}`);
    assert.ok(seo.description.length <= 160, `${page.path} desc too long: ${seo.description.length}`);
    assert.ok(!seenTitles.has(seo.title));
    seenTitles.add(seo.title);

    const graph = seo.jsonLd['@graph'] as Array<Record<string, unknown>>;
    const types = graph.map((n) => n['@type']);
    assert.deepEqual(types, ['WebSite', 'Organization', 'WebPage', 'BreadcrumbList', 'Service', 'FAQPage']);
    assert.equal((graph[0] as { alternateName?: string }).alternateName, 'TA');
  }

  const baseHtml =
    '<html><head><title>Old</title><link rel="canonical" href="https://tambeagency.netlify.app/" /><meta name="description" content="Old" /><meta property="og:title" content="Old" /><meta property="og:description" content="Old" /><meta property="og:url" content="https://tambeagency.netlify.app/" /><meta property="og:image" content="x" /><meta name="twitter:title" content="Old" /><meta name="twitter:description" content="Old" /><meta name="twitter:image" content="x" /><script type="application/ld+json">{}</script></head><body><div id="root"></div></body></html>';
  const injected = injectRouteSeoIntoHtml(baseHtml, '/reel-editing/', '<h1>Short-Form Reel Editing</h1>');
  assert.match(injected, /<link rel="canonical" href="https:\/\/tambeagency\.netlify\.app\/reel-editing\/" \/>/);
  assert.match(injected, /<div id="root"><h1>Short-Form Reel Editing<\/h1><\/div>/);

  const notFound = buildNotFoundHtml(PRODUCTION_SITE_ORIGIN);
  assert.match(notFound, /name="robots" content="noindex, follow"/);
  assert.match(notFound, /href="\/influencer-marketing\/"/);
});
