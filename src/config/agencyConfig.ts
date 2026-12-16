/**
 * ============================================================================
 * TAMBE AGENCY — SINGLE EDITABLE CONFIGURATION FILE
 * ============================================================================
 * Edit any text, contact numbers, stats, portfolio projects, reviews, logos,
 * or studio booking slots here. No coding knowledge required.
 */

export type ProjectCategory =
  | 'All'
  | 'Thumbnails'
  | 'Reel Editing'
  | 'Meta & Google Ads'
  | 'Websites'
  | 'SMM'
  | 'Influencer Marketing';

export interface StatItem {
  id: string;
  label: string;
  /** Set a numeric target > 0 to animate up to it, or keep 0 to display displayFallback ("00+") */
  targetNumber: number;
  displayFallback: string;
  suffix: string;
  isPlaceholder: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  bullets: string[];
  outcome: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  gradientClass: string;
  imageUrl?: string;
  summary: string;
  deliverables: string[];
  linkUrl?: string;
  isPlaceholder: boolean;
}

export interface ReviewItem {
  id: string;
  stars: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  isPlaceholder: boolean;
}

export interface ClientLogoSlot {
  id: string;
  label: string;
  imageUrl?: string;
}

export interface StudioServiceOption {
  id: string;
  name: string;
  duration: string;
  priceLabel: string;
  description: string;
}

export interface TimeSlotOption {
  id: string;
  time: string;
  period: 'Morning' | 'Afternoon' | 'Evening';
}

export const AGENCY_CONFIG = {
  brand: {
    wordmark: 'Tambe.Agency',
    fullName: 'Tambe Agency',
    regionTag: 'Maharashtra, India',
    tagline: 'Creative Content, Ads, Web & Influencer Growth',
    copyright: '© 2026 Tambe Agency',
  },

  contact: {
    /**
     * [OWNER CONFIRMATION REQUIRED]
     * Replace with your real 10-digit Indian WhatsApp number prefixed by 91
     * (without + or spaces), e.g. '919876543210', your real phoneDisplay,
     * and your verified office address before promoting phone/address publicly.
     */
    whatsappNumber: '919800000000',
    phoneDisplay: '+91 00000 00000 (Placeholder)',
    email: 'tambegroup21@gmail.com',
    address: 'Studio Address Placeholder, Maharashtra, India',
    workingHours: 'Mon–Sat, 10 AM–6 PM IST',
  },

  /**
   * [OWNER CONFIRMATION REQUIRED]
   * Replace generic platform links with your official Tambe Agency profile URLs.
   */
  socials: [
    { name: 'Instagram', url: 'https://instagram.com' },
    { name: 'Facebook', url: 'https://facebook.com' },
    { name: 'YouTube', url: 'https://youtube.com' },
    { name: 'LinkedIn', url: 'https://linkedin.com' },
    { name: 'X', url: 'https://x.com' },
  ],

  hero: {
    headlineLine1: 'Big ideas.',
    headlineLine2: 'Built to grow.',
    subtext:
      'Tambe Agency pairs scroll-stopping thumbnails, high-retention reel editing, Meta & Google Ads, custom websites, SMM, and influencer campaigns to scale ambitious brands across Maharashtra and India.',
    primaryCta: "Let's build something great",
    secondaryCta: 'Explore our work',
    reelStudioImage: '/src/assets/images/hero_reel_studio_1797260674897.jpg',
    adsDashboardImage: '/src/assets/images/work_ads_performance_1797260653241.jpg',
    influencerImage: '/src/assets/images/work_influencer_marketing_1797260652287.jpg',
  },

  marqueeItems: [
    'Thumbnail Designing',
    'Reel Editing',
    'Meta & Google Ads',
    'Website Developing',
    'SMM',
    'Influencer Marketing',
    'YouTube Packaging',
    'Performance Growth',
  ],

  about: {
    headline: 'Attention is earned. Conversion is engineered.',
    thinkTitle: 'THINK',
    thinkDescription:
      'Audience insight, Meta & Google Ads funnel mapping, creator vetting, and click psychology before a single frame or page goes live.',
    doTitle: 'DO',
    doDescription:
      'Thumbnail artists, reel editors, web developers, social managers, and influencer coordinators shipping cohesive growth sprints.',
    tiles: [
      {
        code: 'CREATE',
        title: 'Thumbnails & Reels',
        detail: 'High-CTR YouTube thumbnails and fast-paced reels engineered to hold attention.',
      },
      {
        code: 'CONVERT',
        title: 'Meta & Google Ads',
        detail: 'Full-funnel paid acquisition routing high-intent leads straight to your WhatsApp & site.',
      },
      {
        code: 'BUILD',
        title: 'Website Developing',
        detail: 'Responsive storefronts, landing pages, and custom web apps crafted for speed.',
      },
      {
        code: 'AMPLIFY',
        title: 'SMM & Influencers',
        detail: 'Consistent social management backed by vetted creator partnerships across India.',
      },
    ],
  },

  /** Replace targetNumber with your real figures (e.g. 120) or keep 0 to display "00+" */
  stats: [
    {
      id: 'projects',
      label: 'Projects delivered',
      targetNumber: 0,
      displayFallback: '00+',
      suffix: '+',
      isPlaceholder: true,
    },
    {
      id: 'clients',
      label: 'Happy clients',
      targetNumber: 0,
      displayFallback: '00+',
      suffix: '+',
      isPlaceholder: true,
    },
    {
      id: 'years',
      label: 'Years of experience',
      targetNumber: 0,
      displayFallback: '00+',
      suffix: '+',
      isPlaceholder: true,
    },
    {
      id: 'campaigns',
      label: 'Campaigns run',
      targetNumber: 0,
      displayFallback: '00+',
      suffix: '+',
      isPlaceholder: true,
    },
  ] as StatItem[],

  services: [
    {
      id: 'thumbnail-designing',
      number: '01',
      title: 'Thumbnail Designing',
      tagline: 'Click-worthy visual packaging crafted to lift YouTube discovery, CTR, and watch intent.',
      bullets: [
        'High-contrast YouTube & podcast thumbnails',
        'Instagram Reels & YouTube Shorts cover frames',
        'Course, webinar & creator series thumbnail packs',
        'A/B visual hook variations for title testing',
      ],
      outcome: 'Stronger first-impression clicks for creators & brands',
    },
    {
      id: 'reel-editing',
      number: '02',
      title: 'Reel Editing',
      tagline: 'High-retention short-form video editing with pacing, sound design, and motion graphics.',
      bullets: [
        'Instagram Reels, YouTube Shorts & UGC ad edits',
        'Kinetic typography, clean captions & hook cutouts',
        'Color grading, crisp SFX & rhythm-locked transitions',
        'Talking-head & product showcase monthly edit packs',
      ],
      outcome: 'Higher average watch time and shareable vertical storytelling',
    },
    {
      id: 'meta-google-ads',
      number: '03',
      title: 'Meta & Google Ads',
      tagline: 'Full-funnel paid acquisition across Instagram, Facebook, Google Search, and YouTube.',
      bullets: [
        'Meta Lead & direct WhatsApp enquiry campaigns',
        'Google Search, Display & YouTube performance ads',
        'Pixel/conversion tracking & audience remarketing',
        'Creative split testing & clear weekly ROAS reports',
      ],
      outcome: 'Predictable buyer pipelines with transparent ad spend tracking',
    },
    {
      id: 'website-developing',
      number: '04',
      title: 'Website Developing',
      tagline: 'Fast, responsive business websites, landing pages, and custom web apps built to convert.',
      bullets: [
        'Business, portfolio & agency flagship websites',
        'High-intent ad landing pages & e-commerce stores',
        'Custom booking systems, forms & WhatsApp routing',
        'Clean technical SEO & sub-second mobile speed',
      ],
      outcome: 'Modern digital storefronts engineered for trust & enquiries',
    },
    {
      id: 'smm',
      number: '05',
      title: 'SMM (Social Media Management)',
      tagline: 'End-to-end social channel management so your brand publishes consistently and grows.',
      bullets: [
        'Monthly content calendars & grid direction',
        'Feed posts, swipeable carousels & festival creatives',
        'Conversion-oriented captions & hashtag architecture',
        'Scheduled publishing & active community management',
      ],
      outcome: 'Cohesive daily presence across Instagram, Facebook & LinkedIn',
    },
    {
      id: 'influencer-marketing-agency',
      number: '06',
      title: 'Influencer Marketing Agency',
      tagline: 'Strategic creator collaborations connecting your brand with trusted voices across India.',
      bullets: [
        'Niche & regional creator discovery across Maharashtra & India',
        'Campaign scripting, creative briefs & deliverable management',
        'UGC reels, product seeding & creator whitelisting',
        'End-to-end coordination, reach & engagement reporting',
      ],
      outcome: 'Authentic word-of-mouth momentum at measurable scale',
    },
  ] as ServiceItem[],

  portfolioCategories: [
    'All',
    'Thumbnails',
    'Reel Editing',
    'Meta & Google Ads',
    'Websites',
    'SMM',
    'Influencer Marketing',
  ] as ProjectCategory[],

  /**
   * [OWNER CONFIRMATION REQUIRED]
   * Replace sample AI concepts below with real client work, links, and set isPlaceholder: false.
   */
  projects: [
    {
      id: 'proj-01',
      title: 'High-CTR Creator Thumbnail System',
      category: 'Thumbnails',
      gradientClass: 'from-blue-600/25 via-sky-200/35 to-indigo-500/20',
      imageUrl: '/src/assets/images/work_youtube_thumbnails_1797259256027.jpg',
      summary: 'Sample AI showcase — A/B tested YouTube and course thumbnail architecture with bold visual hooks.',
      deliverables: ['YouTube Pack', 'A/B Variants', 'Typography'],
      linkUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-02',
      title: 'Vertical Reel & Kinetic Motion Studio',
      category: 'Reel Editing',
      gradientClass: 'from-blue-700/25 via-indigo-200/35 to-slate-100',
      imageUrl: '/src/assets/images/hero_reel_studio_1797260674897.jpg',
      summary: 'Sample AI showcase — high-retention talking-head reel editing, motion captions, and rhythmic sound design.',
      deliverables: ['Reels Edit Pack', 'Kinetic Captions', 'SFX & Grade'],
      linkUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-03',
      title: 'Meta & Google Ads Conversion Engine',
      category: 'Meta & Google Ads',
      gradientClass: 'from-sky-400/25 via-blue-500/20 to-white',
      imageUrl: '/src/assets/images/work_ads_performance_1797260653241.jpg',
      summary: 'Sample AI showcase — multi-channel Meta Lead & Google Search funnel built for WhatsApp enquiries and ROAS clarity.',
      deliverables: ['Meta Funnels', 'Google Search', 'Weekly ROAS'],
      linkUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-04',
      title: 'Studio Sync SaaS & Web Platform',
      category: 'Websites',
      gradientClass: 'from-indigo-500/20 via-blue-300/30 to-white',
      imageUrl: '/src/assets/images/work_website_ui_1797259256086.jpg',
      summary: 'Sample AI showcase — high-speed React business website and custom client dashboard built for conversions.',
      deliverables: ['UI/UX Design', 'Web Build', 'Technical SEO'],
      linkUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-05',
      title: 'Full-Funnel SMM & Feed Growth',
      category: 'SMM',
      gradientClass: 'from-blue-500/25 via-sky-100/40 to-slate-100',
      imageUrl: '/src/assets/images/work_social_growth_1797259256980.jpg',
      summary: 'Sample AI showcase — monthly SMM content calendar, creative direction, scheduling, and analytics tracking.',
      deliverables: ['Content Calendar', 'Post Copy', 'Scheduling'],
      linkUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-06',
      title: 'Regional Creator & Influencer Rollout',
      category: 'Influencer Marketing',
      gradientClass: 'from-blue-600/25 via-indigo-400/20 to-sky-100/40',
      imageUrl: '/src/assets/images/work_influencer_marketing_1797260652287.jpg',
      summary: 'Sample AI showcase — curated Maharashtra & pan-India creator campaign with scripted UGC reels and reach tracking.',
      deliverables: ['Creator Vetting', 'Campaign Briefs', 'UGC Tracking'],
      linkUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-07',
      title: 'Modular Instagram Carousel & SMM Pack',
      category: 'SMM',
      gradientClass: 'from-sky-300/30 via-white to-blue-500/20',
      imageUrl: '/src/assets/images/work_social_posts_1797259255980.jpg',
      summary: 'Sample AI showcase — swipe-friendly Instagram carousel design system and festival campaign templates.',
      deliverables: ['Carousel System', 'Festival Posts', 'Story Kits'],
      linkUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-08',
      title: 'Commercial Brand Film & Reel Cutdowns',
      category: 'Reel Editing',
      gradientClass: 'from-slate-800/25 via-blue-600/25 to-sky-200/25',
      imageUrl: '/src/assets/images/work_video_commercial_1797259256401.jpg',
      summary: 'Sample AI showcase — hero brand shoot adapted into snappy 15s and 30s ad reels for Meta & YouTube.',
      deliverables: ['Brand Cutdowns', 'Ad Hooks', 'Color Grade'],
      linkUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-09',
      title: 'Modern Business Website & Booking Hub',
      category: 'Websites',
      gradientClass: 'from-blue-900/20 via-blue-400/20 to-white',
      imageUrl: '/src/assets/images/hero_creative_studio_1797137611342.jpg',
      summary: 'Sample AI showcase — responsive local service website with slot booking and instant WhatsApp lead routing.',
      deliverables: ['Custom Website', 'Booking Flow', 'WhatsApp Sync'],
      linkUrl: '',
      isPlaceholder: true,
    },
  ] as ProjectItem[],

  videoShowcase: {
    title: 'Reel Editing & Studio Production Showreel',
    description:
      'Replace the video URL in AGENCY_CONFIG.videoShowcase.videoUrl with your YouTube, Vimeo, or MP4 reel link to stream your editing & campaign showcase directly here.',
    /** Paste your YouTube embed / Vimeo / MP4 URL here */
    videoUrl: '',
    posterImage: '/src/assets/images/hero_video_reel_1797137613411.jpg',
    durationLabel: '01:45 Showreel',
  },

  studioBooking: {
    heading: 'Book a neighborhood studio session.',
    subheading:
      'Pick one of our core growth sessions, choose an open time slot in our Maharashtra studio or virtual desk, and receive instant confirmation.',
    services: [
      {
        id: 'thumbnail-reel-audit',
        name: 'Thumbnail & Reel Growth Audit',
        duration: '45 mins',
        priceLabel: 'Complimentary',
        description: 'Review your YouTube CTR, reel retention hooks, and monthly content pipeline.',
      },
      {
        id: 'reel-shoot-studio',
        name: 'Reel Shoot & Editing Session',
        duration: '90 mins',
        priceLabel: 'Studio Slot',
        description: 'On-site camera, lighting, and guided batch recording for 30 days of reels.',
      },
      {
        id: 'meta-google-ads-desk',
        name: 'Meta & Google Ads Strategy Desk',
        duration: '60 mins',
        priceLabel: 'Performance Audit',
        description: 'Live teardown of ad creatives, Search keywords, and WhatsApp lead routing.',
      },
      {
        id: 'web-smm-influencer',
        name: 'Website, SMM & Influencer Blueprint',
        duration: '60 mins',
        priceLabel: 'Agency Consult',
        description: 'Plan your custom website launch, SMM calendar, and creator partnership rollout.',
      },
    ] as StudioServiceOption[],
    timeSlots: [
      { id: '10-00', time: '10:00 AM', period: 'Morning' },
      { id: '11-30', time: '11:30 AM', period: 'Morning' },
      { id: '14-00', time: '02:00 PM', period: 'Afternoon' },
      { id: '15-30', time: '03:30 PM', period: 'Afternoon' },
      { id: '17-00', time: '05:00 PM', period: 'Evening' },
    ] as TimeSlotOption[],
    /** Pre-seeded booked slot keys (YYYY-MM-DD|slotId) for realistic studio availability */
    initialBookedSlotIds: ['11-30'],
  },

  processSteps: [
    {
      step: '01',
      title: 'Discover',
      summary: 'Audit your channel CTR, reel retention, ad funnels, website speed, and creator fit.',
      deliverable: 'Channel & Funnel Audit Brief',
    },
    {
      step: '02',
      title: 'Strategize',
      summary: 'Map out your thumbnail style, reel hooks, Meta & Google Ads structure, and influencer shortlist.',
      deliverable: '90-Day Content & Ads Blueprint',
    },
    {
      step: '03',
      title: 'Create',
      summary: 'Design high-CTR thumbnails, edit kinetic reels, build fast websites, and brief creators.',
      deliverable: 'Thumbnails, Reels, Site & Creator Kit',
    },
    {
      step: '04',
      title: 'Launch',
      summary: 'Publish SMM calendars, launch Meta & Google Ads, and roll out influencer collaborations.',
      deliverable: 'Live Campaigns & Pixel QA',
    },
    {
      step: '05',
      title: 'Improve',
      summary: 'A/B test thumbnail winners, refine ad creatives, and scale high-converting creator partnerships.',
      deliverable: 'Weekly Performance Optimization',
    },
  ],

  industries: [
    'Real Estate & Construction',
    'Healthcare',
    'Education & Coaching',
    'Restaurants & Cafés',
    'Retail & Local Business',
    'Hospitality & Travel',
    'D2C & E-Commerce',
    'Creators & Startups',
  ],

  /**
   * [OWNER CONFIRMATION REQUIRED]
   * Replace each placeholder review card with real verified client feedback and set isPlaceholder: false.
   */
  reviews: [
    {
      id: 'rev-01',
      stars: 5,
      quote: 'Placeholder client review text. Paste your verified client feedback about Thumbnail Designing & YouTube CTR here.',
      name: 'Client Name Placeholder',
      role: 'Role Placeholder',
      company: 'Company Name Placeholder',
      isPlaceholder: true,
    },
    {
      id: 'rev-02',
      stars: 5,
      quote: 'Placeholder client review text. Paste your verified client feedback about Reel Editing & video reach here.',
      name: 'Client Name Placeholder',
      role: 'Role Placeholder',
      company: 'Company Name Placeholder',
      isPlaceholder: true,
    },
    {
      id: 'rev-03',
      stars: 5,
      quote: 'Placeholder client review text. Paste your verified client feedback about Meta & Google Ads leads here.',
      name: 'Client Name Placeholder',
      role: 'Role Placeholder',
      company: 'Company Name Placeholder',
      isPlaceholder: true,
    },
    {
      id: 'rev-04',
      stars: 5,
      quote: 'Placeholder client review text. Paste your verified client feedback about Website Developing here.',
      name: 'Client Name Placeholder',
      role: 'Role Placeholder',
      company: 'Company Name Placeholder',
      isPlaceholder: true,
    },
    {
      id: 'rev-05',
      stars: 5,
      quote: 'Placeholder client review text. Paste your verified client feedback about SMM & monthly growth here.',
      name: 'Client Name Placeholder',
      role: 'Role Placeholder',
      company: 'Company Name Placeholder',
      isPlaceholder: true,
    },
    {
      id: 'rev-06',
      stars: 5,
      quote: 'Placeholder client review text. Paste your verified client feedback about Influencer Marketing campaigns here.',
      name: 'Client Name Placeholder',
      role: 'Role Placeholder',
      company: 'Company Name Placeholder',
      isPlaceholder: true,
    },
  ] as ReviewItem[],

  /**
   * [OWNER CONFIRMATION REQUIRED]
   * Replace with real partner/client brand names and logo image URLs.
   */
  clientLogos: [
    { id: 'logo-1', label: 'Client logo' },
    { id: 'logo-2', label: 'Client logo' },
    { id: 'logo-3', label: 'Client logo' },
    { id: 'logo-4', label: 'Client logo' },
    { id: 'logo-5', label: 'Client logo' },
    { id: 'logo-6', label: 'Client logo' },
    { id: 'logo-7', label: 'Client logo' },
    { id: 'logo-8', label: 'Client logo' },
  ] as ClientLogoSlot[],

  faqs: [
    {
      question: 'How does pricing work across your 6 core services?',
      answer:
        'You can book single-focus packages (like a monthly Thumbnail & Reel Editing pack or a custom Website Developing project) or bundle SMM, Meta & Google Ads, and Influencer Marketing into one unified growth retainer.',
    },
    {
      question: 'How fast do you deliver thumbnails, reels, and websites?',
      answer:
        'YouTube thumbnails and edited reels typically turn around within 24–72 hours once footage or briefs arrive. Conversion landing pages and business websites launch in 2–4 weeks.',
    },
    {
      question: 'How do you manage Meta & Google Ads budgets and reporting?',
      answer:
        'Ad spend goes directly from your own Meta and Google Ads accounts so you keep 100% ownership and transparency, while we handle creative testing, keyword strategy, conversion tracking, and weekly reports.',
    },
    {
      question: 'How does your Influencer Marketing Agency service work?',
      answer:
        'We shortlist vetted regional and pan-India creators aligned to your target audience, negotiate deliverables, script hooks, coordinate shoots/shipping, and track reel views and conversions.',
    },
    {
      question: 'Can we combine SMM with Reel Editing and Meta Ads under one plan?',
      answer:
        'Yes — most clients pair monthly SMM, Reel Editing, and Meta & Google Ads so winning organic reels can immediately be boosted as high-performing paid ads.',
    },
  ],

  budgets: [
    'Prefer to discuss',
    'Under ₹25,000',
    '₹25,000–₹75,000',
    '₹75,000–₹2,00,000',
    '₹2,00,000+',
  ],

  contactMethods: ['WhatsApp', 'Phone Call', 'Email'] as const,
};
