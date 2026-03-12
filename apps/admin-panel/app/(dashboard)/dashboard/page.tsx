"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Package,
  Star,
  TrendingUp,
  ShoppingBag,
  Plus,
  Search,
  ArrowRight,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { DashboardCard } from "@/components/DashboardCard";

const WEEKLY_SALES = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 45 },
  { day: "Wed", value: 80 },
  { day: "Thu", value: 55 },
  { day: "Fri", value: 90 },
  { day: "Sat", value: 75 },
  { day: "Sun", value: 60 },
];

const maxSale = Math.max(...WEEKLY_SALES.map((s) => s.value));

export default function DashboardPage() {
  const { products, offers, isLoaded } = useStore();
  const [search, setSearch] = useState("");

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const availableProducts = products.filter(
    (p) => p.availability === "Available",
  ).length;
  const activeOffers = offers.filter((o) => o.active).length;

  const filteredProducts = products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase()),
    )
    .slice(0, 5);

  const recentProducts = [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardCard
          title="Total Products"
          value={products.length}
          subtitle={`${availableProducts} available`}
          icon={Package}
          trend={{ value: 12, label: "vs last month" }}
          color="gold"
          index={0}
        />
        <DashboardCard
          title="Total Stock"
          value={totalStock}
          subtitle="Units in inventory"
          icon={ShoppingBag}
          trend={{ value: 5, label: "vs last week" }}
          color="blue"
          index={1}
        />
        <DashboardCard
          title="Active Offers"
          value={activeOffers}
          subtitle={`of ${offers.length} total`}
          icon={Star}
          color="purple"
          index={2}
        />
        <DashboardCard
          title="Weekly Sales"
          value="₹2.4L"
          subtitle="Estimated revenue"
          icon={TrendingUp}
          trend={{ value: 18, label: "vs last week" }}
          color="green"
          index={3}
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Product Search & Recent */}
        <div className="xl:col-span-2 space-y-5">
          {/* Search */}
          <div className="admin-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Product Search</h2>
              <Link
                href="/products/add"
                className="btn-gold text-sm py-2 px-4 flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Product
              </Link>
            </div>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Search by name or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="admin-input pl-10"
              />
            </div>
            <div className="space-y-2">
              {filteredProducts.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-4">
                  No products found
                </p>
              ) : (
                filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/[0.07] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/10 shrink-0">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Package className="w-4 h-4 text-white/30" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">
                        {product.name}
                      </p>
                      <p className="text-white/40 text-xs">
                        {product.category} • {product.goldWeight}g
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-gold text-sm font-semibold">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>
                      <span
                        className={`text-xs font-medium ${product.availability === "Available" ? "text-green-400" : "text-red-400"}`}
                      >
                        {product.availability}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
            {products.length > 5 && (
              <Link
                href="/products"
                className="flex items-center justify-center gap-2 mt-4 text-gold/70 hover:text-gold text-sm transition-colors"
              >
                View all products <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          {/* Recently Added */}
          <div className="admin-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Recently Added</h2>
              <Link
                href="/products"
                className="text-gold/70 hover:text-gold text-xs transition-colors"
              >
                View all →
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Weight</th>
                    <th>Price</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProducts.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/10 shrink-0">
                            {product.image && (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <span className="font-medium text-white truncate max-w-[120px]">
                            {product.name}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="bg-gold/10 text-gold text-xs px-2 py-1 rounded-full">
                          {product.category}
                        </span>
                      </td>
                      <td className="text-white/60">{product.goldWeight}g</td>
                      <td className="text-gold font-medium">
                        ₹{product.price.toLocaleString("en-IN")}
                      </td>
                      <td>
                        <span
                          className={`flex items-center gap-1.5 text-xs font-medium ${product.availability === "Available" ? "text-green-400" : "text-red-400"}`}
                        >
                          {product.availability === "Available" ? (
                            <CheckCircle className="w-3.5 h-3.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" />
                          )}
                          {product.availability}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">
          {/* Weekly Sales Chart */}
          <div className="admin-card">
            <h2 className="text-white font-semibold mb-4">Weekly Sales</h2>
            <div className="flex items-end gap-2 h-32">
              {WEEKLY_SALES.map((sale, i) => (
                <motion.div
                  key={sale.day}
                  initial={{ height: 0 }}
                  animate={{ height: `${(sale.value / maxSale) * 100}%` }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  className="flex-1 flex flex-col items-center justify-end gap-1"
                >
                  <div
                    className="w-full rounded-t-md bg-gold/60 hover:bg-gold transition-colors cursor-default relative group"
                    style={{ height: `${(sale.value / maxSale) * 100}%` }}
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-jet border border-gold/30 text-gold text-xs px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {sale.value}%
                    </div>
                  </div>
                  <span className="text-white/30 text-xs">{sale.day}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Category Distribution */}
          <div className="admin-card">
            <h2 className="text-white font-semibold mb-4">By Category</h2>
            <div className="space-y-3">
              {["Ring", "Bangle", "Necklace", "Earrings", "Chain"].map(
                (cat) => {
                  const count = products.filter(
                    (p) => p.category === cat,
                  ).length;
                  const pct = products.length
                    ? Math.round((count / products.length) * 100)
                    : 0;
                  return (
                    <div key={cat}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-white/70">{cat}</span>
                        <span className="text-white/40">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          className="h-full bg-gold-gradient rounded-full"
                        />
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>

          {/* Active Offers */}
          <div className="admin-card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Active Offers</h2>
              <Link
                href="/offers/add"
                className="text-gold/70 hover:text-gold text-xs transition-colors"
              >
                + Add →
              </Link>
            </div>
            <div className="space-y-3">
              {offers
                .filter((o) => o.active)
                .slice(0, 3)
                .map((offer) => (
                  <div
                    key={offer.id}
                    className="p-3 bg-gold/5 border border-gold/10 rounded-lg"
                  >
                    <p className="text-white text-sm font-medium truncate">
                      {offer.title}
                    </p>
                    <p className="text-white/40 text-xs mt-1 line-clamp-2">
                      {offer.description}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-gold text-xs">
                        {offer.category}
                      </span>
                      <span className="text-white/30 text-xs">
                        Until {offer.validUntil}
                      </span>
                    </div>
                  </div>
                ))}
              {offers.filter((o) => o.active).length === 0 && (
                <p className="text-white/30 text-sm text-center py-2">
                  No active offers
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
