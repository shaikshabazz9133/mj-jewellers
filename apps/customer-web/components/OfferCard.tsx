"use client";

import { motion } from "framer-motion";
import { Gift, Percent, Sparkles, Calendar } from "lucide-react";
import type { Offer } from "@/lib/data";

const typeConfig = {
  flat_discount: {
    icon: Percent,
    gradient: "from-blue-500/20 to-blue-600/5",
    border: "border-blue-500/20",
    badge: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    label: "Flat Discount",
    accentColor: "text-blue-300",
  },
  free_gift: {
    icon: Gift,
    gradient: "from-purple-500/20 to-purple-600/5",
    border: "border-purple-500/20",
    badge: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    label: "Free Gift",
    accentColor: "text-purple-300",
  },
  festival_special: {
    icon: Sparkles,
    gradient: "from-gold/20 to-gold/5",
    border: "border-gold/20",
    badge: "bg-gold/15 text-gold border-gold/30",
    label: "Festival Special",
    accentColor: "text-gold",
  },
};

interface OfferCardProps {
  offer: Offer;
  index?: number;
}

export function OfferCard({ offer, index = 0 }: OfferCardProps) {
  const config = typeConfig[offer.type];
  const Icon = config.icon;
  const isExpired = offer.validUntil && new Date(offer.validUntil) < new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative overflow-hidden rounded-2xl border ${config.border} bg-gradient-to-br ${config.gradient} bg-jet-light p-6 group hover:scale-[1.02] transition-transform duration-300`}
    >
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/[0.02] -translate-y-20 translate-x-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/[0.02] translate-y-16 -translate-x-16 pointer-events-none" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center border ${config.badge} shrink-0`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <span
                className={`text-xs font-medium px-2.5 py-1 rounded-full border ${config.badge}`}
              >
                {config.label}
              </span>
              {isExpired ? (
                <span className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-full">
                  Expired
                </span>
              ) : (
                <span className="text-xs text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-1 rounded-full">
                  Active
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-white font-serif font-semibold text-lg mb-2 leading-tight">
          {offer.title}
        </h3>

        {/* Description */}
        <p className="text-white/50 text-sm leading-relaxed mb-4 line-clamp-3">
          {offer.description}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-xs">
          {offer.discountValue > 0 && (
            <div className={`font-bold text-base ${config.accentColor}`}>
              {offer.type === "flat_discount"
                ? `${offer.discountValue}% OFF`
                : `₹${offer.discountValue.toLocaleString("en-IN")} OFF`}
            </div>
          )}
          <div className="flex items-center gap-1.5 text-white/40">
            <span className="text-white/30">On:</span>
            <span className="text-white/60">
              {offer.category === "All" ? "All Products" : `${offer.category}s`}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-white/40">
            <Calendar className="w-3 h-3" />
            <span className={isExpired ? "text-red-400" : "text-white/50"}>
              Until {offer.validUntil}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
