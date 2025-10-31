import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../Context/createContext";

// استدعاء المكونات والأيقونات
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Searchbar from "../Searchbar";
import { ShoppingCart, Smile, Menu } from "lucide-react";

function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { itemCount } = useCart();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-primary font-semibold"
      : "text-muted-foreground transition-colors hover:text-primary";

  return (
    <header className="sticky top-0 z-50 w-full border-b flex justify-center bg-background/95 backdrop-blur">
      <div className="px-4 mx-auto w-full flex h-16 items-center justify-between  gap-6">
        
        {/* --- 1. الجزء الأيسر: اللوجو والروابط --- */}
        <div className="flex items-center justify-start gap-6">
          {/* زر القائمة للموبايل */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <NavLink to="/" className={navLinkClass}>Home</NavLink>
                <NavLink to="/shop" className={navLinkClass}>Shop</NavLink>
                <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
                <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
                {!user && <NavLink to="/login" className={navLinkClass}>Login</NavLink>}
              </nav>
            </SheetContent>
          </Sheet>
          
          {/* اللوجو */}
          <Link side="left" to="/" className="flex items-center px-1  gap-2">
            <Smile className="h-8 w-8 text-primary" />
            <span className="hidden sm:inline text-xl font-bold tracking-tight">Smile</span>
          </Link>

          {/* قائمة الروابط الرئيسية (للشاشات الكبيرة) */}
        </div>
          <nav side="center" className="hidden md:flex items-center justify-center gap-6 text-sm font-medium">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/shop" className={navLinkClass}>Shop</NavLink>
            <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>

        {/* --- 2. الجزء الأيمن: البحث وأدوات المستخدم --- */}
        <div side="right" className="flex items-center justify-end gap-4">
          {/* شريط البحث (بعرض محدد) */}
          <div className="hidden md:block w-full max-w-xs">
            <Searchbar />
          </div>
          
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src="" alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate("/profile")}>Profile</DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild className="hidden sm:flex">
              <Link to="/login">Login</Link>
            </Button>
          )}

          {/* أيقونة السلة */}
          <Button variant="ghost" size="icon" className="relative" onClick={() => navigate("/cart")}>
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                {itemCount}
              </span>
            )}
            <span className="sr-only">Shopping Cart</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;