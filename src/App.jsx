import './global.css';
import { ProductCatalog } from './components/ProductCatalog';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

export default function App() {
  const handleCheckout = (item) => {
    console.log('Selected for checkout:', item.id, item.title, item.price_pence);
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ProductCatalog onCheckout={handleCheckout} />
    </main>
  );
}
