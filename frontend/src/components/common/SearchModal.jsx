import { useEffect, useState } from 'react';
import { searchAll } from '../../services/landingService';

export default function SearchModal({ isOpen, onClose, onSelectResource, onSelectUseCase, lang, t }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ resources: [], use_cases: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults({ resources: [], use_cases: [] });
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      searchAll(trimmed)
        .then((res) => setResults(res))
        .catch(() => setResults({ resources: [], use_cases: [] }))
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const hasResults = results.resources.length > 0 || results.use_cases.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={t.search.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-uteh-border bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-uteh-border px-5 py-4">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#52525B"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            id="uteh-search-input"
            name="q"
            type="search"
            autoComplete="off"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full bg-transparent text-base text-uteh-dark outline-none placeholder:text-zinc-400"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-uteh-border px-3 py-1.5 text-xs font-semibold text-uteh-muted hover:bg-uteh-lightGray"
          >
            {t.search.close}
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-5">
          {!query.trim() && (
            <p className="text-sm text-uteh-muted">{t.search.empty}</p>
          )}
          {query.trim() && loading && (
            <p className="text-sm text-uteh-muted">...</p>
          )}
          {query.trim() && !loading && !hasResults && (
            <p className="text-sm text-uteh-muted">{t.search.noResult}</p>
          )}

          {results.resources.length > 0 && (
            <div className="mb-5">
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-uteh-red">
                {t.search.resourcesHeading}
              </h4>
              <ul className="space-y-2">
                {results.resources.map((item) => (
                  <li key={`res-${item.id}`}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectResource?.(item);
                      }}
                      className="block w-full cursor-pointer rounded-xl border border-uteh-border p-3 text-left transition hover:border-uteh-red hover:bg-uteh-lightGray"
                    >
                      <span className="text-xs font-bold uppercase text-uteh-red">
                        {t.resources.categories[item.category] || item.category}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-uteh-dark">
                        {lang === 'en' && item.title_en ? item.title_en : item.title_vi}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {results.use_cases.length > 0 && (
            <div>
              <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-uteh-red">
                {t.search.useCasesHeading}
              </h4>
              <ul className="space-y-2">
                {results.use_cases.map((uc) => {
                  const translatedItem = lang === 'en' ? t.useCases.items?.[uc.slug] : null;
                  const tagLabel = (lang === 'en' && t.useCases.tags?.[uc.tag]) || uc.tag;
                  return (
                    <li key={`uc-${uc.id}`}>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectUseCase?.(uc);
                        }}
                        className="block w-full cursor-pointer rounded-xl border border-uteh-border p-3 text-left transition hover:border-uteh-red hover:bg-uteh-lightGray"
                      >
                        <span className="text-xs font-bold uppercase text-uteh-red">{tagLabel}</span>
                        <p className="mt-1 text-sm font-semibold text-uteh-dark">
                          {translatedItem?.title || uc.title_vi}
                        </p>
                        <p className="mt-0.5 text-xs text-uteh-muted">
                          {translatedItem?.desc || uc.description_vi}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
