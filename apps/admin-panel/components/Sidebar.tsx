"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Crown,
  LayoutDashboard,
  Package,
  Tag,
  TrendingUp,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Plus,
  List,
} from "lucide-react";
import { logoutAdmin } from "@/lib/auth";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Products",
    icon: Package,
    children: [
      { label: "All Products", href: "/products", icon: List },
      { label: "Add Product", href: "/products/add", icon: Plus },
    ],
  },
  {
    label: "Offers",
    icon: Tag,
    children: [
      { label: "All Offers", href: "/offers", icon: List },
      { label: "Add Offer", href: "/offers/add", icon: Plus },
    ],
  },
  {
    label: "Gold Rate",
    href: "/gold-rate",
    icon: TrendingUp,
  },
];

function NavItem({
  item,
  collapsed,
}: {
  item: (typeof navItems)[0];
  collapsed: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(() => {
    if (item.children) {
      return item.children.some((c) => pathname.startsWith(c.href));
    }
    return false;
  });

  const isActive = item.href
    ? pathname === item.href
    : item.children?.some((c) => pathname.startsWith(c.href));

  if (item.href) {
    return (
      <Link
        href={item.href}
        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
          isActive
            ? "bg-gold/15 text-gold border border-gold/20"
            : "text-white/60 hover:text-white hover:bg-white/5"
        }`}
      >
        <item.icon
          className={`w-5 h-5 shrink-0 ${isActive ? "text-gold" : "group-hover:text-white"}`}
        />
        {!collapsed && (
          <span className="text-sm font-medium">{item.label}</span>
        )}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
          isActive
            ? "text-gold"
            : "text-white/60 hover:text-white hover:bg-white/5"
        }`}
      >
        <item.icon
          className={`w-5 h-5 shrink-0 ${isActive ? "text-gold" : "group-hover:text-white"}`}
        />
        {!collapsed && (
          <>
            <span className="text-sm font-medium flex-1 text-left">
              {item.label}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </>
        )}
      </button>
      <AnimatePresence>
        {open && !collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="ml-8 mt-1 space-y-1 border-l border-white/10 pl-3">
              {item.children?.map((child) => {
                const childActive = pathname === child.href;
                return (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      childActive
                        ? "text-gold bg-gold/10"
                        : "text-white/50 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <child.icon className="w-3.5 h-3.5 shrink-0" />
                    {child.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Sidebar() {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logoutAdmin();
    router.push("/login");
  };

  const sidebarContent = (
    <div className="h-full flex flex-col">
      {/* Logo */}
      <div
        className={`flex items-center gap-3 px-4 py-5 border-b border-white/10 ${collapsed ? "justify-center" : ""}`}
      >
        <div className="w-9 h-9 bg-gold/15 border border-gold/30 rounded-xl flex items-center justify-center shrink-0">
          <Crown className="w-5 h-5 text-gold" />
        </div>
        {!collapsed && (
          <div>
            <h1 className="font-serif font-bold text-white text-base leading-tight">
              MJ Jewellers
            </h1>
            <p className="text-gold text-xs">Admin Panel</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavItem key={item.label} item={item} collapsed={collapsed} />
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/10">
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 pb-3">
            <div className="w-8 h-8 bg-gold/20 rounded-full flex items-center justify-center">
              <Crown className="w-4 h-4 text-gold" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">
                Administrator
              </p>
              <p className="text-white/40 text-xs truncate">9876543210</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 ${collapsed ? "justify-center" : ""}`}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span className="text-sm">Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="hidden lg:flex flex-col h-screen bg-jet-light border-r border-white/10 sticky top-0 shrink-0 overflow-hidden"
      >
        {sidebarContent}

        {/* Collapse Button */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="absolute right-3 top-5 w-6 h-6 bg-jet border border-white/10 rounded-md flex items-center justify-center text-white/30 hover:text-white hover:border-gold/30 transition-all duration-200"
        >
          {collapsed ? (
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          ) : (
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          )}
        </button>
      </motion.aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-jet-light border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Crown className="w-5 h-5 text-gold" />
          <span className="font-serif font-bold text-white">MJ Jewellers</span>
        </div>
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="text-white/60 hover:text-white p-1"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="lg:hidden fixed top-0 left-0 bottom-0 w-60 z-50 bg-jet-light border-r border-white/10"
              onClick={() => setMobileOpen(false)}
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
