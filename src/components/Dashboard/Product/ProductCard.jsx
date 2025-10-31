import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../../Context/createContext'; // 1. استدعاء السلة

// استدعاء مكونات shadcn/ui والأيقونات
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart(); // 2. الحصول على دالة الإضافة
  const navigate = useNavigate();

  // دالة لإضافة المنتج للسلة ومنع الانتقال لصفحة التفاصيل
  const handleQuickAddToCart = (e) => {
    e.preventDefault(); // منع سلوك الرابط الافتراضي
    e.stopPropagation(); // منع الحدث من الوصول للعنصر الأب
    addToCart(product);
  };

  return (
    // 3. تم تحويل العنصر الخارجي إلى div ليكون هو الـ group
    <div className="group relative">
      <Card 
        className="h-full overflow-hidden transition-all duration-300 group-hover:shadow-xl"
        onClick={() => navigate(`/product/${product.id}`)}
        style={{ cursor: 'pointer' }}
      >
        <div className="overflow-hidden aspect-square">
          <img
            src={`http://localhost/dental_api/${product.image_url}`}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <CardHeader>
          <CardTitle className="text-lg leading-tight truncate">{product.name}</CardTitle>
        </CardHeader>
        <CardContent className="py-0 flex-grow">
          <p className="text-sm text-muted-foreground">{product.category_name || 'Uncategorized'}</p>
        </CardContent>
        <CardFooter>
          <p className="text-xl font-bold text-primary">EGP {product.price}</p>
        </CardFooter>
      </Card>
      
      {/* --- 4. الزر الجديد الذي يظهر عند الـ Hover --- */}
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Button size="icon" onClick={handleQuickAddToCart}>
          <ShoppingCart className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;