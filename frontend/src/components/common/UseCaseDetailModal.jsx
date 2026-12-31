import { useEffect } from 'react';

const tagToSector = {
  'Công an': 'police',
  'Y tế': 'health',
  'An ninh mạng': 'cyber',
  'Tuân thủ': 'cyber',
  'Doanh nghiệp': 'enterprise',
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
  enterprise: {
    vi: [
      'Tự động hóa vận hành, giám sát đội xe, tổng đài AI và chăm sóc khách hàng 24/7.',
      'Tích hợp linh hoạt với phần mềm bán hàng, kế toán, CRM và hạ tầng sẵn có.',
      'Phân quyền theo vai trò, lưu vết thao tác và báo cáo điều hành thời gian thực.',
    ],
    en: [
      'Streamlined operations for smart fleets, AI voice call centers, and 24/7 support.',
      'Flexible integration with existing ERP, ticketing, CRM, and accounting tools.',
      'Role-based access control, full audit logs, and real-time executive reporting.',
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

function renderInlineFormatted(text) {
  const tokens = String(text).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((tok, idx) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-slate-900">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return (
        <em key={idx} className="italic text-slate-800">
          {tok.slice(1, -1)}
        </em>
      );
    }
    return tok;
  });
}

function RichUseCaseContent({ content }) {
  const lines = String(content).split('\n');
  const blocks = [];
  let listBuffer = [];

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: 'list', items: listBuffer });
      listBuffer = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      continue;
    }
    if (line.startsWith('## ')) {
      flushList();
      blocks.push({ type: 'heading', text: line.slice(3).trim() });
    } else if (line.startsWith('> ')) {
      flushList();
      blocks.push({ type: 'quote', text: line.slice(2).trim() });
    } else if (line.startsWith('- ') || line.startsWith('• ')) {
      listBuffer.push(line.slice(2).trim());
    } else {
      flushList();
      blocks.push({ type: 'paragraph', text: line });
    }
  }
  flushList();

  return (
    <div className="space-y-5">
      {blocks.map((block, idx) => {
        if (block.type === 'heading') {
          return (
            <h2
              key={idx}
              className="mt-8 flex items-center gap-2.5 text-xl font-extrabold text-slate-900 first:mt-0 sm:text-[22px]"
            >
              <span
                className="h-5 w-1.5 shrink-0 rounded-full"
                style={{ background: 'linear-gradient(180deg, #D71920 0%, #38BDF8 100%)' }}
              />
              <span>{block.text}</span>
            </h2>
          );
        }
        if (block.type === 'quote') {
          return (
            <blockquote
              key={idx}
              className="m-0 rounded-2xl border-l-4 border-[#D71920] bg-gradient-to-r from-red-50 via-white to-sky-50 px-6 py-4 text-[15.5px] leading-relaxed text-slate-800 shadow-sm"
            >
              {renderInlineFormatted(block.text)}
            </blockquote>
          );
        }
        if (block.type === 'list') {
          return (
            <ul key={idx} className="m-0 space-y-3 pl-0 list-none">
              {block.items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-[15px] leading-[1.68] text-slate-700 shadow-sm"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-uteh-red"
                    aria-hidden="true"
                  />
                  <span>{renderInlineFormatted(item)}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={idx} className="m-0 text-[15.5px] leading-[1.78] text-slate-700">
            {renderInlineFormatted(block.text)}
          </p>
        );
      })}
    </div>
  );
}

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
  const tagLabel =
    useCase.tag === 'Doanh nghiệp' && isEn
      ? 'Enterprise'
      : (isEn && t.useCases.tags[useCase.tag]) || useCase.tag;
  const title = (isEn && (useCase.title_en || translatedItem?.title)) || useCase.title_vi;
  const desc = (isEn && (useCase.description_en || translatedItem?.desc)) || useCase.description_vi;
  const detailContent = isEn
    ? useCase.content_en || useCase.content_vi
    : useCase.content_vi;
  const sector = tagToSector[useCase.tag] || 'cyber';
  const deliverables = (sectorDeliverables[sector] || sectorDeliverables.cyber)[isEn ? 'en' : 'vi'];
  const steps = deploymentSteps[isEn ? 'en' : 'vi'];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#F6F8FB] text-uteh-dark"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Sticky full-width top bar */}
      <div className="sticky top-0 z-20 border-b border-white/10 bg-[#05060A]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-bold text-white transition hover:border-sky-400/60 hover:bg-white/15"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>{isEn ? 'Back' : 'Quay lại'}</span>
          </button>

          <div className="hidden min-w-0 flex-1 items-center justify-center gap-2.5 md:flex">
            <span className="shrink-0 rounded-full border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
              {tagLabel}
            </span>
            <span className="truncate text-sm font-bold text-white">{title}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestPoc(sector);
            }}
            className="shrink-0 rounded-full bg-uteh-red px-5 py-2 text-xs font-bold text-white shadow-[0_4px_16px_rgba(215,25,32,0.3)] transition hover:bg-[#b8141a] sm:text-sm"
          >
            {isEn ? 'Request PoC →' : 'Đăng ký tư vấn →'}
          </button>
        </div>
      </div>

      {/* Full-width 3-color dark hero */}
      <header className="relative overflow-hidden bg-[#05060A] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-35 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #8E141C 0%, transparent 72%)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full opacity-25 blur-[110px]"
          style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 72%)' }}
        />
        <div className="relative mx-auto max-w-[1040px] px-5 py-14 sm:px-8 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
            {tagLabel}
          </span>
          <h1 className="mt-4 m-0 text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-white sm:text-[46px]">
            {title}
          </h1>
          <p className="mt-4 max-w-[760px] text-base leading-relaxed text-zinc-300 sm:text-lg">
            {desc}
          </p>
        </div>
        <div className="uteh-divider-beam absolute inset-x-0 bottom-0" aria-hidden="true" />
      </header>

      {/* Spacious full-page body */}
      <article className="mx-auto max-w-[1040px] space-y-14 px-5 py-12 sm:px-8 sm:py-16">
        {detailContent && (
          <section>
            <RichUseCaseContent content={detailContent} />
          </section>
        )}

        <section>
          <h2 className="mb-5 flex items-center gap-2.5 text-lg font-extrabold text-slate-900">
            <span
              className="h-5 w-1.5 rounded-full"
              style={{ background: 'linear-gradient(180deg, #D71920 0%, #38BDF8 100%)' }}
            />
            <span>
              {isEn ? 'Key Capabilities & Deliverables' : 'Năng lực triển khai & giá trị mang lại'}
            </span>
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {deliverables.map((item, idx) => (
              <div
                key={item}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8E141C] to-[#D71920] text-xs font-extrabold text-white shadow-sm">
                  {idx + 1}
                </span>
                <p className="m-0 text-sm leading-relaxed text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-5 flex items-center gap-2.5 text-lg font-extrabold text-slate-900">
            <span
              className="h-5 w-1.5 rounded-full"
              style={{ background: 'linear-gradient(180deg, #D71920 0%, #38BDF8 100%)' }}
            />
            <span>{isEn ? 'Standard Rollout Process' : 'Quy trình triển khai chuẩn'}</span>
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="text-2xl font-extrabold text-uteh-red">{s.step}</div>
                <h3 className="mt-2 m-0 text-base font-extrabold text-slate-900">{s.title}</h3>
                <p className="mt-2 m-0 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div
          className="rounded-2xl border border-white/15 p-8 text-white shadow-xl sm:flex sm:items-center sm:justify-between sm:gap-6"
          style={{
            background:
              'linear-gradient(125deg, #05060A 0%, #24070C 45%, #7F131B 100%)',
          }}
        >
          <div className="max-w-[560px]">
            <h3 className="m-0 text-xl font-extrabold">
              {isEn
                ? 'Ready to pilot this solution on your infrastructure?'
                : 'Sẵn sàng thử nghiệm giải pháp trên hạ tầng của bạn?'}
            </h3>
            <p className="mt-2 m-0 text-sm leading-relaxed text-zinc-200">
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
              className="rounded-full bg-white px-6 py-3 text-sm font-bold text-[#8E141C] shadow-lg transition hover:bg-slate-100"
            >
              {isEn ? 'Request PoC for this use case →' : 'Đăng ký tư vấn & PoC giải pháp này →'}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
