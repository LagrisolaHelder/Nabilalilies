import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
 

// Replace or reorder these IDs whenever you want to feature different items
const BEST_SELLER_IDS = [
  '1005010683546392', // Floral Lily Orchid Pattern Magnetic Phone Case
  '1005013211796554', // Graceful White Lily Tassel Necklace
  '1005008702538947', // Chinese Style Lily Flower Hairpin
];

const formatGbp = (pence) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format((Number(pence) || 0) / 100);

export function BestSelling({ onCheckout, onCheckoutBundle }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyKey, setBusyKey] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadBestSellers() {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('products')
        .select('id, aliexpress_product_id, slug, title, price_pence, stock, image_url')
        .in('aliexpress_product_id', BEST_SELLER_IDS)
        .gt('stock', 0);

      if (!active) return;

      if (fetchError) {
        setError(fetchError.message);
      } else {
        // Keep them in the exact order listed in BEST_SELLER_IDS
        const ordered = BEST_SELLER_IDS.map((aliId) =>
          (data || []).find((p) => String(p.aliexpress_product_id) === aliId)
        ).filter(Boolean);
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

  const handleBundleBuy = async () => {
    if (!onCheckoutBundle || items.length < 3) return;
    setBusyKey('bundle');
    try {
      await onCheckoutBundle(items.map((item) => item.id));
    } finally {
      setBusyKey(null);
    }
  };

  if (loading) return <p className="p-6">Loading best sellers...</p>;
  if (error) return <p className="p-6 text-red-500">Could not load best sellers: {error}</p>;
  if (items.length === 0) return null;

  const combinedPence = items.reduce((sum, item) => sum + (Number(item.price_pence) || 0), 0);
  const allThreeAvailable = items.length === 3;

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest opacity-60">
            Featured Trio
          </p>
          <h2 className="mt-1 text-2xl font-semibold">Best Selling</h2>
        </div>

        {allThreeAvailable && (
          <button
            type="button"
            disabled={busyKey === 'bundle'}
            onClick={handleBundleBuy}
            className="rounded bg-black px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
          >
            {busyKey === 'bundle'
              ? 'Redirecting...'
              : `Buy All 3 Together (${formatGbp(combinedPence)})`}
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {items.map((item) => {
          const isBusy = busyKey === item.id;
          return (
            <article key={item.id} className="flex cursor-pointer flex-col rounded-lg p-3 shadow-md">
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="aspect-square w-full rounded object-contain"
                />
              )}
              <h3 className="mt-2 line-clamp-2 text-sm font-medium">{item.title}</h3>
              <p className="mt-1 font-semibold">{formatGbp(item.price_pence)}</p>

              <button
                type="button"
                disabled={isBusy}
                onClick={() => handleSingleBuy(item)}
                className="mt-auto w-full cursor-pointer rounded border border-black px-4 py-2 text-sm font-medium hover:bg-black hover:text-white disabled:opacity-50"
              >
                {isBusy ? 'Redirecting...' : 'Buy Now'}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
