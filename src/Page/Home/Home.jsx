import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

// استدعاء المكونات التي سنقوم بتجميعها
import Hero from '../../components/Hero/Hero';
import OfferBanner from '../../components/OfferBanner';
import ProductSlider from '../../components/ProductSlider';

function Home() {
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomepageData = async () => {
      try {
        // جلب البيانات لكلا السلايدرين في نفس الوقت
        const [newArrivalsRes, bestSellersRes] = await Promise.all([
          axios.get('http://localhost/dental_api/get_new_arrivals.php'),
          axios.get('http://localhost/dental_api/get_top_products.php', { withCredentials: true })
        ]);
        setNewArrivals(newArrivalsRes.data);
        setBestSellers(bestSellersRes.data.map(p => ({ ...p, name: p.name, price: '...'}))); // تعديل البيانات لتناسب ProductCard
      } catch (err) {
        console.error("Failed to load homepage data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomepageData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center min-h-[80vh]"><Loader2 className="h-10 w-10 animate-spin" /></div>;
  }

  return (
    <div>
      <Hero 
        title="Your Perfect Smile Awaits" 
        subtitle="Discover our premium collection of dental cosmetic products." 
        image_url="https://images.unsplash.com/photo-1588776435349-760651b8c83a?q=80&w=2070"
      />

      <OfferBanner />
      
      {/* السلايدر الأول: أحدث المنتجات */}
      {newArrivals.length > 0 && (
        <ProductSlider title="New Arrivals" products={newArrivals} />
      )}

      {/* السلايدر الثاني: أكثر المنتجات مبيعًا */}
      {bestSellers.length > 0 && (
        <ProductSlider title="Our Best Sellers" products={bestSellers} />
      )}
      
    </div>
  );
}

export default Home;