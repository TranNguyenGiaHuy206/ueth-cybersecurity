import { useState } from 'react';

const tagOptions = ['all', 'Công an', 'Y tế', 'An ninh mạng', 'Tuân thủ'];

export default function UseCasesSection({ items, lang, t, onSelectUseCase }) {
  const [activeTag, setActiveTag] = useState('all');

  const filtered =
    activeTag === 'all' ? items : items.filter((item) => item.tag === activeTag);

  return (
    <section id="dich-vu" className="bg-uteh-lightGray px-6 py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="m-0 max-w-[760px] text-3xl font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[42px]">
            {t.useCases.title}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.useCases.filterAria}>
          {tagOptions.map((tag) => {
            const active = activeTag === tag;
            const label =
              tag === 'all'
                ? t.common.all
                : (lang === 'en' && t.useCases.tags[tag]) || tag;

            return (
              <button
                key={tag}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTag(tag)}
                className={`min-h-[40px] cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                  active
                    ? 'border-uteh-dark bg-uteh-dark text-white'
                    : 'border-uteh-border bg-white text-uteh-dark hover:border-uteh-dark'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((c) => {
            const translatedItem = lang === 'en' ? t.useCases.items[c.slug] : null;
            const tag = (lang === 'en' && t.useCases.tags[c.tag]) || c.tag;
            const title = translatedItem?.title || c.title_vi;
            const desc = translatedItem?.desc || c.description_vi;

            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectUseCase(c)}
                className="flex min-h-[200px] cursor-pointer flex-col gap-3 rounded-2xl border border-uteh-border bg-white p-[26px] text-left text-uteh-dark transition hover:-translate-y-0.5 hover:border-uteh-red hover:shadow-md"
              >
                <span className="text-xs font-bold uppercase tracking-[0.06em] text-uteh-red">
                  {tag}
                </span>
                <strong className="text-lg leading-[1.35]">{title}</strong>
                <span className="flex-1 text-sm leading-[1.6] text-uteh-muted">{desc}</span>
                <span className="text-sm font-bold text-uteh-red">{t.useCases.readMore}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
