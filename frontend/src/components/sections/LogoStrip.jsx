export default function LogoStrip({ partners, lang, t }) {
  return (
    <section className="border-b border-uteh-border bg-white px-6 py-10">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6">
        <p className="m-0 text-center text-xs font-bold uppercase tracking-[0.12em] text-uteh-muted">
          {t.logos.heading}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {partners.map((partner) => {
            const displayName =
              (lang === 'en' && t.logos.names?.[partner.name]) || partner.name;
            return (
              <div
                key={partner.id}
                title={displayName}
                className="flex h-16 items-center justify-center rounded-xl border border-uteh-border/80 bg-uteh-lightGray/50 px-3 text-center text-xs font-semibold text-zinc-700 transition hover:border-uteh-dark/30 hover:bg-white hover:text-uteh-dark hover:shadow-sm"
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
