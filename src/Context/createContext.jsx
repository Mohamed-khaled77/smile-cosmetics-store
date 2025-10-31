import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'sonner'; // 1. استبدال Swal بـ Sonner

const CartContext = createContext();

export function CartProvider({ children }) {
  // 2. عند التحميل، حاول جلب السلة من الذاكرة المحلية
  const [cartItems, setCartItems] = useState(() => {
    try {
      const localData = localStorage.getItem('cart');
      return localData ? JSON.parse(localData) : [];
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
      return [];
    }
  });

  // 3. هذا الكود يعمل تلقائيًا كلما تغيرت السلة، ويقوم بحفظها
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // --- دالة إضافة منتج للسلة (تم تحديثها) ---
  const addToCart = (product, quantityToAdd = 1) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      // إذا كان المنتج موجودًا، قم بزيادة كميته
      updateQuantity(product.id, existingItem.quantity + quantityToAdd);
    } else {
      // إذا كان منتجًا جديدًا، أضفه للسلة بالكمية المحددة
      setCartItems([...cartItems, { ...product, quantity: quantityToAdd }]);
    }
    
    // 4. استخدام تنبيه Sonner الجديد
    toast.success(`${product.name} (x${quantityToAdd}) has been added to your cart!`);
  };

  // --- دالة تحديث الكمية (تبقى كما هي) ---
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId ? { ...item, quantity: quantity } : item
      ));
    }
  };

  // --- دالة حذف منتج من السلة (تبقى كما هي) ---
  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  // --- دالة تفريغ السلة (تبقى كما هي) ---
  const clearCart = () => {
    setCartItems([]);
  };

  // --- حسابات السلة (تبقى كما هي) ---
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  // كل ما نوفره للتطبيق
  const value = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    itemCount,
    cartTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}