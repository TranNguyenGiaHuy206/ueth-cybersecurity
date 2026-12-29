export default function ImageWatermark({ position = 'top-left', size = 'card' }) {
  const isBanner = size === 'banner';

  const posClass =
    position === 'bottom-right'
      ? isBanner
        ? 'bottom-4 right-5'
        : 'bottom-[4%] right-[2.8125%]'
      : position === 'top-right'
        ? isBanner
          ? 'top-4 right-5'
          : 'top-[4%] right-[2.8125%]'
        : isBanner
          ? 'top-4 left-5'
          : 'top-[4%] left-[2.8125%]';

  const sizeClass = isBanner ? 'w-[96px]' : 'w-[12.5%] min-w-[46px]';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 block leading-none ${posClass} ${sizeClass}`}
    >
      <svg
        viewBox="0 0 80 26"
        fill="none"
        className="block h-auto w-full drop-shadow-[0_1.5px_4px_rgba(0,0,0,0.8)]"
        opacity="0.95"
      >
        <g transform="translate(0, 1) scale(0.24)">
          <polygon
            points="11.03,67.02 11.03,27.50 50.00,5.00 84.22,24.76 70.42,32.73 50.00,20.93 24.83,35.47 24.83,59.05"
            fill="#E31E24"
          />
          <polygon
            points="88.97,32.98 88.97,72.50 50.00,95.00 15.78,75.24 29.58,67.27 50.00,79.07 75.17,64.53 75.17,40.95"
            fill="#FFFFFF"
          />
          <polygon
            points="50.00,31.90 65.67,40.95 65.67,59.05 50.00,68.10 34.33,59.05 34.33,40.95"
            fill="#E31E24"
          />
        </g>
        <text
          x="28"
          y="18"
          fill="#FFFFFF"
          fontFamily="'Be Vietnam Pro', system-ui, sans-serif"
          fontSize="13.5"
          fontWeight="800"
          letterSpacing="0.06em"
        >
          UTEH
        </text>
      </svg>
    </span>
  );
}
