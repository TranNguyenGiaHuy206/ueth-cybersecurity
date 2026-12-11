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

export default function UseCaseDetailModal({ useCase, onClose, onRequestPoc, lang, t }) {
  useEffect(() => {
    if (!useCase) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [useCase, onClose]);

  if (!useCase) return null;

  const isEn = lang === 'en';
  const translatedItem = isEn ? t.useCases.items[useCase.slug] : null;
  const tagLabel = (isEn && t.useCases.tags[useCase.tag]) || useCase.tag;
  const title = translatedItem?.title || useCase.title_vi;
  const desc = translatedItem?.desc || useCase.description_vi;
  const sector = tagToSector[useCase.tag] || 'cyber';
  const deliverables = sectorDeliverables[sector][isEn ? 'en' : 'vi'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-uteh-border bg-white text-uteh-dark shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-uteh-border bg-uteh-dark px-6 py-5 text-white">
          <div>
            <span className="rounded-full bg-uteh-red px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
              {tagLabel}
            </span>
            <h3 className="mt-2 text-xl font-extrabold leading-snug">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg border border-[#3F3F46] px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-uteh-darkSurface hover:text-white"
          >
            {isEn ? 'Close' : 'Đóng'}
          </button>
        </div>

        <div className="p-6">
          <p className="mb-5 text-base leading-relaxed text-uteh-muted">{desc}</p>

          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-uteh-red">
            {isEn ? 'Key Capabilities & Deliverables' : 'Năng lực triển khai & giá trị mang lại'}
          </h4>
          <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-700">
            {deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-uteh-red" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-uteh-border px-5 py-2.5 text-sm font-semibold text-uteh-dark hover:bg-uteh-lightGray"
            >
              {isEn ? 'Close' : 'Đóng'}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestPoc(sector);
              }}
              className="rounded-full bg-uteh-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#b8141a]"
            >
              {isEn ? 'Request PoC for this use case →' : 'Đăng ký tư vấn & PoC giải pháp này →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
