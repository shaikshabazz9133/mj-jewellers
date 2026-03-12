"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { ProductForm } from "@/components/ProductForm";
import type { Product } from "@/lib/store";

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getProduct, updateProduct, isLoaded } = useStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const product = getProduct(id);

  if (!product) {
    return (
      <div className="admin-card text-center py-16 max-w-md mx-auto">
        <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
        <p className="text-white font-medium">Product not found</p>
        <Link href="/products" className="btn-outline inline-flex mt-4">
          Back to Products
        </Link>
      </div>
    );
  }

  const handleSubmit = async (data: Omit<Product, "id" | "createdAt">) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    updateProduct(id, data);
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
        <span className="text-white/70">Edit: {product.name}</span>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3"
        >
          <CheckCircle className="w-5 h-5 text-green-400" />
          <p className="text-green-400 font-medium">
            Product updated successfully! Redirecting...
          </p>
        </motion.div>
      )}

      <div className="admin-card">
        <ProductForm
          initialData={product}
          onSubmit={handleSubmit}
          onCancel={() => router.push("/products")}
          loading={loading}
          submitLabel="Update Product"
        />
      </div>
    </div>
  );
}
