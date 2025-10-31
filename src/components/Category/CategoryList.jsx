import React from 'react';

// 1. استدعاء الأيقونات من lucide-react
import { Shapes, Tags } from 'lucide-react'; 
// 2. استدعاء دالة cn للمساعدة في دمج كلاسات Tailwind
import { cn } from '@/lib/utils';

function CategoryList({ categories, selectedCategory, onSelectCategory }) {
  return (
    // استخدام Tailwind CSS للتصميم الأفقي والمسافات
    <div className="flex justify-center flex-wrap gap-6 md:gap-8 mb-12">
      
      {/* --- زر "كل المنتجات" --- */}
      <button
        onClick={() => onSelectCategory(null)}
        className="flex flex-col items-center gap-2 text-center w-24 group"
      >
        <div
          className={cn(
            "flex h-20 w-20 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all group-hover:bg-primary/10",
            !selectedCategory && "bg-primary text-primary-foreground"
          )}
        >
          <Shapes className="h-9 w-9" />
        </div>
        <span className={cn(
          "text-sm font-medium text-muted-foreground group-hover:text-primary",
          !selectedCategory && "text-primary"
        )}>
          All Products
        </span>
      </button>

      {/* --- باقي الأقسام --- */}
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelectCategory(category.name)}
          className="flex flex-col items-center gap-2 text-center w-24 group"
        >
          <div
            className={cn(
              "flex h-20 w-20 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all group-hover:bg-primary/10",
              selectedCategory === category.name && "bg-primary text-primary-foreground"
            )}
          >
            {/* يمكنك لاحقًا وضع أيقونة مخصصة لكل قسم */}
            <Tags className="h-9 w-9" />
          </div>
          <span className={cn(
            "text-sm font-medium text-muted-foreground group-hover:text-primary",
            selectedCategory === category.name && "text-primary"
          )}>
            {category.name}
          </span>
        </button>
      ))}
    </div>
  );
}

export default CategoryList;