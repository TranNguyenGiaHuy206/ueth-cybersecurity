const coverStyles = {
  report: 'bg-[#0C111B] text-zinc-300',
  whitepaper: 'bg-[#1D0B10] text-rose-200',
  handbook: 'bg-[#0E141D] text-slate-200',
};

export default function FeaturedResources({ items, lang, t, onSelectResource }) {
  return (
    <section id="tai-nguyen-tieu-diem" className="relative bg-[#05060A] px-6 py-[76px] text-white">
      <div className="uteh-divider-beam absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item) => {
          const title = lang === 'en' && item.title_en ? item.title_en : item.title_vi;
          const catLabel = t.resources.categories[item.category] || item.category;
          const ctaLabel = t.resources.ctas[item.category] || t.useCases.readMore;
          const coverClass = coverStyles[item.category] || 'bg-[#0C111B] text-zinc-300';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectResource(item)}
              className="uteh-card-violet group flex cursor-pointer flex-col overflow-hidden rounded-2xl text-left text-white transition duration-300 hover:-translate-y-1"
            >
              <div
                className={`relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden text-center text-[13px] font-semibold ${coverClass}`}
              >
                {item.cover_image ? (
                  <>
                    <img
                      src={item.cover_image}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/80 via-transparent to-transparent" />
                  </>
                ) : (
                  <span className="px-6">{catLabel} · UTEH</span>
                )}
                <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#8E141C]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white backdrop-blur-sm">
                  {catLabel}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-[22px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-sky-400">
                    {catLabel}
                  </span>
                  {item.published_at && (
                    <span className="text-xs font-medium text-slate-400">{item.published_at}</span>
                  )}
                </div>
                <strong className="flex-1 text-[19px] leading-[1.35] text-white transition-colors group-hover:text-sky-300">
                  {title}
                </strong>
                <span className="inline-flex items-center gap-1.5 text-[15px] font-bold text-rose-400 transition group-hover:text-sky-300">
                  {ctaLabel}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
