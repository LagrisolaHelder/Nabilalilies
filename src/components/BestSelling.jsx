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

export function BestSelling({ onCheckout }) {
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

  if (loading) return <p className="p-6">Loading best sellers...</p>;
  if (error) return <p className="p-6 text-red-500">Could not load best sellers: {error}</p>;
  if (items.length === 0) return null;

  return (
    <section
      id="best-selling"
      className="mx-auto min-h-[25vh] max-w-5xl bg-white px-4 py-8 text-black sm:px-6 sm:py-10"
      style={{ animation: 'bestSellingFadeIn 0.4s ease-out both' }}
    >
      <style>{`
        @keyframes bestSellingFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      #best-selling, #best-selling * {
        border-radius: 0 !important;
      }
      #best-selling .best-sellers-track {
        scrollbar-width: none;
      }
      #best-selling .best-sellers-track::-webkit-scrollbar {
        display: none;
      }
      `}</style>
      <div className="mb-4">
        <p className="text-[10px] font-medium uppercase tracking-widest opacity-60">
          Featured Trio
        </p>
        <h2 className="mt-1 text-lg font-semibold">Best Selling</h2>
      </div>

      <div
        className="best-sellers-track -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-4 pb-2 scroll-smooth sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
        dir="rtl"
      >
        {items.map((item) => {
          const isBusy = busyKey === item.id;
          return (
            <article
              key={item.id}
              dir="ltr"
              className="card card-compact w-[calc(50%-0.25rem)] min-w-[calc(50%-0.25rem)] shrink-0 snap-start cursor-pointer bg-gray-50 shadow-md sm:w-auto sm:min-w-0"
            >
              {item.image_url && (
                <figure>
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="aspect-square w-full object-contain"
                  />
                </figure>
              )}
              <div className="card-body gap-2">
                <h3 className="card-title line-clamp-2 text-xs font-medium">{item.title}</h3>
                <p className="text-sm font-semibold">{formatGbp(item.price_pence)}</p>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSingleBuy(item)}
                  className="btn btn-sm mt-auto w-full border-black bg-black text-white hover:bg-white hover:text-black disabled:opacity-50"
                >
                  {isBusy ? 'Redirecting...' : 'Buy Now'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
