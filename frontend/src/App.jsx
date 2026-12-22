import { useEffect, useRef, useState } from 'react';
import AdminApp from './admin/AdminApp';
import ContactPage from './pages/ContactPage';
import AnnouncementBar from './components/layout/AnnouncementBar';
import HeaderNav from './components/layout/HeaderNav';
import Footer from './components/layout/Footer';
import SearchModal from './components/common/SearchModal';
import ResourceDetailModal from './components/common/ResourceDetailModal';
import UseCaseDetailModal from './components/common/UseCaseDetailModal';
import VideoModal from './components/common/VideoModal';
import IncidentResponseModal from './components/common/IncidentResponseModal';
import LegalModal from './components/common/LegalModal';
import BackToTopButton from './components/common/BackToTopButton';
import RevealOnScroll from './components/common/RevealOnScroll';
import ScrollProgressBar from './components/common/ScrollProgressBar';
import { getStoredToken } from './services/adminService';
import HeroSection from './components/sections/HeroSection';
import LogoStrip from './components/sections/LogoStrip';
import SolutionBanner from './components/sections/SolutionBanner';
import FeaturedResources from './components/sections/FeaturedResources';
import ChallengesSection from './components/sections/ChallengesSection';
import SectorTabsSection from './components/sections/SectorTabsSection';
import ArchitectureSection from './components/sections/ArchitectureSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import DemoPocSection from './components/sections/DemoPocSection';
import UseCasesSection from './components/sections/UseCasesSection';
import BlogResourcesSection from './components/sections/BlogResourcesSection';
import NextStepBand from './components/sections/NextStepBand';
import { useLandingData } from './hooks/useLandingData';
import { useLanguage } from './hooks/useLanguage';

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname.startsWith('/admin')
  );
  const [isContactRoute, setIsContactRoute] = useState(
    () => window.location.pathname.startsWith('/lien-he')
  );
  const { data, refetch: refetchLanding } = useLandingData(!isAdminRoute);
  const { lang, setLang, t } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [selectedUseCase, setSelectedUseCase] = useState(null);
  const [preferredSector, setPreferredSector] = useState(null);
  const [incidentOpen, setIncidentOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState(null);
  const wasAdminRef = useRef(isAdminRoute);

  useEffect(() => {
    if (wasAdminRef.current && !isAdminRoute) {
      refetchLanding();
    }
    wasAdminRef.current = isAdminRoute;
  }, [isAdminRoute, refetchLanding]);

  useEffect(() => {
    if (!isAdminRoute && t?.pageTitle) {
      document.title = t.pageTitle;
    }
  }, [isAdminRoute, t]);

  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(window.location.pathname.startsWith('/admin'));
      setIsContactRoute(window.location.pathname.startsWith('/lien-he'));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (path) => {
    const [pathname, hash] = path.split('#');
    const cleanPath = pathname || '/';
    window.history.pushState({}, '', hash ? `${cleanPath}#${hash}` : cleanPath);
    setIsAdminRoute(cleanPath.startsWith('/admin'));
    setIsContactRoute(cleanPath.startsWith('/lien-he'));
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isAdminRoute) {
    return <AdminApp onBackHome={() => navigateTo('/')} />;
  }

  if (isContactRoute) {
    return (
      <>
        <ContactPage
          settings={data.settings}
          lang={lang}
          onSelectLang={setLang}
          t={t}
          onBackHome={(targetHash) => navigateTo(targetHash ? `/${targetHash}` : '/')}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenIncident={() => setIncidentOpen(true)}
          onOpenLegal={setLegalDoc}
        />
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectResource={(r) => {
            navigateTo('/');
            setSelectedResource(r);
          }}
          onSelectUseCase={(u) => {
            navigateTo('/');
            setSelectedUseCase(u);
          }}
          lang={lang}
          t={t}
        />
        <IncidentResponseModal
          isOpen={incidentOpen}
          onClose={() => setIncidentOpen(false)}
          onRequestUrgent={() => {
            navigateTo('/');
            setTimeout(() => scrollToDemo('cyber'), 100);
          }}
          settings={data.settings}
          lang={lang}
        />
        <LegalModal
          docKey={legalDoc}
          onClose={() => setLegalDoc(null)}
          lang={lang}
        />
      </>
    );
  }

  const scrollToDemo = (sector) => {
    if (sector) {
      setPreferredSector(sector);
    }
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const allFallbackResources = [
    ...(data.featured_resources || []),
    ...(data.posts || []),
  ];

  return (
    <div className="min-h-screen w-full bg-white text-uteh-dark">
      <ScrollProgressBar />

      <AnnouncementBar
        text={lang === 'en' ? t.announcementText : data.settings.announcement_text}
        ctaLabel={t.announcementCta}
        underAttackLabel={t.nav.underAttack}
        onOpenIncident={() => setIncidentOpen(true)}
      />

      <HeaderNav
        lang={lang}
        onSelectLang={setLang}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContact={() => navigateTo('/lien-he')}
        onNavigateHome={() => navigateTo('/')}
        t={t}
      />

      <main>
        <HeroSection
          settings={data.settings}
          lang={lang}
          t={t}
          onOpenVideo={() => setVideoOpen(true)}
        />
        <RevealOnScroll>
          <LogoStrip partners={data.partners} lang={lang} t={t} />
        </RevealOnScroll>
        <RevealOnScroll direction="zoom" delay={60}>
          <SolutionBanner
            t={t}
            onRequestPoc={() => scrollToDemo()}
            onExploreSolutions={() => {
              const el = document.getElementById('tai-nguyen-tieu-diem');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </RevealOnScroll>
        <RevealOnScroll>
          <FeaturedResources
            items={data.featured_resources}
            lang={lang}
            t={t}
            onSelectResource={setSelectedResource}
          />
        </RevealOnScroll>
        <RevealOnScroll>
          <ChallengesSection t={t} />
        </RevealOnScroll>
        <RevealOnScroll>
          <SectorTabsSection lang={lang} t={t} />
        </RevealOnScroll>
        <RevealOnScroll>
          <ArchitectureSection lang={lang} t={t} />
        </RevealOnScroll>
        <RevealOnScroll>
          <TestimonialsSection items={data.testimonials} lang={lang} t={t} />
        </RevealOnScroll>
        <RevealOnScroll>
          <DemoPocSection
            lang={lang}
            t={t}
            preferredSector={preferredSector}
          />
        </RevealOnScroll>
        <RevealOnScroll>
          <UseCasesSection
            items={data.use_cases}
            lang={lang}
            t={t}
            onSelectUseCase={setSelectedUseCase}
          />
        </RevealOnScroll>
        <RevealOnScroll>
          <BlogResourcesSection
            items={data.posts}
            allFallbackItems={allFallbackResources}
            lang={lang}
            t={t}
            onSelectResource={setSelectedResource}
          />
        </RevealOnScroll>
        <RevealOnScroll>
          <NextStepBand t={t} onOpenContact={() => navigateTo('/lien-he')} />
        </RevealOnScroll>
      </main>

      <Footer
        settings={data.settings}
        lang={lang}
        t={t}
        onOpenLegal={setLegalDoc}
        onOpenIncident={() => setIncidentOpen(true)}
        onOpenContact={() => navigateTo('/lien-he')}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResource={setSelectedResource}
        onSelectUseCase={setSelectedUseCase}
        lang={lang}
        t={t}
      />

      <ResourceDetailModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
        onRequestDemo={() => scrollToDemo()}
        lang={lang}
        t={t}
      />

      <UseCaseDetailModal
        useCase={selectedUseCase}
        onClose={() => setSelectedUseCase(null)}
        onRequestPoc={(sector) => scrollToDemo(sector)}
        lang={lang}
        t={t}
      />

      <VideoModal
        isOpen={videoOpen}
        videoUrl={data.settings.intro_video_url}
        onClose={() => setVideoOpen(false)}
        lang={lang}
      />

      <IncidentResponseModal
        isOpen={incidentOpen}
        onClose={() => setIncidentOpen(false)}
        onRequestUrgent={() => scrollToDemo('cyber')}
        settings={data.settings}
        lang={lang}
      />

      <LegalModal
        docKey={legalDoc}
        onClose={() => setLegalDoc(null)}
        lang={lang}
      />

      <BackToTopButton lang={lang} />

      {Boolean(getStoredToken()) && (
        <button
          type="button"
          onClick={() => navigateTo('/admin')}
          className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-uteh-dark/95 px-4 py-2.5 text-xs font-bold text-white shadow-[0_10px_28px_rgba(11,11,13,0.28)] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-uteh-red"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span>{lang === 'en' ? '← Back to Admin Panel' : '← Quay lại trang quản lý'}</span>
        </button>
      )}
    </div>
  );
}
