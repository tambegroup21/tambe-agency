const DEFAULT_SITE_ORIGIN =
  'https://ais-pre-p6nforghy5mav2j5slwmdn-238774365443.asia-southeast1.run.app';

const SAFE_HOST_REGEX = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/;

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function resolveSafeOrigin(
  hostHeader?: string,
  protoHeader?: string,
  envAppUrl?: string
): string {
  const candidateEnv = envAppUrl?.trim();
  if (candidateEnv) {
    try {
      const parsed = new URL(candidateEnv);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fall through to validated host header / default
    }
  }

  const rawHost = hostHeader?.split(',')[0]?.trim() ?? '';
  if (rawHost && SAFE_HOST_REGEX.test(rawHost) && !rawHost.includes('..')) {
    const rawProto = protoHeader?.split(',')[0]?.trim().toLowerCase();
    const isLocal =
      rawHost.startsWith('localhost') || rawHost.startsWith('127.0.0.1');
    const scheme =
      rawProto === 'http' || rawProto === 'https'
        ? rawProto
        : isLocal
        ? 'http'
        : 'https';
    return `${scheme}://${rawHost}`;
  }

  return DEFAULT_SITE_ORIGIN;
}

export function buildRobotsTxt(origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${cleanOrigin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapXml(
  origin: string,
  lastmod = '2026-12-15'
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const safeLoc = escapeXml(`${cleanOrigin}/`);
  const safeLastmod = /^\d{4}-\d{2}-\d{2}$/.test(lastmod) ? lastmod : '2026-12-15';

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${safeLoc}</loc>`,
    `    <lastmod>${safeLastmod}</lastmod>`,
    '    <changefreq>weekly</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    '',
  ].join('\n');
}
