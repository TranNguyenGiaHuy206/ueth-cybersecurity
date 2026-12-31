import { useEffect, useState } from 'react';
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
  onOpenContact,
  onNavigateHome,
  onOpenSolution,
  isContactPage = false,
  t,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);

  // Smart mobile-friendly sticky header: hide on scroll down, reveal on scroll up
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (mobileOpen || y < 120) {
        setHiddenOnScroll(false);
      } else if (y > lastY + 8) {
        setHiddenOnScroll(true);
      } else if (y < lastY - 8) {
        setHiddenOnScroll(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  const isEn = lang === 'en';

  // Close mobile drawer on Escape or resize to desktop
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const languages = [
    { code: 'vi', short: 'VI', label: 'Tiếng Việt' },
    { code: 'en', short: 'EN', label: 'English' },
  ];

  const navItems = [
    {
      id: 'sectors',
      label: t.nav.sectors,
      href: '/linh-vuc',
      items: [
        {
          label: t.demo.sectors.police,
          desc: isEn ? 'Provincial & municipal public safety agencies' : 'Lực lượng Công an cấp tỉnh & cơ quan hành chính',
          href: '/linh-vuc',
          sector: 'police',
        },
        {
          label: t.demo.sectors.health,
          desc: isEn ? 'Public hospitals, clinics & regional health depts' : 'Bệnh viện đa khoa, chuyên khoa & Sở Y tế',
          href: '/linh-vuc',
          sector: 'health',
        },
        {
          label: t.demo.sectors.cyber,
          desc: isEn ? 'Critical infrastructure & enterprise networks' : 'Hạ tầng trọng yếu & khối doanh nghiệp lớn',
          href: '/linh-vuc',
          sector: 'cyber',
        },
        {
          label: isEn ? 'Enterprise Digital Transformation' : 'Chuyển đổi số cho doanh nghiệp',
          desc: isEn
            ? 'Transport fleets, SMEs & service businesses'
            : 'Doanh nghiệp vận tải, dịch vụ & khối doanh nghiệp vừa/lớn',
          href: '/linh-vuc',
          sector: 'enterprise',
        },
      ],
    },
    {
      id: 'services',
      label: t.nav.services,
      href: '/dich-vu',
      items: [
        {
          label: 'SOC 24/7 & SIEM',
          desc: isEn ? 'Continuous detection, triage & incident response' : 'Giám sát liên tục, phân tích & ứng cứu sự cố',
          href: '/dich-vu',
        },
        {
          label: 'EDR / XDR & DLP',
          desc: isEn ? 'Stop ransomware and protect sensitive records' : 'Chặn ransomware & chống thất thoát dữ liệu',
          href: '/dich-vu',
        },
        {
          label: t.demo.formTitle,
          desc: isEn ? 'On-site assessment & live Proof of Concept' : 'Khảo sát hiện trạng & triển khai thử nghiệm PoC',
          href: '/dang-ky-tu-van',
        },
      ],
    },
    {
      id: 'resources',
      label: t.nav.resources,
      href: '/tai-nguyen',
      items: [
        {
          label: t.resources.categories.report,
          desc: isEn ? 'Annual threat research & sector benchmarks' : 'Báo cáo nghiên cứu an ninh mạng định kỳ',
          href: '/tai-nguyen',
        },
        {
          label: t.resources.categories.whitepaper,
          desc: isEn ? 'Architecture blueprints & digital roadmaps' : 'Tài liệu lộ trình chuyển đổi số chuyên sâu',
          href: '/tai-nguyen',
        },
        {
          label: t.resources.categories.handbook,
          desc: isEn ? 'Tiered information security compliance guides' : 'Cẩm nang xây dựng hồ sơ ATTT theo cấp độ',
          href: '/tai-nguyen',
        },
        {
          label: t.resources.categories.blog,
          desc: isEn ? 'Technical advisories, webinars & case studies' : 'Tin tức kỹ thuật, webinar & dự án tiêu biểu',
          href: '/tai-nguyen',
        },
      ],
    },
    {
      id: 'about',
      label: t.nav.about,
      href: '/ve-chung-toi',
      items: [
        {
          label: t.testimonials.title,
          desc: isEn ? 'Verified feedback from public & healthcare leaders' : 'Đánh giá thực tế từ lãnh đạo đơn vị triển khai',
          href: '/khach-hang',
        },
        {
          label: t.footer.contact,
          desc: isEn ? 'Office locations, 24/7 hotline & direct email' : 'Địa chỉ văn phòng, hotline 24/7 & liên hệ trực tiếp',
          href: '/ve-chung-toi',
        },
      ],
    },
  ];

  const handleSectionLink = (e, href, sector, solutionKeyword) => {
    setOpenMenu(null);
    setMobileOpen(false);
    if (solutionKeyword && onOpenSolution) {
      e.preventDefault();
      onOpenSolution(solutionKeyword);
      return;
    }
    if (sector) {
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('uteh:select-sector', { detail: sector }));
      }, isContactPage ? 120 : 0);
    }
    if (isContactPage && onNavigateHome && (href.startsWith('#') || href.startsWith('/'))) {
      e.preventDefault();
      onNavigateHome(href);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-white/10 bg-[#05060A]/95 shadow-[0_4px_24px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-300 lg:translate-y-0 ${
        hiddenOnScroll ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1340px] items-center justify-between gap-2 px-4 lg:h-auto lg:px-6 lg:py-3">
        <div className="shrink-0 select-none text-white">
          <UtehLogo dark />
        </div>

        {/* Desktop Nav */}
        <nav
          aria-label={t.nav.mainMenuAria}
          className="hidden items-center gap-0.5 text-[14px] font-semibold lg:flex lg:flex-nowrap"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setOpenMenu(null);
              if (onNavigateHome) {
                onNavigateHome();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center whitespace-nowrap rounded-lg px-2 py-2 text-zinc-200 transition hover:bg-white/10 hover:text-white xl:px-3"
          >
            {isEn ? 'Home' : 'Trang chủ'}
          </a>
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
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-2 transition xl:px-3 ${
                    isOpen ? 'bg-white/10 text-white' : 'text-zinc-200 hover:bg-white/5 hover:text-white'
                  }`}
                  onClick={(e) => handleSectionLink(e, item.href)}
                >
                  <span>{item.label}</span>
                  <ChevronDown open={isOpen} />
                </a>

                {isOpen && (
                  <div className="absolute left-0 top-full z-50 w-[560px] max-w-[90vw] pt-2">
                    <div className="grid grid-cols-12 overflow-hidden rounded-2xl border border-white/15 bg-[#0C1018] shadow-[0_24px_60px_rgba(0,0,0,0.72)] backdrop-blur-xl">
                      <div className="col-span-7 flex flex-col gap-1 p-3">
                        {item.items.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={(e) => handleSectionLink(e, sub.href, sub.sector, sub.solutionKeyword)}
                            className="group rounded-xl px-3.5 py-2.5 transition hover:bg-white/[0.07]"
                          >
                            <div className="text-sm font-bold text-white group-hover:text-sky-300">
                              {sub.label}
                            </div>
                            <div className="mt-0.5 text-xs font-normal leading-snug text-zinc-400">
                              {sub.desc}
                            </div>
                          </a>
                        ))}
                      </div>

                      <div
                        className="col-span-5 flex flex-col justify-between border-l border-white/10 p-5 text-white"
                        style={{
                          background:
                            'linear-gradient(155deg, rgba(14,165,233,0.14) 0%, #16070B 52%, #4C0C14 100%)',
                        }}
                      >
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                            {t.nav.featuredCalloutLabel}
                          </div>
                          <div className="mt-2 text-sm font-extrabold leading-snug text-white">
                            {t.nav.featuredCalloutTitle}
                          </div>
                        </div>
                        <a
                          href="/tai-nguyen"
                          onClick={(e) => handleSectionLink(e, '/tai-nguyen')}
                          className="mt-4 inline-block text-xs font-bold text-white underline hover:text-sky-300"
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

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={t.nav.searchAria}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 transition hover:border-white/40 hover:bg-white/10 hover:text-white lg:h-10 lg:w-10"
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

          {/* Desktop language dropdown */}
          <div
            className="relative hidden lg:block"
            onMouseEnter={() => setLangOpen(true)}
            onMouseLeave={() => setLangOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t.nav.selectLangAria}
              className="flex h-10 items-center gap-1 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 text-xs font-bold text-zinc-200 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className="text-zinc-400"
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
                <div className="rounded-xl border border-white/15 bg-[#0C1018] p-1.5 shadow-[0_16px_38px_rgba(0,0,0,0.65)]">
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
                            ? 'bg-white/10 font-bold text-white'
                            : 'font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase text-sky-400">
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
                            className="text-sky-400"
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

          {/* Desktop Contact CTA */}
          {isContactPage ? (
            <button
              type="button"
              onClick={onNavigateHome}
              className="hidden h-10 items-center gap-1.5 rounded-full bg-uteh-red px-4 text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(215,25,32,0.28)] transition hover:bg-[#b8141a] lg:inline-flex"
            >
              <span>{isEn ? '← Home' : '← Trang chủ'}</span>
            </button>
          ) : (
            <a
              href={onOpenContact ? '/lien-he' : '/dang-ky-tu-van'}
              onClick={(e) => {
                if (onOpenContact) {
                  e.preventDefault();
                  onOpenContact();
                }
              }}
              className="hidden h-10 items-center rounded-full bg-uteh-red px-4 text-[13px] font-bold text-white shadow-[0_4px_14px_rgba(215,25,32,0.28)] transition hover:bg-[#b8141a] lg:inline-flex"
            >
              {isEn ? 'Contact' : 'Liên hệ'}
            </a>
          )}

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? (isEn ? 'Close menu' : 'Đóng menu') : (isEn ? 'Open menu' : 'Mở menu')}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15 lg:hidden"
          >
            {mobileOpen ? (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-60px)] overflow-y-auto border-t border-white/10 bg-[#080B12] px-4 pb-6 pt-3 shadow-2xl lg:hidden">
          <div className="flex flex-col gap-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                if (onNavigateHome) {
                  onNavigateHome();
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="rounded-xl px-3.5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              {isEn ? 'Home' : 'Trang chủ'}
            </a>

            {navItems.map((item) => {
              const expanded = mobileGroup === item.id;
              return (
                <div key={item.id} className="rounded-xl border border-white/[0.06] bg-white/[0.02]">
                  <button
                    type="button"
                    onClick={() => setMobileGroup(expanded ? null : item.id)}
                    className="flex w-full items-center justify-between px-3.5 py-3 text-left text-sm font-bold text-white"
                  >
                    <span>{item.label}</span>
                    <ChevronDown open={expanded} />
                  </button>
                  {expanded && (
                    <div className="flex flex-col gap-1 border-t border-white/10 px-2 pb-2 pt-1.5">
                      {item.items.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={(e) => handleSectionLink(e, sub.href, sub.sector, sub.solutionKeyword)}
                          className="rounded-lg px-3 py-2.5 transition hover:bg-white/10"
                        >
                          <div className="text-[13.5px] font-bold text-sky-300">{sub.label}</div>
                          <div className="mt-0.5 text-xs text-zinc-400">{sub.desc}</div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
            <div className="inline-flex rounded-lg border border-white/15 bg-white/[0.04] p-1">
              {languages.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onSelectLang(item.code)}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                    lang === item.code ? 'bg-sky-500/25 text-sky-300' : 'text-zinc-400'
                  }`}
                >
                  {item.short}
                </button>
              ))}
            </div>

            {isContactPage ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateHome?.();
                }}
                className="flex-1 rounded-full bg-uteh-red px-4 py-2.5 text-center text-xs font-bold text-white shadow-[0_4px_14px_rgba(215,25,32,0.3)]"
              >
                {isEn ? '← Back Home' : '← Về trang chủ'}
              </button>
            ) : (
              <a
                href={onOpenContact ? '/lien-he' : '/dang-ky-tu-van'}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (onOpenContact) {
                    e.preventDefault();
                    onOpenContact();
                  }
                }}
                className="flex-1 rounded-full bg-uteh-red px-4 py-2.5 text-center text-xs font-bold text-white shadow-[0_4px_14px_rgba(215,25,32,0.3)]"
              >
                {isEn ? 'Contact Us' : 'Liên hệ tư vấn'}
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
