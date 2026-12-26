import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import './global.css';
import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Promo from './components/Promo';
import { BestSelling } from './components/BestSelling';
import Category from './components/Category';
import Reviews from './components/Reviews';
import SignUp from './components/SignUp';
import Footer from './components/Footer';

const formatGbp = (pence) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format((Number(pence) || 0) / 100);

function ProductDetail({ product, onBack, onCheckout }) {
  const imageUrl = typeof product.image_url === 'string'
    ? product.image_url
    : Array.isArray(product.image_url)
      ? product.image_url[0]
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back
      </button>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.title}
              className="aspect-square w-full object-cover object-center"
            />
          ) : (
            <div className="flex aspect-square w-full items-center justify-center text-sm text-text-muted">
              No image
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-semibold tracking-tight text-text md:text-4xl">
            {product.title}
          </h1>
          <p className="mt-3 text-2xl font-semibold text-text">{formatGbp(product.price_pence)}</p>

          <p className="mt-5 leading-relaxed text-text-muted">
            {product.description ||
              'A hand-picked lily piece from our collection, crafted for the moments that matter.'}
          </p>

          {typeof product.stock === 'number' && (
            <p className="mt-3 text-sm text-text-muted">
              {product.stock > 0 ? 'In stock' : 'Currently out of stock'}
            </p>
          )}

          <div className="mt-8">
            <button
              type="button"
              onClick={() => onCheckout?.(product)}
              className="inline-flex h-12 items-center rounded-lg bg-accent px-7 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  useScrollReveal(selectedProduct);

  const handleCheckout = (item) => {
    console.log('Selected for checkout:', item.id, item.title, item.price_pence);
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const closeProduct = () => {
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  return (
    <main className="min-h-screen bg-bg text-text">
      <Navbar />
      {selectedProduct ? (
        <ProductDetail
          product={selectedProduct}
          onBack={closeProduct}
          onCheckout={handleCheckout}
        />
      ) : (
        <>
          <Hero />
          <Promo />
          <BestSelling onCheckout={handleCheckout} onSelect={openProduct} />
          <Category />
          <Reviews />
          <SignUp />
        </>
      )}
      <Footer />
    </main>
  );
}
