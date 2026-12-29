export default function NextStepBand({ t, onOpenContact }) {
  return (
    <section
      className="px-6 py-[72px] text-white"
      style={{
        background:
          'linear-gradient(90deg, #000000 0%, #1A0202 18%, #4A0B08 38%, #8A1C12 55%, #C2341A 72%, #E65A14 88%, #FF9408 100%)',
      }}
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-6">
        <h2 className="m-0 text-[28px] font-extrabold tracking-[-0.02em] sm:text-[32px]">
          {t.nextStep.title}
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenContact}
            className="rounded-full border-[1.5px] border-white px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-white/10"
          >
            {t.nextStep.contact}
          </button>
          <a
            href="/dang-ky-tu-van"
            className="rounded-full bg-white px-[26px] py-[15px] text-[15px] font-bold text-[#A8131A] transition hover:bg-zinc-100"
          >
            {t.nextStep.bookDemo}
          </a>
        </div>
      </div>
    </section>
  );
}
