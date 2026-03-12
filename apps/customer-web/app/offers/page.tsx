"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";
import { OfferCard } from "@/components/OfferCard";

export default function OffersPage() {
  const { offers } = useStore();
  const activeOffers = offers.filter((o) => o.active);
  const inactiveOffers = offers.filter((o) => !o.active);

  return (
    <div className="min-h-screen bg-jet pt-24 pb-20">
      {/* Page Header */}
      <div className="bg-jet-light border-b border-white/5 py-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
              <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
                Exclusive Deals
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
            </div>
            <h1 className="font-serif font-bold text-white text-4xl sm:text-5xl">
              Festival <span className="gold-text-static">Offers</span>
            </h1>
            <p className="text-white/40 text-sm mt-3 max-w-md mx-auto">
              Special discounts and celebrations — curated for you throughout
              the year
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10">
        {/* Active Offers */}
        {activeOffers.length > 0 ? (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <h2 className="text-white font-semibold">
                Active Offers{" "}
                <span className="text-white/40 text-sm font-normal ml-2">
                  ({activeOffers.length})
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeOffers.map((offer, index) => (
                <OfferCard key={offer.id} offer={offer} index={index} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <Sparkles className="w-16 h-16 text-white/10 mx-auto mb-4" />
            <p className="text-white/40 text-lg font-serif">
              No active offers right now
            </p>
            <p className="text-white/20 text-sm mt-2">
              Check back soon for exciting festival deals!
            </p>
          </div>
        )}

        {/* Expired Offers */}
        {inactiveOffers.length > 0 && (
          <div>
            <h2 className="text-white/40 font-semibold mb-5 text-sm uppercase tracking-wider">
              Past Offers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 opacity-50">
              {inactiveOffers.map((offer, index) => (
                <OfferCard key={offer.id} offer={offer} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
