import UtehLogo from '../common/UtehLogo';

export default function Footer({ settings, lang, t, onOpenLegal, onOpenIncident, onOpenContact }) {
  return (
    <footer id="ve-chung-toi" className="bg-uteh-dark px-6 pb-8 pt-[72px] text-zinc-300">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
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
            <a href="/linh-vuc" className="text-zinc-300 hover:text-white">
              {t.demo.sectors.police}
            </a>
            <a href="/linh-vuc" className="text-zinc-300 hover:text-white">
              {t.demo.sectors.health}
            </a>
            <a href="/linh-vuc" className="text-zinc-300 hover:text-white">
              {t.demo.sectors.cyber}
            </a>
            <a href="/giai-phap" className="text-zinc-300 hover:text-white">
              {t.footer.infraMonitoring}
            </a>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <strong className="text-[13px] uppercase tracking-[0.06em] text-white">
              {t.footer.services}
            </strong>
            <a href="/dang-ky-tu-van" className="text-zinc-300 hover:text-white">
              {t.footer.consulting}
            </a>
            <a href="/dich-vu" className="text-zinc-300 hover:text-white">
              {t.footer.deployment}
            </a>
            <a href="/dich-vu" className="text-zinc-300 hover:text-white">
              {t.footer.soc247}
            </a>
            <a href="/dich-vu" className="text-zinc-300 hover:text-white">
              {t.footer.securityProfile}
            </a>
          </div>

          <div className="flex flex-col gap-2.5 text-sm">
            <strong className="text-[13px] uppercase tracking-[0.06em] text-white">
              {t.footer.resources}
            </strong>
            <a href="/tai-nguyen" className="text-zinc-300 hover:text-white">
              {t.footer.blog}
            </a>
            <a href="/tai-nguyen" className="text-zinc-300 hover:text-white">
              {t.footer.reportsWhitepapers}
            </a>
            <a href="/tai-nguyen" className="text-zinc-300 hover:text-white">
              {t.footer.webinarsEvents}
            </a>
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

        <div className="flex flex-wrap justify-between gap-4 border-t border-[#2A2A2E] pt-6 text-[13px]">
          <span>{t.footer.copyright}</span>
          <div className="flex flex-wrap gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="text-zinc-300 hover:text-white"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="text-zinc-300 hover:text-white"
            >
              {t.footer.terms}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('compliance')}
              className="text-zinc-300 hover:text-white"
            >
              {t.footer.compliance}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
