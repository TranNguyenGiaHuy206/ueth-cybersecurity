import { useState } from 'react';

export default function AnnouncementBar({ text, ctaLabel, underAttackLabel, onOpenIncident }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="relative border-b border-white/10 text-white"
      style={{
        background: 'linear-gradient(90deg, #160609 0%, #5C0D14 48%, #8E141C 100%)',
      }}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-2 px-4 py-2 pr-10 text-[11px] font-medium sm:flex-row sm:items-center sm:gap-3 sm:px-6 sm:pr-6 sm:text-xs">
        <div className="flex min-w-0 items-center gap-2 text-zinc-100">
          <span className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_#38BDF8] sm:inline-block" />
          <span className="line-clamp-1 sm:line-clamp-none">{text}</span>
          <a
            href="/tai-nguyen"
            className="shrink-0 whitespace-nowrap font-bold text-white underline decoration-white/60 hover:text-sky-300 hover:decoration-sky-300"
          >
            {ctaLabel}
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenIncident}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-white/25 bg-black/35 px-2.5 py-0.5 text-[10.5px] font-bold text-zinc-100 backdrop-blur-sm transition hover:border-rose-400/60 hover:bg-black/60 hover:text-white sm:self-auto sm:px-3 sm:py-1 sm:text-[11px]"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-400" />
          <span className="whitespace-nowrap">{underAttackLabel}</span>
        </button>
      </div>

      {/* Mobile-friendly dismiss button */}
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Đóng thông báo"
        className="absolute right-2.5 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[11px] font-bold text-white transition hover:bg-white/30 sm:hidden"
      >
        ×
      </button>
    </div>
  );
}
