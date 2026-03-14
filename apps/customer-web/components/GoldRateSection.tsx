"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, Info } from "lucide-react";
import { useStore } from "@/lib/store";

const KARATS = [
  {
    key: "k18" as const,
    label: "18K Gold",
    purity: "75.0% Pure",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
    glow: "shadow-amber-400/10",
  },
  {
    key: "k22" as const,
    label: "22K Gold",
    purity: "91.6% Pure",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/30",
    glow: "shadow-yellow-400/10",
  },
  {
    key: "k24" as const,
    label: "24K Gold",
    purity: "99.9% Pure",
    color: "text-yellow-200",
    bg: "bg-yellow-200/10",
    border: "border-yellow-200/30",
    glow: "shadow-yellow-200/10",
  },
] as const;

function fmt(n: number) {
  return (n ?? 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

export function GoldRateSection() {
  const { goldRate, isLoaded } = useStore();

  if (!isLoaded) return null;

  return (
    <section className="bg-jet py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-4">
            <TrendingUp className="w-4 h-4 text-gold" />
            <span className="text-gold text-xs font-semibold uppercase tracking-widest">
              Today's Gold Rates
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white font-serif">
            Live Gold Price in India
          </h2>
          {goldRate.updatedAt && (
            <p className="text-white/40 text-sm mt-2 flex items-center justify-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Last updated: {goldRate.updatedAt}
            </p>
          )}
        </motion.div>

        {/* Karat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {KARATS.map(({ key, label, purity, color, bg, border, glow }, i) => {
            const perGram = goldRate[key];
            const per10g = perGram * 10;
            const perTola = Math.round(perGram * 11.664);

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`relative overflow-hidden rounded-2xl border ${border} ${bg} shadow-lg ${glow} p-6 text-center`}
              >
                {/* Decorative glow orb */}
                <div
                  className={`absolute -top-6 -right-6 w-24 h-24 rounded-full ${bg} blur-2xl`}
                />

                <p
                  className={`text-xs font-bold uppercase tracking-widest ${color} mb-1`}
                >
                  {label}
                </p>
                <p className="text-white/40 text-[11px] mb-4">{purity}</p>

                <p className={`text-3xl font-bold ${color}`}>₹{fmt(perGram)}</p>
                <p className="text-white/35 text-xs mt-0.5 mb-4">per gram</p>

                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-white/8">
                  <div className="text-center">
                    <p className="text-white/70 font-semibold text-sm">
                      ₹{fmt(per10g)}
                    </p>
                    <p className="text-white/35 text-[11px]">per 10g</p>
                  </div>
                  <div className="text-center">
                    <p className="text-white/70 font-semibold text-sm">
                      ₹{fmt(perTola)}
                    </p>
                    <p className="text-white/35 text-[11px]">per tola</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-2 bg-white/3 border border-white/8 rounded-xl px-4 py-3 max-w-2xl mx-auto"
        >
          <Info className="w-4 h-4 text-white/30 shrink-0 mt-0.5" />
          <p className="text-white/35 text-xs leading-relaxed">
            Rates shown are indicative and may include GST & making charges.
            Actual store prices may vary. Contact us for the latest rates and
            quotes on specific jewellery pieces.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
