import React from 'react';
import { NavLink } from 'react-router-dom';
import { Smile, LayoutDashboard, Package, Users,Home, ReceiptText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { to: "/dashboard/stats", icon: LayoutDashboard, label: "Overview" },
  { to: "/dashboard/products", icon: Package, label: "Manage Products" },
  { to: "/dashboard/orders", icon: ReceiptText, label: "Manage Orders" },
  { to: "/dashboard/users", icon: Users, label: "Manage Users" },
  { to: "/dashboard/HomepageManager", icon:Home, label: "Homepage Manager" },
];

function DashboardSidebar() {
  return (
    // --- ✅ التعديل هنا: استخدام flex لجعل القائمة قابلة للتحريك ---
    <div className="flex h-full flex-col bg-muted/40">
      <div className="flex h-14 items-center border-b px-4">
        <NavLink to="/" className="flex items-center gap-2 font-semibold">
          <Smile className="h-6 w-6 text-primary" />
          <span>Smile</span>
        </NavLink>
      </div>
      {/* هذه المنطقة الآن قابلة للتحريك إذا كانت الروابط كثيرة */}
      <div className="flex-1 overflow-auto py-4">
        <nav className="grid items-start px-2 text-sm font-medium">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {({ isActive }) => (
                <Button variant={isActive ? 'secondary' : 'ghost'} className="w-full justify-start">
                  <link.icon className="mr-2 h-4 w-4" />
                  {link.label}
                </Button>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}

export default DashboardSidebar;