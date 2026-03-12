"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Award,
  Gem,
  HeartHandshake,
  Truck,
  RefreshCw,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "BIS Hallmarked",
    description:
      "Every piece carries official BIS hallmark, guaranteeing gold purity and quality.",
  },
  {
    icon: Award,
    title: "20+ Years of Trust",
    description:
      "Two decades of crafting excellence and serving families across generations.",
  },
  {
    icon: Gem,
    title: "Master Craftsmanship",
    description:
      "Skilled artisans handcraft each piece with generations of traditional knowledge.",
  },
  {
    icon: HeartHandshake,
    title: "Lifetime Support",
    description:
      "Free cleaning and maintenance for all jewellery purchased from us.",
  },
  {
    icon: Truck,
    title: "Secure Delivery",
    description:
      "Fully insured, tamper-proof packaging with real-time order tracking.",
  },
  {
    icon: RefreshCw,
    title: "Easy Exchange",
    description:
      "Hassle-free exchange policy — upgrade your jewellery anytime at fair rates.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-jet relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/[0.04] rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-gold/[0.04] rounded-full blur-3xl -translate-y-1/2" />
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
              Why MJ Jewellers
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
            The MJ <span className="gold-text-static">Promise</span>
          </motion.h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex gap-4 p-5 bg-jet-light border border-white/8 rounded-2xl hover:border-gold/20 transition-all duration-300"
            >
              <div className="w-11 h-11 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                <feature.icon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
