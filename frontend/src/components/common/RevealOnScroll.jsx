import { useEffect, useRef, useState } from 'react';

const hiddenVariants = {
  up: 'translate-y-10 scale-[0.985] opacity-0',
  left: '-translate-x-8 opacity-0',
  right: 'translate-x-8 opacity-0',
  zoom: 'scale-95 opacity-0',
};

export default function RevealOnScroll({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass = hiddenVariants[direction] || hiddenVariants.up;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform-gpu transition-all duration-[850ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : hiddenClass
      } ${className}`}
    >
      {children}
    </div>
  );
}
