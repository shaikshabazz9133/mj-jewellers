"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Crown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-jet">
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-jet via-jet/80 to-jet z-10" />
        {/* Gold accent circles */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold/6 rounded-full blur-[80px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.04] rounded-full blur-[120px]" />
        {/* Gold particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/60 rounded-full"
            style={{
              left: `${15 + i * 10}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        {/* Crown icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="flex items-center justify-center mb-6"
        >
          <div className="relative">
            <div className="w-20 h-20 bg-gold/10 border-2 border-gold/30 rounded-2xl flex items-center justify-center">
              <Crown className="w-10 h-10 text-gold" />
            </div>
            <div className="absolute -inset-2 bg-gold/10 rounded-3xl blur-lg animate-pulse-gold" />
          </div>
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
            Premium Gold Jewellery
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="section-title text-white mb-4"
        >
          Where Every Piece
          <br />
          <span className="gold-text">Tells a Story</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Discover exquisitely handcrafted gold jewellery — rings, necklaces,
          bangles, and more. Each piece is a masterwork of tradition, certified
          pure and made to last generations.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/products"
            className="group flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-jet font-bold px-8 py-4 rounded-xl text-base transition-all duration-300 shadow-gold hover:shadow-gold-lg hover:scale-105"
          >
            Explore Collection
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/offers"
            className="flex items-center justify-center gap-2 border border-gold/40 text-gold hover:bg-gold/10 px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 hover:border-gold/70"
          >
            View Offers
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 mt-16"
        >
          {[
            { value: "20+", label: "Years of Craft" },
            { value: "5000+", label: "Happy Customers" },
            { value: "22K", label: "Pure Gold" },
            { value: "BIS", label: "Hallmarked" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-serif font-bold text-2xl text-gold">
                {stat.value}
              </p>
              <p className="text-white/40 text-xs tracking-wider mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-white/20"
      >
        <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 bg-gold/40 rounded-full animate-bounce" />
        </div>
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
