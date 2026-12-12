export default function TestimonialsSection({ items, lang, t }) {
  return (
    <section id="khach-hang" className="scroll-mt-20 bg-white px-6 py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10">
        <h2 className="m-0 text-3xl font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[42px]">
          {t.testimonials.title}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((q) => {
            const quoteText = lang === 'en' && q.quote_en ? q.quote_en : q.quote_vi;
            const authorInfo = lang === 'en' ? t.testimonials.authors?.[q.author_name] : null;
            const authorName = authorInfo?.name || q.author_name;
            const authorRole = authorInfo?.role || q.author_role;

            return (
              <figure
                key={q.id}
                className="m-0 flex flex-col gap-[22px] rounded-[18px] bg-uteh-lightGray p-8"
              >
                <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true">
                  <path
                    d="M0 26V14C0 6 4 1 12 0v6c-4 1-6 4-6 8h6v12zm20 0V14c0-8 4-13 12-14v6c-4 1-6 4-6 8h6v12z"
                    fill="#D71920"
                  />
                </svg>
                <blockquote className="m-0 flex-1 text-[17px] leading-[1.65] text-zinc-800">
                  {quoteText}
                </blockquote>
                <figcaption className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FBCFCF] text-sm font-bold text-uteh-red">
                    {authorName?.charAt(0) || 'U'}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <strong className="text-[15px] text-uteh-dark">{authorName}</strong>
                    <span className="text-sm text-uteh-muted">{authorRole}</span>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
