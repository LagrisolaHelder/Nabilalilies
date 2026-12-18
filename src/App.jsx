import './global.css';
import { ProductCatalog } from './components/ProductCatalog';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import { BestSelling } from './components/BestSelling';


export default function App() {
  const handleCheckout = (item) => {
    console.log('Selected for checkout:', item.id, item.title, item.price_pence);
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BestSelling />
      <ProductCatalog onCheckout={handleCheckout} />
      <Footer />
    </main>
  );
}
