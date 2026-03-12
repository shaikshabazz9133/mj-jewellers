"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { OfferForm } from "@/components/OfferForm";
import type { Offer } from "@/lib/store";

export default function AddOfferPage() {
  const router = useRouter();
  const { addOffer } = useStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data: Omit<Offer, "id" | "createdAt">) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    addOffer(data);
    setLoading(false);
    setSuccess(true);
    await new Promise((r) => setTimeout(r, 1200));
    router.push("/offers");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex items-center gap-2 text-sm text-white/40">
        <Link
          href="/offers"
          className="hover:text-white transition-colors flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Offers
        </Link>
        <span>/</span>
        <span className="text-white/70">Create Offer</span>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3"
        >
          <CheckCircle className="w-5 h-5 text-green-400" />
          <p className="text-green-400 font-medium">
            Offer created successfully! Redirecting...
          </p>
        </motion.div>
      )}

      <div className="admin-card">
        <OfferForm
          onSubmit={handleSubmit}
          onCancel={() => router.push("/offers")}
          loading={loading}
          submitLabel="Create Offer"
        />
      </div>
    </div>
  );
}
