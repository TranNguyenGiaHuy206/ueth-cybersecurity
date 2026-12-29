import ImageWatermark from '../common/ImageWatermark';

const coverStyles = {
  report: 'bg-uteh-darkSurface text-zinc-300',
  whitepaper: 'bg-[#3A0A0D] text-[#FCA5A5]',
  handbook: 'bg-uteh-darkCard text-[#FED7AA]',
};

export default function FeaturedResources({ items, lang, t, onSelectResource }) {
  return (
    <section id="tai-nguyen-tieu-diem" className="bg-uteh-lightGray px-6 py-[72px]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item) => {
          const title = lang === 'en' && item.title_en ? item.title_en : item.title_vi;
          const catLabel = t.resources.categories[item.category] || item.category;
          const ctaLabel = t.resources.ctas[item.category] || t.useCases.readMore;
          const coverClass = coverStyles[item.category] || 'bg-uteh-darkSurface text-zinc-300';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectResource(item)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-uteh-border bg-white text-left text-uteh-dark shadow-sm transition duration-300 hover:-translate-y-1 hover:border-uteh-red hover:shadow-[0_18px_40px_rgba(11,11,13,0.12)]"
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
                    {item.cover_image.includes('/images/real/') && <ImageWatermark />}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  </>
                ) : (
                  <span className="px-6">{catLabel} · UTEH</span>
                )}
                <span className="absolute bottom-3 left-3 rounded-full bg-uteh-red px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white shadow">
                  {catLabel}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-[22px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-uteh-red">
                    {catLabel}
                  </span>
                  {item.published_at && (
                    <span className="text-xs font-medium text-uteh-muted">{item.published_at}</span>
                  )}
                </div>
                <strong className="flex-1 text-[19px] leading-[1.35] transition-colors group-hover:text-uteh-red">
                  {title}
                </strong>
                <span className="inline-flex items-center gap-1.5 text-[15px] font-bold text-uteh-red">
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
