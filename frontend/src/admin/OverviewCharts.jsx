import { useState } from 'react';

const SECTOR_META = [
  { key: 'police', label: 'Công an số', color: '#D71920' },
  { key: 'health', label: 'Y tế số', color: '#0EA5E9' },
  { key: 'cyber', label: 'An ninh mạng', color: '#10B981' },
  { key: 'enterprise', label: 'Doanh nghiệp', color: '#F59E0B' },
];

export default function OverviewCharts({
  trend = [],
  bySector = {},
  days = 14,
  onDaysChange,
  loading = false,
  darkMode = false,
}) {
  const [hoverIdx, setHoverIdx] = useState(null);

  const maxVal = Math.max(
    1,
    ...trend.map((d) => Math.max(d.poc || 0, d.contacts || 0))
  );
  const totalPocTrend = trend.reduce((sum, d) => sum + (d.poc || 0), 0);
  const totalContactTrend = trend.reduce((sum, d) => sum + (d.contacts || 0), 0);

  // SVG chart dimensions
  const width = 620;
  const height = 220;
  const padL = 34;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const getX = (idx) => {
    if (trend.length <= 1) return padL + plotW / 2;
    return padL + (idx / (trend.length - 1)) * plotW;
  };
  const getY = (val) => padT + plotH - (val / maxVal) * plotH;

  const buildPath = (key) => {
    if (trend.length === 0) return '';
    return trend
      .map((d, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(d[key] || 0).toFixed(1)}`)
      .join(' ');
  };

  const buildArea = (key) => {
    if (trend.length === 0) return '';
    const line = buildPath(key);
    const lastX = getX(trend.length - 1).toFixed(1);
    const firstX = getX(0).toFixed(1);
    const baseY = (padT + plotH).toFixed(1);
    return `${line} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  // Y grid ticks (0, mid, max)
  const yTicks = Array.from(new Set([0, Math.round(maxVal / 2), maxVal]));

  // X label stride so labels never overlap
  const stride = days <= 7 ? 1 : days <= 14 ? 2 : 5;

  // Donut calculation
  const sectorRows = SECTOR_META.map((s) => ({
    ...s,
    count: Number(bySector?.[s.key] || 0),
  }));
  const sectorTotal = sectorRows.reduce((sum, s) => sum + s.count, 0);
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let offsetAcc = 0;
  const donutSegments = sectorRows.map((s) => {
    const pct = sectorTotal > 0 ? s.count / sectorTotal : 0;
    const dash = pct * circumference;
    const seg = { ...s, pct: Math.round(pct * 100), dash, offset: offsetAcc };
    offsetAcc += dash;
    return seg;
  });

  const gridStroke = darkMode ? '#27272A' : '#E5E7EB';
  const axisText = darkMode ? '#A1A1AA' : '#6B7280';

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* Daily Trend Area/Line Chart */}
      <div className="rounded-2xl border border-uteh-border bg-white p-6 xl:col-span-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold">Biểu đồ xu hướng PoC &amp; Liên hệ</h2>
            <p className="mt-0.5 text-xs text-uteh-muted">
              {days} ngày gần nhất:{' '}
              <strong className="text-uteh-red">{totalPocTrend} đơn PoC</strong> ·{' '}
              <strong className="text-sky-600">{totalContactTrend} liên hệ</strong>
            </p>
          </div>
          <div className="inline-flex rounded-xl border border-uteh-border bg-uteh-lightGray p-1">
            {[7, 14, 30].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => onDaysChange?.(d)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                  days === d
                    ? 'bg-uteh-red text-white shadow-sm'
                    : 'text-uteh-muted hover:text-uteh-dark'
                }`}
              >
                {d} ngày
              </button>
            ))}
          </div>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-uteh-red" />
            Đơn tư vấn PoC
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            Tin nhắn liên hệ
          </span>
          {hoverIdx !== null && trend[hoverIdx] && (
            <span className="ml-auto rounded-lg bg-uteh-lightGray px-2.5 py-1 text-[11px] font-bold">
              Ngày {trend[hoverIdx].label}: {trend[hoverIdx].poc} PoC · {trend[hoverIdx].contacts} liên hệ
            </span>
          )}
        </div>

        <div className={`w-full overflow-x-auto transition ${loading ? 'opacity-50' : ''}`}>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full min-w-[460px]"
            role="img"
            aria-label="Biểu đồ xu hướng PoC và Liên hệ theo ngày"
          >
            <defs>
              <linearGradient id="utehPocGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D71920" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#D71920" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="utehContactGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {yTicks.map((val) => {
              const y = getY(val);
              return (
                <g key={val}>
                  <line
                    x1={padL}
                    x2={width - padR}
                    y1={y}
                    y2={y}
                    stroke={gridStroke}
                    strokeDasharray={val === 0 ? undefined : '4 4'}
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill={axisText}
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Area fills */}
            <path d={buildArea('contacts')} fill="url(#utehContactGrad)" />
            <path d={buildArea('poc')} fill="url(#utehPocGrad)" />

            {/* Strokes */}
            <path
              d={buildPath('contacts')}
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d={buildPath('poc')}
              fill="none"
              stroke="#D71920"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Interactive dots & hover columns */}
            {trend.map((d, i) => {
              const cx = getX(i);
              const showLabel = i % stride === 0 || i === trend.length - 1;
              const isHover = hoverIdx === i;
              return (
                <g
                  key={d.date}
                  onMouseEnter={() => setHoverIdx(i)}
                  onMouseLeave={() => setHoverIdx(null)}
                  className="cursor-pointer"
                >
                  {isHover && (
                    <line
                      x1={cx}
                      x2={cx}
                      y1={padT}
                      y2={padT + plotH}
                      stroke={darkMode ? '#52525B' : '#CBD5E1'}
                      strokeDasharray="3 3"
                    />
                  )}
                  <rect
                    x={cx - Math.max(8, plotW / Math.max(trend.length, 1) / 2)}
                    y={padT}
                    width={Math.max(16, plotW / Math.max(trend.length, 1))}
                    height={plotH}
                    fill="transparent"
                  />
                  <circle
                    cx={cx}
                    cy={getY(d.contacts || 0)}
                    r={isHover ? 4.5 : 2.6}
                    fill="#0EA5E9"
                    stroke={darkMode ? '#111218' : '#FFFFFF'}
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={cx}
                    cy={getY(d.poc || 0)}
                    r={isHover ? 5 : 3}
                    fill="#D71920"
                    stroke={darkMode ? '#111218' : '#FFFFFF'}
                    strokeWidth="1.5"
                  />
                  {showLabel && (
                    <text
                      x={cx}
                      y={height - 10}
                      textAnchor="middle"
                      fontSize="10"
                      fill={axisText}
                    >
                      {d.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Sector Donut Breakdown */}
      <div className="rounded-2xl border border-uteh-border bg-white p-6 xl:col-span-4">
        <h2 className="text-base font-extrabold">Tỷ trọng lĩnh vực PoC</h2>
        <p className="mt-0.5 text-xs text-uteh-muted">Tổng hợp tất cả đơn đăng ký</p>

        <div className="my-5 flex items-center justify-center">
          <div className="relative h-40 w-40">
            <svg viewBox="0 0 150 150" className="h-full w-full -rotate-90">
              <circle
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke={gridStroke}
                strokeWidth="20"
              />
              {sectorTotal > 0 &&
                donutSegments.map((seg) =>
                  seg.count > 0 ? (
                    <circle
                      key={seg.key}
                      cx="75"
                      cy="75"
                      r={radius}
                      fill="none"
                      stroke={seg.color}
                      strokeWidth="20"
                      strokeDasharray={`${seg.dash} ${circumference - seg.dash}`}
                      strokeDashoffset={-seg.offset}
                      className="transition-all duration-500"
                    />
                  ) : null
                )}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold">{sectorTotal}</span>
              <span className="text-[11px] font-semibold text-uteh-muted">Đơn PoC</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {donutSegments.map((seg) => (
            <div key={seg.key} className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-2 font-semibold">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: seg.color }}
                />
                {seg.label}
              </span>
              <span className="font-bold">
                {seg.count} <span className="text-uteh-muted">({seg.pct}%)</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
