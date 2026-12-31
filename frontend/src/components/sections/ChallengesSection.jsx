export default function ChallengesSection({ t }) {
  const icons = [
    (
      <svg key="db" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.75" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </svg>
    ),
    (
      <svg key="infra" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" strokeWidth="1.75" aria-hidden="true">
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path d="M7 7h.01M7 17h.01" />
      </svg>
    ),
    (
      <svg key="threat" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#F43F5E" strokeWidth="1.75" aria-hidden="true">
        <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
        <path d="M12 8v5M12 16h.01" />
      </svg>
    ),
  ];

  return (
    <section id="thach-thuc" className="relative scroll-mt-20 bg-[#05060A] px-4 py-16 text-white sm:px-6 sm:py-24">
      <div className="uteh-divider-beam absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
        <div className="max-w-[820px]">
          <h2 className="m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[44px]">
            {t.challenges.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.challenges.cards.map((card, idx) => (
            <div
              key={card.title}
              className="uteh-card-violet flex flex-col gap-5 rounded-2xl p-8 transition duration-300 hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                {icons[idx]}
              </div>
              <h3 className="m-0 text-[22px] font-bold tracking-[-0.015em] text-white">
                {card.title}
              </h3>
              <ul className="m-0 flex flex-col gap-3 p-0 text-[15px] leading-[1.65] text-slate-300">
                {card.items.map((text) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
