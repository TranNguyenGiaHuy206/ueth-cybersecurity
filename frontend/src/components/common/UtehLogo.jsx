export default function UtehLogo({ dark = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="40" height="40" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 4 L90 27 L90 73 L50 96 L10 73 L10 27 Z" fill="#D71920" />
        <path
          d="M34 32 V55 a16 16 0 0 0 32 0 V32"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="50" cy="32" r="6" fill="#0B0B0D" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`text-2xl font-extrabold tracking-[-0.02em] ${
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
