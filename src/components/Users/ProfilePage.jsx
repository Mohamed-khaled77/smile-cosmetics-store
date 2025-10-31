import React from 'react';

// 1. استدعاء مكونات shadcn/ui
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// 2. استدعاء المكونات الفرعية التي قمنا ببنائها
import OrderHistory from '../Order/OrderHistory';
import ProfileInfo from './ProfileInfo';

function ProfilePage() {
  // --- الجزء المرئي (تم إعادة بنائه بالكامل) ---
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold tracking-tight mb-8">My Profile</h1>
      
      <Tabs defaultValue="account" className="w-full">
        {/* --- أزرار التنقل بين الأقسام --- */}
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="account">My Information</TabsTrigger>
          <TabsTrigger value="orders">Order History</TabsTrigger>
        </TabsList>

        {/* --- محتوى قسم "معلوماتي" --- */}
        <TabsContent value="account">
          <ProfileInfo />
        </TabsContent>
        
        {/* --- محتوى قسم "سجل الطلبات" --- */}
        <TabsContent value="orders">
          <OrderHistory />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default ProfilePage;