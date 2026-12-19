import { useEffect, useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { supabase } from '../lib/supabase';
 

const formatGbp = (pence) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format((Number(pence) || 0) / 100);

export function ProductCatalog({ onCheckout }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from('products')
        .select('id, aliexpress_product_id, slug, title, price_pence, stock, image_url')
        .gt('stock', 0)
        .order('created_at', { ascending: true });

      if (!active) return;
      if (fetchError) {
        setError(fetchError.message);
      } else {
        setProducts(data || []);
      }
      setLoading(false);
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p className="p-6 bg-white text-gray-900">Loading NabilaLilie&apos;s catalog...</p>;
  if (error) return <p className="p-6 bg-white text-red-600">Could not load products: {error}</p>;
  if (products.length === 0) return <p className="p-6 bg-white text-gray-900">No active in-stock products found.</p>;

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 bg-white px-10 py-8 text-gray-900 sm:grid-cols-3 sm:px-12 lg:grid-cols-4 lg:px-16">
      {products.map((item) => (
        <article key={item.id} className="card bg-white px-6 py-3 text-gray-900 shadow-sm">
          {item.image_url && (
            <figure>
              <img
                src={item.image_url}
                alt={item.title}
                className="aspect-square w-full rounded object-contain"
              />
            </figure>
          )}
          <div className="card-body p-0">
            <h2 className="card-title mt-1 line-clamp-1 text-sm">{item.title}</h2>
            <p className="mt-1 text-lg font-semibold text-gray-900">{formatGbp(item.price_pence)}</p>
            <div className="card-actions">
              <button
                type="button"
                onClick={() => onCheckout?.(item)}
                className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded bg-black px-2 py-2 text-sm text-white transition-colors duration-300 hover:bg-gray-100 hover:text-black"
              >
                <ShoppingCart size={16} aria-hidden="true" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
