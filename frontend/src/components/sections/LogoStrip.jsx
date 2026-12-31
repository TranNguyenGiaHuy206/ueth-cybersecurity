function BrandLogo({ partner, displayName }) {
  if (partner.logo_url) {
    return (
      <img
        src={partner.logo_url}
        alt={displayName}
        loading="lazy"
        decoding="async"
        className="h-10 w-auto max-w-[155px] rounded object-contain opacity-75 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0"
      />
    );
  }

  const n = (partner.name || '').toLowerCase();

  // Công an Tỉnh Đồng Nai (or any police unit)
  if (n.includes('công an') || n.includes('police')) {
    return (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M16 2.5L5.5 6.8v8.4c0 6.8 4.4 12.6 10.5 14.3 6.1-1.7 10.5-7.5 10.5-14.3V6.8L16 2.5z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M16 9.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5L16 9.5z" />
        </svg>
        <span className="max-w-[140px] text-left text-[13px] font-extrabold leading-tight tracking-tight">
          {displayName}
        </span>
      </div>
    );
  }

  // Bệnh viện Đa khoa Trung ương (or any hospital)
  if (n.includes('bệnh viện') || n.includes('hospital')) {
    return (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" fill="currentColor" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16 10v12M10 16h12" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
        <span className="max-w-[140px] text-left text-[13px] font-extrabold leading-tight tracking-tight">
          {displayName}
        </span>
      </div>
    );
  }

  // Sở Y tế (or Dept of Health)
  if (n.includes('sở y tế') || n.includes('health')) {
    return (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" fill="currentColor" aria-hidden="true">
          <path
            d="M16 26.5s-9.5-5.8-9.5-13.2a5.7 5.7 0 0 1 9.5-4.2 5.7 5.7 0 0 1 9.5 4.2c0 7.4-9.5 13.2-9.5 13.2z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M11 16h2.8l1.6-3.2 1.8 5.6 1.4-2.4H21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="max-w-[140px] text-left text-[13px] font-extrabold leading-tight tracking-tight">
          {displayName}
        </span>
      </div>
    );
  }

  // Tổng Công ty Điện lực
  if (n.includes('điện lực') || n.includes('power')) {
    return (
      <div className="flex items-center gap-2.5">
        <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" fill="currentColor" aria-hidden="true">
          <circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M17.5 8L11 17.5h4.5L14.5 24 21 14.5h-4.5L17.5 8z" />
        </svg>
        <span className="max-w-[140px] text-left text-[13px] font-extrabold leading-tight tracking-tight">
          {displayName}
        </span>
      </div>
    );
  }

  // Viettel Cyber Security
  if (n.includes('viettel')) {
    return (
      <svg viewBox="12 4 140 28" className="h-7 w-auto" fill="currentColor" aria-label={displayName}>
        <path d="M24 6l10 5.8v12.4L24 30l-10-5.8V11.8L24 6z" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M24 12v12M19 15l5 3 5-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <text x="96" y="20" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="15" letterSpacing="0.06em">
          VIETTEL
        </text>
        <text x="96" y="30" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="600" fontSize="7.5" letterSpacing="0.18em" opacity="0.72">
          CYBER SECURITY
        </text>
      </svg>
    );
  }

  // VNPT IT
  if (n.includes('vnpt')) {
    return (
      <svg viewBox="16 5 114 26" className="h-7 w-auto" fill="currentColor" aria-label={displayName}>
        <circle cx="30" cy="18" r="11" fill="none" stroke="currentColor" strokeWidth="2.3" />
        <ellipse cx="30" cy="18" rx="5.2" ry="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M19 18h22" stroke="currentColor" strokeWidth="1.6" />
        <text x="88" y="24" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="19" letterSpacing="0.06em">
          VNPT
          <tspan fontWeight="500" fontSize="14"> IT</tspan>
        </text>
      </svg>
    );
  }

  // FPT Smart Cloud
  if (n.includes('fpt')) {
    return (
      <svg viewBox="14 6 126 26" className="h-7 w-auto" fill="currentColor" aria-label={displayName}>
        <path
          d="M19 25h17a5.5 5.5 0 0 0 .8-10.95A7.8 7.8 0 0 0 21.8 13a5.2 5.2 0 0 0-2.8 12z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <text x="94" y="20" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="16" letterSpacing="0.08em">
          FPT
        </text>
        <text x="94" y="30" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="600" fontSize="7.5" letterSpacing="0.16em" opacity="0.72">
          SMART CLOUD
        </text>
      </svg>
    );
  }

  // Palo Alto Networks
  if (n.includes('palo alto')) {
    return (
      <svg viewBox="16 5 124 27" className="h-7 w-auto" fill="currentColor" aria-label={displayName}>
        <path d="M18 22l7-7 4 4-7 7-4-4zM26 14l8-8 4 4-8 8-4-4zM32 22l7-7 4 4-7 7-4-4z" />
        <text x="96" y="21" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="15.5" letterSpacing="-0.01em">
          paloalto
        </text>
        <text x="96" y="30" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="600" fontSize="7" letterSpacing="0.2em" opacity="0.68">
          NETWORKS
        </text>
      </svg>
    );
  }

  // Popular security brands (if added via /admin)
  if (n.includes('netskope')) {
    return (
      <svg viewBox="17 6 122 24" className="h-6 w-auto" fill="currentColor" aria-label={displayName}>
        <circle cx="28" cy="18" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="28" cy="18" r="3.5" opacity="0.7" />
        <text x="90" y="24" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="18" letterSpacing="-0.02em">
          netskope
        </text>
      </svg>
    );
  }

  if (n.includes('cisco')) {
    return (
      <svg viewBox="0 0 130 42" className="h-8 w-auto" fill="currentColor" aria-label={displayName}>
        <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
          <path d="M24 14v6M34 11v12M44 7v18M54 12v10M64 14v6M74 12v10M84 7v18M94 11v12M104 14v6" />
        </g>
        <text x="64" y="38" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="14" letterSpacing="0.2em">
          CISCO
        </text>
      </svg>
    );
  }

  if (n.includes('bitdefender')) {
    return (
      <svg viewBox="0 0 160 44" className="h-9 w-auto" fill="currentColor" aria-label={displayName}>
        <path d="M18 22c14-1 32-8 46-14-3 4-5 7-7 10 8-2 16-5 24-7-10 4-20 8-31 11-11 3-22 4-32 4v-4z" opacity="0.88" />
        <text x="80" y="39" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-0.02em">
          Bitdefender
        </text>
      </svg>
    );
  }

  // Dynamic fallback monochrome emblem for any custom entry added in /admin
  const initials = (displayName || 'U')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 border-current text-[11px] font-black tracking-tight">
        {initials}
      </div>
      <span className="max-w-[145px] text-left text-[13px] font-extrabold leading-tight tracking-tight">
        {displayName}
      </span>
    </div>
  );
}

export default function LogoStrip({ partners, lang, t }) {
  if (!partners || partners.length === 0) return null;

  const isEn = lang === 'en';
  const heading = t?.logos?.heading || (isEn ? 'CUSTOMERS & PARTNERS' : 'KHÁCH HÀNG & ĐỐI TÁC');

  // Ensure each half-track comfortably exceeds wide desktop widths with identical spacing
  const minCount = Math.max(partners.length, 8);
  const baseTrack = [];
  while (baseTrack.length < minCount) {
    baseTrack.push(...partners);
  }

  const renderGroup = (prefix) => (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
      {baseTrack.map((partner, idx) => {
        const displayName =
          (isEn && t?.logos?.names?.[partner.name]) || partner.name;
        return (
          <div
            key={`${prefix}-${partner.id}-${idx}`}
            title={displayName}
            className="group flex h-12 shrink-0 items-center justify-center text-zinc-500 transition duration-200 hover:scale-105 hover:text-uteh-dark"
          >
            <BrandLogo partner={partner} displayName={displayName} />
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      id="doi-tac"
      aria-label={heading}
      className="scroll-mt-20 overflow-hidden border-b border-slate-200 bg-[#F6F8FB] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-6 sm:mb-8">
          <h2 className="m-0 text-xl font-extrabold uppercase tracking-[0.06em] text-slate-800 sm:text-2xl">
            {heading}
          </h2>
          <div
            className="mt-2.5 h-[3px] w-16 rounded-full"
            style={{ background: 'linear-gradient(90deg, #9E141A 0%, #38BDF8 100%)' }}
          />
        </div>
      </div>

      {/* Seamless 2-group marquee with tight edge fade so mobile icons are never clipped */}
      <div
        className="group/marquee relative mx-auto max-w-[1440px] overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%)',
        }}
      >
        <div
          className="animate-marquee flex w-max items-center group-hover/marquee:[animation-play-state:paused]"
          style={{ animationDuration: `${Math.max(22, baseTrack.length * 3)}s` }}
        >
          {renderGroup('a')}
          {renderGroup('b')}
        </div>
      </div>
    </section>
  );
}
