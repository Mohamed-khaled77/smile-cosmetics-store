import React from 'react';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { PanelLeft } from "lucide-react";
import DashboardSidebar from './DashboardSidebar'; // استدعاء الشريط الجانبي
import UserMenu from '../Users/UserMenu';

function DashboardHeader() {
  return (
    // --- ✅ التعديل هنا: إضافة sticky top-0 z-10 ---
    <header className="sticky top-0 z-10 flex h-14 mb-1 py-2 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      {/* --- زر القائمة للموبايل فقط --- */}
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs p-0">
          <DashboardSidebar />
        </SheetContent>
      </Sheet>

      <div className="flex-1"></div>

      <UserMenu isInDashboard={true} />
    </header>
  );
}

export default DashboardHeader;