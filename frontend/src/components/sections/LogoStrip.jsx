export default function LogoStrip({ partners, lang, t }) {
  if (!partners || partners.length === 0) return null;

  // Duplicate list for seamless infinite horizontal marquee
  const marqueeItems = [...partners, ...partners];

  return (
    <section className="overflow-hidden border-b border-uteh-border bg-white py-10">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6">
        <p className="m-0 text-center text-xs font-bold uppercase tracking-[0.12em] text-uteh-muted">
          {t.logos.heading}
        </p>
      </div>

      <div className="relative mt-6 overflow-hidden">
        {/* Soft left/right fade edge masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent"
        />

        <div className="animate-marquee flex items-center gap-4 px-4">
          {marqueeItems.map((partner, idx) => {
            const displayName =
              (lang === 'en' && t.logos.names?.[partner.name]) || partner.name;
            return (
              <div
                key={`${partner.id}-${idx}`}
                title={displayName}
                className="flex h-16 w-[200px] shrink-0 items-center justify-center rounded-xl border border-uteh-border/80 bg-uteh-lightGray/50 px-4 text-center text-xs font-semibold text-zinc-700 transition duration-200 hover:-translate-y-0.5 hover:border-uteh-red/40 hover:bg-white hover:text-uteh-dark hover:shadow-md"
              >
                {partner.logo_url ? (
                  <img
                    src={partner.logo_url}
                    alt={displayName}
                    className="max-h-8 object-contain"
                  />
                ) : (
                  <span className="line-clamp-2 leading-snug">{displayName}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
