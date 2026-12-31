import { useEffect, useMemo, useState } from 'react';

const PAGE_SIZE = 8;
const BASE_TAGS = ['all', 'Công an', 'Y tế', 'An ninh mạng', 'Tuân thủ', 'Doanh nghiệp'];

export default function UseCasesSection({ items, lang, t, onSelectUseCase }) {
  const safeItems = Array.isArray(items) ? items : [];
  const [activeTag, setActiveTag] = useState('all');
  const [page, setPage] = useState(1);

  const tagOptions = useMemo(() => {
    const extras = [];
    safeItems.forEach((item) => {
      if (item.tag && !BASE_TAGS.includes(item.tag) && !extras.includes(item.tag)) {
        extras.push(item.tag);
      }
    });
    return [...BASE_TAGS, ...extras];
  }, [safeItems]);

  const filtered = useMemo(
    () => (activeTag === 'all' ? safeItems : safeItems.filter((item) => item.tag === activeTag)),
    [safeItems, activeTag]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // Reset to page 1 when tag filter changes or list shrinks
  useEffect(() => {
    setPage(1);
  }, [activeTag]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  if (safeItems.length === 0) {
    return null;
  }

  const start = (page - 1) * PAGE_SIZE;
  const visibleItems = filtered.slice(start, start + PAGE_SIZE);

  const handlePageChange = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    setPage(nextPage);
    document.getElementById('dich-vu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="dich-vu" className="relative scroll-mt-20 bg-[#05060A] px-4 py-16 text-white sm:px-6 sm:py-24">
      <div className="uteh-divider-beam absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[760px]">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-sky-400">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>{lang === 'en' ? 'PROVEN USE CASES' : 'ỨNG DỤNG THỰC TIỄN'}</span>
            </div>
            <h2 className="m-0 text-3xl font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              {t.useCases.title}
            </h2>
          </div>
        </div>

        <div
          className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="tablist"
          aria-label={t.useCases.filterAria}
        >
          {tagOptions.map((tag) => {
            const active = activeTag === tag;
            const label =
              tag === 'all'
                ? t.common.all
                : tag === 'Doanh nghiệp' && lang === 'en'
                  ? 'Enterprise'
                  : (lang === 'en' && t.useCases.tags[tag]) || tag;

            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTag(tag)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                  active
                    ? 'border-[#B8141A] bg-[#8E141C] text-white shadow-[0_4px_16px_rgba(142,20,28,0.38)]'
                    : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-sky-400/60 hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {visibleItems.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0A0C12] px-6 py-12 text-center text-sm text-slate-400">
            {lang === 'en'
              ? 'No use cases found in this category yet.'
              : 'Chưa có bài viết ứng dụng thực tế nào trong nhóm này.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((c) => {
              const translatedItem = lang === 'en' ? t.useCases.items[c.slug] : null;
              const tag =
                c.tag === 'Doanh nghiệp' && lang === 'en'
                  ? 'Enterprise'
                  : (lang === 'en' && t.useCases.tags[c.tag]) || c.tag;
              const title = (lang === 'en' && (c.title_en || translatedItem?.title)) || c.title_vi;
              const desc =
                (lang === 'en' && (c.description_en || translatedItem?.desc)) || c.description_vi;

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectUseCase(c)}
                  className="uteh-card-violet group flex min-h-[205px] cursor-pointer flex-col gap-3 rounded-2xl p-[26px] text-left text-white transition duration-300 hover:-translate-y-1"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-sky-400">
                    {tag}
                  </span>
                  <strong className="text-lg leading-[1.35] text-white group-hover:text-sky-300">
                    {title}
                  </strong>
                  <span className="flex-1 text-sm leading-[1.6] text-slate-300">{desc}</span>
                  <span className="text-sm font-bold text-rose-400 group-hover:text-sky-300">
                    {t.useCases.readMore}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <nav
            aria-label={lang === 'en' ? 'Use cases pagination' : 'Phân trang ca ứng dụng'}
            className="flex flex-wrap items-center justify-center gap-2 pt-2"
          >
            <button
              type="button"
              disabled={page === 1}
              onClick={() => handlePageChange(page - 1)}
              className="min-h-[38px] rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-bold text-slate-200 transition hover:border-sky-400/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {lang === 'en' ? '← Prev' : '← Trước'}
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const p = idx + 1;
              const active = p === page;
              return (
                <button
                  key={p}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handlePageChange(p)}
                  className={`flex h-[38px] min-w-[38px] items-center justify-center rounded-full border px-3 text-xs font-bold transition ${
                    active
                      ? 'border-[#B8141A] bg-[#8E141C] text-white shadow-sm'
                      : 'border-white/15 bg-white/[0.04] text-slate-300 hover:border-sky-400/60 hover:text-white'
                  }`}
                >
                  {p}
                </button>
              );
            })}

            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => handlePageChange(page + 1)}
              className="min-h-[38px] rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-bold text-slate-200 transition hover:border-sky-400/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {lang === 'en' ? 'Next →' : 'Sau →'}
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}
