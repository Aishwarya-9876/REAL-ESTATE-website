import { useEffect, useRef } from 'react';

export const useScrollReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = (target) => {
      target.classList.add('revealed');
      target.querySelectorAll('.scroll-reveal').forEach((child) => {
        child.classList.add('revealed');
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal(el);
          if (options.once !== false) observer.unobserve(el);
        }
      },
      { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px 0px -40px 0px' }
    );

    observer.observe(el);

    // Reveal immediately if already in viewport (fixes blank pages on route load)
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      reveal(el);
    }
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin, options.once]);

  return ref;
};
