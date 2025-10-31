import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

// استدعاء المكونات الفرعية والمكونات من shadcn/ui
import ProductCard from '../../components/Dashboard/Product/ProductCard';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from "@/components/ui/slider";
import { Loader2 } from 'lucide-react';

function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [priceRange, setPriceRange] = useState([0, 5000]);

  const fetchCategories = async () => {
    try {
        const response = await axios.get('http://localhost/dental_api/get_categories.php');
        setCategories(response.data);
    } catch (err) {
        setError('Failed to load categories.');
    }
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
        const params = new URLSearchParams({
            sort: sort,
            min_price: priceRange[0],
            max_price: priceRange[1],
        });
        const category = searchParams.get('category');
        if (category) {
            params.append('category_id', category);
        }
        const response = await axios.get(`http://localhost/dental_api/filter_products.php?${params.toString()}`);
        setProducts(response.data);
    } catch (err) {
        setError('Failed to load products.');
    } finally {
        setLoading(false);
    }
  }, [sort, priceRange, searchParams]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSortChange = (value) => {
    setSort(value);
    setSearchParams(prev => { prev.set('sort', value); return prev; }, { replace: true });
  };

  const handleCategoryClick = (categoryId) => {
    setSearchParams(prev => {
        if (categoryId) { prev.set('category', categoryId); } 
        else { prev.delete('category'); }
        return prev;
    }, { replace: true });
  };

  if (error) return <p className="text-destructive text-center py-12">{error}</p>;

  return (
    // --- ✅ التعديل هنا: تم استبدال container بـ padding أفقي متجاوب ---
    <div className="px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        <aside className="lg:col-span-1">
          <div className="space-y-8 sticky top-24">
            <div>
              <h3 className="text-lg font-semibold mb-4">Categories</h3>
              <div className="space-y-2">
                <Button variant={!searchParams.get('category') ? 'secondary' : 'ghost'} className="w-full justify-start" onClick={() => handleCategoryClick(null)}>All Products</Button>
                {categories.map(cat => (
                  <Button key={cat.id} variant={searchParams.get('category') === cat.id.toString() ? 'secondary' : 'ghost'} className="w-full justify-start" onClick={() => handleCategoryClick(cat.id)}>
                    {cat.name}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Price Range</h3>
              <Slider defaultValue={[0, 5000]} max={5000} step={100} onValueCommit={setPriceRange} />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>EGP {priceRange[0]}</span>
                <span>EGP {priceRange[1]}</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Products</h2>
            <Select onValueChange={handleSortChange} defaultValue={sort}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price_asc">Price: Low to High</SelectItem>
                <SelectItem value="price_desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {loading ? (
            <div className="flex justify-center items-center h-96"><Loader2 className="h-10 w-10 animate-spin" /></div>
          ) : (
            // --- ✅ التعديل هنا: زيادة عدد الأعمدة لتصغير البطاقات ---
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-6">
              {products.length > 0 ? products.map((product) => (
                <ProductCard key={product.id} product={product} />
              )) : (
                <p className="sm:col-span-2 md:col-span-3 xl:col-span-4 text-center text-muted-foreground py-12">No products found matching your criteria.</p>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Shop;