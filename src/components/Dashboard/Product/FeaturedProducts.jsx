import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import { Loader2 } from 'lucide-react';

// 1. المكون الآن يستقبل العنوان (title) والعنوان الفرعي (subtitle)
function FeaturedProducts({ title, subtitle }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost/dental_api/get_products.php')
      .then(response => {
        setProducts(response.data.slice(0, 4));
      })
      .catch(err => setError('Could not load featured products.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="container py-12 md:py-20">
      <div className="text-center mb-10">
        {/* 2. استخدام البيانات المستلمة في العناوين */}
        <h2 className="text-3xl font-bold tracking-tight">{title || "Featured Products"}</h2>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          {subtitle || "Check out our most popular items."}
        </p>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-48"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
      ) : error ? (
        <p className="text-center text-destructive">{error}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default FeaturedProducts;