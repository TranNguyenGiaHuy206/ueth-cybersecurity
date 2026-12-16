import { useEffect, useState } from 'react';
import { getResources } from '../../services/landingService';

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

export default function BlogResourcesSection({ items, allFallbackItems = [], lang, t, onSelectResource }) {
  const [activeCategory, setActiveCategory] = useState('default');
  const [displayedItems, setDisplayedItems] = useState(items);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeCategory === 'default') {
      setDisplayedItems(items);
    }
  }, [items, activeCategory]);

  const handleFilter = async (category) => {
    setActiveCategory(category);
    setLoading(true);
    try {
      const res = await getResources(category === 'all' ? undefined : category);
      if (Array.isArray(res?.data)) {
        setDisplayedItems(res.data);
      }
    } catch {
      const pool = allFallbackItems.length > 0 ? allFallbackItems : items;
      setDisplayedItems(
        category === 'all' ? pool : pool.filter((r) => r.category === category)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="tai-nguyen" className="bg-white px-6 py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="m-0 text-3xl font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[42px]">
            {t.resources.sectionTitle}
          </h2>
          <button
            type="button"
            onClick={() => handleFilter('all')}
            className="cursor-pointer text-[15px] font-bold text-uteh-red hover:underline"
          >
            {t.resources.viewAll}
          </button>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.resources.filterAria}>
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
                className={`min-h-[40px] cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                  active
                    ? 'border-uteh-red bg-uteh-red text-white'
                    : 'border-uteh-border bg-white text-uteh-dark hover:border-uteh-red hover:text-uteh-red'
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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayedItems.map((post) => {
              const title = lang === 'en' && post.title_en ? post.title_en : post.title_vi;
              const catLabel = t.resources.categories[post.category] || post.category;

              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => onSelectResource(post)}
                  className="group flex cursor-pointer flex-col gap-3.5 text-left text-uteh-dark"
                >
                  <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[14px] bg-[#FEECEC] text-center text-[13px] font-semibold text-uteh-red transition group-hover:bg-[#FCD9D9]">
                    {post.cover_image ? (
                      <img
                        src={post.cover_image}
                        alt={title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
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
        )}
      </div>
    </section>
  );
}
