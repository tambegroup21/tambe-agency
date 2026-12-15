import { useEffect, useState } from 'react';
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

export default function App() {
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

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToSection('#contact');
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
    setPreselectedService(categoryToService[category] ?? 'Multiple / Other');
    scrollToSection('#contact');
  };

  const handleSelectIndustry = (industry: string) => {
    setSelectedIndustry(industry);
    if (industry) {
      scrollToSection('#contact');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] selection:bg-[#2B4DFF] selection:text-white">
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onStartProject={() => scrollToSection('#contact')}
      />

      <main>
        <HeroSection
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onStartProject={() => scrollToSection('#contact')}
          onExploreWork={() => scrollToSection('#work')}
          onOpenStudioBooking={() => scrollToSection('#studio')}
        />

        <MarqueeStrip />

        <AboutAndStats />

        <ServicesSection onEnquireService={handleEnquireService} />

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
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onStartProject={() => scrollToSection('#contact')}
      />
    </div>
  );
}
