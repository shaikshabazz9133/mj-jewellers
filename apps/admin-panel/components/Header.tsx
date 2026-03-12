"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "Overview of your jewellery store",
  },
  "/products": {
    title: "Products",
    subtitle: "Manage your jewellery catalogue",
  },
  "/products/add": {
    title: "Add Product",
    subtitle: "Add a new product to your catalogue",
  },
  "/offers": {
    title: "Offers & Discounts",
    subtitle: "Manage festival offers and discounts",
  },
  "/offers/add": {
    title: "Create Offer",
    subtitle: "Create a new discount offer",
  },
};

export function Header() {
  const pathname = usePathname();

  const editMatch = pathname.match(/^\/products\/(.+)\/edit$/);
  const offerEditMatch = pathname.match(/^\/offers\/(.+)\/edit$/);

  let pageInfo = pageTitles[pathname] || {
    title: "Admin Panel",
    subtitle: "MJ Jewellers",
  };
  if (editMatch)
    pageInfo = { title: "Edit Product", subtitle: "Update product details" };
  if (offerEditMatch)
    pageInfo = { title: "Edit Offer", subtitle: "Update offer details" };

  return (
    <header className="bg-jet-light/80 backdrop-blur-sm border-b border-white/10 px-6 py-4 sticky top-0 z-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-serif font-semibold text-white">
            {pageInfo.title}
          </h1>
          <p className="text-white/40 text-sm">{pageInfo.subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search bar */}
          <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2 w-64">
            <Search className="w-4 h-4 text-white/30 shrink-0" />
            <input
              type="text"
              placeholder="Quick search..."
              className="bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none w-full"
            />
          </div>

          {/* Notifications */}
          <button className="relative w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/50 hover:text-white hover:border-gold/30 transition-all duration-200">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-gold rounded-full" />
          </button>

          {/* Avatar */}
          <div className="w-9 h-9 bg-gold/20 border border-gold/30 rounded-lg flex items-center justify-center">
            <span className="text-gold text-sm font-bold">A</span>
          </div>
        </div>
      </div>
    </header>
  );
}
