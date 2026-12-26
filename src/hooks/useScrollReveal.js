import { useEffect } from 'react';

/**
 * Reveals every `[data-reveal]` element as it scrolls into view.
 * Also observes elements that mount later (e.g. sections rendered after an
 * async fetch) via a MutationObserver, so late-mounted sections don't get
 * stuck invisible at `opacity: 0`.
 */
export function useScrollReveal(dep) {
  useEffect(() => {
    const noIntersectionObserver = !('IntersectionObserver' in window);

    const observer = noIntersectionObserver
      ? null
      : new IntersectionObserver(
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

    const reveal = (el) => {
      if (observer) {
        observer.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    };

    document
      .querySelectorAll('[data-reveal]:not(.is-visible)')
      .forEach(reveal);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== Node.ELEMENT_NODE) return;
          if (node.matches('[data-reveal]')) reveal(node);
          node.querySelectorAll('[data-reveal]').forEach(reveal);
        });
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
    };
  }, [dep]);
}
