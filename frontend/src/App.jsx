import { useEffect, useRef, useState } from 'react';
import AdminApp from './admin/AdminApp';
import AnnouncementBar from './components/layout/AnnouncementBar';
import HeaderNav from './components/layout/HeaderNav';
import Footer from './components/layout/Footer';
import SearchModal from './components/common/SearchModal';
import ResourceDetailModal from './components/common/ResourceDetailModal';
import UseCaseDetailModal from './components/common/UseCaseDetailModal';
import VideoModal from './components/common/VideoModal';
import CustomerAuthModal from './components/common/CustomerAuthModal';
import CustomerPortalModal from './components/common/CustomerPortalModal';
import IncidentResponseModal from './components/common/IncidentResponseModal';
import LegalModal from './components/common/LegalModal';
import BackToTopButton from './components/common/BackToTopButton';
import RevealOnScroll from './components/common/RevealOnScroll';
import ScrollProgressBar from './components/common/ScrollProgressBar';
import {
  getCurrentCustomer,
  getCustomerToken,
  logoutCustomer,
} from './services/authService';
import HeroSection from './components/sections/HeroSection';
import LogoStrip from './components/sections/LogoStrip';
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
  const { data, refetch: refetchLanding } = useLandingData();
  const { lang, setLang, t } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [selectedUseCase, setSelectedUseCase] = useState(null);
  const [preferredSector, setPreferredSector] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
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
    if (!getCustomerToken()) return;
    getCurrentCustomer()
      .then((res) => setCurrentUser(res.user))
      .catch(() => setCurrentUser(null));
  }, [isAdminRoute]);

  const handleCustomerLogout = async () => {
    await logoutCustomer();
    setCurrentUser(null);
  };

  useEffect(() => {
    const onPopState = () => {
      setIsAdminRoute(window.location.pathname.startsWith('/admin'));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (path) => {
    window.history.pushState({}, '', path);
    setIsAdminRoute(path.startsWith('/admin'));
  };

  if (isAdminRoute) {
    return (
      <AdminApp
        onBackHome={() => navigateTo('/')}
        onAdminAuthenticated={setCurrentUser}
        onAdminLogout={() => setCurrentUser(null)}
      />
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
        currentUser={currentUser}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenPortal={() => setPortalOpen(true)}
        onOpenAdmin={() => navigateTo('/admin')}
        onLogout={handleCustomerLogout}
        t={t}
      />

      <main>
        <HeroSection
          settings={data.settings}
          lang={lang}
          t={t}
          onOpenVideo={() => setVideoOpen(true)}
        />
        <LogoStrip partners={data.partners} lang={lang} t={t} />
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
            currentUser={currentUser}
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
        <NextStepBand t={t} />
      </main>

      <Footer
        settings={data.settings}
        lang={lang}
        t={t}
        onOpenLegal={setLegalDoc}
        onOpenIncident={() => setIncidentOpen(true)}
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

      <CustomerAuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthenticated={(user) => {
          setCurrentUser(user);
          if (user?.role === 'admin') {
            navigateTo('/admin');
          }
        }}
        lang={lang}
      />

      <CustomerPortalModal
        isOpen={portalOpen}
        user={currentUser}
        onClose={() => setPortalOpen(false)}
        onNewPoc={() => scrollToDemo()}
        onOpenAdmin={() => navigateTo('/admin')}
        onLogout={handleCustomerLogout}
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
    </div>
  );
}
