import { useEffect, useState } from 'react';

const demoTracks = [
  {
    id: 'police',
    labelVi: 'Công an số',
    labelEn: 'Digital Public Safety',
    headlineVi: 'Trung tâm Chỉ huy & Hồ sơ Nghiệp vụ Số',
    headlineEn: 'Command Center & Digital Case Management',
    metrics: [
      { labelVi: 'Hồ sơ số hóa', labelEn: 'Digitized Cases', value: '99.4%' },
      { labelVi: 'Thời gian tổng hợp báo cáo', labelEn: 'Reporting Speedup', value: '-60%' },
      { labelVi: 'Camera AI kết nối', labelEn: 'AI Cameras Online', value: '2,400+' },
    ],
    stepsVi: [
      '1. Đăng nhập định danh điện tử & phân quyền theo cấp đơn vị',
      '2. Theo dõi bản đồ số, cảnh báo sự cố thời gian thực từ camera AI',
      '3. Tra cứu, liên thông hồ sơ và xuất báo cáo chỉ huy tức thì',
    ],
    stepsEn: [
      '1. Electronic ID login with strict role-based access control',
      '2. Monitor real-time GIS map and AI camera incident alerts',
      '3. Cross-agency case lookup and instant command reporting',
    ],
  },
  {
    id: 'health',
    labelVi: 'Y tế số',
    labelEn: 'Digital Healthcare',
    headlineVi: 'Bệnh viện Thông minh & Giám sát Hạ tầng NMS',
    headlineEn: 'Smart Hospital & NMS Infrastructure Monitoring',
    metrics: [
      { labelVi: 'Độ sẵn sàng hệ thống', labelEn: 'System Uptime', value: '99.99%' },
      { labelVi: 'Thiết bị y tế giám sát', labelEn: 'Monitored Devices', value: '5,800+' },
      { labelVi: 'Liên thông HIS/EMR', labelEn: 'HIS/EMR Sync', value: '< 1.2s' },
    ],
    stepsVi: [
      '1. Tích hợp liền mạch dữ liệu khám chữa bệnh HIS · LIS · PACS · EMR',
      '2. Giám sát máy chủ, mạng và thiết bị y tế trên một màn hình duy nhất',
      '3. Tự động sao lưu và bảo vệ dữ liệu bệnh nhân chống rò rỉ',
    ],
    stepsEn: [
      '1. Seamless HIS · LIS · PACS · EMR clinical data integration',
      '2. Single-pane monitoring for servers, networks, and medical devices',
      '3. Automated backup and patient data loss prevention',
    ],
  },
  {
    id: 'cyber',
    labelVi: 'An ninh mạng',
    labelEn: 'Cybersecurity',
    headlineVi: 'Phòng thủ Chủ động EDR/XDR & SOC 24/7',
    headlineEn: 'Proactive EDR/XDR Defense & 24/7 SOC',
    metrics: [
      { labelVi: 'Thời gian phát hiện (MTTD)', labelEn: 'Mean Time to Detect', value: '< 3 min' },
      { labelVi: 'Tự động cô lập mã độc', labelEn: 'Auto Isolation', value: '100%' },
      { labelVi: 'Giám sát SOC liên tục', labelEn: 'SOC Coverage', value: '24/7/365' },
    ],
    stepsVi: [
      '1. Phát hiện hành vi bất thường và cô lập thiết bị nhiễm ransomware tự động',
      '2. Kiểm soát dòng dữ liệu nhạy cảm qua email, web, USB (DLP)',
      '3. Tổng hợp log SIEM và xuất hồ sơ tuân thủ ATTT theo cấp độ',
    ],
    stepsEn: [
      '1. Detect anomalies and automatically isolate ransomware-infected endpoints',
      '2. Enforce Data Loss Prevention (DLP) across email, web, and USB',
      '3. Aggregate SIEM logs and generate tiered compliance reports',
    ],
  },
];

export default function DemoTourModal({ isOpen, onClose, onSelectSector, lang }) {
  const [activeId, setActiveId] = useState('police');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = demoTracks.find((d) => d.id === activeId) || demoTracks[0];
  const isEn = lang === 'en';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Interactive Solution Demo' : 'Tham quan giải pháp trực quan'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl overflow-hidden rounded-2xl border border-[#2A2A2E] bg-uteh-dark text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#2A2A2E] px-6 py-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-uteh-redLight">
              {isEn ? 'Interactive Solution Tour' : 'Tham quan giải pháp trực quan'}
            </span>
            <h3 className="mt-0.5 text-lg font-bold">
              {isEn ? current.headlineEn : current.headlineVi}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#3F3F46] px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-uteh-darkSurface hover:text-white"
          >
            {isEn ? 'Close' : 'Đóng'}
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 flex flex-wrap gap-2">
            {demoTracks.map((track) => {
              const selected = track.id === activeId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveId(track.id)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    selected
                      ? 'bg-uteh-red text-white'
                      : 'border border-[#3F3F46] bg-uteh-darkCard text-zinc-300 hover:border-white'
                  }`}
                >
                  {isEn ? track.labelEn : track.labelVi}
                </button>
              );
            })}
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {current.metrics.map((m) => (
              <div
                key={m.labelVi}
                className="rounded-xl border border-[#2A2A2E] bg-uteh-darkCard p-4"
              >
                <div className="text-2xl font-extrabold text-uteh-redLight">{m.value}</div>
                <div className="mt-1 text-xs font-medium text-zinc-400">
                  {isEn ? m.labelEn : m.labelVi}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-6 rounded-xl border border-[#2A2A2E] bg-uteh-darkCard p-5">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-400">
              {isEn ? 'Core Operational Workflow' : 'Luồng vận hành chính'}
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-200">
              {(isEn ? current.stepsEn : current.stepsVi).map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#3F3F46] px-5 py-2.5 text-sm font-semibold text-zinc-300 hover:border-white hover:text-white"
            >
              {isEn ? 'Close' : 'Đóng'}
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectSector(activeId);
                onClose();
              }}
              className="rounded-full bg-uteh-red px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#b8141a]"
            >
              {isEn ? 'Request PoC for this solution →' : 'Đăng ký PoC giải pháp này →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
