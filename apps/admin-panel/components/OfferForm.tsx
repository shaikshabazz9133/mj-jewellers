"use client";

import { useState } from "react";
import type { Offer } from "@/lib/store";

type OfferFormData = Omit<Offer, "id" | "createdAt">;

interface OfferFormProps {
  initialData?: Partial<OfferFormData>;
  onSubmit: (data: OfferFormData) => void;
  onCancel: () => void;
  loading?: boolean;
  submitLabel?: string;
}

const OFFER_TYPES: {
  value: Offer["type"];
  label: string;
  description: string;
}[] = [
  {
    value: "flat_discount",
    label: "Flat Discount",
    description: "Fixed percentage off on selected items",
  },
  {
    value: "free_gift",
    label: "Free Gift",
    description: "Buy product and get a free gift",
  },
  {
    value: "festival_special",
    label: "Festival Special",
    description: "Special price reduction for festivals",
  },
];

const CATEGORIES = ["All", "Ring", "Bangle", "Necklace", "Earrings", "Chain"];

const emptyForm: OfferFormData = {
  title: "",
  description: "",
  type: "flat_discount",
  discountValue: 0,
  validUntil: "",
  category: "All",
  active: true,
};

export function OfferForm({
  initialData,
  onSubmit,
  onCancel,
  loading,
  submitLabel = "Save Offer",
}: OfferFormProps) {
  const [form, setForm] = useState<OfferFormData>({
    ...emptyForm,
    ...initialData,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof OfferFormData, string>>
  >({});

  const set = (
    key: keyof OfferFormData,
    value: OfferFormData[keyof OfferFormData],
  ) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!form.title.trim()) newErrors.title = "Offer title is required";
    if (!form.description.trim())
      newErrors.description = "Description is required";
    if (!form.validUntil) newErrors.validUntil = "Valid until date is required";
    if (form.type !== "free_gift" && form.discountValue <= 0) {
      newErrors.discountValue = "Discount value must be greater than 0";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Offer Type */}
      <div>
        <label className="admin-label">Offer Type *</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
          {OFFER_TYPES.map((type) => (
            <label
              key={type.value}
              onClick={() => set("type", type.value)}
              className={`relative cursor-pointer rounded-xl border-2 p-4 transition-all duration-200 ${
                form.type === type.value
                  ? "border-gold bg-gold/10"
                  : "border-white/10 hover:border-gold/30 bg-white/5"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full border-2 mb-2 flex items-center justify-center ${
                  form.type === type.value ? "border-gold" : "border-white/30"
                }`}
              >
                {form.type === type.value && (
                  <div className="w-2 h-2 bg-gold rounded-full" />
                )}
              </div>
              <p
                className={`text-sm font-semibold ${form.type === type.value ? "text-gold" : "text-white/70"}`}
              >
                {type.label}
              </p>
              <p className="text-xs text-white/40 mt-1">{type.description}</p>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Title */}
        <div className="lg:col-span-2">
          <label className="admin-label">Offer Title *</label>
          <input
            type="text"
            placeholder="e.g. Diwali Special — Flat 10% Off"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            className="admin-input"
          />
          {errors.title && (
            <p className="text-red-400 text-xs mt-1">{errors.title}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="admin-label">Applicable Category</label>
          <div className="relative">
            <select
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              className="admin-select cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-jet">
                  {cat}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white/30">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Discount Value */}
        {form.type !== "free_gift" && (
          <div>
            <label className="admin-label">
              {form.type === "flat_discount"
                ? "Discount Percentage (%)"
                : "Discount Amount (₹)"}{" "}
              *
            </label>
            <input
              type="number"
              min="0"
              max={form.type === "flat_discount" ? 100 : undefined}
              placeholder="0"
              value={form.discountValue || ""}
              onChange={(e) =>
                set("discountValue", parseFloat(e.target.value) || 0)
              }
              className="admin-input"
            />
            {errors.discountValue && (
              <p className="text-red-400 text-xs mt-1">
                {errors.discountValue}
              </p>
            )}
          </div>
        )}

        {/* Valid Until */}
        <div>
          <label className="admin-label">Valid Until *</label>
          <input
            type="date"
            value={form.validUntil}
            onChange={(e) => set("validUntil", e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="admin-input"
          />
          {errors.validUntil && (
            <p className="text-red-400 text-xs mt-1">{errors.validUntil}</p>
          )}
        </div>

        {/* Active Status */}
        <div>
          <label className="admin-label">Status</label>
          <div className="flex items-center gap-4 mt-2">
            {[true, false].map((val) => (
              <label
                key={String(val)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <div
                  onClick={() => set("active", val)}
                  className={`w-4 h-4 rounded border-2 flex items-center justify-center cursor-pointer transition-colors ${
                    form.active === val
                      ? "border-gold bg-gold"
                      : "border-white/30"
                  }`}
                >
                  {form.active === val && (
                    <svg
                      className="w-2.5 h-2.5 text-jet"
                      fill="currentColor"
                      viewBox="0 0 12 12"
                    >
                      <path d="M10 3L5 8.5 2 5.5l-1 1 4 4 6-7z" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-white/70">
                  {val ? "Active" : "Inactive"}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="lg:col-span-2">
          <label className="admin-label">Description *</label>
          <textarea
            placeholder="Describe the offer in detail for customers..."
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            rows={4}
            className="admin-input resize-none"
          />
          {errors.description && (
            <p className="text-red-400 text-xs mt-1">{errors.description}</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
        <button type="button" onClick={onCancel} className="btn-outline">
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="btn-gold flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading && (
            <span className="w-4 h-4 border-2 border-jet border-t-transparent rounded-full animate-spin" />
          )}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
