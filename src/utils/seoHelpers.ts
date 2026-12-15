export const PRODUCTION_SITE_ORIGIN = 'https://tambeagency.netlify.app';

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function resolveProductionOrigin(explicitSiteUrl?: string): string {
  const candidate = explicitSiteUrl?.trim();
  if (!candidate || candidate === 'MY_APP_URL') {
    return PRODUCTION_SITE_ORIGIN;
  }

  try {
    const parsed = new URL(candidate);
    const host = parsed.hostname.toLowerCase();
    const isHttps = parsed.protocol === 'https:';
    const isLocalOrPreview =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.run.app');

    if (isHttps && !isLocalOrPreview) {
      return parsed.origin;
    }
  } catch {
    // Fall back to canonical Netlify production origin
  }

  return PRODUCTION_SITE_ORIGIN;
}

export function buildRobotsTxt(origin: string = PRODUCTION_SITE_ORIGIN): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapXml(
  origin: string = PRODUCTION_SITE_ORIGIN,
  lastmod?: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const safeLoc = escapeXml(`${cleanOrigin}/`);
  const validLastmod =
    lastmod && /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? lastmod : null;

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${safeLoc}</loc>`,
  ];

  if (validLastmod) {
    lines.push(`    <lastmod>${validLastmod}</lastmod>`);
  }

  lines.push(
    '    <changefreq>weekly</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    ''
  );

  return lines.join('\n');
}
