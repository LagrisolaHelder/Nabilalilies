import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { supabase } from '../lib/supabase';

// Replace or reorder these IDs whenever you want to feature different items
const BEST_SELLER_IDS = [
  '1005010683546392', // Floral Lily Orchid Pattern Magnetic Phone Case
  '1005013211796554', // Graceful White Lily Tassel Necklace
  '1005008702538947', // Chinese Style Lily Flower Hairpin
];

const ADDITIONAL_PRODUCT_IDS = [
  'b47443dc-3397-4d8d-9b2c-c21465e8d25a',
  'b077ea5c-9dd7-4c34-92c9-13f3e779098f',
  '601e37d2-b6d6-4ed3-bf60-8856643edec9',
];

const formatGbp = (pence) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format((Number(pence) || 0) / 100);

export function BestSelling({ onCheckout, onSelect }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyKey, setBusyKey] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadBestSellers() {
      setLoading(true);
      const [bestSellerResult, additionalResult] = await Promise.all([
        supabase
          .from('products')
          .select('id, aliexpress_product_id, slug, title, price_pence, stock, image_url')
          .in('aliexpress_product_id', BEST_SELLER_IDS)
          .gt('stock', 0),
        supabase
          .from('products')
          .select('id, aliexpress_product_id, slug, title, price_pence, stock, image_url')
          .in('id', ADDITIONAL_PRODUCT_IDS)
          .gt('stock', 0),
      ]);

      if (!active) return;

      const fetchError = bestSellerResult.error || additionalResult.error;
      if (fetchError) {
        setError(fetchError.message);
      } else {
        const bestSellers = (bestSellerResult.data || []).map((item) => ({
          item,
          order: BEST_SELLER_IDS.indexOf(String(item.aliexpress_product_id)),
        }));
        const additional = (additionalResult.data || []).map((item) => ({
          item,
          order: ADDITIONAL_PRODUCT_IDS.length + ADDITIONAL_PRODUCT_IDS.indexOf(String(item.id)),
        }));

        const ordered = [...bestSellers, ...additional]
          .sort((a, b) => a.order - b.order)
          .map(({ item }) => item);
        setItems(ordered);
      }
      setLoading(false);
    }

    loadBestSellers();
    return () => {
      active = false;
    };
  }, []);

  const handleSingleBuy = async (item) => {
    if (!onCheckout) return;
    setBusyKey(item.id);
    try {
      await onCheckout(item);
    } finally {
      setBusyKey(null);
    }
  };

  if (loading) return <p className="p-6 text-text-muted">Loading best sellers...</p>;
  if (error) return <p className="p-6 text-red-600">Could not load best sellers: {error}</p>;
  if (items.length === 0) return null;

  return (
    <section id="best-selling" data-reveal className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">Best Selling</h2>
          <p className="mt-1 text-sm text-text-muted">Our most-loved lily pieces</p>
        </div>
        <a
          href="/shop"
          className="text-sm font-medium text-text underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          View all
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {items.map((item) => {
          const isBusy = busyKey === item.id;
          const imageUrl = typeof item.image_url === 'string'
            ? item.image_url
            : Array.isArray(item.image_url)
              ? item.image_url[0]
              : null;
          return (
            <article
              key={item.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelect?.(item)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelect?.(item);
                }
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-colors hover:border-text/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="aspect-square overflow-hidden bg-surface-2">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-300 motion-safe:group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.hidden = true;
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-text-muted">
                    No image
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-3">
                <h3 className="line-clamp-2 text-sm font-medium leading-snug text-text">
                  {item.title}
                </h3>
                <div className="flex items-center gap-0.5" aria-label="Rated 5 out of 5 stars">
                  {[...Array(5)].map((_, index) => (
                    <Star key={index} className="h-3 w-3 fill-current text-accent" aria-hidden="true" />
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                  <span className="text-sm font-semibold text-text">{formatGbp(item.price_pence)}</span>
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleSingleBuy(item);
                    }}
                    className="rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-fg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50"
                  >
                    {isBusy ? 'Adding...' : 'Buy Now'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
