import { Link } from "react-router-dom";

// 1. استدعاء الأيقونات من lucide-react
import { Facebook, Instagram, Smile } from "lucide-react";

function Footer() {
  return (
    // استخدام وسم footer مع تنسيقات Tailwind
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto py-12 px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* --- العمود الأول: اللوجو والوصف --- */}
          <div className="flex flex-col items-center md:items-start">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Smile className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Smile</span>
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Your partner for a brighter, more confident smile.
            </p>
          </div>

          {/* --- العمود الثاني: الروابط السريعة --- */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link
                to="/shop"
                className="text-muted-foreground hover:text-primary transition-colors">
                Shop
              </Link>
              <Link
                to="/about"
                className="text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link
                to="/contact"
                className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* --- العمود الثالث: تابعنا --- */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex justify-center md:justify-start gap-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* --- حقوق النشر --- */}
        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Smile Cosmetics. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
