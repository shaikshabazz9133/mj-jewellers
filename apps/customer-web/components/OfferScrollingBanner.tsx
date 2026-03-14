"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Flame, Clock, Percent, Gift, Sparkles, X } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Offer, Product } from "@/lib/data";

/* ─── helpers ─────────────────────────────────────────────────────────────── */

function getDaysLeft(validUntil: string): number {
  const end = new Date(validUntil);
  const now = new Date();
  return Math.ceil((end.getTime() - now.getTime()) / 86_400_000);
}

function getRelatedProducts(offer: Offer, products: Product[]): Product[] {
  const available = products.filter((p) => p.availability === "Available");
  if (offer.category === "All") return available.slice(0, 5);
  const matched = available.filter((p) => p.category === offer.category);
  return matched.length > 0 ? matched.slice(0, 5) : available.slice(0, 5);
}

const TYPE_CONFIG = {
  flat_discount: {
    Icon: Percent,
    color: "text-blue-300",
    bg: "bg-blue-500/20",
  },
  free_gift: { Icon: Gift, color: "text-purple-300", bg: "bg-purple-500/20" },
  festival_special: { Icon: Sparkles, color: "text-gold", bg: "bg-gold/15" },
} as const;

/* ─── single scrolling item ───────────────────────────────────────────────── */

interface BannerItemProps {
  offer: Offer;
  products: Product[];
}

function BannerItem({ offer, products }: BannerItemProps) {
  const daysLeft = getDaysLeft(offer.validUntil);
  const related = getRelatedProducts(offer, products);
  const { Icon, color, bg } = TYPE_CONFIG[offer.type];

  const urgency =
    daysLeft <= 3
      ? "text-red-400"
      : daysLeft <= 7
        ? "text-amber-400"
        : "text-emerald-400";

  return (
    <Link
      href="/offers"
      className="inline-flex items-center gap-4 px-8 cursor-pointer group shrink-0"
    >
      {/* Offer label */}
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border border-white/10 ${bg} ${color} shrink-0`}
      >
        <Icon className="w-3 h-3" />
        {offer.type === "flat_discount"
          ? `${offer.discountValue}% OFF`
          : offer.type === "free_gift"
            ? "FREE GIFT"
            : "SPECIAL"}
      </span>

      {/* Title */}
      <span className="text-white/90 text-sm font-medium group-hover:text-gold transition-colors whitespace-nowrap">
        {offer.title}
      </span>

      {/* Countdown */}
      {daysLeft > 0 && (
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-bold ${urgency} shrink-0`}
        >
          <Clock className="w-3 h-3" />
          {daysLeft === 1 ? "Last day!" : `${daysLeft} days left`}
        </span>
      )}
      {daysLeft <= 0 && (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-400 shrink-0">
          <Flame className="w-3 h-3" />
          Ending today!
        </span>
      )}

      {/* Mini product images */}
      {related.length > 0 && (
        <div className="inline-flex items-center gap-1.5 shrink-0">
          <span className="text-white/30 text-xs">→</span>
          {related.slice(0, 4).map((product) => (
            <div
              key={product.id}
              className="w-7 h-7 rounded-full overflow-hidden border border-gold/30 bg-white/5 shrink-0"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={28}
                height={28}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
          ))}
          <span className="text-white/40 text-xs ml-1 shrink-0">
            {related.length}+ items
          </span>
        </div>
      )}

      {/* Divider */}
      <span className="text-gold/40 text-lg select-none shrink-0">✦</span>
    </Link>
  );
}

/* ─── main banner ─────────────────────────────────────────────────────────── */

export function OfferScrollingBanner() {
  const { offers, products, isLoaded } = useStore();
  const [dismissed, setDismissed] = useState(false);

  const activeOffers = useMemo(() => offers.filter((o) => o.active), [offers]);

  if (!isLoaded || activeOffers.length === 0 || dismissed) return null;

  // Duplicate list enough times for a seamless loop
  const repeated = [...activeOffers, ...activeOffers, ...activeOffers];

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 select-none shadow-[0_-4px_30px_rgba(212,175,55,0.25)]"
      style={{
        paddingBottom: "env(safe-area-inset-bottom)",
        willChange: "transform",
        transform: "translateZ(0)",
      }}
    >
      {/* Top shimmer line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent" />

      <div className="flex items-center h-12 bg-[#0f0f0f]/95 backdrop-blur-sm lg:backdrop-blur-md border-t border-gold/30">
        {/* Left badge — fixed */}
        <div className="shrink-0 flex items-center gap-2 px-4 h-full bg-gold text-jet z-10">
          <Flame className="w-4 h-4 fill-jet" />
          <span className="text-[11px] font-black tracking-[0.15em] uppercase whitespace-nowrap hidden sm:inline">
            Offer Ends Soon
          </span>
          <span className="text-[11px] font-black tracking-[0.12em] uppercase whitespace-nowrap sm:hidden">
            🔥 Deals
          </span>
        </div>

        {/* Scrolling track */}
        <div
          className="flex-1 overflow-hidden relative"
          style={{ transform: "translateZ(0)" }}
        >
          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-[#0f0f0f] to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-[#0f0f0f] to-transparent z-10" />

          <div
            className="flex items-center animate-marquee whitespace-nowrap"
            style={{ willChange: "transform", transform: "translateZ(0)" }}
          >
            {repeated.map((offer, i) => (
              <BannerItem
                key={`${offer.id}-${i}`}
                offer={offer}
                products={products}
              />
            ))}
          </div>
        </div>

        {/* Dismiss button */}
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss offers banner"
          className="shrink-0 flex items-center justify-center w-10 h-full text-white/40 hover:text-white/80 hover:bg-white/5 transition-colors border-l border-white/5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
