import { useEffect } from 'react';

export default function IncidentResponseModal({ isOpen, onClose, onRequestUrgent, settings, lang }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isEn = lang === 'en';

  const steps = isEn
    ? [
        'Isolate affected hosts and preserve volatile memory & firewall logs.',
        'Call the 24/7 UTEH SOC Emergency Hotline for immediate triage (< 15 min SLA).',
        'Our Incident Response team deploys rapid EDR containment and root-cause forensics.',
      ]
    : [
        'Cô lập tạm thời phân vùng mạng bị ảnh hưởng và giữ nguyên log tường lửa/máy chủ.',
        'Gọi ngay Hotline Ứng cứu khẩn cấp SOC 24/7 của UTEH để kích hoạt phân loại (< 15 phút).',
        'Đội chuyên gia UTEH triển khai khoanh vùng EDR khẩn cấp và điều tra nguyên nhân gốc.',
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? '24/7 Emergency Incident Response' : 'Ứng cứu sự cố khẩn cấp 24/7'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-uteh-red/40 bg-[#0B0B0D] text-white shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-gradient-to-r from-[#2B0709] to-[#0B0B0D] px-6 py-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-uteh-redLight">
              <span className="h-2 w-2 animate-pulse rounded-full bg-uteh-red" />
              {isEn ? 'UTEH SOC · EMERGENCY RESPONSE' : 'UTEH SOC · ỨNG CỨU KHẨN CẤP 24/7'}
            </div>
            <h3 className="mt-1.5 text-xl font-extrabold">
              {isEn
                ? 'Experiencing a Ransomware or Cyber Incident?'
                : 'Đơn vị đang gặp sự cố mã độc hoặc tấn công mạng?'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-white/10 hover:text-white"
          >
            {isEn ? 'Close' : 'Đóng'}
          </button>
        </div>

        <div className="p-6">
          <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={`tel:${(settings.hotline || '1900636888').replace(/\s+/g, '')}`}
              className="flex flex-col gap-1 rounded-xl border border-uteh-red/50 bg-uteh-red/10 p-4 transition hover:bg-uteh-red/20"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-uteh-redLight">
                {isEn ? '24/7 Direct Hotline' : 'Đường dây nóng 24/7'}
              </span>
              <span className="tabular-nums text-2xl font-extrabold text-white">
                {settings.hotline || '1900 636 888'}
              </span>
            </a>

            <a
              href={`mailto:${settings.contact_email || 'lienhe@uteh.vn'}`}
              className="flex flex-col gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-white/25"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                {isEn ? 'Incident Desk Email' : 'Email Tiếp nhận Sự cố'}
              </span>
              <span className="text-base font-bold text-white">
                {settings.contact_email || 'lienhe@uteh.vn'}
              </span>
            </a>
          </div>

          <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-zinc-400">
            {isEn ? 'Immediate Containment Protocol' : 'Quy trình phản ứng tức thì'}
          </h4>
          <ul className="mb-6 space-y-2.5 text-sm leading-relaxed text-zinc-300">
            {steps.map((step, i) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-uteh-red/20 text-[11px] font-bold text-uteh-redLight">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-zinc-300 hover:text-white"
            >
              {isEn ? 'Close' : 'Đóng'}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestUrgent();
              }}
              className="rounded-full bg-uteh-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#b8141a]"
            >
              {isEn ? 'Submit Priority Cyber Request →' : 'Gửi yêu cầu ứng cứu ưu tiên →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
