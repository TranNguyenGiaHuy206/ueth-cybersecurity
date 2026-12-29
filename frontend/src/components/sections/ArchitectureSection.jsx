import { useState } from 'react';

const moduleDetails = [
  // Layer 0: Users
  [
    {
      vi: 'Cung cấp định danh điện tử, phân quyền theo cấp đơn vị và quy trình xử lý hồ sơ nghiệp vụ số hóa khép kín.',
      en: 'Electronic identity access, multi-tier role permissions, and end-to-end digitized operational workflows.',
    },
    {
      vi: 'Truy cập nhanh bệnh án điện tử (EMR), kết quả xét nghiệm và chẩn đoán hình ảnh không gián đoạn 24/7.',
      en: 'Instant 24/7 clinical access to EMR, laboratory diagnostics, and medical imaging.',
    },
    {
      vi: 'Tương tác an toàn qua cổng dịch vụ công trực tuyến với xác thực đa lớp và bảo vệ dữ liệu cá nhân.',
      en: 'Secure public service portal access with MFA and personal data protection.',
    },
    {
      vi: 'Kết nối hạ tầng doanh nghiệp vào trung tâm giám sát SOC và quản trị tuân thủ tập trung.',
      en: 'Connect enterprise environments into centralized SOC monitoring and compliance governance.',
    },
  ],
  // Layer 1: Applications
  [
    {
      vi: 'Quản lý hồ sơ nghiệp vụ, bản đồ số GIS, tích hợp camera AI và báo cáo chỉ huy thời gian thực.',
      en: 'Case file management, GIS mapping, AI camera integration, and real-time command reporting.',
    },
    {
      vi: 'Liên thông đồng bộ hệ thống thông tin bệnh viện HIS, LIS, PACS và bệnh án điện tử EMR theo chuẩn HL7/FHIR.',
      en: 'Seamless HL7/FHIR interoperability across HIS, LIS, PACS, and Electronic Medical Records.',
    },
    {
      vi: 'Nền tảng dịch vụ số hóa quy trình một cửa, ký số và theo dõi tiến độ trực tuyến minh bạch.',
      en: 'One-stop digital service portal with digital signatures and real-time request tracking.',
    },
    {
      vi: 'Tổng hợp dữ liệu đa nguồn lên dashboard điều hành trực quan hỗ trợ ra quyết định tức thì.',
      en: 'Multi-source data aggregation into executive BI dashboards for faster decision-making.',
    },
  ],
  // Layer 2: Data & Infrastructure
  [
    {
      vi: 'Chuẩn hóa, làm sạch và lưu trữ dữ liệu tập trung có mã hóa, sao lưu định kỳ và phục hồi thảm họa.',
      en: 'Standardized, encrypted central data warehouse with automated backups and disaster recovery.',
    },
    {
      vi: 'Trục tích hợp & chia sẻ dữ liệu cấp tỉnh/bộ (LGSP) đảm bảo liên thông an toàn giữa các hệ thống rời rạc.',
      en: 'Government service bus (LGSP) enabling secure interoperability across siloed legacy systems.',
    },
    {
      vi: 'Hỗ trợ triển khai linh hoạt trên hạ tầng vật lý tại chỗ (On-premise), Private Cloud hoặc Hybrid Cloud.',
      en: 'Flexible deployment across On-premise data centers, Private Cloud, or Hybrid Cloud.',
    },
    {
      vi: 'Giám sát tập trung hàng nghìn máy chủ, thiết bị mạng và thiết bị y tế trên một màn hình duy nhất.',
      en: 'Unified NMS monitoring for thousands of servers, network switches, and medical devices.',
    },
  ],
  // Layer 3: End-to-End Security
  [
    {
      vi: 'Phát hiện hành vi bất thường và cô lập tự động mã độc, ransomware trên toàn bộ máy trạm & máy chủ.',
      en: 'Behavioral threat detection and automated ransomware isolation across endpoints and servers.',
    },
    {
      vi: 'Kiểm soát và ngăn chặn rò rỉ dữ liệu nhạy cảm qua email, trình duyệt web, USB và ứng dụng nội bộ.',
      en: 'Prevent sensitive data exfiltration across email, web, removable USB drives, and apps.',
    },
    {
      vi: 'Trung tâm giám sát an ninh mạng 24/7 kết hợp phân tích log SIEM và ứng cứu sự cố trong < 15 phút.',
      en: '24/7 Security Operations Center combining SIEM log correlation and rapid incident response.',
    },
    {
      vi: 'Kiến trúc Không tin cậy mặc định — xác thực liên tục mọi người dùng, thiết bị và phiên truy cập.',
      en: 'Zero Trust enforcement continuously verifying every user, device, and workload session.',
    },
  ],
];

export default function ArchitectureSection({ lang, t }) {
  const [selected, setSelected] = useState({ layerIdx: 3, itemIdx: 2 }); // Default: SOC / SIEM
  const isEn = lang === 'en';

  const activeLayer = t.architecture.layers[selected.layerIdx] || t.architecture.layers[0];
  const activeItemName = activeLayer.items[selected.itemIdx] || activeLayer.items[0];
  const activeDetail =
    moduleDetails[selected.layerIdx]?.[selected.itemIdx]?.[isEn ? 'en' : 'vi'] || '';

  return (
    <section id="giai-phap" className="bg-uteh-lightGray px-6 py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[700px]">
            <h2 className="m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-uteh-dark sm:text-[44px]">
              {t.architecture.title}
            </h2>
            <p className="mt-3 text-[17px] leading-[1.6] text-uteh-muted">
              {t.architecture.subtitle}
            </p>
          </div>
          <span className="text-xs font-semibold text-uteh-muted">
            {isEn
              ? 'Click any module below to inspect its role'
              : 'Bấm vào từng thành phần bên dưới để xem vai trò chi tiết'}
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Interactive 4-Tier Platform Stack */}
          <div className="flex flex-col gap-3 lg:col-span-8">
            {t.architecture.layers.map((layer, layerIdx) => {
              const isSecurityLayer = layerIdx === 3;
              return (
                <div
                  key={layer.label}
                  className={`grid grid-cols-1 items-center gap-2.5 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-5 ${
                    isSecurityLayer
                      ? 'bg-[#0B0B0D] text-white shadow-[0_12px_32px_rgba(11,11,13,0.18)]'
                      : 'border border-uteh-border bg-white text-uteh-dark'
                  }`}
                >
                  <strong
                    className={`px-1 text-left text-xs font-extrabold tracking-[0.06em] ${
                      isSecurityLayer ? 'text-uteh-redLight' : 'text-uteh-muted'
                    }`}
                  >
                    {layer.label}
                  </strong>
                  {layer.items.map((text, itemIdx) => {
                    const isSelected =
                      selected.layerIdx === layerIdx && selected.itemIdx === itemIdx;

                    return (
                      <button
                        key={text}
                        type="button"
                        onClick={() => setSelected({ layerIdx, itemIdx })}
                        className={`cursor-pointer rounded-xl px-3 py-3 text-center text-[13px] font-semibold transition ${
                          isSelected
                            ? 'bg-uteh-red text-white shadow-[0_6px_16px_rgba(215,25,32,0.35)]'
                            : isSecurityLayer
                              ? 'bg-[#202026] text-zinc-200 hover:bg-[#2C2C34] hover:text-white'
                              : 'bg-uteh-lightGray text-uteh-dark hover:bg-zinc-200/80'
                        }`}
                      >
                        {text}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Interactive Inspector Detail Panel */}
          <div
            key={`${selected.layerIdx}-${selected.itemIdx}`}
            className="animate-panel-in flex flex-col justify-between gap-6 rounded-2xl border border-[#2A2A2E] bg-[#0B0B0D] p-7 text-white shadow-[0_18px_48px_rgba(11,11,13,0.18)] lg:col-span-4"
          >
            <div className="flex flex-col gap-3">
              <span className="self-start rounded-full bg-uteh-red/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-uteh-redLight">
                {activeLayer.label}
              </span>
              <h3 className="m-0 text-2xl font-extrabold tracking-[-0.02em] text-white">
                {activeItemName}
              </h3>
              <p className="m-0 text-sm leading-[1.7] text-zinc-300">{activeDetail}</p>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-white/10 pt-5">
              <a
                href="/dang-ky-tu-van"
                className="rounded-full bg-uteh-red px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#b8141a]"
              >
                {t.architecture.btnSchedule}
              </a>
              <a
                href="/dich-vu"
                className="rounded-full border border-white/20 px-5 py-2.5 text-center text-sm font-semibold text-zinc-200 transition hover:border-white hover:text-white"
              >
                {t.architecture.btnDetail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
