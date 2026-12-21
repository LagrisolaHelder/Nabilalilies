import './global.css';
import { ProductCatalog } from './components/ProductCatalog';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import { BestSelling } from './components/BestSelling';
import Promo from './components/Promo';
import Category from './components/Category';
import Reviews from './components/Reviews';
import ShopNow from './components/ShopNow';


export default function App() {
  const handleCheckout = (item) => {
    console.log('Selected for checkout:', item.id, item.title, item.price_pence);
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Promo />
      <BestSelling />
      <Category />
      <ShopNow />
      <Reviews />
      <Footer />
    </main>
  );
}
