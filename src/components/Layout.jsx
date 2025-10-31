import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Header/Header';
import Footer from './Footer/Footer';
import ProtectedRoute from './Dashboard/Product/ProtectedRoute';
import RoleBasedHome from '../Page/Home/RoleBasedHome';
import Login from '../Page/auth/Login';
import Register from '../Page/auth/Register';
import Shop from '../Page/Shop/Shop';
import About from '../Page/About/About';
import Contact from '../Page/Contact/Contact';
import ProductPage from './Dashboard/Product/ProductPage';
import CartPage from '../Page/Shop/CartPage';
import CheckoutPage from '../Page/CheckoutPage/CheckoutPage';
import OrderSuccessPage from './Order/OrderSuccessPage';
import ProfilePage from './Users/ProfilePage';

// استدعاء الصفحات التي ستظهر داخل هذا الهيكل


function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<RoleBasedHome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:productId" element={<ProductPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-success" element={<OrderSuccessPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default Layout;