export default function NextStepBand({ t, onOpenContact }) {
  return (
    <section className="relative bg-[#05060A] px-4 py-14 text-white sm:px-6 sm:py-20">
      <div className="uteh-divider-beam absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-white/15 md:grid-cols-2">
          {/* Left panel: cool slate & ice-blue tint */}
          <div
            className="flex flex-col items-center justify-between gap-5 border-b border-white/10 p-7 text-center sm:items-start sm:gap-6 sm:p-10 sm:text-left md:border-b-0 md:border-r"
            style={{
              background:
                'radial-gradient(circle at 0% 0%, rgba(56,189,248,0.16) 0%, rgba(15,23,42,0.5) 55%, #070A10 100%)',
            }}
          >
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-sky-400">
                UTEH · ENTERPRISE
              </span>
              <h2 className="mt-3 m-0 text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[32px]">
                {t.nextStep.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenContact}
              className="w-full rounded-full border border-white/30 bg-white/[0.05] px-7 py-3 text-[15px] font-bold text-white transition hover:border-sky-300/70 hover:bg-white/10 sm:w-auto sm:self-start sm:py-3.5"
            >
              {t.nextStep.contact}
            </button>
          </div>

          {/* Right panel: deep refined wine-crimson */}
          <div className="uteh-card-fire flex flex-col items-center justify-between gap-5 p-7 text-center sm:items-start sm:gap-6 sm:p-10 sm:text-left">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-rose-200">
                POC &amp; DEMO
              </span>
              <p className="mt-3 m-0 text-lg font-bold leading-snug text-white sm:text-2xl">
                {t.demo?.formDesc || 'Khảo sát hiện trạng và triển khai thử nghiệm thực tế cùng chuyên gia UTEH.'}
              </p>
            </div>
            <a
              href="/dang-ky-tu-van"
              className="w-full rounded-full bg-white px-7 py-3 text-[15px] font-bold text-[#8E141C] shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100 sm:w-auto sm:self-start sm:py-3.5"
            >
              {t.nextStep.bookDemo}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
