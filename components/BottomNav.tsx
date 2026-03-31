// components/header/BottomNav.tsx
"use client"
import Link from "next/link";
import { Heart, ShoppingCart, Store, Package, Phone, Home } from "lucide-react";

const items = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Heart, label: "Wishlist", href: "/wishlist" },
  { icon: ShoppingCart, label: "Cart", href: "/cart", isSpecial: true },
  { icon: Package, label: "Orders", href: "/orders" },
  { icon: Phone, label: "Contact", href: "/contact" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-shop_light_vanilla md:hidden mx-4 mb-4 rounded-full shadow-lg">
      <div className="relative">
        {/* دائرة السلة المميزة في المنتصف */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-6">
          <Link
            href="/cart"
            className="flex flex-col items-center group"
          >
            <div className="flex items-center justify-center w-18 h-13 bg-gradient-to-br from-shop_light_blue to-shop_light_orange rounded-full shadow-lg shadow-amber-300/40 border-4 border-white transition-all duration-200 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-amber-300/50">
              <ShoppingCart size={22} className="text-white" />
              {/* يمكنك إضافة عداد المنتجات هنا إذا أردت */}
            </div>
            <span className="mt-1.5 text-xs font-semibold text-gray-800 group-hover:text-amber-600 transition-colors">
              Cart
            </span>
          </Link>
        </div>
        
        {/* باقي الأيقونات */}
        <ul className="flex justify-between pt-3 pb-4 px-8">
          {items
            .filter(item => !item.isSpecial)
            .slice(0, 2)
            .map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex-1">
                <Link
                  href={href}
                  className="flex flex-col items-center group"
                >
                  <div className="relative p-1.5 rounded-full transition-all duration-200 group-hover:bg-gray-50">
                    <Icon 
                      size={20} 
                      className="text-gray-500 group-hover:text-amber-500 transition-colors"
                    />
                  </div>
                  <span className="mt-1 text-xs text-gray-600 group-hover:text-gray-800 transition-colors">
                    {label}
                  </span>
                </Link>
              </li>
            ))}
          
          <div className="flex-1" />
          
          {items
            .filter(item => !item.isSpecial)
            .slice(2)
            .map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex-1">
                <Link
                  href={href}
                  className="flex flex-col items-center group"
                >
                  <div className="relative p-1.5 rounded-full transition-all duration-200 group-hover:bg-gray-50">
                    <Icon 
                      size={20} 
                      className="text-gray-500 group-hover:text-amber-500 transition-colors"
                    />
                  </div>
                  <span className="mt-1 text-xs text-gray-600 group-hover:text-gray-800 transition-colors">
                    {label}
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </div>
      
      {/* مسافة آمنة للأجهزة ذات الشاشات المنحنية أو الـ Notch */}
      <div className="h-safe-bottom"></div>
      
      <style jsx>{`
        .h-safe-bottom {
          height: calc(0.25rem + env(safe-area-inset-bottom, 0rem));
        }
      `}</style>
    </nav>
  );
}