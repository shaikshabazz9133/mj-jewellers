"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { ProductForm } from "@/components/ProductForm";
import type { Product } from "@/lib/store";

export default function AddProductPage() {
  const router = useRouter();
  const { addProduct } = useStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data: Omit<Product, "id" | "createdAt">) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    addProduct(data);
    setLoading(false);
    setSuccess(true);
    await new Promise((r) => setTimeout(r, 1200));
    router.push("/products");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-white/40">
        <Link
          href="/products"
          className="hover:text-white transition-colors flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Products
        </Link>
        <span>/</span>
        <span className="text-white/70">Add Product</span>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3"
        >
          <CheckCircle className="w-5 h-5 text-green-400" />
          <p className="text-green-400 font-medium">
            Product added successfully! Redirecting...
          </p>
        </motion.div>
      )}

      <div className="admin-card">
        <ProductForm
          onSubmit={handleSubmit}
          onCancel={() => router.push("/products")}
          loading={loading}
          submitLabel="Add Product"
        />
      </div>
    </div>
  );
}
