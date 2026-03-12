"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { OfferForm } from "@/components/OfferForm";
import type { Offer } from "@/lib/store";

export default function EditOfferPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getOffer, updateOffer, isLoaded } = useStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const offer = getOffer(id);

  if (!offer) {
    return (
      <div className="admin-card text-center py-16 max-w-md mx-auto">
        <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
        <p className="text-white font-medium">Offer not found</p>
        <Link href="/offers" className="btn-outline inline-flex mt-4">
          Back to Offers
        </Link>
      </div>
    );
  }

  const handleSubmit = async (data: Omit<Offer, "id" | "createdAt">) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    updateOffer(id, data);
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
        <span className="text-white/70">Edit: {offer.title}</span>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3"
        >
          <CheckCircle className="w-5 h-5 text-green-400" />
          <p className="text-green-400 font-medium">
            Offer updated successfully! Redirecting...
          </p>
        </motion.div>
      )}

      <div className="admin-card">
        <OfferForm
          initialData={offer}
          onSubmit={handleSubmit}
          onCancel={() => router.push("/offers")}
          loading={loading}
          submitLabel="Update Offer"
        />
      </div>
    </div>
  );
}
