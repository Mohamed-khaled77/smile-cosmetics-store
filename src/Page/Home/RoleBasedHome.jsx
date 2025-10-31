import React from 'react';
import { Navigate } from 'react-router-dom';
import Home from './Home'; // تأكد من أن المسار صحيح لصفحتك الرئيسية

function RoleBasedHome() {
  // 1. احصل على بيانات المستخدم من التخزين المحلي
  const userString = localStorage.getItem('user');
  let user = null;

  if (userString) {
    try {
      user = JSON.parse(userString);
    } catch (error) {
      console.error("Error parsing user from localStorage", error);
    }
  }

  // 2. اتخذ القرار
  // إذا كان المستخدم موجودًا ودوره هو "admin"، قم بإعادة توجيهه
  if (user && user.role === 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  // 3. في جميع الحالات الأخرى، اعرض الصفحة الرئيسية العادية
  return <Home />;
}

export default RoleBasedHome;
