export default function HeroSection({ settings, lang, t, onOpenVideo }) {
  const isEn = lang === 'en';

  return (
    <section className="relative overflow-hidden bg-[#070709] text-white">
      {/* Subtle architectural flame ambient light behind right stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[560px] w-[620px] rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, #D71920 0%, #F26A1B 42%, transparent 72%)',
        }}
      />
      {/* Fine enterprise grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-[1280px] px-6 pt-20 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Copy Column */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <h1 className="m-0 text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[60px]">
              {t.hero.titleBefore}
              <span className="whitespace-nowrap text-[#FF3B42]">{t.hero.titlePolice}</span>,{' '}
              <span className="whitespace-nowrap text-[#FF7A29]">{t.hero.titleHealth}</span>
              {t.hero.titleAfter}
            </h1>

            <p className="m-0 max-w-[56ch] text-lg leading-[1.65] text-zinc-300 sm:text-[19px]">
              {t.hero.subtitle}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-3.5">
              <a
                href="#demo"
                className="rounded-full bg-uteh-red px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(215,25,32,0.38)] transition hover:bg-[#b8141a]"
              >
                {t.hero.ctaConsult}
              </a>
              <a
                href="/docs/UTEH-Ho-So-Nang-Luc-2026.pdf"
                download="UTEH-Ho-So-Nang-Luc-2026.pdf"
                className="rounded-full border border-white/30 bg-white/[0.04] px-6 py-3.5 text-[15px] font-bold text-white transition hover:border-white hover:bg-white/10"
              >
                {t.hero.ctaProfile}
              </a>
              <a
                href="#demo"
                className="px-2 py-3 text-[15px] font-bold text-zinc-300 transition hover:text-white"
              >
                {t.hero.ctaDemo}
              </a>
            </div>

            <p className="mt-1 text-sm text-zinc-400">
              {lang === 'en' ? t.hero.clientCountBadge : settings.client_count_badge}
            </p>
          </div>

          {/* Right Executive Platform Showcase Stage */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121216] shadow-[0_28px_72px_rgba(0,0,0,0.65)]">
              {/* Top bezel bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#18181D] px-4 py-2.5 text-[11px] font-semibold text-zinc-400">
                <span className="flex items-center gap-2 text-zinc-200">
                  <span className="h-2 w-2 rounded-full bg-uteh-red" />
                  UTEH Platform · Live Overview
                </span>
                <span className="tabular-nums text-emerald-400">● 24/7 ACTIVE</span>
              </div>

              {/* Interactive Video Stage */}
              <div className="relative flex aspect-[16/10] flex-col items-center justify-center gap-4 overflow-hidden bg-gradient-to-br from-[#1B090C] via-[#121216] to-[#0B0B0D] px-6">
                <img
                  src="/images/resources/webinar-soc-247.svg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
                />
                <button
                  type="button"
                  onClick={onOpenVideo}
                  aria-label={t.hero.videoLabel}
                  className="group relative z-10 flex h-20 w-20 cursor-pointer items-center justify-center rounded-full bg-white text-uteh-red shadow-[0_12px_36px_rgba(215,25,32,0.45)] transition duration-200 hover:scale-105 hover:bg-uteh-red hover:text-white"
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="translate-x-0.5"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
                <span className="relative z-10 rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-xs font-semibold text-zinc-200">
                  {t.hero.videoLabel}
                </span>
              </div>

              {/* Bottom platform capability strip */}
              <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-[#141418] text-center text-[11px]">
                <div className="px-3 py-3">
                  <div className="font-bold text-white">EDR / XDR</div>
                  <div className="mt-0.5 text-zinc-400">{isEn ? 'Endpoint' : 'Đầu cuối'}</div>
                </div>
                <div className="px-3 py-3">
                  <div className="font-bold text-white">SOC / SIEM</div>
                  <div className="mt-0.5 text-zinc-400">24/7/365</div>
                </div>
                <div className="px-3 py-3">
                  <div className="font-bold text-white">Zero Trust</div>
                  <div className="mt-0.5 text-zinc-400">{isEn ? 'Tier 1–5' : 'Cấp độ 1–5'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Docked Enterprise Proof Bar */}
        <div className="mt-16 grid grid-cols-2 divide-y divide-white/10 border-t border-white/10 pt-8 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {t.hero.stats.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 py-3 sm:py-0 ${
                idx === 0 ? 'sm:pr-6' : 'sm:px-6'
              }`}
            >
              <span className="tabular-nums text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                {item.value}
              </span>
              <span className="text-xs font-medium leading-snug text-zinc-400 sm:text-sm">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
