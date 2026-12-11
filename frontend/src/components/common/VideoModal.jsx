import { useEffect, useState } from 'react';

function getEmbedUrl(rawUrl) {
  if (!rawUrl || rawUrl === 'builtin') return null;
  try {
    const url = new URL(rawUrl);
    if (url.hostname.includes('youtube.com') && url.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${url.searchParams.get('v')}?autoplay=1`;
    }
    if (url.hostname === 'youtu.be' && url.pathname.length > 1) {
      return `https://www.youtube.com/embed/${url.pathname.slice(1)}?autoplay=1`;
    }
    return rawUrl;
  } catch {
    return null;
  }
}

const scenes = [
  {
    id: 'platform',
    durationSec: 15,
    badgeVi: '01 · NỀN TẢNG HỢP NHẤT UTEH',
    badgeEn: '01 · UTEH UNIFIED PLATFORM',
    titleVi: 'Chuyển đổi số an toàn từ hạ tầng đến ứng dụng',
    titleEn: 'Secure Digital Transformation from Infrastructure to Apps',
    descVi:
      'Kết nối đồng bộ dữ liệu, trục tích hợp LGSP và bảo mật nhiều lớp — sẵn sàng vận hành 24/7 cho hơn 120 cơ quan, bệnh viện và doanh nghiệp.',
    descEn:
      'Unifying data, LGSP integration bus, and multi-layered security — powering 24/7 operations across 120+ agencies, hospitals, and enterprises.',
    img: '/images/resources/handbook-security-tiers.svg',
    metric: '120+ Đơn vị tin dùng',
    metricEn: '120+ Organizations',
  },
  {
    id: 'police',
    durationSec: 15,
    badgeVi: '02 · CÔNG AN SỐ & CHỈ HUY GIS',
    badgeEn: '02 · DIGITAL PUBLIC SAFETY & GIS',
    titleVi: 'Trung tâm chỉ huy thông minh & hồ sơ nghiệp vụ số',
    titleEn: 'Smart Command Center & Digitized Case Management',
    descVi:
      'Tích hợp bản đồ số GIS thời gian thực, camera AI và phân quyền chặt chẽ theo từng cấp, rút ngắn 60% thời gian tổng hợp báo cáo liên thông.',
    descEn:
      'Real-time GIS mapping, AI camera feeds, and strict tiered RBAC — cutting inter-agency reporting time by 60%.',
    img: '/images/resources/whitepaper-police-digital.svg',
    metric: '-60% Thời gian báo cáo',
    metricEn: '-60% Reporting Time',
  },
  {
    id: 'health',
    durationSec: 15,
    badgeVi: '03 · Y TẾ SỐ & GIÁM SÁT NMS',
    badgeEn: '03 · DIGITAL HEALTHCARE & NMS',
    titleVi: 'Bệnh viện thông minh vận hành không gián đoạn',
    titleEn: 'Smart Hospitals Running Without Interruption',
    descVi:
      'Liên thông HIS · LIS · PACS · EMR chuẩn hóa, giám sát tập trung 5.800+ thiết bị y tế và bảo vệ tuyệt đối dữ liệu bệnh nhân.',
    descEn:
      'Seamless HIS · LIS · PACS · EMR interoperability with unified monitoring for 5,800+ medical devices and patient data protection.',
    img: '/images/resources/casestudy-hospital-nms.svg',
    metric: '99.99% Uptime SLA',
    metricEn: '99.99% Uptime SLA',
  },
  {
    id: 'soc',
    durationSec: 15,
    badgeVi: '04 · PHÒNG THỦ CHỦ ĐỘNG SOC 24/7',
    badgeEn: '04 · PROACTIVE 24/7 SOC DEFENSE',
    titleVi: 'Phát hiện dưới 3 phút · Cô lập mã độc tự động',
    titleEn: 'Under 3-Minute Detection · Automated Isolation',
    descVi:
      'Kết hợp EDR/XDR, DLP chống thất thoát dữ liệu và đội ngũ chuyên gia SOC/SIEM trực chiến 24/7/365, đáp ứng đầy đủ hồ sơ ATTT cấp độ 1–5.',
    descEn:
      'Combining EDR/XDR, DLP, and 24/7/365 SOC/SIEM analysts to stop ransomware early and satisfy Tier 1–5 compliance.',
    img: '/images/resources/webinar-soc-247.svg',
    metric: '< 3 phút MTTD · 24/7',
    metricEn: '< 3 min MTTD · 24/7',
  },
];

export default function VideoModal({ isOpen, videoUrl, onClose, lang }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setSceneIdx(0);
      setProgress(0);
      setPlaying(true);
      return;
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const embedUrl = getEmbedUrl(videoUrl);

  useEffect(() => {
    if (!isOpen || embedUrl || !playing) return;
    const tick = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setSceneIdx((idx) => (idx + 1) % scenes.length);
          return 0;
        }
        return prev + 2; // 50 ticks * 100ms = 5s per scene for smooth demo pacing
      });
    }, 100);
    return () => clearInterval(tick);
  }, [isOpen, embedUrl, playing]);

  if (!isOpen) return null;

  const isEn = lang === 'en';
  const current = scenes[sceneIdx];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'UTEH Introduction Video' : 'Video giới thiệu UTEH'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#2A2A2E] bg-[#0B0B0D] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2.5 text-sm font-bold">
            <span className="h-2 w-2 rounded-full bg-uteh-red" />
            <span>
              {isEn
                ? 'UTEH Platform Overview'
                : 'Video giới thiệu nền tảng UTEH'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/15 px-3 py-1 text-xs font-semibold text-zinc-300 hover:bg-white/10 hover:text-white"
          >
            {isEn ? 'Close' : 'Đóng'}
          </button>
        </div>

        {embedUrl ? (
          <div className="aspect-video w-full bg-black">
            <iframe
              src={embedUrl}
              title="UTEH Intro Video"
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#19080A] via-[#0E0E12] to-[#070709] p-6 sm:p-10">
            {/* Progress bars across 4 scenes */}
            <div className="relative z-10 grid grid-cols-4 gap-2">
              {scenes.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSceneIdx(idx);
                    setProgress(0);
                  }}
                  aria-label={isEn ? s.badgeEn : s.badgeVi}
                  className="h-1.5 w-full overflow-hidden rounded-full bg-white/15"
                >
                  <div
                    className="h-full rounded-full bg-uteh-red transition-all duration-100"
                    style={{
                      width:
                        idx < sceneIdx
                          ? '100%'
                          : idx === sceneIdx
                            ? `${progress}%`
                            : '0%',
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Active Scene Stage */}
            <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-6 py-4 md:grid-cols-12">
              <div className="flex flex-col gap-3 md:col-span-7">
                <span className="self-start rounded-full border border-uteh-red/40 bg-uteh-red/15 px-3 py-1 text-[11px] font-bold tracking-wider text-uteh-redLight">
                  {isEn ? current.badgeEn : current.badgeVi}
                </span>
                <h3 className="m-0 text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-3xl">
                  {isEn ? current.titleEn : current.titleVi}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {isEn ? current.descEn : current.descVi}
                </p>
                <div className="mt-1 inline-flex self-start rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-white">
                  {isEn ? current.metricEn : current.metric}
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="overflow-hidden rounded-xl border border-white/15 bg-black/40 shadow-2xl">
                  <img
                    src={current.img}
                    alt={isEn ? current.titleEn : current.titleVi}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Player Controls */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="rounded-full bg-uteh-red px-4 py-1.5 font-bold text-white hover:bg-[#b8141a]"
                >
                  {playing ? (isEn ? 'Pause' : 'Tạm dừng') : isEn ? 'Play' : 'Phát tiếp'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSceneIdx((i) => (i + 1) % scenes.length);
                    setProgress(0);
                  }}
                  className="rounded-full border border-white/20 px-3.5 py-1.5 font-semibold text-zinc-200 hover:border-white hover:text-white"
                >
                  {isEn ? 'Next chapter →' : 'Phần tiếp →'}
                </button>
              </div>
              <span className="tabular-nums text-zinc-400">
                {sceneIdx + 1} / {scenes.length} · UTEH Digital Secure
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
