import { useState } from 'react';
import UtehLogo from '../common/UtehLogo';

export default function Footer({ settings, footerConfig, lang, t, onOpenLegal, onOpenIncident, onOpenContact }) {
  const [openGroup, setOpenGroup] = useState(null);

  const defaultSolutions = [
    { label_vi: t.demo.sectors.police, label_en: t.demo.sectors.police, href: '/linh-vuc' },
    { label_vi: t.demo.sectors.health, label_en: t.demo.sectors.health, href: '/linh-vuc' },
    { label_vi: t.demo.sectors.cyber, label_en: t.demo.sectors.cyber, href: '/linh-vuc' },
    { label_vi: t.footer.infraMonitoring, label_en: t.footer.infraMonitoring, href: '/linh-vuc' },
  ];
  const defaultServices = [
    { label_vi: t.footer.consulting, label_en: t.footer.consulting, href: '/dang-ky-tu-van' },
    { label_vi: t.footer.deployment, label_en: t.footer.deployment, href: '/dich-vu' },
    { label_vi: t.footer.soc247, label_en: t.footer.soc247, href: '/dich-vu' },
    { label_vi: t.footer.securityProfile, label_en: t.footer.securityProfile, href: '/dich-vu' },
  ];
  const defaultResources = [
    { label_vi: t.footer.blog, label_en: t.footer.blog, href: '/tai-nguyen' },
    { label_vi: t.footer.reportsWhitepapers, label_en: t.footer.reportsWhitepapers, href: '/tai-nguyen' },
    { label_vi: t.footer.webinarsEvents, label_en: t.footer.webinarsEvents, href: '/tai-nguyen' },
  ];

  const solutions =
    Array.isArray(footerConfig?.solutions) && footerConfig.solutions.length > 0
      ? footerConfig.solutions
      : defaultSolutions;
  const services =
    Array.isArray(footerConfig?.services) && footerConfig.services.length > 0
      ? footerConfig.services
      : defaultServices;
  const resources =
    Array.isArray(footerConfig?.resources) && footerConfig.resources.length > 0
      ? footerConfig.resources
      : defaultResources;

  const renderLink = (item, idx) => (
    <a key={idx} href={item.href || '#'} className="text-zinc-300 transition hover:text-white">
      {lang === 'en' ? item.label_en || item.label_vi : item.label_vi}
    </a>
  );

  const mobileSections = [
    {
      key: 'solutions',
      title: t.footer.solutions,
      content: (
        <div className="flex flex-col items-center gap-2.5 pb-4 text-sm">
          {solutions.map(renderLink)}
        </div>
      ),
    },
    {
      key: 'services',
      title: t.footer.services,
      content: (
        <div className="flex flex-col items-center gap-2.5 pb-4 text-sm">
          {services.map(renderLink)}
        </div>
      ),
    },
    {
      key: 'resources',
      title: t.footer.resources,
      content: (
        <div className="flex flex-col items-center gap-2.5 pb-4 text-sm">
          {resources.map(renderLink)}
          <button
            type="button"
            onClick={onOpenIncident}
            className="text-zinc-300 hover:text-white"
          >
            {t.footer.vulnReport}
          </button>
        </div>
      ),
    },
    {
      key: 'contact',
      title: t.footer.contact,
      content: (
        <div className="flex flex-col items-center gap-2 pb-4 text-center text-sm">
          <span>{lang === 'en' ? t.footer.officeAddress : settings.office_address}</span>
          <span>Hotline: {settings.hotline}</span>
          <span>{settings.contact_email}</span>
          {onOpenContact && (
            <button
              type="button"
              onClick={onOpenContact}
              className="mt-1 text-xs font-bold text-uteh-redLight hover:underline"
            >
              {lang === 'en' ? 'Open Contact Page →' : 'Mở trang Liên hệ →'}
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <footer
      id="ve-chung-toi"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#05060A] px-4 pb-8 pt-12 text-zinc-300 sm:px-6 sm:pt-[72px]"
    >
      {/* Subtle centered wine-crimson & cool slate bottom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[240px] w-[720px] -translate-x-1/2 rounded-full opacity-30 blur-[100px]"
        style={{
          background:
            'radial-gradient(ellipse at center, #8E141C 0%, #0EA5E9 55%, transparent 78%)',
        }}
      />
      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-8 sm:gap-12">
        {/* Mobile: sleek centered accordion footer (TrendAI pattern) */}
        <div className="flex flex-col sm:hidden">
          <div className="flex flex-col items-center gap-3 pb-6 text-center">
            <UtehLogo dark />
            <span className="text-sm leading-relaxed text-zinc-400">
              {t.footer.tagline1} {t.footer.tagline2}
            </span>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {mobileSections.map((sec) => {
              const isOpen = openGroup === sec.key;
              return (
                <div key={sec.key}>
                  <button
                    type="button"
                    onClick={() => setOpenGroup(isOpen ? null : sec.key)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-center gap-2 py-3.5 text-center text-[13px] font-bold uppercase tracking-[0.08em] text-white"
                  >
                    <span>{sec.title}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`text-zinc-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-sky-400' : ''
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  {isOpen && sec.content}
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop / Tablet: full 5-column grid */}
        <div className="hidden grid-cols-2 gap-8 sm:grid lg:grid-cols-5">
          <div className="flex flex-col gap-3.5">
            <UtehLogo dark />
            <span className="text-sm leading-relaxed">
              {t.footer.tagline1}
              <br />
              {t.footer.tagline2}
            </span>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <strong className="text-[13px] uppercase tracking-[0.06em] text-white">
              {t.footer.solutions}
            </strong>
            {solutions.map(renderLink)}
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <strong className="text-[13px] uppercase tracking-[0.06em] text-white">
              {t.footer.services}
            </strong>
            {services.map(renderLink)}
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <strong className="text-[13px] uppercase tracking-[0.06em] text-white">
              {t.footer.resources}
            </strong>
            {resources.map(renderLink)}
            <button
              type="button"
              onClick={onOpenIncident}
              className="text-left text-zinc-300 hover:text-white"
            >
              {t.footer.vulnReport}
            </button>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <strong className="text-[13px] uppercase tracking-[0.06em] text-white">
              {t.footer.contact}
            </strong>
            <span>{lang === 'en' ? t.footer.officeAddress : settings.office_address}</span>
            <span>Hotline: {settings.hotline}</span>
            <span>{settings.contact_email}</span>
            {onOpenContact && (
              <button
                type="button"
                onClick={onOpenContact}
                className="mt-1 self-start text-xs font-bold text-uteh-redLight hover:underline"
              >
                {lang === 'en' ? 'Open Contact Page →' : 'Mở trang Liên hệ →'}
              </button>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-[12px] sm:flex-row sm:text-left sm:text-[13px]">
          <span>{t.footer.copyright}</span>
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[11px] sm:gap-x-4 sm:text-[13px]">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="whitespace-nowrap text-zinc-300 hover:text-white"
            >
              {t.footer.privacy}
            </button>
            <span className="text-white/25" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="whitespace-nowrap text-zinc-300 hover:text-white"
            >
              {t.footer.terms}
            </button>
            <span className="text-white/25" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => onOpenLegal('compliance')}
              className="whitespace-nowrap text-zinc-300 hover:text-white"
            >
              {t.footer.compliance}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
