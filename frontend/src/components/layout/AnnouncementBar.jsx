export default function AnnouncementBar({ text, ctaLabel, underAttackLabel, onOpenIncident }) {
  return (
    <div className="border-b border-white/10 bg-[#0B0B0D] text-white">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-2 text-xs font-medium">
        <div className="flex flex-wrap items-center gap-2.5 text-zinc-200">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-uteh-red" />
          <span>{text}</span>
          <a
            href="#tai-nguyen"
            className="font-bold text-white underline hover:text-uteh-redLight"
          >
            {ctaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenIncident}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-uteh-red/40 bg-uteh-red/15 px-3 py-1 text-[11px] font-bold text-[#FCA5A5] transition hover:bg-uteh-red hover:text-white"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-uteh-red" />
          <span>{underAttackLabel}</span>
        </button>
      </div>
    </div>
  );
}
