"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Crown,
  Phone,
  Instagram,
  MapPin,
  Mail,
  ArrowRight,
} from "lucide-react";

const footerLinks = {
  Shop: [
    { label: "All Products", href: "/products" },
    { label: "Rings", href: "/products?category=Ring" },
    { label: "Necklaces", href: "/products?category=Necklace" },
    { label: "Bangles", href: "/products?category=Bangle" },
    { label: "Earrings", href: "/products?category=Earrings" },
    { label: "Chains", href: "/products?category=Chain" },
  ],
  Company: [
    { label: "About Us", href: "/contact" },
    { label: "Festival Offers", href: "/offers" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-jet-light border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2.5 mb-5 group w-fit"
            >
              <div className="w-10 h-10 bg-gold/15 border border-gold/30 rounded-xl flex items-center justify-center">
                <Crown className="w-5 h-5 text-gold" />
              </div>
              <div>
                <span className="font-serif font-bold text-white text-lg block leading-tight">
                  MJ Jewellers
                </span>
                <span className="text-gold text-[10px] tracking-[0.2em] uppercase">
                  Fine Gold Jewellery
                </span>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Crafting timeless jewellery since 2005. Every piece tells a story
              of love, tradition, and unmatched craftsmanship.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all duration-200"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="tel:+919876543210"
                className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@mjjewellers.com"
                className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/40 hover:text-gold text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <p className="text-white/40 text-sm">
                  123 Jewellers Street,
                  <br />
                  Gold Market, Mumbai 400001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="text-white/40 hover:text-gold text-sm transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-gold shrink-0" />
                <a
                  href="https://instagram.com/mjjewellers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-gold text-sm transition-colors"
                >
                  @mjjewellers
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Gold Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs text-center md:text-left">
            © 2025 MJ Jewellers. All rights reserved. Crafted with ♥ in India.
          </p>
          <div className="flex items-center gap-1 text-xs text-white/25">
            <span className="w-2 h-2 bg-gold/40 rounded-full" />
            <span>BIS Hallmarked Jewellery</span>
            <span className="w-2 h-2 bg-gold/40 rounded-full ml-2" />
            <span>Certified Purity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
