import { useEffect, useState } from 'react';

const PAGE_SIZE = 3;

export default function TestimonialsSection({ items, lang, t }) {
  const safeItems = Array.isArray(items) ? items : [];
  const totalPages = Math.ceil(safeItems.length / PAGE_SIZE);
  const hasCarousel = totalPages > 1;

  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  // Clamp page index whenever items list changes (e.g. after admin hides an item)
  useEffect(() => {
    if (page >= totalPages) {
      setPage(Math.max(0, totalPages - 1));
    }
  }, [page, totalPages]);

  // Gentle auto-advance when there are more than 3 testimonials (pauses on hover)
  useEffect(() => {
    if (!hasCarousel || paused) return undefined;
    const id = setInterval(() => {
      setPage((prev) => (prev + 1) % totalPages);
    }, 6000);
    return () => clearInterval(id);
  }, [hasCarousel, paused, totalPages]);

  if (safeItems.length === 0) {
    return null;
  }

  const start = page * PAGE_SIZE;
  const visibleItems = safeItems.slice(start, start + PAGE_SIZE);

  const goPrev = () => setPage((prev) => (prev - 1 + totalPages) % totalPages);
  const goNext = () => setPage((prev) => (prev + 1) % totalPages);

  return (
    <section
      id="khach-hang"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative scroll-mt-20 overflow-hidden px-6 py-24 text-white"
      style={{
        background:
          'linear-gradient(125deg, #05060A 0%, #24070C 32%, #680E16 66%, #111827 100%)',
      }}
    >
      {/* Subtle architectural arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 500"
        className="pointer-events-none absolute -left-24 top-0 h-full w-[520px] opacity-20"
        fill="none"
      >
        <path d="M-40 480 C 120 260, 260 120, 560 -20" stroke="#38BDF8" strokeWidth="1.2" />
        <path d="M10 510 C 170 295, 310 155, 610 15" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.55" />
      </svg>

      <div className="relative mx-auto flex max-w-[1280px] flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-[760px]">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-sky-300">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
              <span>{lang === 'en' ? 'CUSTOMER STORIES' : 'KHÁCH HÀNG TIN DÙNG'}</span>
            </div>
            <h2 className="m-0 text-3xl font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              {t.testimonials.title}
            </h2>
          </div>

          {hasCarousel && (
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tabular-nums text-slate-300">
                {start + 1}–{Math.min(start + PAGE_SIZE, safeItems.length)} / {safeItems.length}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label={lang === 'en' ? 'Previous testimonials' : 'Phản hồi trước'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-sky-400/60 hover:bg-white/15"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={lang === 'en' ? 'Next testimonials' : 'Phản hồi tiếp theo'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-sky-400/60 hover:bg-white/15"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div
          key={page}
          className="animate-panel-in grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {visibleItems.map((q) => {
            const quoteText = lang === 'en' && q.quote_en ? q.quote_en : q.quote_vi;
            const authorInfo = lang === 'en' ? t.testimonials.authors?.[q.author_name] : null;
            const authorName = authorInfo?.name || q.author_name;
            const authorRole = authorInfo?.role || q.author_role;

            return (
              <figure
                key={q.id}
                className="m-0 flex flex-col gap-[22px] rounded-[18px] border border-white/15 bg-[#070A10]/80 p-8 shadow-2xl backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-sky-400/40"
              >
                <svg width="32" height="24" viewBox="0 0 34 26" aria-hidden="true">
                  <path
                    d="M0 26V14C0 6 4 1 12 0v6c-4 1-6 4-6 8h6v12zm20 0V14c0-8 4-13 12-14v6c-4 1-6 4-6 8h6v12z"
                    fill="#D71920"
                  />
                </svg>
                <blockquote className="m-0 flex-1 text-[16.5px] leading-[1.68] text-slate-200">
                  {quoteText}
                </blockquote>
                <figcaption className="flex items-center gap-3.5 border-t border-white/10 pt-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#8E141C] to-[#1E293B] text-sm font-extrabold text-white shadow">
                    {authorName?.charAt(0) || 'U'}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <strong className="text-[15px] text-white">{authorName}</strong>
                    <span className="text-xs leading-snug text-slate-400">{authorRole}</span>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {hasCarousel && (
          <div
            className="flex items-center justify-center gap-2"
            role="tablist"
            aria-label={lang === 'en' ? 'Testimonial pages' : 'Chọn trang phản hồi'}
          >
            {Array.from({ length: totalPages }).map((_, idx) => {
              const active = idx === page;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={lang === 'en' ? `Page ${idx + 1}` : `Trang ${idx + 1}`}
                  onClick={() => setPage(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active ? 'w-10 bg-uteh-red' : 'w-4 bg-white/25 hover:bg-white/50'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
