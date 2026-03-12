"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Rings",
    emoji: "💍",
    href: "/products?category=Ring",
    desc: "Engagement & Fashion",
  },
  {
    name: "Necklaces",
    emoji: "📿",
    href: "/products?category=Necklace",
    desc: "Chokers & Long Chains",
  },
  {
    name: "Bangles",
    emoji: "💛",
    href: "/products?category=Bangle",
    desc: "Traditional & Modern",
  },
  {
    name: "Earrings",
    emoji: "✨",
    href: "/products?category=Earrings",
    desc: "Studs & Dangles",
  },
  {
    name: "Chains",
    emoji: "🔗",
    href: "/products?category=Chain",
    desc: "Gold & Rope",
  },
];

export function CategorySection() {
  return (
    <section className="py-20 bg-jet-light border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-gold text-xs font-medium tracking-[0.3em] uppercase mb-3">
            Browse By Category
          </p>
          <h2 className="section-title text-white text-3xl">
            Shop Our <span className="gold-text-static">Collections</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <Link
                href={cat.href}
                className="group flex flex-col items-center gap-3 p-5 bg-white/5 border border-white/8 rounded-2xl hover:border-gold/30 hover:bg-gold/5 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center text-2xl group-hover:bg-gold/20 transition-colors duration-300 group-hover:scale-110 transform">
                  {cat.emoji}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm group-hover:text-gold transition-colors">
                    {cat.name}
                  </p>
                  <p className="text-white/30 text-xs mt-0.5">{cat.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
