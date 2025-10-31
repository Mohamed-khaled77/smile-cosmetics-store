import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardSidebar from './DashboardSidebar';
import DashboardHeader from './DashboardHeader';
import DashboardStats from './DashboardStats';
import ManageProducts from './Product/ManageProducts';
import AddProductForm from './Product/AddProductForm';
import EditProduct from './Product/EditProduct';
import ManageOrders from '../Order/ManageOrders';
import ManageUsers from '../Users/ManageUsers';
import ProfilePage from '../Users/ProfilePage';
import ManageHomepage from '../../Page/Home/ManageHomepage';


function Dashboard() {
  return (
    // استخدام flexbox لضمان ملء الشاشة
    <div className="flex h-screen bg-muted/40">
      
      {/* --- العمود الأول: الشريط الجانبي الثابت --- */}
      <aside className="hidden w-[280px] flex-col border-r bg-background sm:flex">
        <DashboardSidebar />
      </aside>

      {/* --- العمود الثاني: المحتوى الرئيسي --- */}
      <div className="flex flex-1 flex-col">
        {/* الهيدر الخاص بالداش بورد */}
        <DashboardHeader />

        {/* --- المنطقة القابلة للتحريك (Scroll) --- */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Routes>
            <Route index element={<Navigate to="stats" replace />} />
            <Route path="stats" element={<DashboardStats />} />
            <Route path="products" element={<ManageProducts />} />
            <Route path="products/add" element={<AddProductForm />} />
            <Route path="products/edit/:productId" element={<EditProduct />} />
            <Route path="orders" element={<ManageOrders />} />
            <Route path="users" element={<ManageUsers />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="HomepageManager" element={<ManageHomepage />} />
            
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;