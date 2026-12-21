import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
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

export function BestSelling({ onCheckout }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busyKey, setBusyKey] = useState(null);
  const trackRef = useRef(null);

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

  const scrollCards = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector('article');
    const distance = card
      ? card.getBoundingClientRect().width + 8
      : track.clientWidth * 0.75;

    track.scrollBy({ left: distance * direction, behavior: 'smooth' });
  };

  if (loading) return <p className="p-6">Loading best sellers...</p>;
  if (error) return <p className="p-6 text-red-500">Could not load best sellers: {error}</p>;
  if (items.length === 0) return null;

  return (
    <section
      id="best-selling"
      className="mx-auto flex h-[58dvh] min-h-[440px] w-full max-w-none flex-col overflow-hidden px-4 py-5 text-slate-950 sm:px-6 sm:py-6"
      style={{ backgroundColor: '#f6f4ef', animation: 'bestSellingFadeIn 0.4s ease-out both' }}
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
      <div className="mb-5 flex items-end justify-between gap-4 border-b border-slate-950/10 pb-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-500">
            Curated favourites
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Best Selling</h2>
        </div>
        <div className="flex shrink-0 gap-2" aria-label="Slider controls">
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            className="flex h-10 w-10 items-center justify-center border border-slate-950/15 bg-white text-slate-950 transition-all hover:border-slate-950 hover:bg-slate-950 hover:text-white active:scale-95"
            aria-label="Previous products"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollCards(1)}
            className="flex h-10 w-10 items-center justify-center border border-slate-950/15 bg-white text-slate-950 transition-all hover:border-slate-950 hover:bg-slate-950 hover:text-white active:scale-95"
            aria-label="Next products"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="best-sellers-track -mx-4 flex min-h-0 flex-1 snap-x snap-mandatory flex-nowrap gap-2 overflow-x-auto overscroll-x-contain px-4 pb-2 scroll-smooth sm:mx-0 sm:gap-4 sm:px-0"
        dir="ltr"
      >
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
              dir="ltr"
              className="card card-compact h-full w-[72%] min-w-[72%] shrink-0 snap-start overflow-hidden border border-slate-950/15 bg-white text-slate-950 shadow-sm sm:w-[30%] sm:min-w-[30%] lg:w-[22%] lg:min-w-[22%]"
            >
              <figure className="h-[62%] min-h-0 w-full shrink-0 overflow-hidden bg-slate-100 px-3 pt-3">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full rounded-xl object-contain"
                    onError={(event) => {
                      event.currentTarget.hidden = true;
                    }}
                  />
                ) : (
                  <ImageOff className="h-8 w-8 text-base-content/30" aria-hidden="true" />
                )}
              </figure>
              <div className="card-body items-center text-center flex min-h-0 flex-1 flex-col gap-1 px-3 py-2">
                <h3
                  className="card-title line-clamp-2 min-h-[2.4em] w-full text-xs font-medium leading-tight"
                >
                  {item.title}
                </h3>
                <p className="text-sm font-semibold">{formatGbp(item.price_pence)}</p>

                <div className="card-actions mt-auto w-full">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleSingleBuy(item)}
                    className="btn btn-neutral btn-sm h-8 min-h-8 w-full"
                  >
                    {isBusy ? 'Redirecting...' : 'Buy Now'}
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
