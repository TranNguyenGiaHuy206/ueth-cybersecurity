const coverStyles = {
  report: 'bg-uteh-darkSurface text-zinc-300',
  whitepaper: 'bg-[#3A0A0D] text-[#FCA5A5]',
  handbook: 'bg-uteh-darkCard text-[#FED7AA]',
};

export default function FeaturedResources({ items, lang, t, onSelectResource }) {
  return (
    <section className="bg-uteh-lightGray px-6 py-[72px]">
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
              className="flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-uteh-border bg-white text-left text-uteh-dark transition hover:-translate-y-0.5 hover:border-uteh-red hover:shadow-md"
            >
              <div className={`flex h-[185px] w-full items-center justify-center overflow-hidden text-center text-[13px] font-semibold ${coverClass}`}>
                {item.cover_image ? (
                  <img
                    src={item.cover_image}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <span className="px-6">{catLabel} · UTEH</span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-[22px]">
                <span className="text-xs font-bold uppercase tracking-[0.06em] text-uteh-red">
                  {catLabel}
                </span>
                <strong className="flex-1 text-[19px] leading-[1.35]">{title}</strong>
                <span className="text-[15px] font-bold text-uteh-red">{ctaLabel}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
