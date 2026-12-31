import ImageWatermark from '../common/ImageWatermark';

export default function SolutionBanner({ t, onExploreSolutions, onRequestPoc }) {
  const b = t.banner;

  return (
    <section
      aria-label={b.eyebrow}
      className="relative w-full overflow-hidden bg-[#09090B] text-white"
    >
      {/* Full-bleed panoramic background image */}
      <img
        src="/images/banners/uteh-solutions-banner.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-80"
      />

      {/* Gradient overlays for razor-sharp text contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/75 to-[#09090B]/35" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-uteh-red/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <ImageWatermark position="bottom-right" size="banner" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-10 px-6 py-20 lg:flex-row lg:items-center lg:justify-between lg:py-24">
        <div className="max-w-[700px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-uteh-red/45 bg-uteh-red/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#FCA5A5] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-uteh-red" />
            <span>{b.eyebrow}</span>
          </div>

          <h2 className="mt-5 m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[46px]">
            {b.title}
          </h2>

          <p className="mt-4 max-w-[620px] text-[15px] leading-[1.7] text-zinc-300 sm:text-base">
            {b.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onRequestPoc}
              className="rounded-full bg-uteh-red px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_8px_24px_rgba(215,25,32,0.35)] transition hover:-translate-y-0.5 hover:bg-[#b8141a]"
            >
              {b.ctaPrimary}
            </button>
            <button
              type="button"
              onClick={onExploreSolutions}
              className="rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-[15px] font-bold text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/10"
            >
              {b.ctaSecondary}
            </button>
          </div>
        </div>

        {/* Highlight KPI glass strip */}
        <div className="grid shrink-0 grid-cols-3 gap-3 sm:gap-4 lg:w-[400px] lg:grid-cols-1">
          {b.highlights.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-center rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-4 backdrop-blur-md transition hover:border-uteh-red/50 hover:bg-white/[0.09] lg:flex-row lg:items-center lg:justify-between lg:px-6"
            >
              <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {item.value}
              </span>
              <span className="mt-1 text-xs font-medium text-zinc-300 sm:text-[13px] lg:mt-0 lg:text-right">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
