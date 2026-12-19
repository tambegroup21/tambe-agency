import { AGENCY_CONFIG } from '../config/agencyConfig';
import {
  HOMEPAGE_SEO,
  SERVICE_PAGES,
  SERVICE_PAGE_BY_PATH,
  type AgencyRoutePath,
  type ServicePageContent,
} from '../config/servicePages';

export const PRODUCTION_SITE_ORIGIN = 'https://tambeagency.netlify.app';
export const DEFAULT_VERIFICATION_TOKEN = 'drXs4syhUXTow_8ngN6ix2ll-Js38AWFkCds4a8c0iI';

export interface SitemapUrlEntry {
  path: AgencyRoutePath;
  lastmod?: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

export interface RouteSeoMetadata {
  path: AgencyRoutePath;
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website';
  ogImage: string;
  jsonLd: Record<string, unknown>;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function normalizeRoutePath(rawPathname: string): AgencyRoutePath {
  const clean = rawPathname.split('?')[0].split('#')[0].trim();
  if (!clean || clean === '/') {
    return '/';
  }
  const withLeading = clean.startsWith('/') ? clean : `/${clean}`;
  const withTrailing = withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
  if (withTrailing in SERVICE_PAGE_BY_PATH) {
    return withTrailing as AgencyRoutePath;
  }
  return '/';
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

export function getCanonicalSitemapEntries(): SitemapUrlEntry[] {
  return [
    {
      path: '/',
      lastmod: HOMEPAGE_SEO.lastmod,
      changefreq: 'weekly',
      priority: '1.0',
    },
    ...SERVICE_PAGES.map((page) => ({
      path: page.path,
      lastmod: page.lastmod,
      changefreq: 'weekly' as const,
      priority: '0.9',
    })),
  ];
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
  entriesOrLastmod?: SitemapUrlEntry[] | string
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const entries: SitemapUrlEntry[] = Array.isArray(entriesOrLastmod)
    ? entriesOrLastmod
    : getCanonicalSitemapEntries().map((item) =>
        typeof entriesOrLastmod === 'string' &&
        item.path === '/' &&
        /^\d{4}-\d{2}-\d{2}$/.test(entriesOrLastmod)
          ? { ...item, lastmod: entriesOrLastmod }
          : item
      );

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const entry of entries) {
    const safeLoc = escapeXml(`${cleanOrigin}${entry.path}`);
    lines.push('  <url>');
    lines.push(`    <loc>${safeLoc}</loc>`);
    if (entry.lastmod && /^\d{4}-\d{2}-\d{2}$/.test(entry.lastmod)) {
      lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    }
    lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    lines.push(`    <priority>${entry.priority}</priority>`);
    lines.push('  </url>');
  }

  lines.push('</urlset>', '');
  return lines.join('\n');
}

function buildBaseOrganizationNode(origin: string) {
  return {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: 'Tambe Agency',
    alternateName: 'TA',
    url: `${origin}/`,
    email: 'tambegroup21@gmail.com',
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/favicon.png`,
      width: 512,
      height: 512,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'tambegroup21@gmail.com',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi', 'mr'],
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Maharashtra, India',
    },
  };
}

function buildBaseWebSiteNode(origin: string) {
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    url: `${origin}/`,
    name: 'Tambe Agency',
    alternateName: 'TA',
    inLanguage: 'en',
    publisher: {
      '@id': `${origin}/#organization`,
    },
  };
}

function buildServicePageMetadata(
  origin: string,
  page: ServicePageContent
): RouteSeoMetadata {
  const canonicalUrl = `${origin}${page.path}`;
  const ogImage = `${origin}/og-image.png`;

  return {
    path: page.path,
    title: page.seoTitle,
    description: page.metaDescription,
    canonicalUrl,
    ogType: 'website',
    ogImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBaseWebSiteNode(origin),
        buildBaseOrganizationNode(origin),
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: page.seoTitle,
          description: page.metaDescription,
          inLanguage: 'en',
          isPartOf: {
            '@id': `${origin}/#website`,
          },
          about: {
            '@id': `${canonicalUrl}#service`,
          },
          breadcrumb: {
            '@id': `${canonicalUrl}#breadcrumb`,
          },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: ogImage,
            width: 1200,
            height: 630,
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Tambe Agency',
              item: `${origin}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: page.serviceTitle,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: page.serviceTitle,
          serviceType: page.serviceType,
          url: canonicalUrl,
          description: page.metaDescription,
          provider: {
            '@id': `${origin}/#organization`,
          },
          areaServed: {
            '@type': 'AdministrativeArea',
            name: 'Maharashtra, India',
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

export function getRouteSeoMetadata(
  rawPath: string,
  origin: string = PRODUCTION_SITE_ORIGIN
): RouteSeoMetadata {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const normalizedPath = normalizeRoutePath(rawPath);
  const servicePage = SERVICE_PAGE_BY_PATH[normalizedPath];

  if (servicePage) {
    return buildServicePageMetadata(cleanOrigin, servicePage);
  }

  const canonicalUrl = `${cleanOrigin}/`;
  const ogImage = `${cleanOrigin}/og-image.png`;

  return {
    path: '/',
    title: HOMEPAGE_SEO.title,
    description: HOMEPAGE_SEO.description,
    canonicalUrl,
    ogType: 'website',
    ogImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildBaseWebSiteNode(cleanOrigin),
        buildBaseOrganizationNode(cleanOrigin),
        {
          '@type': 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: HOMEPAGE_SEO.title,
          description: HOMEPAGE_SEO.description,
          inLanguage: 'en',
          isPartOf: {
            '@id': `${cleanOrigin}/#website`,
          },
          about: {
            '@id': `${cleanOrigin}/#professional-service`,
          },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: ogImage,
            width: 1200,
            height: 630,
          },
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${cleanOrigin}/#professional-service`,
          name: 'Tambe Agency',
          alternateName: 'TA',
          url: canonicalUrl,
          image: ogImage,
          description:
            'Digital marketing and creative technology agency in Maharashtra, India specializing in Thumbnail Designing, Reel Editing, Meta & Google Ads, Website Developing, Social Media Management (SMM), and Influencer Marketing.',
          email: 'tambegroup21@gmail.com',
          parentOrganization: {
            '@id': `${cleanOrigin}/#organization`,
          },
          areaServed: {
            '@type': 'AdministrativeArea',
            name: 'Maharashtra, India',
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
              opens: '10:00',
              closes: '18:00',
            },
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Tambe Agency Services',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Thumbnail Designing',
                  url: `${cleanOrigin}/thumbnail-designing/`,
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Reel Editing',
                  url: `${cleanOrigin}/reel-editing/`,
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Meta & Google Ads',
                  url: `${cleanOrigin}/meta-google-ads/`,
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Website Developing',
                  url: `${cleanOrigin}/website-development/`,
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Social Media Management (SMM)',
                  url: `${cleanOrigin}/social-media-marketing/`,
                },
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Influencer Marketing Agency',
                  url: `${cleanOrigin}/influencer-marketing/`,
                },
              },
            ],
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: AGENCY_CONFIG.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  };
}

export function injectRouteSeoIntoHtml(
  templateHtml: string,
  routePath: AgencyRoutePath,
  appHtml?: string,
  origin: string = PRODUCTION_SITE_ORIGIN
): string {
  const seo = getRouteSeoMetadata(routePath, origin);
  const safeTitle = escapeHtmlAttr(seo.title);
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeCanonical = escapeHtmlAttr(seo.canonicalUrl);
  const safeOgImage = escapeHtmlAttr(seo.ogImage);
  const serializedJsonLd = JSON.stringify(seo.jsonLd, null, 2).replace(/</g, '\\u003c');

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${safeOgImage}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${safeOgImage}" />`
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${serializedJsonLd}\n    </script>`
  );

  if (typeof appHtml === 'string') {
    html = html.replace(
      /<div id="root"><\/div>/i,
      `<div id="root">${appHtml}</div>`
    );
  }

  return html;
}

export function buildNotFoundHtml(
  origin: string = PRODUCTION_SITE_ORIGIN
): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const serviceLinks = SERVICE_PAGES.map(
    (page) =>
      `<li><a href="${escapeHtmlAttr(page.path)}" style="color:#2b4dff;text-decoration:none;font-weight:600">${escapeHtmlAttr(page.serviceTitle)}</a></li>`
  ).join('\n          ');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, follow" />
    <title>Page Not Found | Tambe Agency</title>
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <style>
      body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;font-family:system-ui,-apple-system,sans-serif;background:#f5f8ff;color:#0a1128}
      main{max-width:560px;width:100%;background:#fff;border:1px solid rgba(43,77,255,.12);border-radius:32px;padding:40px;box-shadow:0 20px 50px -12px rgba(15,35,95,.1)}
      h1{margin:8px 0 12px;font-size:2rem;line-height:1.1;letter-spacing:-.03em}
      p{color:#52607a;line-height:1.6;margin:0 0 24px}
      .btn{display:inline-block;background:linear-gradient(135deg,#4f6dff,#1b3ef5);color:#fff;text-decoration:none;padding:12px 24px;border-radius:999px;font-weight:600;margin-bottom:24px}
      ul{list-style:none;padding:0;margin:12px 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
      .kicker{color:#2b4dff;font-weight:700;font-size:.875rem;margin:0}
    </style>
  </head>
  <body>
    <main>
      <p class="kicker">404 · Tambe Agency</p>
      <h1>We couldn’t find that page.</h1>
      <p>The link may have moved or been typed incorrectly. Head back to the Tambe Agency homepage or explore one of our core services below.</p>
      <a class="btn" href="${escapeHtmlAttr(cleanOrigin)}/">Back to Homepage</a>
      <nav aria-label="Services">
        <p style="margin:0;font-size:.85rem;font-weight:600;color:#0a1128">Core Services</p>
        <ul>
          ${serviceLinks}
        </ul>
      </nav>
    </main>
  </body>
</html>
`;
}
