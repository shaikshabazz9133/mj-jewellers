"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Package,
  Filter,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { useStore } from "@/lib/store";

const CATEGORIES = ["All", "Ring", "Bangle", "Necklace", "Earrings", "Chain"];

export default function ProductsPage() {
  const { products, deleteProduct, isLoaded } = useStore();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const filtered = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      categoryFilter === "All" || p.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const handleDelete = (id: string) => {
    deleteProduct(id);
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="admin-input pl-10"
            />
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-white/40 shrink-0" />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  categoryFilter === cat
                    ? "bg-gold text-jet"
                    : "bg-white/5 text-white/60 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <Link
          href="/products/add"
          className="btn-gold flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      {/* Count */}
      <p className="text-white/40 text-sm">
        Showing <span className="text-white">{filtered.length}</span> of{" "}
        {products.length} products
      </p>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="admin-card text-center py-16">
          <Package className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40 text-lg">No products found</p>
          <p className="text-white/20 text-sm mt-1">
            Try adjusting your search or filters
          </p>
          <Link
            href="/products/add"
            className="btn-gold inline-flex items-center gap-2 mt-4"
          >
            <Plus className="w-4 h-4" />
            Add Your First Product
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filtered.map((product, index) => {
              const discountedPrice = product.discountAmount
                ? product.price - product.discountAmount
                : product.discountPercentage
                  ? product.price -
                    (product.price * product.discountPercentage) / 100
                  : null;

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="admin-card p-0 overflow-hidden group hover:border-gold/20 transition-colors duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-white/5">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-10 h-10 text-white/20" />
                      </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-2 left-2 right-2 flex items-start justify-between gap-2">
                      <span className="bg-jet/90 backdrop-blur-sm text-gold text-xs px-2.5 py-1 rounded-full font-medium border border-gold/20">
                        {product.category}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1 ${
                          product.availability === "Available"
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : "bg-red-500/20 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {product.availability === "Available" ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          <XCircle className="w-3 h-3" />
                        )}
                        {product.availability === "Available"
                          ? "In Stock"
                          : "OOS"}
                      </span>
                    </div>

                    {(product.discountAmount > 0 ||
                      product.discountPercentage > 0) && (
                      <div className="absolute bottom-2 left-2">
                        <span className="bg-gold text-jet text-xs font-bold px-2 py-0.5 rounded-full">
                          {product.discountPercentage > 0
                            ? `${product.discountPercentage}% OFF`
                            : `₹${product.discountAmount} OFF`}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="text-white font-medium text-sm truncate mb-1">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        {discountedPrice ? (
                          <div className="flex items-center gap-2">
                            <span className="text-gold font-bold text-sm">
                              ₹{discountedPrice.toLocaleString("en-IN")}
                            </span>
                            <span className="text-white/30 text-xs line-through">
                              ₹{product.price.toLocaleString("en-IN")}
                            </span>
                          </div>
                        ) : (
                          <span className="text-gold font-bold text-sm">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                      <span className="text-white/40 text-xs">
                        {product.goldWeight}g
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-white/40 mb-3">
                      <span>
                        Stock:{" "}
                        <span
                          className={
                            product.stock > 0 ? "text-white/60" : "text-red-400"
                          }
                        >
                          {product.stock}
                        </span>
                      </span>
                      <span
                        className={`flex items-center gap-1 ${product.hallmark ? "text-gold/60" : "text-white/30"}`}
                      >
                        {product.hallmark ? "✓ Hallmark" : "✗ No Hallmark"}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Link
                        href={`/products/${product.id}/edit`}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-white/5 hover:bg-gold/10 hover:text-gold text-white/60 text-xs py-2 rounded-lg transition-all duration-200 border border-white/5 hover:border-gold/20"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        Edit
                      </Link>
                      <button
                        onClick={() => setDeleteConfirm(product.id)}
                        className="flex-1 flex items-center justify-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs py-2 rounded-lg transition-all duration-200 border border-red-500/20"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-jet-light border border-white/10 rounded-2xl p-6 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-500/15 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Delete Product</h3>
                  <p className="text-white/50 text-sm">
                    This action cannot be undone
                  </p>
                </div>
              </div>
              <p className="text-white/60 text-sm mb-6">
                Are you sure you want to delete{" "}
                <span className="text-white font-medium">
                  {products.find((p) => p.id === deleteConfirm)?.name}
                </span>
                ?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 btn-outline py-2"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white font-medium py-2 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
