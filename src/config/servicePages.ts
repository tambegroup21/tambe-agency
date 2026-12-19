import type { ProjectCategory } from './agencyConfig';

export type AgencyRoutePath =
  | '/'
  | '/thumbnail-designing/'
  | '/reel-editing/'
  | '/social-media-marketing/'
  | '/meta-google-ads/'
  | '/website-development/'
  | '/influencer-marketing/';

export type ServiceRoutePath = Exclude<AgencyRoutePath, '/'>;

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServicePageContent {
  path: ServiceRoutePath;
  slug: string;
  serviceTitle: string;
  enquiryServiceValue: string;
  portfolioCategory: Exclude<ProjectCategory, 'All'>;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroSummary: string;
  overviewParagraphs: string[];
  idealFor: string[];
  deliverables: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaqItem[];
  serviceType: string;
  lastmod: string;
}

export const HOMEPAGE_SEO = {
  path: '/' as const,
  title: 'Tambe Agency | Digital Marketing & Web Agency in India',
  description:
    'Tambe Agency offers Thumbnail Designing, Reel Editing, Meta & Google Ads, Website Development, SMM, and Influencer Marketing in Maharashtra, India.',
  lastmod: '2026-12-19',
};

export const SERVICE_PAGES: ServicePageContent[] = [
  {
    path: '/thumbnail-designing/',
    slug: 'thumbnail-designing',
    serviceTitle: 'Thumbnail Designing',
    enquiryServiceValue: 'Thumbnail Designing',
    portfolioCategory: 'Thumbnails',
    seoTitle: 'Thumbnail Designing Services | Tambe Agency',
    metaDescription:
      'Custom YouTube thumbnails, Reels cover frames, and A/B visual hook packaging by Tambe Agency for creators and brands across Maharashtra and India.',
    eyebrow: 'Thumbnail Designing · Visual Packaging',
    h1: 'High-CTR Thumbnail Designing Built for Discovery',
    heroSummary:
      'Custom YouTube, podcast, and short-form cover visuals designed to clarify the video hook at mobile feed size and earn stronger organic clicks.',
    overviewParagraphs: [
      'A viewer decides whether to watch your video in fractions of a second while scrolling a crowded feed. Tambe Agency designs thumbnails around a single clear visual idea—pairing expressive subject framing, readable mobile typography, and deliberate contrast so your title and image reinforce each other instead of competing.',
      'Whether you publish weekly YouTube episodes, educational courses, podcasts, or Reels and Shorts series across Maharashtra and India, we build consistent thumbnail systems that keep your channel recognizable while testing fresh visual hooks on important uploads.',
    ],
    idealFor: [
      'YouTube creators, podcasters, and regional infotainment channels',
      'EdTech educators, coaching institutes, and webinar hosts',
      'Founders and D2C brands launching product explainers or founder stories',
    ],
    deliverables: [
      'High-resolution 1280×720 YouTube thumbnails optimized for mobile and TV feeds',
      'Matching Instagram Reels and YouTube Shorts cover frames',
      'Alternative hook / text-layout variants for YouTube A/B thumbnail testing',
      'Subject cutouts, color-matched lighting, and clean three-word focal hierarchy',
      'Consistent series templates so recurring playlists stay visually cohesive',
    ],
    process: [
      {
        step: '01',
        title: 'Title & Hook Alignment',
        description:
          'We review your video topic, working title, and target audience before sketching concepts so the thumbnail complements—not duplicates—the title.',
      },
      {
        step: '02',
        title: 'Composition & Focal Contrast',
        description:
          'Subject framing, background separation, and focal lighting are arranged to stay legible even on small smartphone screens.',
      },
      {
        step: '03',
        title: 'Typography & Variant Prep',
        description:
          'Concise overlay copy and alternate visual angles are prepared for pre-publish review or native YouTube Test & Compare splits.',
      },
      {
        step: '04',
        title: 'Upload-Ready Delivery',
        description:
          'Final compressed PNG/JPG exports under YouTube size limits, delivered on schedule ahead of your upload window.',
      },
    ],
    faqs: [
      {
        question: 'What details do you need to design a thumbnail?',
        answer:
          'Share your video topic, working title, any raw stills or frame grabs you already have, and links to 1–2 uploads so we can match or elevate your channel identity.',
      },
      {
        question: 'Can you design thumbnails for both long-form YouTube and Reels/Shorts covers?',
        answer:
          'Yes. We design standard 16:9 YouTube thumbnails as well as vertical 9:16 cover frames so your profile grid and Shorts shelf stay clean and clickable.',
      },
      {
        question: 'Do you provide alternate variations for testing?',
        answer:
          'Yes. For priority uploads and monthly packs, we can prepare alternate visual or text-hook variants so you can test what resonates best with your audience.',
      },
    ],
    serviceType: 'YouTube & Social Media Thumbnail Design',
    lastmod: '2026-12-19',
  },
  {
    path: '/reel-editing/',
    slug: 'reel-editing',
    serviceTitle: 'Reel Editing',
    enquiryServiceValue: 'Reel Editing',
    portfolioCategory: 'Reel Editing',
    seoTitle: 'Reel Editing Services | Short-Form Video — Tambe Agency',
    metaDescription:
      'Instagram Reels, YouTube Shorts, and UGC ad editing with kinetic captions, crisp pacing, and sound design for brands in Maharashtra and India.',
    eyebrow: 'Reel Editing · Short-Form Video',
    h1: 'Short-Form Reel Editing Engineered for Retention',
    heroSummary:
      'Crisp pacing, opening hook framing, motion typography, sound design, and color polish for Instagram Reels, YouTube Shorts, and performance ad creatives.',
    overviewParagraphs: [
      'Short-form video rewards clarity in the first three seconds and momentum through the final frame. Tambe Agency turns raw studio or smartphone footage into structured vertical edits with tight dead-air trimming, purposeful B-roll cutaways, clean kinetic captions, and balanced audio.',
      'From Pune and Mumbai local business shoots to pan-India creator talking-head series and paid ad variations, our editing workflow is built for consistent weekly publishing without sacrificing brand polish.',
    ],
    idealFor: [
      'Founders, doctors, coaches, and creators filming talking-head reels',
      'Local businesses, hospitality venues, and real estate brands in Maharashtra',
      'Performance marketers needing hook variations for Meta and YouTube ad reels',
    ],
    deliverables: [
      'Vertical 9:16 exports tailored for Instagram Reels and YouTube Shorts',
      'Pattern-interrupt opening hooks and dead-air tightening',
      'Readable kinetic captions styled to match your brand palette',
      'Balanced voice cleanup, whooshes, risers, and subtle background music',
      'Color correction and B-roll overlays for product or studio storytelling',
    ],
    process: [
      {
        step: '01',
        title: 'Footage & Hook Review',
        description:
          'You upload raw clips via Drive; we identify the strongest opening line and structure the story arc.',
      },
      {
        step: '02',
        title: 'A-Roll Rhythm & B-Roll Layering',
        description:
          'Tight pacing cuts, relevant visual callouts, and smooth motion graphics keep viewers engaged without visual clutter.',
      },
      {
        step: '03',
        title: 'Captions, Sound & Color Grade',
        description:
          'We add crisp subtitles, SFX accents, vocal leveling, and consistent color grading across every reel.',
      },
      {
        step: '04',
        title: 'Review & Platform-Ready Export',
        description:
          'Clean revisions and high-bitrate vertical deliverables ready for immediate upload or ad boosting.',
      },
    ],
    faqs: [
      {
        question: 'Can I send raw footage shot on a smartphone?',
        answer:
          'Yes. Well-lit smartphone footage with clear audio works very well—we clean up audio levels, color grade, stabilize framing, and add captions and B-roll.',
      },
      {
        question: 'Do you also record reels or only edit footage?',
        answer:
          'Both. Clients in Maharashtra can book a studio or guided batch shoot session via our Studio desk, or send raw clips remotely for editing.',
      },
      {
        question: 'Can you deliver multiple opening hook variations for ad testing?',
        answer:
          'Yes. If you run Meta Ads or YouTube Shorts campaigns, we can export 2–3 opening hooks over the same core body edit.',
      },
    ],
    serviceType: 'Short-Form Video & Reel Editing',
    lastmod: '2026-12-19',
  },
  {
    path: '/social-media-marketing/',
    slug: 'social-media-marketing',
    serviceTitle: 'SMM (Social Media Management)',
    enquiryServiceValue: 'SMM (Social Media Management)',
    portfolioCategory: 'SMM',
    seoTitle: 'Social Media Marketing (SMM) Services | Tambe Agency',
    metaDescription:
      'Consistent Social Media Marketing (SMM), monthly content calendars, carousels, and Instagram management for businesses in Maharashtra and India.',
    eyebrow: 'Social Media Marketing · SMM',
    h1: 'Structured Social Media Marketing That Builds Brand Trust',
    heroSummary:
      'Monthly content calendars, swipeable carousels, reel coordination, conversion-focused captions, and consistent publishing across Instagram, Facebook, and LinkedIn.',
    overviewParagraphs: [
      'Posting randomly whenever time permits rarely builds brand momentum. Tambe Agency treats Social Media Marketing as an ongoing digital storefront—combining educational carousels, local cultural relevance across Maharashtra, vertical reels, and clear enquiry calls-to-action.',
      'We align your visual grid, brand voice, and publishing cadence with real business priorities such as seasonal launches, studio walk-ins, WhatsApp enquiries, or influencer collaborations.',
    ],
    idealFor: [
      'Real estate, healthcare clinics, cafes, retail, and hospitality businesses',
      'D2C brands and B2B teams seeking consistent LinkedIn and Instagram presence',
      'Growing companies pairing organic SMM with Meta Ads and creator partnerships',
    ],
    deliverables: [
      'Monthly content calendar mapped to campaigns, launches, and seasonal moments',
      'Custom feed graphics, multi-slide Instagram carousels, and story kits',
      'Caption writing with clear calls-to-action and structured hashtag sets',
      'Scheduled publishing, profile bio optimization, and highlight organization',
      'Monthly content performance review to guide next month’s topics',
    ],
    process: [
      {
        step: '01',
        title: 'Channel & Audience Audit',
        description:
          'We review your existing profile positioning, bio links, visual consistency, and what topics drive saves or enquiries.',
      },
      {
        step: '02',
        title: 'Monthly Content Calendar',
        description:
          'Content pillars—educational, proof, behind-the-scenes, and offers—are planned for sign-off before production.',
      },
      {
        step: '03',
        title: 'Design, Copy & Scheduling',
        description:
          'Carousels, static posts, captions, and reel assets are produced together so your grid looks cohesive.',
      },
      {
        step: '04',
        title: 'Review & Iteration',
        description:
          'Monthly review of reach, saves, profile visits, and enquiry intent to sharpen upcoming posts.',
      },
    ],
    faqs: [
      {
        question: 'Which social platforms do you manage?',
        answer:
          'Primarily Instagram, Facebook, LinkedIn, and YouTube community/Shorts scheduling, tailored to where your buyers actually discover and evaluate you.',
      },
      {
        question: 'Can SMM be bundled with Reel Editing and Meta Ads?',
        answer:
          'Yes. Pairing SMM with Reel Editing and Meta Ads lets us take your strongest organic reels and immediately repurpose them into paid lead campaigns.',
      },
      {
        question: 'Do we get to approve posts before they go live?',
        answer:
          'Yes. Monthly content calendars and post creatives are shared for your review and feedback before scheduling.',
      },
    ],
    serviceType: 'Social Media Marketing and Management',
    lastmod: '2026-12-19',
  },
  {
    path: '/meta-google-ads/',
    slug: 'meta-google-ads',
    serviceTitle: 'Meta & Google Ads',
    enquiryServiceValue: 'Meta & Google Ads',
    portfolioCategory: 'Meta & Google Ads',
    seoTitle: 'Meta & Google Ads Management | Tambe Agency',
    metaDescription:
      'Transparent Meta Ads and Google Search & YouTube Ads management with pixel tracking and lead funnels by Tambe Agency in Maharashtra, India.',
    eyebrow: 'Meta & Google Ads · Paid Acquisition',
    h1: 'Meta & Google Ads Built Around Real Lead Quality',
    heroSummary:
      'Full-funnel Instagram, Facebook, Google Search, and YouTube campaigns structured for direct WhatsApp enquiries, landing page conversions, and transparent ad-account ownership.',
    overviewParagraphs: [
      'Boosting posts without tracking or funnel structure burns budget quickly. Tambe Agency sets up and manages Meta Ads and Google Ads inside your own ad accounts—pairing clear audience intent, conversion tracking, and creative testing so you always retain 100% ownership of your data and spend.',
      'We connect high-intent Google Search queries and Meta discovery creatives directly to optimized landing pages, lead forms, or WhatsApp enquiry flows tailored for regional businesses in Maharashtra and nationwide online brands.',
    ],
    idealFor: [
      'Local clinics, real estate developers, coaching academies, and service firms',
      'E-commerce and D2C brands running Instagram Reels and Search shopping funnels',
      'Businesses moving from ad-hoc post boosts to structured conversion tracking',
    ],
    deliverables: [
      'Meta Ads Manager setup for Lead Forms, Website Conversions, and Click-to-WhatsApp',
      'Google Search, Display, and YouTube campaign architecture with keyword hygiene',
      'Pixel, Conversion API / Google Tag event verification before launch',
      'Ongoing creative and headline split testing across ad sets',
      'Clear weekly summaries covering spend, CPL/CPA trends, and next optimizations',
    ],
    process: [
      {
        step: '01',
        title: 'Funnel & Tracking Audit',
        description:
          'Verify Meta Pixel, Google Analytics/Tag events, landing page speed, and WhatsApp lead routing.',
      },
      {
        step: '02',
        title: 'Campaign & Audience Architecture',
        description:
          'Separate prospecting, high-intent Search keywords, and warm retargeting instead of lumping everything into one ad set.',
      },
      {
        step: '03',
        title: 'Creative & Copy Split Testing',
        description:
          'Launch multiple static and reel ad variations with clear offers and qualifying questions.',
      },
      {
        step: '04',
        title: 'Weekly Optimization',
        description:
          'Prune low-intent search terms, pause fatigued creatives, and shift budget toward ad sets driving qualified conversations.',
      },
    ],
    faqs: [
      {
        question: 'Who owns the Meta and Google Ads accounts and billing?',
        answer:
          'You do. Ad spend is billed directly through your own Meta and Google Ads accounts so you keep complete visibility and historical data ownership.',
      },
      {
        question: 'Can campaigns send leads straight to WhatsApp or our website?',
        answer:
          'Yes. Depending on your ticket size and sales workflow, we route traffic to Click-to-WhatsApp chats, native Lead Forms, or dedicated landing pages.',
      },
      {
        question: 'Do you also produce the ad creatives and landing pages?',
        answer:
          'Yes. Because our team handles Reel Editing, Thumbnail/Graphic design, and Website Developing in-house, ad creatives and landing pages stay tightly aligned.',
      },
    ],
    serviceType: 'Meta Ads and Google Ads Campaign Management',
    lastmod: '2026-12-19',
  },
  {
    path: '/website-development/',
    slug: 'website-development',
    serviceTitle: 'Website Developing',
    enquiryServiceValue: 'Website Developing',
    portfolioCategory: 'Websites',
    seoTitle: 'Website Development Services | Tambe Agency',
    metaDescription:
      'Custom responsive business websites, ad landing pages, booking flows, and technical SEO-ready web builds by Tambe Agency in Maharashtra, India.',
    eyebrow: 'Website Developing · Web Engineering',
    h1: 'Fast, Conversion-Focused Website Development',
    heroSummary:
      'Responsive business websites, high-intent ad landing pages, booking systems, and technical-SEO foundations engineered for mobile speed and client trust.',
    overviewParagraphs: [
      'Your website is often the first place an ad click or Google search lands—and slow templates or confusing navigation cost qualified leads. Tambe Agency builds clean, responsive websites tailored to how visitors evaluate services on mobile and desktop.',
      'Every build pairs intentional visual polish with practical conversion engineering: fast load behavior, accessible forms, direct WhatsApp and email enquiry routing, and clean metadata, canonical tags, and structured data ready for search indexing.',
    ],
    idealFor: [
      'Service businesses, clinics, agencies, and studios upgrading outdated sites',
      'Paid ad campaigns needing focused, fast-loading conversion landing pages',
      'Brands requiring custom slot booking, portfolio showcases, or Google Forms sync',
    ],
    deliverables: [
      'Responsive mobile-first UI engineered with React, TypeScript, and modern CSS',
      'Dedicated conversion sections, booking flows, and WhatsApp/email brief routing',
      'Technical SEO setup: semantic HTML, clean URLs, Open Graph, sitemap, and JSON-LD',
      'Compressed media assets, accessible keyboard navigation, and security headers',
      'Production-ready deployment setup for Netlify or custom domain hosting',
    ],
    process: [
      {
        step: '01',
        title: 'Information Architecture & Scope',
        description:
          'Define page hierarchy, conversion goals, and required integrations before writing layout code.',
      },
      {
        step: '02',
        title: 'Visual System & Copy Integration',
        description:
          'Craft clear typographic hierarchy, responsive grids, and straightforward service messaging.',
      },
      {
        step: '03',
        title: 'Frontend Build & Interactive Flows',
        description:
          'Implement validated enquiry forms, booking tools, and accessible interactive components.',
      },
      {
        step: '04',
        title: 'SEO, Performance & Launch QA',
        description:
          'Validate mobile layout, metadata, image optimization, security headers, and live deployment.',
      },
    ],
    faqs: [
      {
        question: 'Are your websites built for mobile visitors and technical SEO?',
        answer:
          'Yes. Every site is tested across mobile and desktop viewports and ships with clean semantic headings, canonical URLs, sitemap/robots setup, and structured data.',
      },
      {
        question: 'Can you integrate WhatsApp enquiry flows or slot booking into the site?',
        answer:
          'Yes. We regularly wire validated enquiry forms directly to formatted WhatsApp messages, email briefs, and interactive booking calendars.',
      },
      {
        question: 'How long does a typical business website or landing page take?',
        answer:
          'Focused landing pages and multi-section business websites typically launch within 2–4 weeks depending on content readiness and custom integrations.',
      },
    ],
    serviceType: 'Custom Website Development & Technical SEO',
    lastmod: '2026-12-19',
  },
  {
    path: '/influencer-marketing/',
    slug: 'influencer-marketing',
    serviceTitle: 'Influencer Marketing Agency',
    enquiryServiceValue: 'Influencer Marketing Agency',
    portfolioCategory: 'Influencer Marketing',
    seoTitle: 'Influencer Marketing Agency India | Tambe Agency',
    metaDescription:
      'Regional and pan-India creator partnerships, scripted UGC reels, product seeding, and campaign coordination managed by Tambe Agency.',
    eyebrow: 'Influencer Marketing · Creator Partnerships',
    h1: 'Influencer Marketing Built on Audience Fit',
    heroSummary:
      'Structured collaborations with regional Maharashtra and pan-India creators—combining thoughtful creator vetting, scripted briefs, and clear deliverable tracking.',
    overviewParagraphs: [
      'Effective creator marketing depends on real audience alignment rather than chasing raw follower counts. Tambe Agency matches your brand with regional Marathi, Hindi, and English creators whose tone and audience match your actual buyer profile.',
      'From initial shortlisting and negotiation through creative scripting, product coordination, and post-campaign review, we manage the moving parts so your team can run creator launches alongside SMM and Meta Ads smoothly.',
    ],
    idealFor: [
      'D2C brands launching new products or seasonal offers across India',
      'Cafés, real estate developments, clinics, and retail stores targeting Maharashtra',
      'Founders needing authentic UGC reels to test inside paid Meta and YouTube campaigns',
    ],
    deliverables: [
      'Audience-fit creator shortlist segmented by niche, language, and geography',
      'Campaign brief development, talking-point hooks, and deliverable checklists',
      'Outreach coordination, scheduling, and draft approval before publishing',
      'UGC video rights coordination for paid ad whitelisting or repurposing',
      'Post-campaign summary covering reach, engagement, and content performance notes',
    ],
    process: [
      {
        step: '01',
        title: 'Goal & Audience Definition',
        description:
          'Align campaign goals—local awareness, product demos, or UGC ad assets—with your target regions and languages.',
      },
      {
        step: '02',
        title: 'Creator Discovery & Vetting',
        description:
          'Shortlist relevant creators by content quality, comment authenticity, and audience overlap rather than vanity metrics.',
      },
      {
        step: '03',
        title: 'Briefing & Production',
        description:
          'Coordinate scripts, product shipping, shooting timelines, and pre-publish draft reviews.',
      },
      {
        step: '04',
        title: 'Launch & Review',
        description:
          'Track go-live dates, capture performance notes, and identify winning creator angles for future ads.',
      },
    ],
    faqs: [
      {
        question: 'Can you run regional campaigns in Marathi and Hindi across Maharashtra?',
        answer:
          'Yes. We coordinate campaigns with regional Marathi, Hindi, and English creators as well as pan-India niche voices depending on your service area.',
      },
      {
        question: 'Can creator videos be reused inside our Meta Ads campaigns?',
        answer:
          'When usage rights are agreed upfront in the creator brief, UGC reels produced during the campaign can be tested inside your Meta and YouTube ad accounts.',
      },
      {
        question: 'How do you pick creators for a campaign?',
        answer:
          'We evaluate content consistency, audience relevance, comment quality, and location fit before sending a shortlist for your approval.',
      },
    ],
    serviceType: 'Influencer Marketing and Creator Campaign Management',
    lastmod: '2026-12-19',
  },
];

export const SERVICE_PAGE_BY_PATH: Record<string, ServicePageContent> = Object.fromEntries(
  SERVICE_PAGES.map((page) => [page.path, page])
);

export const SERVICE_PATH_BY_TITLE: Record<string, ServiceRoutePath> = Object.fromEntries(
  SERVICE_PAGES.map((page) => [page.serviceTitle, page.path])
) as Record<string, ServiceRoutePath>;
