export default function UtehLogo({ dark = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="42" height="42" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        <polygon
          points="11.03,67.02 11.03,27.50 50.00,5.00 84.22,24.76 70.42,32.73 50.00,20.93 24.83,35.47 24.83,59.05"
          fill="#E31E24"
        />
        <polygon
          points="88.97,32.98 88.97,72.50 50.00,95.00 15.78,75.24 29.58,67.27 50.00,79.07 75.17,64.53 75.17,40.95"
          fill={dark ? '#FFFFFF' : '#0B0B0D'}
        />
        <polygon
          points="50.00,31.90 65.67,40.95 65.67,59.05 50.00,68.10 34.33,59.05 34.33,40.95"
          fill="#E31E24"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-2xl font-extrabold tracking-[0.03em] ${
            dark ? 'text-white' : 'text-uteh-dark'
          }`}
        >
          UTEH
        </span>
        <span
          className={`mt-[3px] text-[9px] font-semibold tracking-[0.14em] ${
            dark ? 'text-zinc-400' : 'text-uteh-muted'
          }`}
        >
          DIGITAL · SECURE
        </span>
      </span>
    </span>
  );
}
