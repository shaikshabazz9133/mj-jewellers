"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Edit2,
  Trash2,
  Tag,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Gift,
  Percent,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/lib/store";

const typeConfig = {
  flat_discount: {
    label: "Flat Discount",
    icon: Percent,
    color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  free_gift: {
    label: "Free Gift",
    icon: Gift,
    color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  },
  festival_special: {
    label: "Festival Special",
    icon: Sparkles,
    color: "text-gold bg-gold/10 border-gold/20",
  },
};

export default function OffersPage() {
  const { offers, deleteOffer, updateOffer, isLoaded } = useStore();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleDelete = (id: string) => {
    deleteOffer(id);
    setDeleteConfirm(null);
  };

  const toggleActive = (id: string, current: boolean) => {
    updateOffer(id, { active: !current });
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <p className="text-white/40 text-sm">
          <span className="text-white">
            {offers.filter((o) => o.active).length}
          </span>{" "}
          active • <span className="text-white">{offers.length}</span> total
        </p>
        <Link href="/offers/add" className="btn-gold flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create Offer
        </Link>
      </div>

      {/* Offers Grid */}
      {offers.length === 0 ? (
        <div className="admin-card text-center py-16">
          <Tag className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/40 text-lg">No offers yet</p>
          <p className="text-white/20 text-sm mt-1">
            Create festival offers and discounts for your customers
          </p>
          <Link
            href="/offers/add"
            className="btn-gold inline-flex items-center gap-2 mt-4"
          >
            <Plus className="w-4 h-4" />
            Create First Offer
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <AnimatePresence>
            {offers.map((offer, index) => {
              const typeInfo = typeConfig[offer.type];
              const TypeIcon = typeInfo.icon;
              const isExpired =
                offer.validUntil && new Date(offer.validUntil) < new Date();

              return (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`admin-card relative overflow-hidden transition-colors duration-200 ${
                    offer.active && !isExpired ? "border-gold/20" : "opacity-60"
                  }`}
                >
                  {/* Decorative gradient */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -translate-y-16 translate-x-16 pointer-events-none" />

                  <div className="flex items-start justify-between gap-4 relative">
                    <div className="flex-1 min-w-0">
                      {/* Type badge */}
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${typeInfo.color} mb-3`}
                      >
                        <TypeIcon className="w-3 h-3" />
                        {typeInfo.label}
                      </span>

                      <h3 className="text-white font-semibold text-base mb-2 line-clamp-2">
                        {offer.title}
                      </h3>
                      <p className="text-white/50 text-sm line-clamp-2 mb-3">
                        {offer.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="text-white/40">
                          Category:{" "}
                          <span className="text-white/70">
                            {offer.category}
                          </span>
                        </span>
                        {offer.discountValue > 0 && (
                          <span className="text-gold/80">
                            {offer.type === "flat_discount"
                              ? `${offer.discountValue}% off`
                              : `₹${offer.discountValue.toLocaleString("en-IN")} off`}
                          </span>
                        )}
                        <span
                          className={
                            isExpired ? "text-red-400" : "text-white/40"
                          }
                        >
                          Valid until:{" "}
                          <span
                            className={
                              isExpired
                                ? "text-red-400 font-medium"
                                : "text-white/70"
                            }
                          >
                            {offer.validUntil}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Status toggle */}
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <button
                        onClick={() => toggleActive(offer.id, offer.active)}
                        className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${
                          offer.active ? "bg-gold" : "bg-white/10"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                            offer.active ? "translate-x-5" : "translate-x-0"
                          }`}
                        />
                      </button>
                      <span
                        className={`text-xs font-medium flex items-center gap-1 ${
                          offer.active && !isExpired
                            ? "text-green-400"
                            : "text-white/30"
                        }`}
                      >
                        {offer.active && !isExpired ? (
                          <>
                            <CheckCircle className="w-3 h-3" /> Active
                          </>
                        ) : isExpired ? (
                          <>
                            <XCircle className="w-3 h-3" /> Expired
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" /> Inactive
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-4 pt-4 border-t border-white/5">
                    <Link
                      href={`/offers/${offer.id}/edit`}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-white/5 hover:bg-gold/10 hover:text-gold text-white/60 text-sm py-2 rounded-lg transition-all duration-200 border border-white/5 hover:border-gold/20"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Edit
                    </Link>
                    <button
                      onClick={() => setDeleteConfirm(offer.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm py-2 rounded-lg transition-all duration-200 border border-red-500/20"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setDeleteConfirm(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-jet-light border border-white/10 rounded-2xl p-6 max-w-sm w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-500/15 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Delete Offer</h3>
                  <p className="text-white/50 text-sm">
                    This action cannot be undone
                  </p>
                </div>
              </div>
              <p className="text-white/60 text-sm mb-6">
                Are you sure you want to delete{" "}
                <span className="text-white font-medium">
                  {offers.find((o) => o.id === deleteConfirm)?.title}
                </span>
                ?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 btn-outline py-2"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirm)}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white font-medium py-2 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
