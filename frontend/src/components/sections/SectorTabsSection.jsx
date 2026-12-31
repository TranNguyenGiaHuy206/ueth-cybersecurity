import { useEffect, useState } from 'react';
import { sectorTabs } from '../../data/sectorTabsData';
import ImageWatermark from '../common/ImageWatermark';

function SectorVisualPreview({ sectorId, lang }) {
  const [socTick, setSocTick] = useState(0);
  const isEn = lang === 'en';

  useEffect(() => {
    if (sectorId !== 'cyber') return;
    const timer = setInterval(() => {
      setSocTick((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, [sectorId]);

  if (sectorId === 'police') {
    return (
      <div className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-[20px] border border-[#FBCFCF] bg-[#140A0C] shadow-lg">
        {/* Top Command Center Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#1B0D10] px-4 py-2.5 text-xs text-white">
          <div className="flex items-center gap-2 font-bold">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-uteh-red" />
            <span>
              {isEn ? 'SMART COMMAND & MONITORING CENTER' : 'TRUNG TÂM CHỈ HUY & GIÁM SÁT THÔNG MINH'}
            </span>
          </div>
          <span className="rounded-full bg-uteh-red/20 px-2.5 py-0.5 text-[11px] font-bold text-[#FCA5A5]">
            AI · GIS
          </span>
        </div>

        {/* Command Center Illustration */}
        <div className="relative flex-1 overflow-hidden bg-[#12090B]">
          <img
            src="/images/resources/whitepaper-police-digital.svg"
            alt={isEn ? 'Smart Command Center illustration' : 'Ảnh minh họa trung tâm chỉ huy'}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Bottom Command Metrics Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#1B0D10] px-4 py-2.5 text-[11px] text-zinc-300">
          <span>
            {isEn ? 'AI Cameras:' : 'Camera AI:'}{' '}
            <strong className="text-white">2,418</strong>
          </span>
          <span>
            {isEn ? 'Digitized Cases:' : 'Hồ sơ số hóa:'}{' '}
            <strong className="text-white">99.4%</strong>
          </span>
          <span className="font-semibold text-emerald-400">
            ● {isEn ? 'Real-time Alerts Active' : 'Cảnh báo thời gian thực'}
          </span>
        </div>
      </div>
    );
  }

  if (sectorId === 'health') {
    const systems = [
      { name: 'HIS Core', status: '99.99%', latency: '18ms', bar: 'w-[99%]' },
      { name: 'LIS Lab Sync', status: '99.98%', latency: '24ms', bar: 'w-[98%]' },
      { name: 'PACS Imaging', status: '100%', latency: '31ms', bar: 'w-full' },
      { name: 'EMR Patient Vault', status: '99.99%', latency: '12ms', bar: 'w-[99%]' },
    ];

    return (
      <div className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-[20px] border border-[#FED7AA] bg-[#141418] shadow-lg">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#1B120C] px-4 py-2.5 text-xs text-white">
          <div className="flex items-center gap-2 font-bold">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#F26A1B]" />
            <span>{isEn ? 'SMART HOSPITAL · HIS / EMR / NMS' : 'BỆNH VIỆN THÔNG MINH · HIS / EMR / NMS'}</span>
          </div>
          <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
            ● 99.99% OK
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden bg-zinc-900">
          <img
            src="/images/real/sector-health-hospital.jpg"
            alt={isEn ? 'Doctors reviewing digital EMR in smart hospital' : 'Bác sĩ sử dụng bệnh án điện tử tại bệnh viện thông minh'}
            className="h-full w-full object-cover"
          />
          <ImageWatermark position="top-left" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute inset-x-4 bottom-3 flex flex-wrap gap-2 text-[11px] font-semibold text-white">
            {systems.map((sys) => (
              <span
                key={sys.name}
                className="rounded-lg border border-white/15 bg-black/65 px-2.5 py-1 backdrop-blur-sm"
              >
                {sys.name}: <strong className="text-emerald-400">{sys.status}</strong>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-[#1B120C] px-4 py-2.5 text-xs text-zinc-300">
          <span>
            {isEn ? 'Monitored Medical Devices:' : 'Thiết bị y tế kết nối:'}{' '}
            <strong className="text-white">5,840</strong>
          </span>
          <span className="font-bold text-[#F7941D]">DLP · EMR Protected</span>
        </div>
      </div>
    );
  }

  // Cybersecurity SOC/SIEM Dashboard with live rotating event feed
  if (sectorId === 'enterprise') {
    return (
      <div className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-[20px] border border-[#2A2A2E] bg-uteh-dark text-white shadow-lg">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#141418] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2 font-bold">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-uteh-red" />
            <span>
              {isEn ? 'ENTERPRISE DIGITAL TRANSFORMATION' : 'CHUYỂN ĐỔI SỐ DOANH NGHIỆP'}
            </span>
          </div>
          <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
            AI · 4G
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden bg-black">
          <img
            src="/images/resources/solution-chin-nghia-fleet.jpg"
            alt={
              isEn
                ? 'Enterprise smart fleet and AI operations platform'
                : 'Nền tảng quản lý đội xe và vận hành thông minh cho doanh nghiệp'
            }
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 to-transparent" />
          <div className="absolute inset-x-3 bottom-3 flex flex-wrap gap-2 text-[11px] font-semibold text-white">
            <span className="rounded-lg border border-white/15 bg-black/65 px-2.5 py-1 backdrop-blur-sm">
              {isEn ? 'Fleet GPS:' : 'Đội xe 4G:'} <strong className="text-emerald-400">70+</strong>
            </span>
            <span className="rounded-lg border border-white/15 bg-black/65 px-2.5 py-1 backdrop-blur-sm">
              Auto Voice IP: <strong className="text-sky-300">24/7</strong>
            </span>
            <span className="rounded-lg border border-white/15 bg-black/65 px-2.5 py-1 backdrop-blur-sm">
              Zalo Sync: <strong className="text-emerald-400">ACTIVE</strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#141418] px-4 py-2.5 text-[11px] text-zinc-300">
          <span>
            {isEn ? 'Rollout:' : 'Triển khai:'}{' '}
            <strong className="text-white">8–10 {isEn ? 'weeks' : 'tuần'}</strong>
          </span>
          <span>
            {isEn ? 'Automation:' : 'Tự động hóa:'}{' '}
            <strong className="text-uteh-redLight">NeoTech · AI</strong>
          </span>
          <span className="font-bold text-emerald-400">● {isEn ? 'Ready for PoC' : 'Sẵn sàng PoC'}</span>
        </div>
      </div>
    );
  }

  const allEvents = [
    {
      time: '15:52:08',
      type: 'EDR',
      msgVi: 'Cô lập tự động mã độc khả nghi tại endpoint #104',
      msgEn: 'Auto-isolated suspicious payload on endpoint #104',
      status: 'BLOCKED',
    },
    {
      time: '15:50:41',
      type: 'DLP',
      msgVi: 'Ngăn chặn gửi tệp dữ liệu mật qua USB ngoài chính sách',
      msgEn: 'Blocked unauthorized sensitive file transfer to USB',
      status: 'PREVENTED',
    },
    {
      time: '15:48:19',
      type: 'SIEM',
      msgVi: 'Cập nhật quy tắc tường lửa biên theo cảnh báo lỗ hổng mới',
      msgEn: 'Updated edge firewall rules per latest CVE advisory',
      status: 'APPLIED',
    },
    {
      time: '15:46:02',
      type: 'XDR',
      msgVi: 'Phát hiện và chặn kết nối C2 bất thường từ IP ngoài vùng',
      msgEn: 'Detected & blocked anomalous C2 beacon from external IP',
      status: 'ISOLATED',
    },
  ];
  const events = [
    allEvents[socTick % allEvents.length],
    allEvents[(socTick + 1) % allEvents.length],
    allEvents[(socTick + 2) % allEvents.length],
  ];

  return (
    <div className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-[20px] border border-[#2A2A2E] bg-uteh-dark text-white shadow-lg">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#141418] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 font-bold">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-uteh-red" />
          <span>UTEH SOC / SIEM · 24/7</span>
        </div>
        <span className="rounded-full bg-uteh-red px-2.5 py-0.5 text-[11px] font-bold text-white">
          LIVE
        </span>
      </div>

      <div className="relative flex-1 overflow-hidden bg-black">
        <img
          src="/images/real/sector-cyber-soc.jpg"
          alt={isEn ? 'Cybersecurity analysts monitoring 24/7 SOC' : 'Kỹ sư an ninh mạng trực chiến SOC 24/7'}
          className="h-full w-full object-cover"
        />
        <ImageWatermark position="top-left" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />
        <div className="absolute inset-x-3 bottom-3 flex flex-col gap-1.5">
          {events.slice(0, 2).map((ev) => (
            <div
              key={ev.time}
              className="flex items-center justify-between gap-2 rounded-lg border border-white/15 bg-black/75 px-3 py-1.5 text-[11px] backdrop-blur-sm"
            >
              <div className="min-w-0 truncate">
                <span className="mr-2 font-mono text-zinc-400">{ev.time}</span>
                <span className="mr-2 rounded bg-uteh-red/30 px-1.5 py-0.5 font-bold text-uteh-redLight">
                  {ev.type}
                </span>
                <span className="text-zinc-100">{isEn ? ev.msgEn : ev.msgVi}</span>
              </div>
              <span className="shrink-0 font-bold text-emerald-400">{ev.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 bg-[#141418] px-4 py-2.5 text-[11px] text-zinc-300">
        <span>
          {isEn ? 'Ransomware Blocked:' : 'Chặn Ransomware:'}{' '}
          <strong className="text-uteh-redLight">100%</strong>
        </span>
        <span>
          MTTD: <strong className="text-white">&lt; 3 min</strong>
        </span>
        <span className="font-bold text-emerald-400">Zero Trust Active</span>
      </div>
    </div>
  );
}

export default function SectorTabsSection({ lang, t }) {
  const [activeSector, setActiveSector] = useState('police');
  const current = sectorTabs.find((tab) => tab.id === activeSector) || sectorTabs[0];

  useEffect(() => {
    const onSelectSector = (e) => {
      const next = e?.detail;
      if (next && sectorTabs.some((tab) => tab.id === next)) {
        setActiveSector(next);
      }
    };
    window.addEventListener('uteh:select-sector', onSelectSector);
    return () => window.removeEventListener('uteh:select-sector', onSelectSector);
  }, []);

  const bullets = lang === 'en' ? current.bulletsEn : current.bulletsVi;

  return (
    <section id="linh-vuc" className="scroll-mt-20 bg-[#F6F8FB] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-7 sm:gap-10">
        <div className="max-w-[780px]">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#9E141A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#9E141A]" />
            <span>{lang === 'en' ? 'ADAPTIVE PLATFORM' : 'NỀN TẢNG ĐA LĨNH VỰC'}</span>
          </div>
          <h2 className="m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-900 sm:text-[44px]">
            {t.sectors.title}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Lĩnh vực"
          className="flex flex-nowrap items-center justify-between gap-1 border-b border-slate-200 pb-3.5 sm:justify-start sm:gap-2.5 sm:pb-4"
        >
          {sectorTabs.map((tab) => {
            const selected = tab.id === activeSector;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveSector(tab.id)}
                className={`relative shrink-0 whitespace-nowrap cursor-pointer rounded-full border-[1.5px] px-2 py-2 text-[10.5px] font-bold transition sm:min-h-[44px] sm:px-[22px] sm:py-3 sm:text-[15px] ${
                  selected
                    ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-[0_6px_18px_rgba(15,23,42,0.18)]'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-[#9E141A] hover:text-[#9E141A]'
                }`}
              >
                {lang === 'en' ? tab.labelEn : tab.labelVi}
              </button>
            );
          })}
        </div>

        <div key={current.id} className="animate-panel-in flex flex-wrap items-center gap-14">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
            <h3 className="m-0 text-[28px] font-extrabold leading-[1.2] sm:text-[32px]">
              {lang === 'en' ? current.titleEn : current.titleVi}
            </h3>
            {bullets.map((b) => (
              <p key={b.strong} className="m-0 text-base leading-[1.7] text-uteh-muted">
                <strong className="text-uteh-dark">{b.strong}</strong> {b.text}
              </p>
            ))}
            <a
              href="/dang-ky-tu-van"
              className="self-start rounded-full bg-[#8E141C] px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_8px_22px_rgba(142,20,28,0.24)] transition hover:-translate-y-0.5 hover:bg-[#B8141A]"
            >
              {lang === 'en' ? current.ctaEn : current.ctaVi}
            </a>
          </div>

          <div className="min-w-0 flex-[1_1_440px]">
            <SectorVisualPreview sectorId={current.id} lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
