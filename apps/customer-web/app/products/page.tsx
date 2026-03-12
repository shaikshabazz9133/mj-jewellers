"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, SlidersHorizontal, Package } from "lucide-react";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";

const CATEGORIES = ["All", "Ring", "Bangle", "Necklace", "Earrings", "Chain"];
const AVAILABILITY = ["All", "Available", "Out of Stock"];
const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "weight-asc", label: "Weight: Low to High" },
  { value: "newest", label: "Newest First" },
];

export default function ProductsPage() {
  const { products } = useStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [sort, setSort] = useState("default");
  const [showFilters, setShowFilters] = useState(false);

  let filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || p.category === category;
    const matchAvailability =
      availability === "All" || p.availability === availability;
    return matchSearch && matchCategory && matchAvailability;
  });

  if (sort === "price-asc")
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === "price-desc")
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === "weight-asc")
    filtered = [...filtered].sort((a, b) => a.goldWeight - b.goldWeight);
  else if (sort === "newest")
    filtered = [...filtered].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  return (
    <div className="min-h-screen bg-jet pt-24 pb-20">
      {/* Page Header */}
      <div className="bg-jet-light border-b border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
              Our Catalogue
            </span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
          </div>
          <h1 className="font-serif font-bold text-white text-4xl sm:text-5xl">
            All <span className="gold-text-static">Products</span>
          </h1>
          <p className="text-white/40 text-sm mt-3">
            Showing <span className="text-white">{filtered.length}</span> of{" "}
            {products.length} products
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8">
        {/* Search & Filter bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search jewellery..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-jet-light border border-white/10 text-white rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-gold/50 transition-colors placeholder:text-white/30"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowFilters((f) => !f)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 ${
                showFilters
                  ? "bg-gold/10 border-gold/40 text-gold"
                  : "bg-jet-light border-white/10 text-white/60 hover:border-white/20"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-jet-light border border-white/10 text-white/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold/50 transition-colors appearance-none cursor-pointer min-w-[160px]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-jet">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filters panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-jet-light border border-white/8 rounded-2xl p-5 mb-6"
          >
            <div className="flex flex-col sm:flex-row gap-6">
              <div>
                <p className="text-white/40 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Filter className="w-3 h-3" /> Category
                </p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                        category === cat
                          ? "bg-gold text-jet"
                          : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div className="sm:border-l sm:border-white/10 sm:pl-6">
                <p className="text-white/40 text-xs uppercase tracking-wider mb-3">
                  Availability
                </p>
                <div className="flex flex-wrap gap-2">
                  {AVAILABILITY.map((av) => (
                    <button
                      key={av}
                      onClick={() => setAvailability(av)}
                      className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                        availability === av
                          ? "bg-gold text-jet"
                          : "bg-white/5 text-white/60 hover:bg-white/10"
                      }`}
                    >
                      {av}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Category quick filter tabs */}
        {!showFilters && (
          <div className="flex gap-2 flex-wrap mb-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                  category === cat
                    ? "bg-gold text-jet border-gold"
                    : "bg-transparent text-white/50 border-white/10 hover:border-gold/30 hover:text-white/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-white/10 mx-auto mb-4" />
            <p className="text-white/40 text-lg font-serif">
              No products found
            </p>
            <p className="text-white/20 text-sm mt-2">
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setAvailability("All");
              }}
              className="mt-4 text-gold text-sm hover:text-gold-light transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
