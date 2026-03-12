"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Instagram,
  MapPin,
  Clock,
  Mail,
  MessageCircle,
} from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";

const contactDetails = [
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 98765 43210",
    sub: "Mon–Sat, 10am – 8pm",
    href: "tel:+919876543210",
    cta: "Call Now",
    color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "+91 98765 43210",
    sub: "Quick replies within 1 hour",
    href: "https://wa.me/919876543210",
    cta: "Chat on WhatsApp",
    color: "text-green-400 bg-green-500/10 border-green-500/20",
  },
  {
    icon: Instagram,
    title: "Instagram",
    detail: "@mjjewellers",
    sub: "Follow for new arrivals & offers",
    href: "https://instagram.com/mjjewellers",
    cta: "Follow Us",
    color: "text-pink-400 bg-pink-500/10 border-pink-500/20",
  },
  {
    icon: Mail,
    title: "Email",
    detail: "contact@mjjewellers.com",
    sub: "We reply within 24 hours",
    href: "mailto:contact@mjjewellers.com",
    cta: "Send Email",
    color: "text-gold bg-gold/10 border-gold/20",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-jet pt-24 pb-20">
      {/* Header */}
      <div className="bg-jet-light border-b border-white/5 py-14 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
              <span className="text-gold text-xs font-medium tracking-[0.3em] uppercase">
                We're Here For You
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
            </div>
            <h1 className="font-serif font-bold text-white text-4xl sm:text-5xl">
              Contact <span className="gold-text-static">Us</span>
            </h1>
            <p className="text-white/40 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              If you have any questions about our jewellery collection, custom
              orders, or need help finding the perfect piece — we'd love to hear
              from you.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12">
        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {contactDetails.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className={`group flex flex-col gap-4 p-6 bg-jet-light border rounded-2xl hover:scale-[1.02] transition-all duration-300 ${item.color}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border ${item.color}`}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="font-medium text-sm mb-1">{item.detail}</p>
                  <p className="text-white/30 text-xs">{item.sub}</p>
                </div>
                <span className="text-sm font-medium mt-auto pt-3 border-t border-white/5 group-hover:translate-x-1 transition-transform duration-200">
                  {item.cta} →
                </span>
              </a>
            </AnimatedSection>
          ))}
        </div>

        {/* Location & Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Store info */}
          <AnimatedSection>
            <div className="bg-jet-light border border-white/8 rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <h2 className="text-white font-serif font-semibold text-xl">
                  Visit Our Store
                </h2>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-1">
                    Address
                  </p>
                  <p className="text-white/80 text-sm leading-relaxed">
                    123 Jewellers Street, Gold Market,
                    <br />
                    Near City Plaza, Mumbai — 400001
                    <br />
                    Maharashtra, India
                  </p>
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-1">
                    Nearby Landmark
                  </p>
                  <p className="text-white/60 text-sm">
                    Adjacent to City Gold Market Main Gate
                  </p>
                </div>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-gold/10 border border-gold/20 text-gold hover:bg-gold/20 py-3 rounded-xl text-sm font-medium transition-colors duration-200"
              >
                <MapPin className="w-4 h-4" />
                Get Directions on Google Maps
              </a>
            </div>
          </AnimatedSection>

          {/* Hours */}
          <AnimatedSection delay={0.15}>
            <div className="bg-jet-light border border-white/8 rounded-2xl p-8 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <h2 className="text-white font-serif font-semibold text-xl">
                  Working Hours
                </h2>
              </div>

              <div className="space-y-3">
                {[
                  {
                    day: "Monday – Friday",
                    hours: "10:00 AM – 8:00 PM",
                    isOpen: true,
                  },
                  {
                    day: "Saturday",
                    hours: "10:00 AM – 9:00 PM",
                    isOpen: true,
                  },
                  { day: "Sunday", hours: "11:00 AM – 6:00 PM", isOpen: true },
                  {
                    day: "Public Holidays",
                    hours: "11:00 AM – 5:00 PM",
                    isOpen: true,
                  },
                ].map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                  >
                    <span className="text-white/60 text-sm">{item.day}</span>
                    <span
                      className={`text-sm font-medium ${item.isOpen ? "text-white/80" : "text-red-400"}`}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 p-4 bg-green-500/5 border border-green-500/15 rounded-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 text-sm font-medium">
                    Currently Open
                  </span>
                </div>
                <p className="text-white/40 text-xs mt-1">
                  Walk-ins welcome. No appointment needed.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Quote banner */}
        <AnimatedSection>
          <div className="relative overflow-hidden bg-gradient-to-br from-gold/15 to-gold/5 border border-gold/20 rounded-2xl p-10 text-center">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gold/10 rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <p className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4 leading-relaxed">
                "Every jewel has a story.
                <br />
                <span className="gold-text-static">
                  Let us help you write yours."
                </span>
              </p>
              <p className="text-white/50 text-sm mb-6">
                For custom orders, bulk purchases, or just to say hello — we're
                always happy to help.
              </p>
              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-jet font-bold px-8 py-3.5 rounded-xl text-base transition-all duration-300 shadow-gold hover:shadow-gold-lg hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                Call +91 98765 43210
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
