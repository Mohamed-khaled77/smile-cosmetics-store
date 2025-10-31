import React from 'react';
import ProductCard from './Dashboard/Product/ProductCard'; // تأكد من أن المسار صحيح
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

function ProductSlider({ title, products }) {
  return (
    <section className="w-full py-12 md:py-16">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-10">{title}</h2>
        
        {/* --- ✅ التعديل هنا --- */}
        <Carousel
          opts={{ align: "start", loop: true }}
          // 1. حددنا عرض أقصى للسلايدر
          // 2. قمنا بتوسيطه باستخدام mx-auto
          className="w-full max-w-6xl mx-auto" 
        >
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.id} className="basis-1/2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                <div className="p-1">
                  <ProductCard product={product} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}

export default ProductSlider;