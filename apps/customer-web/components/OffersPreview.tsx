"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { OfferCard } from "./OfferCard";

export function OffersPreview() {
  const { offers } = useStore();
  const activeOffers = offers.filter((o) => o.active).slice(0, 3);

  if (activeOffers.length === 0) return null;

  return (
    <section className="py-24 bg-jet-light relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-3"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
            <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
              Limited Time
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title text-white"
          >
            Festival <span className="gold-text-static">Offers</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 text-sm mt-3 max-w-md mx-auto"
          >
            Special discounts and exclusive deals for every celebration
          </motion.p>
        </div>

        {/* Offers grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeOffers.map((offer, index) => (
            <OfferCard key={offer.id} offer={offer} index={index} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/offers"
            className="group inline-flex items-center gap-2.5 border border-gold/40 text-gold hover:bg-gold/10 hover:border-gold/70 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300"
          >
            View All Offers
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
