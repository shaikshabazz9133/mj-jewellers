"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Scale,
  Shield,
  Star,
  Package,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { getDiscountedPrice, getDiscountLabel } from "@/lib/data";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { products, isLoaded } = useStore();

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-jet pt-24 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-jet pt-24 flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <p className="text-white font-serif text-xl">Product not found</p>
          <Link
            href="/products"
            className="text-gold hover:text-gold-light mt-4 inline-block transition-colors"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const discountedPrice = getDiscountedPrice(product);
  const discountLabel = getDiscountLabel(product);
  const savings = discountedPrice ? product.price - discountedPrice : 0;

  return (
    <div className="min-h-screen bg-jet pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-white/40 mb-8">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-white transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="text-white/70 truncate max-w-[200px]">
            {product.name}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-jet-light border border-white/8">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-gold/20 text-8xl font-serif">◎</span>
                </div>
              )}

              {/* Badges */}
              {discountLabel && (
                <div className="absolute top-4 left-4">
                  <span className="bg-gold text-jet font-bold text-sm px-3 py-1.5 rounded-full">
                    {discountLabel}
                  </span>
                </div>
              )}

              <div className="absolute top-4 right-4">
                <span
                  className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-full backdrop-blur-sm ${
                    product.availability === "Available"
                      ? "bg-green-500/20 text-green-400 border border-green-500/30"
                      : "bg-red-500/20 text-red-400 border border-red-500/30"
                  }`}
                >
                  {product.availability === "Available" ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <XCircle className="w-4 h-4" />
                  )}
                  {product.availability}
                </span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Shield, label: "BIS Certified" },
                { icon: Star, label: "5★ Quality" },
                { icon: Scale, label: `${product.goldWeight}g Pure Gold` },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex flex-col items-center gap-1.5 p-3 bg-jet-light border border-white/8 rounded-xl text-center"
                >
                  <badge.icon className="w-4 h-4 text-gold" />
                  <span className="text-white/50 text-xs leading-tight">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Category */}
            <span className="inline-flex items-center bg-gold/10 border border-gold/20 text-gold text-xs font-medium px-3 py-1.5 rounded-full">
              {product.category}
            </span>

            {/* Name */}
            <div>
              <h1 className="font-serif font-bold text-white text-3xl sm:text-4xl leading-tight mb-2">
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-end gap-4 pb-5 border-b border-white/10">
              {discountedPrice ? (
                <div>
                  <p className="text-gold font-bold text-4xl">
                    ₹{discountedPrice.toLocaleString("en-IN")}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-white/30 text-lg line-through">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-green-400 text-sm font-medium">
                      You save ₹{savings.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-gold font-bold text-4xl">
                  ₹{product.price.toLocaleString("en-IN")}
                </p>
              )}
            </div>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Gold Weight", value: `${product.goldWeight}g` },
                {
                  label: "Hallmark",
                  value: product.hallmark
                    ? "✓ BIS Hallmarked"
                    : "✗ Not Hallmarked",
                },
                { label: "Category", value: product.category },
                {
                  label: "Stock",
                  value:
                    product.stock > 0
                      ? `${product.stock} units`
                      : "Out of Stock",
                },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="bg-jet-light border border-white/8 rounded-xl p-3"
                >
                  <p className="text-white/40 text-xs mb-1">{spec.label}</p>
                  <p
                    className={`text-sm font-medium ${
                      spec.label === "Hallmark" && !product.hallmark
                        ? "text-white/50"
                        : spec.label === "Hallmark" && product.hallmark
                          ? "text-gold"
                          : spec.label === "Stock" && product.stock === 0
                            ? "text-red-400"
                            : "text-white"
                    }`}
                  >
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
                Description
              </h3>
              <p className="text-white/60 leading-relaxed text-sm">
                {product.description}
              </p>
            </div>

            {/* CTA */}
            <div className="space-y-3 pt-2">
              <a
                href="tel:+919876543210"
                className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-jet font-bold py-4 rounded-xl text-base transition-all duration-300 shadow-gold hover:shadow-gold-lg hover:scale-[1.02]"
              >
                📞 Call to Order — +91 98765 43210
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 border border-green-500/40 text-green-400 hover:bg-green-500/10 py-4 rounded-xl text-base font-semibold transition-all duration-300"
              >
                💬 WhatsApp Enquiry
              </a>
            </div>

            <p className="text-white/25 text-xs text-center">
              * Prices inclusive of all taxes. Free home delivery on orders
              above ₹10,000.
            </p>
          </motion.div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <h2 className="font-serif font-bold text-white text-2xl mb-8">
            More <span className="gold-text-static">{product.category}s</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products
              .filter(
                (p) => p.category === product.category && p.id !== product.id,
              )
              .slice(0, 4)
              .map((related, index) => {
                const rDiscounted = getDiscountedPrice(related);
                return (
                  <Link
                    key={related.id}
                    href={`/products/${related.id}`}
                    className="group block"
                  >
                    <div className="bg-jet-light border border-white/8 rounded-2xl overflow-hidden hover:border-gold/20 transition-all duration-300 group-hover:-translate-y-1">
                      <div className="aspect-square overflow-hidden bg-white/5">
                        {related.image && (
                          <img
                            src={related.image}
                            alt={related.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        )}
                      </div>
                      <div className="p-3">
                        <p className="text-white text-sm font-medium truncate group-hover:text-gold transition-colors">
                          {related.name}
                        </p>
                        <p className="text-gold text-sm font-bold mt-1">
                          ₹
                          {(rDiscounted ?? related.price).toLocaleString(
                            "en-IN",
                          )}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
}
