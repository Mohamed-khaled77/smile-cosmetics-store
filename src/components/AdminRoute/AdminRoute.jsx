import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
  // 1. احصل على بيانات المستخدم من التخزين المحلي
  const userString = localStorage.getItem('user');
  
  let isAdmin = false;

  // 2. تحقق بعناية
  if (userString) {
    try {
      const user = JSON.parse(userString);
      // الشرط الحاسم: هل المستخدم موجود وهل دوره هو "admin" بالضبط؟
      if (user && user.role === 'admin') {
        isAdmin = true;
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      isAdmin = false;
    }
  }

  // 3. اتخذ القرار
  // إذا كان أدمن، اسمح له بالمرور. وإلا، أعد توجيهه لصفحة الدخول.
  return isAdmin ? <Outlet /> : <Navigate to="/login" />;
};

export default AdminRoute;