"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Scale } from "lucide-react";
import type { Product } from "@/lib/data";
import { getDiscountedPrice, getDiscountLabel } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const discountedPrice = getDiscountedPrice(product);
  const discountLabel = getDiscountLabel(product);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link href={`/products/${product.id}`} className="group block">
        <div className="bg-jet-light border border-white/8 rounded-2xl overflow-hidden product-card-hover gold-hover-border">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-white/5">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gold/10 to-transparent">
                <span className="text-gold/30 text-5xl font-serif">◎</span>
              </div>
            )}

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-jet-light/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
              <span className="bg-jet/90 backdrop-blur-sm border border-gold/20 text-gold text-xs px-2.5 py-1 rounded-full font-medium">
                {product.category}
              </span>
              {discountLabel && (
                <span className="bg-gold text-jet text-xs font-bold px-2.5 py-1 rounded-full">
                  {discountLabel}
                </span>
              )}
            </div>

            {/* Availability */}
            <div className="absolute bottom-3 left-3">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm ${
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
                {product.availability}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="text-white font-semibold text-sm group-hover:text-gold transition-colors duration-200 truncate mb-2">
              {product.name}
            </h3>

            {/* Gold weight */}
            <div className="flex items-center gap-1.5 text-white/40 text-xs mb-3">
              <Scale className="w-3 h-3 text-gold/60" />
              <span>{product.goldWeight}g Gold</span>
              {product.hallmark && (
                <>
                  <span className="text-white/20">•</span>
                  <span className="text-gold/60">BIS Hallmarked</span>
                </>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div>
                {discountedPrice ? (
                  <div>
                    <p className="text-gold font-bold text-lg leading-tight">
                      ₹{discountedPrice.toLocaleString("en-IN")}
                    </p>
                    <p className="text-white/30 text-xs line-through">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                ) : (
                  <p className="text-gold font-bold text-lg">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                )}
              </div>
              <div className="w-8 h-8 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                <svg
                  className="w-4 h-4 text-gold group-hover:text-jet transition-colors duration-300"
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
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
