import { useEffect, useState } from 'react';
import { getResources } from '../../services/landingService';
import ImageWatermark from '../common/ImageWatermark';

const categoryOrder = [
  'all',
  'report',
  'whitepaper',
  'handbook',
  'blog',
  'webinar',
  'case_study',
  'advisory',
];

const ITEMS_PER_PAGE = 8;

export default function BlogResourcesSection({ items, lang, t, onSelectResource }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [displayedItems, setDisplayedItems] = useState(items);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setCurrentPage(1);
    getResources()
      .then((res) => {
        if (active && Array.isArray(res?.data)) {
          setDisplayedItems(res.data);
        }
      })
      .catch(() => {
        if (active) setDisplayedItems(items);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [items]);

  const handleFilter = async (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
    setLoading(true);
    try {
      const res = await getResources(category === 'all' ? undefined : category);
      setDisplayedItems(Array.isArray(res?.data) ? res.data : []);
    } catch {
      setDisplayedItems([]);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.max(1, Math.ceil(displayedItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = displayedItems.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    const next = Math.max(1, Math.min(page, totalPages));
    if (next === currentPage) return;
    setCurrentPage(next);
    document.getElementById('tai-nguyen')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="tai-nguyen" className="scroll-mt-20 bg-[#F6F8FB] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="m-0 text-3xl font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[42px]">
            {t.resources.sectionTitle}
          </h2>
          <span className="text-sm font-semibold text-uteh-muted">
            {displayedItems.length}{' '}
            {lang === 'en' ? 'items' : 'tài liệu'}
          </span>
        </div>

        <div
          className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="tablist"
          aria-label={t.resources.filterAria}
        >
          {categoryOrder.map((cat) => {
            const active =
              activeCategory === cat || (activeCategory === 'default' && cat === 'all');
            const label =
              cat === 'all' ? t.common.all : t.resources.categories[cat] || cat;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleFilter(cat)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                  active
                    ? 'border-[#8E141C] bg-[#8E141C] text-white shadow-[0_4px_14px_rgba(142,20,28,0.22)]'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#8E141C] hover:text-[#8E141C]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="py-12 text-center text-sm text-uteh-muted">{t.common.loading}</div>
        ) : displayedItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-uteh-border py-12 text-center text-sm text-uteh-muted">
            {t.resources.emptyCategory}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {paginatedItems.map((post) => {
                const title = lang === 'en' && post.title_en ? post.title_en : post.title_vi;
                const catLabel = t.resources.categories[post.category] || post.category;

                return (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => onSelectResource(post)}
                    className="group flex cursor-pointer flex-col gap-3.5 text-left text-uteh-dark"
                  >
                    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[14px] bg-[#FEECEC] text-center text-[13px] font-semibold text-uteh-red transition group-hover:bg-[#FCD9D9]">
                      {post.cover_image ? (
                        <>
                          <img
                            src={post.cover_image}
                            alt={title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          {post.cover_image.includes('/images/real/') && <ImageWatermark />}
                        </>
                      ) : (
                        <span className="px-4">{catLabel}</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.06em] text-uteh-red">
                        {catLabel}
                      </span>
                      {post.published_at && (
                        <span className="text-xs text-uteh-muted">{post.published_at}</span>
                      )}
                    </div>
                    <strong className="text-[17px] leading-[1.4] group-hover:text-uteh-red">
                      {title}
                    </strong>
                  </button>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-uteh-border/70 pt-6 sm:flex-row">
                <span className="text-sm text-uteh-muted">
                  {lang === 'en'
                    ? `Showing ${startIdx + 1}–${Math.min(startIdx + ITEMS_PER_PAGE, displayedItems.length)} of ${displayedItems.length} items`
                    : `Hiển thị ${startIdx + 1}–${Math.min(startIdx + ITEMS_PER_PAGE, displayedItems.length)} / ${displayedItems.length} tài liệu`}
                </span>
                <nav
                  aria-label={lang === 'en' ? 'Pagination' : 'Phân trang'}
                  className="flex flex-wrap items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => handlePageChange(safePage - 1)}
                    className="min-h-[38px] cursor-pointer rounded-full border border-uteh-border bg-white px-4 py-1.5 text-sm font-semibold text-uteh-dark transition hover:border-uteh-red hover:text-uteh-red disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-uteh-border disabled:hover:text-uteh-dark"
                  >
                    {lang === 'en' ? '← Prev' : '← Trước'}
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    const isActive = page === safePage;
                    return (
                      <button
                        key={page}
                        type="button"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => handlePageChange(page)}
                        className={`flex h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-full border px-3 text-sm font-bold transition ${
                          isActive
                            ? 'border-[#8E141C] bg-[#8E141C] text-white shadow-sm'
                            : 'border-slate-300 bg-white text-slate-800 hover:border-[#8E141C] hover:text-[#8E141C]'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => handlePageChange(safePage + 1)}
                    className="min-h-[38px] cursor-pointer rounded-full border border-uteh-border bg-white px-4 py-1.5 text-sm font-semibold text-uteh-dark transition hover:border-uteh-red hover:text-uteh-red disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-uteh-border disabled:hover:text-uteh-dark"
                  >
                    {lang === 'en' ? 'Next →' : 'Sau →'}
                  </button>
                </nav>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
