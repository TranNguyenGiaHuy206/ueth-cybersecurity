import { useEffect } from 'react';

const tagToSector = {
  'Công an': 'police',
  'Y tế': 'health',
  'An ninh mạng': 'cyber',
  'Tuân thủ': 'cyber',
};

const sectorDeliverables = {
  police: {
    vi: [
      'Số hóa & liên thông dữ liệu nghiệp vụ với phân quyền chặt chẽ theo từng cấp.',
      'Nhật ký truy cập (audit log) đầy đủ, mã hóa dữ liệu và phân vùng mạng bảo mật.',
      'Hỗ trợ tích hợp camera AI, bản đồ số GIS và cảnh báo chỉ huy thời gian thực.',
    ],
    en: [
      'Digitized and interoperable case workflows with strict multi-tier RBAC.',
      'Complete audit logging, data encryption, and segmented network security.',
      'Ready for AI camera feeds, GIS mapping, and real-time command alerts.',
    ],
  },
  health: {
    vi: [
      'Tích hợp chuẩn HL7/FHIR giữa HIS, LIS, PACS và bệnh án điện tử (EMR).',
      'Giám sát tập trung máy chủ, thiết bị mạng và thiết bị y tế 24/7 trên một màn hình.',
      'Chống thất thoát dữ liệu bệnh nhân, sao lưu định kỳ và phục hồi nhanh khi có sự cố.',
    ],
    en: [
      'Standards-based HL7/FHIR integration across HIS, LIS, PACS, and EMR.',
      '24/7 unified monitoring of servers, networks, and connected medical devices.',
      'Patient data protection, automated backups, and rapid disaster recovery.',
    ],
  },
  cyber: {
    vi: [
      'Phát hiện & cô lập tự động mã độc, ransomware trên toàn bộ thiết bị đầu cuối (EDR/XDR).',
      'Kiểm soát rò rỉ dữ liệu nhạy cảm (DLP) qua email, web, USB và ứng dụng nội bộ.',
      'Giám sát SOC/SIEM 24/7 và hỗ trợ hoàn thiện hồ sơ an toàn thông tin theo cấp độ.',
    ],
    en: [
      'Automated malware and ransomware detection & endpoint isolation (EDR/XDR).',
      'Sensitive Data Loss Prevention (DLP) across email, web, USB, and apps.',
      '24/7 SOC/SIEM monitoring plus tiered information security compliance readiness.',
    ],
  },
};

const deploymentSteps = {
  vi: [
    {
      step: '01',
      title: 'Khảo sát & đánh giá hiện trạng',
      desc: 'Rà soát hạ tầng, ứng dụng nghiệp vụ, lỗ hổng bảo mật và yêu cầu tuân thủ theo cấp độ của đơn vị.',
    },
    {
      step: '02',
      title: 'Triển khai thử nghiệm (PoC)',
      desc: 'Chạy thử thực tế trên phạm vi ưu tiên trong 2–4 tuần để đo lường hiệu quả và tinh chỉnh chính sách.',
    },
    {
      step: '03',
      title: 'Mở rộng & vận hành 24/7',
      desc: 'Triển khai toàn diện, đào tạo đội ngũ nội bộ và đồng hành giám sát, ứng cứu sự cố liên tục.',
    },
  ],
  en: [
    {
      step: '01',
      title: 'Assessment & Scoping',
      desc: 'Audit existing infrastructure, operational apps, risk exposure, and tiered compliance requirements.',
    },
    {
      step: '02',
      title: 'Live Proof of Concept (PoC)',
      desc: 'Run a 2–4 week pilot in a priority unit to validate detection accuracy and operational impact.',
    },
    {
      step: '03',
      title: 'Full Rollout & 24/7 Operations',
      desc: 'Scale organization-wide with staff training, continuous monitoring, and incident response.',
    },
  ],
};

export default function UseCaseDetailModal({ useCase, onClose, onRequestPoc, lang, t }) {
  useEffect(() => {
    if (!useCase) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [useCase, onClose]);

  if (!useCase) return null;

  const isEn = lang === 'en';
  const translatedItem = isEn ? t.useCases.items[useCase.slug] : null;
  const tagLabel = (isEn && t.useCases.tags[useCase.tag]) || useCase.tag;
  const title = translatedItem?.title || useCase.title_vi;
  const desc = translatedItem?.desc || useCase.description_vi;
  const sector = tagToSector[useCase.tag] || 'cyber';
  const deliverables = sectorDeliverables[sector][isEn ? 'en' : 'vi'];
  const steps = deploymentSteps[isEn ? 'en' : 'vi'];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-white text-uteh-dark"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Sticky full-width top bar */}
      <div className="sticky top-0 z-20 border-b border-uteh-border bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-uteh-border bg-white px-4 py-2 text-sm font-bold text-uteh-dark transition hover:border-uteh-dark hover:bg-uteh-lightGray"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>{isEn ? 'Back' : 'Quay lại'}</span>
          </button>

          <div className="hidden min-w-0 flex-1 items-center justify-center gap-2.5 md:flex">
            <span className="shrink-0 rounded-full bg-uteh-red px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
              {tagLabel}
            </span>
            <span className="truncate text-sm font-bold text-uteh-dark">{title}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestPoc(sector);
            }}
            className="shrink-0 rounded-full bg-uteh-red px-5 py-2 text-xs font-bold text-white transition hover:bg-[#b8141a] sm:text-sm"
          >
            {isEn ? 'Request PoC →' : 'Đăng ký tư vấn →'}
          </button>
        </div>
      </div>

      {/* Full-width dark hero */}
      <header className="relative overflow-hidden bg-uteh-dark text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-uteh-red/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-[1040px] px-5 py-14 sm:px-8 sm:py-20">
          <span className="inline-block rounded-full bg-uteh-red px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {tagLabel}
          </span>
          <h1 className="mt-4 m-0 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-white sm:text-[46px]">
            {title}
          </h1>
          <p className="mt-4 max-w-[760px] text-base leading-relaxed text-zinc-300 sm:text-lg">
            {desc}
          </p>
        </div>
      </header>

      {/* Spacious full-page body */}
      <article className="mx-auto max-w-[1040px] space-y-14 px-5 py-12 sm:px-8 sm:py-16">
        <section>
          <h2 className="mb-5 flex items-center gap-2.5 text-lg font-extrabold text-uteh-dark">
            <span className="h-5 w-1.5 rounded-full bg-uteh-red" />
            <span>
              {isEn ? 'Key Capabilities & Deliverables' : 'Năng lực triển khai & giá trị mang lại'}
            </span>
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {deliverables.map((item, idx) => (
              <div
                key={item}
                className="flex flex-col gap-3 rounded-2xl border border-uteh-border bg-uteh-lightGray/50 p-6"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-uteh-red text-xs font-extrabold text-white">
                  {idx + 1}
                </span>
                <p className="m-0 text-sm leading-relaxed text-zinc-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-5 flex items-center gap-2.5 text-lg font-extrabold text-uteh-dark">
            <span className="h-5 w-1.5 rounded-full bg-uteh-red" />
            <span>{isEn ? 'Standard Rollout Process' : 'Quy trình triển khai chuẩn'}</span>
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-uteh-border bg-white p-6 shadow-sm"
              >
                <div className="text-2xl font-extrabold text-uteh-red">{s.step}</div>
                <h3 className="mt-2 m-0 text-base font-extrabold text-uteh-dark">{s.title}</h3>
                <p className="mt-2 m-0 text-sm leading-relaxed text-uteh-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="rounded-2xl border border-uteh-border bg-uteh-dark p-8 text-white sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="max-w-[560px]">
            <h3 className="m-0 text-xl font-extrabold">
              {isEn
                ? 'Ready to pilot this solution on your infrastructure?'
                : 'Sẵn sàng thử nghiệm giải pháp trên hạ tầng của bạn?'}
            </h3>
            <p className="mt-2 m-0 text-sm leading-relaxed text-zinc-300">
              {isEn
                ? 'Our specialists will contact you within 2 business hours to schedule a tailored demo and PoC.'
                : 'Chuyên gia UTEH sẽ liên hệ trong vòng 2 giờ làm việc để khảo sát nhu cầu và lên lịch demo/PoC.'}
            </p>
          </div>
          <div className="mt-5 flex shrink-0 flex-wrap gap-3 sm:mt-0">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              {isEn ? '← Back' : '← Quay lại'}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestPoc(sector);
              }}
              className="rounded-full bg-uteh-red px-6 py-3 text-sm font-bold text-white transition hover:bg-[#b8141a]"
            >
              {isEn ? 'Request PoC for this use case →' : 'Đăng ký tư vấn & PoC giải pháp này →'}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
