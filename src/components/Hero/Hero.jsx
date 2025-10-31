import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

function Hero({ title, subtitle, image_url }) {
  const navigate = useNavigate();

  return (
    <div className="relative h-[60vh] flex items-center justify-center text-center text-white">
      {/* التأكد من وجود رابط الصورة قبل عرضه */}
      {image_url && <div className="absolute inset-0 bg-cover bg-center " style={{ backgroundImage: `url('${image_url}')` }}></div>}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      <div className="relative z-10 max-w-3xl p-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          {title || "Your Perfect Smile Awaits"}
        </h1>
        <p className="mt-4 text-lg md:text-xl text-white/90">
          {subtitle || "Discover our premium collection."}
        </p>
        <Button size="lg" className="mt-6" onClick={() => navigate('/shop')}>
          Shop Now
        </Button>
      </div>
    </div>
  );
}

export default Hero;