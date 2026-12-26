import { useEffect } from 'react';

/**
 * Reveals every `[data-reveal]` element as it scrolls into view.
 * Re-runs when `dep` changes so re-mounted sections (e.g. returning
 * from the product detail view) are observed again.
 */
export function useScrollReveal(dep) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [dep]);
}
