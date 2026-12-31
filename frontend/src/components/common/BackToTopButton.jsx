import { useEffect, useState } from 'react';

export default function BackToTopButton({ lang }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 350);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const label = lang === 'en' ? 'Back to top' : 'Lên đầu trang';

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      title={label}
      className="fixed bottom-4 right-4 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-uteh-red text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#b8141a] focus:outline-none focus:ring-2 focus:ring-uteh-red focus:ring-offset-2 sm:bottom-6 sm:right-6 sm:h-12 sm:w-12"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
