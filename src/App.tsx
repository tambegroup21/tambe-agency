import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { AboutAndStats } from './components/AboutAndStats';
import { ServicesSection } from './components/ServicesSection';
import { WorkAndVideoSection } from './components/WorkAndVideoSection';
import { StudioBookingSection } from './components/StudioBookingSection';
import { ProcessAndIndustries } from './components/ProcessAndIndustries';
import { ReviewsAndLogos } from './components/ReviewsAndLogos';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServiceLandingPage } from './components/ServiceLandingPage';
import {
  SERVICE_PAGE_BY_PATH,
  type AgencyRoutePath,
} from './config/servicePages';
import {
  getRouteSeoMetadata,
  normalizeRoutePath,
} from './utils/seoHelpers';

interface AppProps {
  initialPath?: AgencyRoutePath;
}

function syncDocumentHead(path: AgencyRoutePath) {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeoMetadata(path);
  document.title = seo.title;

  const setAttr = (selector: string, attr: 'content' | 'href', val: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, val);
  };

  setAttr('link[rel="canonical"]', 'href', seo.canonicalUrl);
  setAttr('meta[name="description"]', 'content', seo.description);
  setAttr('meta[property="og:title"]', 'content', seo.title);
  setAttr('meta[property="og:description"]', 'content', seo.description);
  setAttr('meta[property="og:url"]', 'content', seo.canonicalUrl);
  setAttr('meta[name="twitter:title"]', 'content', seo.title);
  setAttr('meta[name="twitter:description"]', 'content', seo.description);

  const ldScript = document.querySelector('script[type="application/ld+json"]');
  if (ldScript) {
    ldScript.textContent = JSON.stringify(seo.jsonLd, null, 2);
  }
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<AgencyRoutePath>(() => {
    if (initialPath) return initialPath;
    if (typeof window !== 'undefined') {
      return normalizeRoutePath(window.location.pathname);
    }
    return '/';
  });
  const [isDark, setIsDark] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    syncDocumentHead(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const navigateTo = useCallback(
    (
      path: AgencyRoutePath,
      options?: { hash?: string; preselectService?: string }
    ) => {
      if (options?.preselectService) {
        setPreselectedService(options.preselectService);
      }
      const nextUrl = options?.hash ? `${path}${options.hash}` : path;

      if (typeof window !== 'undefined') {
        if (window.location.pathname !== path || window.location.hash !== (options?.hash ?? '')) {
          window.history.pushState({}, '', nextUrl);
        }
      }

      if (path !== currentPath) {
        setCurrentPath(path);
        if (typeof window !== 'undefined') {
          if (options?.hash) {
            const hashTarget = options.hash;
            window.requestAnimationFrame(() => {
              window.setTimeout(() => scrollToSection(hashTarget), 40);
            });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }
      } else if (options?.hash) {
        scrollToSection(options.hash);
      } else if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath, scrollToSection]
  );

  const handleEnquireService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigateTo('/', { hash: '#contact', preselectService: serviceTitle });
  };

  const handleEnquireWork = (category: string) => {
    const categoryToService: Record<string, string> = {
      Thumbnails: 'Thumbnail Designing',
      'Reel Editing': 'Reel Editing',
      'Meta & Google Ads': 'Meta & Google Ads',
      Websites: 'Website Developing',
      SMM: 'SMM (Social Media Management)',
      'Influencer Marketing': 'Influencer Marketing Agency',
    };
    const mapped = categoryToService[category] ?? 'Multiple / Other';
    setPreselectedService(mapped);
    scrollToSection('#contact');
  };

  const handleSelectIndustry = (industry: string) => {
    setSelectedIndustry(industry);
    if (industry) {
      scrollToSection('#contact');
    }
  };

  const activeServicePage = SERVICE_PAGE_BY_PATH[currentPath];

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#2B4DFF] selection:text-white">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onStartProject={() =>
          navigateTo('/', {
            hash: '#contact',
            preselectService: activeServicePage?.enquiryServiceValue,
          })
        }
        currentPath={currentPath}
        onNavigateHomeSection={(hash) => navigateTo('/', { hash })}
      />

      <main>
        {activeServicePage ? (
          <ServiceLandingPage page={activeServicePage} onNavigate={navigateTo} />
        ) : (
          <>
            <HeroSection
              isDark={isDark}
              onToggleTheme={() => setIsDark((prev) => !prev)}
              onStartProject={() => scrollToSection('#contact')}
              onExploreWork={() => scrollToSection('#work')}
              onOpenStudioBooking={() => scrollToSection('#studio')}
            />

            <MarqueeStrip />

            <AboutAndStats />

            <ServicesSection
              onEnquireService={handleEnquireService}
              onNavigateService={(servicePath) => navigateTo(servicePath)}
            />

            <WorkAndVideoSection onEnquireWork={handleEnquireWork} />

            <StudioBookingSection />

            <ProcessAndIndustries
              selectedIndustry={selectedIndustry}
              onSelectIndustry={handleSelectIndustry}
            />

            <ReviewsAndLogos />

            <FaqSection />

            <ContactSection
              preselectedService={preselectedService}
              selectedIndustry={selectedIndustry}
              onClearIndustry={() => setSelectedIndustry('')}
            />
          </>
        )}
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onStartProject={() =>
          navigateTo('/', {
            hash: '#contact',
            preselectService: activeServicePage?.enquiryServiceValue,
          })
        }
        onNavigate={(path) => navigateTo(path)}
      />
    </div>
  );
}
