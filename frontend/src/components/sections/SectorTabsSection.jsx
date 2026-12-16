import { useEffect, useState } from 'react';
import { sectorTabs } from '../../data/sectorTabsData';

const commandLocations = [
  {
    id: 'hanoi',
    labelVi: 'Hà Nội',
    labelEn: 'Hanoi',
    lat: 21.0285,
    lng: 105.8542,
    bbox: '105.78,20.98,105.92,21.08',
    cameras: '2,418',
    patrols: '36',
  },
  {
    id: 'hcm',
    labelVi: 'TP. HCM',
    labelEn: 'Ho Chi Minh City',
    lat: 10.7769,
    lng: 106.7009,
    bbox: '106.63,10.73,106.77,10.83',
    cameras: '3,840',
    patrols: '52',
  },
  {
    id: 'dongnai',
    labelVi: 'Đồng Nai',
    labelEn: 'Dong Nai',
    lat: 10.9574,
    lng: 106.8426,
    bbox: '106.77,10.91,106.91,11.01',
    cameras: '1,290',
    patrols: '24',
  },
];

function SectorVisualPreview({ sectorId, lang }) {
  const [locId, setLocId] = useState('hanoi');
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
    const loc = commandLocations.find((l) => l.id === locId) || commandLocations[0];
    const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${loc.bbox}&layer=mapnik&marker=${loc.lat}%2C${loc.lng}`;

    return (
      <div className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-[20px] border border-[#2A2A2E] bg-uteh-dark shadow-lg">
        {/* Top Command Center Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A2A2E] bg-[#141418] px-4 py-2.5 text-xs text-white">
          <div className="flex items-center gap-2 font-bold">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-uteh-red" />
            <span>
              {isEn ? 'LIVE GIS COMMAND MAP' : 'BẢN ĐỒ CHỈ HUY GIS THỜI GIAN THỰC'}
            </span>
          </div>
          <div className="flex gap-1.5">
            {commandLocations.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLocId(item.id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                  item.id === locId
                    ? 'bg-uteh-red text-white'
                    : 'bg-[#26262A] text-zinc-300 hover:text-white'
                }`}
              >
                {isEn ? item.labelEn : item.labelVi}
              </button>
            ))}
          </div>
        </div>

        {/* Real Interactive OpenStreetMap */}
        <div className="relative flex-1 bg-zinc-900">
          <iframe
            key={loc.id}
            title={`Bản đồ số chỉ huy - ${loc.labelVi}`}
            src={mapUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Bottom Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2A2A2E] bg-[#141418] px-4 py-2.5 text-[11px] text-zinc-300">
          <span>
            {isEn ? 'AI Cameras:' : 'Camera AI:'}{' '}
            <strong className="text-white">{loc.cameras}</strong>
          </span>
          <span>
            {isEn ? 'Active Units:' : 'Tổ công tác:'}{' '}
            <strong className="text-white">{loc.patrols}</strong>
          </span>
          <span className="font-semibold text-emerald-400">
            ● {isEn ? 'GIS Sync: Real-time' : 'Đồng bộ GIS: Trực tuyến'}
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
      <div className="flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#FED7AA] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] p-6 shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
              {isEn ? 'SMART HOSPITAL · NMS' : 'BỆNH VIỆN THÔNG MINH · NMS'}
            </span>
            <h4 className="mt-0.5 text-lg font-extrabold text-uteh-dark">
              {isEn ? 'Unified Healthcare Infrastructure' : 'Giám sát hạ tầng y tế tập trung'}
            </h4>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
            ● 24/7 OK
          </span>
        </div>

        <div className="my-4 grid grid-cols-2 gap-3">
          {systems.map((sys) => (
            <div
              key={sys.name}
              className="rounded-xl border border-orange-200/80 bg-white p-3.5 shadow-sm"
            >
              <div className="flex items-center justify-between text-xs font-bold text-uteh-dark">
                <span>{sys.name}</span>
                <span className="text-emerald-600">{sys.status}</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-orange-100">
                <div className={`h-full rounded-full bg-[#F26A1B] ${sys.bar}`} />
              </div>
              <div className="mt-1.5 text-[11px] text-uteh-muted">
                Latency: <strong>{sys.latency}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl bg-uteh-dark px-4 py-2.5 text-xs text-zinc-300">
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
    <div className="flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#2A2A2E] bg-uteh-dark p-6 text-white shadow-lg">
      <div className="flex items-center justify-between border-b border-[#2A2A2E] pb-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-uteh-redLight">
            UTEH SOC / SIEM · 24/7
          </span>
          <h4 className="mt-0.5 text-base font-extrabold">
            {isEn ? 'Proactive Threat Defense Console' : 'Trung tâm Giám sát & Phòng thủ Chủ động'}
          </h4>
        </div>
        <span className="rounded-full bg-uteh-red px-2.5 py-1 text-[11px] font-bold text-white">
          LIVE
        </span>
      </div>

      <div className="my-3 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-[#2A2A2E] bg-uteh-darkCard p-3">
          <div className="text-lg font-extrabold text-uteh-redLight">100%</div>
          <div className="text-[11px] text-zinc-400">
            {isEn ? 'Ransomware Blocked' : 'Chặn Ransomware'}
          </div>
        </div>
        <div className="rounded-xl border border-[#2A2A2E] bg-uteh-darkCard p-3">
          <div className="text-lg font-extrabold text-white">&lt; 3 min</div>
          <div className="text-[11px] text-zinc-400">MTTD / MTTR</div>
        </div>
        <div className="rounded-xl border border-[#2A2A2E] bg-uteh-darkCard p-3">
          <div className="text-lg font-extrabold text-emerald-400">Zero Trust</div>
          <div className="text-[11px] text-zinc-400">
            {isEn ? 'Policy Active' : 'Đang kích hoạt'}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {events.map((ev) => (
          <div
            key={ev.time}
            className="flex items-center justify-between gap-2 rounded-lg border border-[#2A2A2E] bg-[#141418] px-3 py-2 text-[11px]"
          >
            <div className="min-w-0 truncate">
              <span className="mr-2 font-mono text-zinc-500">{ev.time}</span>
              <span className="mr-2 rounded bg-uteh-red/20 px-1.5 py-0.5 font-bold text-uteh-redLight">
                {ev.type}
              </span>
              <span className="text-zinc-200">{isEn ? ev.msgEn : ev.msgVi}</span>
            </div>
            <span className="shrink-0 font-bold text-emerald-400">{ev.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SectorTabsSection({ lang, t }) {
  const [activeSector, setActiveSector] = useState('police');
  const current = sectorTabs.find((tab) => tab.id === activeSector) || sectorTabs[0];

  const bullets = lang === 'en' ? current.bulletsEn : current.bulletsVi;

  return (
    <section id="linh-vuc" className="bg-white px-6 py-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10">
        <div className="max-w-[780px]">
          <h2 className="m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-uteh-dark sm:text-[44px]">
            {t.sectors.title}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Lĩnh vực"
          className="flex flex-wrap gap-2.5 border-b border-uteh-border pb-4"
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
                className={`min-h-[44px] cursor-pointer rounded-full border-[1.5px] px-[22px] py-3 text-[15px] font-bold transition ${
                  selected
                    ? 'border-uteh-dark bg-uteh-dark text-white'
                    : 'border-zinc-300 bg-white text-uteh-dark hover:border-uteh-dark'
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
              href="#demo"
              className="self-start rounded-full bg-uteh-dark px-6 py-3.5 text-[15px] font-bold text-white transition hover:bg-uteh-red"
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
