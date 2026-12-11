import { useState } from 'react';
import UtehLogo from '../common/UtehLogo';

function ChevronDown({ open }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-transform duration-200 ${open ? 'rotate-180 text-uteh-red' : 'text-uteh-muted'}`}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function HeaderNav({
  lang,
  onSelectLang,
  onOpenSearch,
  currentUser,
  onOpenAuth,
  onOpenPortal,
  onOpenAdmin,
  onLogout,
  t,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [langOpen, setLangOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const isEn = lang === 'en';

  const languages = [
    { code: 'vi', short: 'VI', label: 'Tiếng Việt' },
    { code: 'en', short: 'EN', label: 'English' },
  ];

  const navItems = [
    {
      id: 'solutions',
      label: t.nav.solutions,
      href: '#giai-phap',
      items: [
        {
          label: t.demo.sectors.police,
          desc: isEn ? 'Connected case data & real-time GIS command' : 'Dữ liệu liên thông & trung tâm chỉ huy GIS',
          href: '#linh-vuc',
        },
        {
          label: t.demo.sectors.health,
          desc: isEn ? 'Smart hospitals, HIS/EMR & NMS monitoring' : 'Bệnh viện thông minh, HIS/EMR & giám sát NMS',
          href: '#linh-vuc',
        },
        {
          label: t.demo.sectors.cyber,
          desc: isEn ? 'EDR/XDR, DLP & 24/7 managed SOC/SIEM' : 'Phòng thủ EDR/XDR, DLP & SOC/SIEM 24/7',
          href: '#linh-vuc',
        },
        {
          label: t.architecture.title,
          desc: isEn ? 'Unified 4-tier platformization framework' : 'Khung kiến trúc hợp nhất 4 tầng bảo mật',
          href: '#giai-phap',
        },
      ],
    },
    {
      id: 'sectors',
      label: t.nav.sectors,
      href: '#linh-vuc',
      items: [
        {
          label: t.demo.sectors.police,
          desc: isEn ? 'Provincial & municipal public safety agencies' : 'Lực lượng Công an cấp tỉnh & cơ quan hành chính',
          href: '#linh-vuc',
        },
        {
          label: t.demo.sectors.health,
          desc: isEn ? 'Public hospitals, clinics & regional health depts' : 'Bệnh viện đa khoa, chuyên khoa & Sở Y tế',
          href: '#linh-vuc',
        },
        {
          label: t.demo.sectors.cyber,
          desc: isEn ? 'Critical infrastructure & enterprise networks' : 'Hạ tầng trọng yếu & khối doanh nghiệp lớn',
          href: '#linh-vuc',
        },
      ],
    },
    {
      id: 'services',
      label: t.nav.services,
      href: '#dich-vu',
      items: [
        {
          label: 'SOC 24/7 & SIEM',
          desc: isEn ? 'Continuous detection, triage & incident response' : 'Giám sát liên tục, phân tích & ứng cứu sự cố',
          href: '#dich-vu',
        },
        {
          label: 'EDR / XDR & DLP',
          desc: isEn ? 'Stop ransomware and protect sensitive records' : 'Chặn ransomware & chống thất thoát dữ liệu',
          href: '#dich-vu',
        },
        {
          label: t.demo.formTitle,
          desc: isEn ? 'On-site assessment & live Proof of Concept' : 'Khảo sát hiện trạng & triển khai thử nghiệm PoC',
          href: '#demo',
        },
      ],
    },
    {
      id: 'resources',
      label: t.nav.resources,
      href: '#tai-nguyen',
      items: [
        {
          label: t.resources.categories.report,
          desc: isEn ? 'Annual threat research & sector benchmarks' : 'Báo cáo nghiên cứu an ninh mạng định kỳ',
          href: '#tai-nguyen',
        },
        {
          label: t.resources.categories.whitepaper,
          desc: isEn ? 'Architecture blueprints & digital roadmaps' : 'Tài liệu lộ trình chuyển đổi số chuyên sâu',
          href: '#tai-nguyen',
        },
        {
          label: t.resources.categories.handbook,
          desc: isEn ? 'Tiered information security compliance guides' : 'Cẩm nang xây dựng hồ sơ ATTT theo cấp độ',
          href: '#tai-nguyen',
        },
        {
          label: t.resources.categories.blog,
          desc: isEn ? 'Technical advisories, webinars & case studies' : 'Tin tức kỹ thuật, webinar & dự án tiêu biểu',
          href: '#tai-nguyen',
        },
      ],
    },
    {
      id: 'about',
      label: t.nav.about,
      href: '#ve-chung-toi',
      items: [
        {
          label: t.testimonials.title,
          desc: isEn ? 'Verified feedback from public & healthcare leaders' : 'Đánh giá thực tế từ lãnh đạo đơn vị triển khai',
          href: '#ve-chung-toi',
        },
        {
          label: t.footer.contact,
          desc: isEn ? 'Office locations, 24/7 hotline & direct email' : 'Địa chỉ văn phòng, hotline 24/7 & liên hệ trực tiếp',
          href: '#ve-chung-toi',
        },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-uteh-border/90 bg-white/95 shadow-[0_1px_12px_rgba(11,11,13,0.05)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1340px] flex-wrap items-center justify-between gap-3 px-4 py-3 lg:flex-nowrap lg:px-6">
        <a href="#" className="shrink-0 text-uteh-dark">
          <UtehLogo />
        </a>

        <nav
          aria-label={t.nav.mainMenuAria}
          className="flex flex-wrap items-center gap-0.5 text-[14px] font-semibold lg:flex-nowrap"
        >
          {navItems.map((item) => {
            const isOpen = openMenu === item.id;
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.id)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <a
                  href={item.href}
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 transition xl:px-3.5 ${
                    isOpen ? 'bg-uteh-lightGray text-uteh-red' : 'text-uteh-dark hover:text-uteh-red'
                  }`}
                  onClick={() => setOpenMenu(null)}
                >
                  <span>{item.label}</span>
                  <ChevronDown open={isOpen} />
                </a>

                {isOpen && (
                  <div className="absolute left-0 top-full z-50 w-[560px] max-w-[90vw] pt-2">
                    <div className="grid grid-cols-12 overflow-hidden rounded-2xl border border-uteh-border bg-white shadow-[0_20px_50px_rgba(11,11,13,0.14)]">
                      <div className="col-span-7 flex flex-col gap-1 p-3">
                        {item.items.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setOpenMenu(null)}
                            className="group rounded-xl px-3.5 py-2.5 transition hover:bg-uteh-lightGray"
                          >
                            <div className="text-sm font-bold text-uteh-dark group-hover:text-uteh-red">
                              {sub.label}
                            </div>
                            <div className="mt-0.5 text-xs font-normal leading-snug text-uteh-muted">
                              {sub.desc}
                            </div>
                          </a>
                        ))}
                      </div>

                      <div className="col-span-5 flex flex-col justify-between bg-[#0B0B0D] p-5 text-white">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-uteh-redLight">
                            {t.nav.featuredCalloutLabel}
                          </div>
                          <div className="mt-2 text-sm font-extrabold leading-snug">
                            {t.nav.featuredCalloutTitle}
                          </div>
                        </div>
                        <a
                          href="#tai-nguyen"
                          onClick={() => setOpenMenu(null)}
                          className="mt-4 inline-block text-xs font-bold text-white underline hover:text-uteh-redLight"
                        >
                          {t.nav.featuredCalloutCta}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t.nav.searchAria}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-uteh-border bg-white text-uteh-dark transition hover:border-uteh-dark"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </button>

          <div
            className="relative"
            onMouseEnter={() => setLangOpen(true)}
            onMouseLeave={() => setLangOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.nav.selectLangAria}
              className="flex h-10 items-center gap-1 rounded-lg border border-uteh-border bg-white px-2.5 text-xs font-bold text-uteh-dark transition hover:border-uteh-dark"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="text-uteh-muted"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
              <ChevronDown open={langOpen} />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t.nav.langListAria}
                className="absolute right-0 top-full z-50 min-w-[168px] pt-1.5"
              >
                <div className="rounded-xl border border-uteh-border bg-white p-1.5 shadow-[0_12px_32px_rgba(11,11,13,0.12)]">
                  {languages.map((item) => {
                    const active = lang === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          onSelectLang(item.code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                          active
                            ? 'bg-uteh-lightGray font-bold text-uteh-red'
                            : 'font-medium text-uteh-dark hover:bg-uteh-lightGray hover:text-uteh-red'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase text-uteh-muted">
                            {item.short}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {active && (
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            aria-hidden="true"
                            className="text-uteh-red"
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {currentUser ? (
            <div
              className="relative"
              onMouseEnter={() => setUserOpen(true)}
              onMouseLeave={() => setUserOpen(false)}
            >
              <button
                type="button"
                onClick={() => setUserOpen((prev) => !prev)}
                className="flex h-10 items-center gap-1.5 rounded-lg border border-uteh-border bg-white px-2.5 text-[13px] font-semibold text-uteh-dark transition hover:border-uteh-dark"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-uteh-dark text-xs font-bold text-white">
                  {currentUser.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
                <span className="max-w-[88px] truncate">{currentUser.name}</span>
                <ChevronDown open={userOpen} />
              </button>

              {userOpen && (
                <div className="absolute right-0 top-full z-50 min-w-[216px] pt-1.5">
                  <div className="rounded-xl border border-uteh-border bg-white p-1.5 shadow-[0_12px_32px_rgba(11,11,13,0.12)]">
                    <div className="border-b border-uteh-border px-3 py-2 text-xs text-uteh-muted">
                      <div className="truncate font-bold text-uteh-dark">{currentUser.name}</div>
                      <div className="truncate">{currentUser.email}</div>
                    </div>
                    {currentUser.role === 'admin' ? (
                      <button
                        type="button"
                        onClick={() => {
                          setUserOpen(false);
                          onOpenAdmin();
                        }}
                        className="mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-uteh-dark hover:bg-uteh-lightGray hover:text-uteh-red"
                      >
                        {isEn ? 'Admin Dashboard' : 'Trang Quản trị (/admin)'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setUserOpen(false);
                          onOpenPortal();
                        }}
                        className="mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-uteh-dark hover:bg-uteh-lightGray hover:text-uteh-red"
                      >
                        {isEn ? 'My PoC Requests' : 'Đơn PoC của tôi'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={async () => {
                        setUserOpen(false);
                        await onLogout();
                      }}
                      className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-uteh-red hover:bg-red-50"
                    >
                      {isEn ? 'Sign Out' : 'Đăng xuất'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="h-10 rounded-lg border border-uteh-border bg-white px-3 text-[13px] font-semibold text-uteh-dark transition hover:border-uteh-dark"
            >
              {isEn ? 'Sign In' : 'Đăng nhập'}
            </button>
          )}

          {currentUser?.role === 'admin' ? (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="h-10 rounded-full bg-uteh-dark px-4 text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(11,11,13,0.2)] transition hover:bg-uteh-red"
            >
              {isEn ? 'Admin Panel' : 'Vào Quản trị'}
            </button>
          ) : (
            <a
              href="#demo"
              className="inline-flex h-10 items-center rounded-full bg-uteh-red px-4 text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(215,25,32,0.28)] transition hover:bg-[#b8141a]"
            >
              {t.nav.bookDemo}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
