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
import TestimonialsSection from './components/sections/TestimonialsSection';
import DemoPocSection from './components/sections/DemoPocSection';
import UseCasesSection from './components/sections/UseCasesSection';
import BlogResourcesSection from './components/sections/BlogResourcesSection';
import FaqSection from './components/sections/FaqSection';
import NextStepBand from './components/sections/NextStepBand';
import { useLandingData } from './hooks/useLandingData';
import { useLanguage } from './hooks/useLanguage';
import { getResources } from './services/landingService';

const SECTION_PATHS = new Set([
  '/linh-vuc',
  '/dich-vu',
  '/tai-nguyen',
  '/khach-hang',
  '/ve-chung-toi',
  '/dang-ky-tu-van',
  '/doi-tac',
]);

function resolveSectionId(pathname) {
  if (!pathname || pathname === '/') return null;
  const clean = pathname.replace(/\/+$/, '');
  if (clean === '/demo' || clean === '/dangkytuvan') return 'dang-ky-tu-van';
  if (SECTION_PATHS.has(clean)) return clean.slice(1);
  return null;
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => window.location.pathname.startsWith('/admin')
  );
  const [isContactRoute, setIsContactRoute] = useState(
    () => window.location.pathname.startsWith('/lien-he')
  );
  const { data, loading: landingLoading, error: landingError, refetch: refetchLanding } = useLandingData(!isAdminRoute);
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
    const normalized =
      path === '/demo' || path === '/#demo' || path === '#demo' || path === '/dangkytuvan'
        ? '/dang-ky-tu-van'
        : path.startsWith('/#')
          ? path.slice(1)
          : path.startsWith('#')
            ? `/${path.slice(1)}`
            : path || '/';

    const [pathname, hash] = normalized.split('#');
    const cleanPath = pathname || '/';
    window.history.pushState({}, '', cleanPath);
    setIsAdminRoute(cleanPath.startsWith('/admin'));
    setIsContactRoute(cleanPath.startsWith('/lien-he'));

    const sectionId = hash || resolveSectionId(cleanPath);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Global clean-URL interceptor: turn internal section links (/giai-phap, /dangkytuvan, etc.) into smooth navigation with zero "#"
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const anchor = e.target.closest('a[href]');
      if (!anchor) return;
      if (anchor.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = anchor.getAttribute('href') || '';
      if (href === '/demo' || href === '#demo' || href === '/#demo' || href === '/dangkytuvan') {
        e.preventDefault();
        navigateTo('/dang-ky-tu-van');
        return;
      }
      if (SECTION_PATHS.has(href)) {
        e.preventDefault();
        navigateTo(href);
        return;
      }
      if (href.startsWith('#') && href.length > 1) {
        const asPath = `/${href.slice(1)}`;
        if (SECTION_PATHS.has(asPath)) {
          e.preventDefault();
          navigateTo(asPath);
        }
      }
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  // On initial direct visit (e.g. /dangkytuvan or legacy /#demo), clean URL & scroll smoothly
  useEffect(() => {
    if (isAdminRoute || isContactRoute) return;
    if (
      window.location.hash === '#demo' ||
      window.location.pathname === '/demo' ||
      window.location.pathname === '/dangkytuvan'
    ) {
      window.history.replaceState({}, '', '/dang-ky-tu-van');
      setTimeout(() => {
        document.getElementById('dang-ky-tu-van')?.scrollIntoView({ behavior: 'smooth' });
      }, 180);
      return;
    }
    const sectionId = resolveSectionId(window.location.pathname);
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 180);
    }
  }, [isAdminRoute, isContactRoute]);

  const openSolutionByKeyword = async (keyword) => {
    const key = String(keyword || '').toLowerCase();
    const localMatch = [
      ...(Array.isArray(data.featured_resources) ? data.featured_resources : []),
      ...(Array.isArray(data.posts) ? data.posts : []),
    ].find((r) => String(r.title_vi || '').toLowerCase().includes(key));

    if (localMatch) {
      if (isContactRoute) navigateTo('/');
      setSelectedResource(localMatch);
      return;
    }

    try {
      const res = await getResources();
      const found = (res?.data || []).find((r) =>
        String(r.title_vi || '').toLowerCase().includes(key)
      );
      if (found) {
        if (isContactRoute) navigateTo('/');
        setSelectedResource(found);
        return;
      }
    } catch {
      // Fallback below
    }
    navigateTo('/tai-nguyen');
  };

  if (isAdminRoute) {
    return <AdminApp onBackHome={() => navigateTo('/')} />;
  }

  if (isContactRoute) {
    return (
      <>
        <ContactPage
          settings={data.settings}
          footerConfig={data.footer}
          lang={lang}
          onSelectLang={setLang}
          t={t}
          onBackHome={(targetHash) => navigateTo(targetHash ? `/${targetHash}` : '/')}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSolution={openSolutionByKeyword}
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
    window.history.pushState({}, '', '/dang-ky-tu-van');
    const el = document.getElementById('dang-ky-tu-van');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#05060A] text-uteh-dark">
      <ScrollProgressBar />

      {landingError && !landingLoading && (
        <div
          role="alert"
          className="bg-amber-50 px-4 py-2 text-center text-xs font-semibold text-amber-900"
        >
          {lang === 'en'
            ? 'Unable to load live data from API server. Please make sure the backend and MySQL are running.'
            : 'Không kết nối được máy chủ API / MySQL. Vui lòng kiểm tra backend đang chạy.'}
        </div>
      )}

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
        onOpenSolution={openSolutionByKeyword}
        t={t}
      />

      <main className="bg-[#05060A]">
        {(() => {
          const sectionMap = {
            hero: (
              <HeroSection
                key="hero"
                settings={data.settings}
                lang={lang}
                t={t}
                onOpenVideo={() => setVideoOpen(true)}
              />
            ),
            logos: (
              <RevealOnScroll key="logos">
                <LogoStrip partners={data.partners} lang={lang} t={t} />
              </RevealOnScroll>
            ),
            banner: (
              <RevealOnScroll key="banner" direction="zoom" delay={60}>
                <SolutionBanner
                  t={t}
                  onRequestPoc={() => scrollToDemo()}
                  onExploreSolutions={() => {
                    const el = document.getElementById('tai-nguyen-tieu-diem');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              </RevealOnScroll>
            ),
            featured_resources: (
              <RevealOnScroll key="featured_resources">
                <FeaturedResources
                  items={data.featured_resources}
                  lang={lang}
                  t={t}
                  onSelectResource={setSelectedResource}
                />
              </RevealOnScroll>
            ),
            challenges: (
              <RevealOnScroll key="challenges">
                <ChallengesSection t={t} />
              </RevealOnScroll>
            ),
            sectors: (
              <RevealOnScroll key="sectors">
                <SectorTabsSection lang={lang} t={t} />
              </RevealOnScroll>
            ),
            testimonials: (
              <RevealOnScroll key="testimonials">
                <TestimonialsSection items={data.testimonials} lang={lang} t={t} />
              </RevealOnScroll>
            ),
            demo: (
              <RevealOnScroll key="demo">
                <DemoPocSection
                  lang={lang}
                  t={t}
                  preferredSector={preferredSector}
                />
              </RevealOnScroll>
            ),
            use_cases: (
              <RevealOnScroll key="use_cases">
                <UseCasesSection
                  items={data.use_cases}
                  lang={lang}
                  t={t}
                  onSelectUseCase={setSelectedUseCase}
                />
              </RevealOnScroll>
            ),
            posts: (
              <RevealOnScroll key="posts">
                <BlogResourcesSection
                  items={data.posts}
                  lang={lang}
                  t={t}
                  onSelectResource={setSelectedResource}
                />
              </RevealOnScroll>
            ),
            faq: (
              <RevealOnScroll key="faq">
                <FaqSection items={data.faqs} lang={lang} />
              </RevealOnScroll>
            ),
            next_step: (
              <RevealOnScroll key="next_step">
                <NextStepBand t={t} onOpenContact={() => navigateTo('/lien-he')} />
              </RevealOnScroll>
            ),
          };

          const layoutOrder =
            Array.isArray(data.layout) && data.layout.length > 0
              ? data.layout
              : Object.keys(sectionMap).map((id) => ({ id, enabled: true }));

          return layoutOrder
            .filter((sec) => sec.enabled !== false && sectionMap[sec.id])
            .map((sec) => sectionMap[sec.id]);
        })()}
      </main>

      <Footer
        settings={data.settings}
        footerConfig={data.footer}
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
          className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-uteh-dark/95 px-3.5 py-2 text-[11px] font-bold text-white shadow-[0_10px_28px_rgba(11,11,13,0.32)] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-uteh-red sm:bottom-6 sm:left-6 sm:px-4 sm:py-2.5 sm:text-xs"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="sm:hidden">{lang === 'en' ? 'Admin' : '← Admin'}</span>
          <span className="hidden sm:inline">{lang === 'en' ? '← Back to Admin Panel' : '← Quay lại trang quản lý'}</span>
        </button>
      )}
    </div>
  );
}
