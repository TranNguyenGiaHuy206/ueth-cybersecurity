import { useState } from 'react';

export default function FaqSection({ items = [], lang = 'vi' }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#05060A] px-4 py-16 text-white sm:px-6 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[260px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-[110px]"
        style={{
          background: 'radial-gradient(ellipse at center, #38BDF8 0%, #8E141C 60%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-[960px]">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.08em] text-sky-300">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {lang === 'en' ? 'Frequently Asked Questions' : 'Câu hỏi thường gặp'}
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            {lang === 'en'
              ? 'Answers about PoC deployment, data security, and UTEH support.'
              : 'Giải đáp nhanh về quy trình triển khai PoC, bảo mật dữ liệu và vận hành cùng UTEH.'}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {items.map((faq) => {
            const isOpen = openId === faq.id;
            const question = lang === 'en' ? faq.question_en || faq.question_vi : faq.question_vi;
            const answer = lang === 'en' ? faq.answer_en || faq.answer_vi : faq.answer_vi;
            return (
              <div
                key={faq.id}
                className={`relative overflow-hidden rounded-2xl border transition ${
                  isOpen
                    ? 'border-red-500/50 bg-[#0D1017]'
                    : 'border-white/10 bg-[#0A0C12] hover:border-white/20'
                }`}
              >
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-1"
                    style={{ background: 'linear-gradient(180deg, #D71920 0%, #38BDF8 100%)' }}
                  />
                )}
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="flex flex-col gap-1">
                    {faq.category && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                        {faq.category}
                      </span>
                    )}
                    <span className="text-[15px] font-bold text-white">{question}</span>
                  </div>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-sm font-bold transition ${
                      isOpen ? 'rotate-45 border-red-500/60 bg-red-600/20 text-red-400' : 'text-zinc-400'
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-6 pb-5 pt-4 text-sm leading-relaxed text-zinc-300">
                    {answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
