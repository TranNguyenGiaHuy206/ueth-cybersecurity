import { useEffect } from 'react';

const legalContent = {
  privacy: {
    titleVi: 'Chính sách bảo mật dữ liệu cá nhân',
    titleEn: 'Personal Data Privacy Policy',
    updatedVi: 'Cập nhật lần cuối: 01/2026 · Tuân thủ Nghị định 13/2023/NĐ-CP',
    updatedEn: 'Last updated: Jan 2026 · Compliant with Decree 13/2023/ND-CP',
    sectionsVi: [
      {
        heading: '1. Mục đích thu thập thông tin',
        body: 'UTEH chỉ thu thập các thông tin cần thiết (họ tên, đơn vị công tác, email công tác, lĩnh vực quan tâm) khi khách hàng chủ động đăng ký tài khoản hoặc gửi biểu mẫu tư vấn & PoC nhằm liên hệ khảo sát và cung cấp giải pháp phù hợp.',
      },
      {
        heading: '2. Bảo vệ & lưu trữ dữ liệu',
        body: 'Mọi dữ liệu được mã hóa đường truyền, kiểm soát truy cập theo phân quyền (RBAC) và lưu trữ an toàn trên hạ tầng đạt tiêu chuẩn an toàn thông tin. UTEH cam kết không chia sẻ, mua bán dữ liệu khách hàng cho bên thứ ba.',
      },
      {
        heading: '3. Quyền của chủ thể dữ liệu',
        body: 'Khách hàng có quyền yêu cầu tra cứu, chỉnh sửa hoặc xóa bỏ hoàn toàn thông tin cá nhân đã cung cấp bất kỳ lúc nào qua email lienhe@uteh.vn hoặc Hotline 1900 636 888.',
      },
    ],
    sectionsEn: [
      {
        heading: '1. Purpose of Data Collection',
        body: 'UTEH collects only essential work information (name, organization, work email, sector of interest) when customers voluntarily register or submit a PoC consultation request.',
      },
      {
        heading: '2. Data Protection & Retention',
        body: 'All data is encrypted in transit, protected with Role-Based Access Control (RBAC), and never sold or disclosed to unauthorized third parties.',
      },
      {
        heading: '3. Data Subject Rights',
        body: 'Customers may request access, correction, or permanent deletion of their personal data at any time via lienhe@uteh.vn or Hotline 1900 636 888.',
      },
    ],
  },
  terms: {
    titleVi: 'Điều khoản sử dụng',
    titleEn: 'Terms of Use',
    updatedVi: 'Áp dụng cho cổng thông tin UTEH Digital Secure',
    updatedEn: 'Applicable to UTEH Digital Secure Portal',
    sectionsVi: [
      {
        heading: '1. Phạm vi áp dụng',
        body: 'Bằng việc truy cập cổng thông tin UTEH, tải tài liệu hoặc đăng ký tài khoản, người dùng đồng ý tuân thủ các quy định sử dụng hợp pháp và tôn trọng quyền sở hữu trí tuệ đối với nội dung, báo cáo và tài liệu kỹ thuật của UTEH.',
      },
      {
        heading: '2. Trách nhiệm bảo mật tài khoản',
        body: 'Người dùng có trách nhiệm bảo vệ thông tin đăng nhập tài khoản khách hàng của đơn vị và thông báo ngay cho UTEH khi phát hiện dấu hiệu truy cập trái phép.',
      },
      {
        heading: '3. Quy định triển khai thử nghiệm (PoC)',
        body: 'Mọi hoạt động khảo sát và triển khai PoC thực tế trên hạ tầng của khách hàng sẽ được thực hiện theo biên bản thỏa thuận bảo mật (NDA) và phạm vi kỹ thuật thống nhất giữa hai bên.',
      },
    ],
    sectionsEn: [
      {
        heading: '1. Scope of Use',
        body: 'By accessing the UTEH portal, downloading reports, or registering an account, users agree to lawful use and respect UTEH intellectual property.',
      },
      {
        heading: '2. Account Security',
        body: 'Users are responsible for safeguarding their credentials and immediately notifying UTEH of any unauthorized account activity.',
      },
      {
        heading: '3. Proof of Concept (PoC) Engagements',
        body: 'All on-site assessments and live PoC deployments are governed by a signed Non-Disclosure Agreement (NDA) and agreed technical scope.',
      },
    ],
  },
  compliance: {
    titleVi: 'Tiêu chuẩn & Tuân thủ An toàn thông tin',
    titleEn: 'Information Security & Regulatory Compliance',
    updatedVi: 'Khung tuân thủ an toàn hệ thống thông tin theo cấp độ 1–5',
    updatedEn: 'Tiered Information Security Compliance Framework (Tiers 1–5)',
    sectionsVi: [
      {
        heading: '1. Tuân thủ pháp lý Việt Nam',
        body: 'Nền tảng UTEH được thiết kế đáp ứng Luật An toàn thông tin mạng, Luật An ninh mạng, Nghị định 85/2016/NĐ-CP về bảo đảm an toàn hệ thống thông tin theo cấp độ và Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân.',
      },
      {
        heading: '2. Tiêu chuẩn kỹ thuật quốc tế',
        body: 'Áp dụng khung quản trị rủi ro ISO/IEC 27001, kiến trúc Zero Trust (NIST SP 800-207) và chuẩn liên thông dữ liệu y tế HL7/FHIR cho các bệnh viện thông minh.',
      },
      {
        heading: '3. Giám sát & Kiểm toán định kỳ',
        body: 'Hỗ trợ lưu vết truy cập đầy đủ (audit log), đánh giá lỗ hổng định kỳ và kết nối trực tiếp trung tâm điều hành an ninh SOC 24/7/365.',
      },
    ],
    sectionsEn: [
      {
        heading: '1. National Regulatory Alignment',
        body: 'UTEH aligns with Vietnam Cybersecurity Law, Decree 85/2016/ND-CP on tiered information system security, and Decree 13/2023/ND-CP on personal data protection.',
      },
      {
        heading: '2. International Security Standards',
        body: 'Built on ISO/IEC 27001 risk controls, NIST Zero Trust Architecture, and HL7/FHIR interoperability standards for digital healthcare.',
      },
      {
        heading: '3. Continuous Auditing & SOC',
        body: 'Provides complete immutable audit logging, periodic vulnerability assessments, and 24/7/365 SOC monitoring.',
      },
    ],
  },
};

export default function LegalModal({ docKey, onClose, lang }) {
  useEffect(() => {
    if (!docKey) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docKey, onClose]);

  if (!docKey || !legalContent[docKey]) return null;

  const isEn = lang === 'en';
  const doc = legalContent[docKey];
  const sections = isEn ? doc.sectionsEn : doc.sectionsVi;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? doc.titleEn : doc.titleVi}
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-uteh-border bg-white text-uteh-dark shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-uteh-border bg-uteh-dark px-6 py-5 text-white">
          <div>
            <h3 className="m-0 text-lg font-extrabold">{isEn ? doc.titleEn : doc.titleVi}</h3>
            <p className="mt-1 text-xs text-zinc-400">{isEn ? doc.updatedEn : doc.updatedVi}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-white/10 hover:text-white"
          >
            {isEn ? 'Close' : 'Đóng'}
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto p-6">
          {sections.map((sec) => (
            <div key={sec.heading}>
              <h4 className="m-0 text-sm font-bold text-uteh-dark">{sec.heading}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-uteh-muted">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="flex shrink-0 justify-end border-t border-uteh-border bg-uteh-lightGray/60 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-uteh-dark px-5 py-2 text-xs font-bold text-white hover:bg-uteh-red"
          >
            {isEn ? 'Understood' : 'Đã hiểu'}
          </button>
        </div>
      </div>
    </div>
  );
}
