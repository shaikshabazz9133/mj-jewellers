"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, X, ImageIcon, Sparkles } from "lucide-react";
import type { Product } from "@/lib/store";
import { useStore } from "@/lib/store";

type ProductFormData = Omit<Product, "id" | "createdAt">;

interface ProductFormProps {
  initialData?: Partial<ProductFormData>;
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
  loading?: boolean;
  submitLabel?: string;
}

const CATEGORIES: Product["category"][] = [
  "Ring",
  "Bangle",
  "Necklace",
  "Earrings",
  "Chain",
];

const emptyForm: ProductFormData = {
  name: "",
  category: "Ring",
  image: "",
  goldWeight: 0,
  goldKarat: 22,
  makingCharges: 0,
  price: 0,
  discountAmount: 0,
  discountPercentage: 0,
  hallmark: true,
  description: "",
  stock: 0,
  availability: "Available",
};

export function ProductForm({
  initialData,
  onSubmit,
  onCancel,
  loading,
  submitLabel = "Save Product",
}: ProductFormProps) {
  const { goldRate } = useStore();
  const [form, setForm] = useState<ProductFormData>({
    ...emptyForm,
    ...initialData,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProductFormData, string>>
  >({});
  const [imagePreview, setImagePreview] = useState<string>(
    initialData?.image || "",
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = (
    key: keyof ProductFormData,
    value: ProductFormData[keyof ProductFormData],
  ) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors((e) => ({ ...e, image: "Image must be less than 5MB" }));
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setImagePreview(result);
      set("image", result);
    };
    reader.readAsDataURL(file);
  };

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!form.name.trim()) newErrors.name = "Product name is required";
    if (!form.image) newErrors.image = "Product image is required";
    if (form.goldWeight <= 0)
      newErrors.goldWeight = "Gold weight must be greater than 0";
    if (form.price <= 0) newErrors.price = "Price must be greater than 0";
    if (!form.description.trim())
      newErrors.description = "Description is required";
    if (form.stock < 0) newErrors.stock = "Stock cannot be negative";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-5">
          {/* Product Name */}
          <div>
            <label className="admin-label">Product Name *</label>
            <input
              type="text"
              placeholder="e.g. Royal Diamond Ring"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="admin-input"
            />
            {errors.name && (
              <p className="text-red-400 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="admin-label">Category *</label>
            <div className="relative">
              <select
                value={form.category}
                onChange={(e) =>
                  set("category", e.target.value as Product["category"])
                }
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

          {/* Gold Purity (Karat) */}
          <div>
            <label className="admin-label">Gold Purity *</label>
            <div className="flex gap-2 mt-1">
              {([18, 22, 24] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => set("goldKarat", k)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                    form.goldKarat === k
                      ? "bg-gold/20 border-gold text-gold"
                      : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="block">{k}K</span>
                  <span className="block text-[10px] font-normal mt-0.5 opacity-70">
                    {k === 18 ? "75.0%" : k === 22 ? "91.6%" : "99.9%"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Gold Weight & Making Charges */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Gold Weight (g) *</label>
              <input
                type="number"
                step="0.1"
                min="0"
                placeholder="0.0"
                value={form.goldWeight || ""}
                onChange={(e) =>
                  set("goldWeight", parseFloat(e.target.value) || 0)
                }
                className="admin-input"
              />
              {errors.goldWeight && (
                <p className="text-red-400 text-xs mt-1">{errors.goldWeight}</p>
              )}
            </div>
            <div>
              <label className="admin-label">Making Charges (₹)</label>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={form.makingCharges || ""}
                onChange={(e) =>
                  set("makingCharges", parseInt(e.target.value) || 0)
                }
                className="admin-input"
              />
              <p className="text-white/30 text-xs mt-1">
                Labor &amp; design charges
              </p>
            </div>
          </div>

          {/* Price (auto-hint) */}
          <div>
            <label className="admin-label">Price (₹) *</label>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={form.price || ""}
              onChange={(e) => set("price", parseInt(e.target.value) || 0)}
              className="admin-input"
            />
            {/* Auto-suggested price */}
            {form.goldWeight > 0 &&
              (() => {
                const ratePerGram =
                  form.goldKarat === 18
                    ? goldRate.k18
                    : form.goldKarat === 24
                      ? goldRate.k24
                      : goldRate.k22;
                const suggested = Math.round(
                  form.goldWeight * ratePerGram + form.makingCharges,
                );
                return (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 mt-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-gold/70" />
                    <span className="text-xs text-white/40">
                      Suggested at current {form.goldKarat}K rate:{" "}
                      <button
                        type="button"
                        onClick={() => set("price", suggested)}
                        className="text-gold/80 hover:text-gold underline underline-offset-2 font-medium"
                      >
                        ₹{suggested.toLocaleString("en-IN")}
                      </button>
                    </span>
                  </motion.div>
                );
              })()}
            {errors.price && (
              <p className="text-red-400 text-xs mt-1">{errors.price}</p>
            )}
          </div>

          {/* Discounts */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Discount Amount (₹)</label>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={form.discountAmount || ""}
                onChange={(e) =>
                  set("discountAmount", parseInt(e.target.value) || 0)
                }
                className="admin-input"
              />
            </div>
            <div>
              <label className="admin-label">Discount (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                placeholder="0"
                value={form.discountPercentage || ""}
                onChange={(e) =>
                  set("discountPercentage", parseInt(e.target.value) || 0)
                }
                className="admin-input"
              />
            </div>
          </div>

          {/* Stock */}
          <div>
            <label className="admin-label">Stock Quantity *</label>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={form.stock || ""}
              onChange={(e) => {
                const val = parseInt(e.target.value) || 0;
                set("stock", val);
                set("availability", val > 0 ? "Available" : "Out of Stock");
              }}
              className="admin-input"
            />
            {errors.stock && (
              <p className="text-red-400 text-xs mt-1">{errors.stock}</p>
            )}
          </div>

          {/* Hallmark & Availability */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Hallmark Status</label>
              <div className="flex gap-3 mt-2">
                {[true, false].map((val) => (
                  <label
                    key={String(val)}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <div
                      onClick={() => set("hallmark", val)}
                      className={`w-4 h-4 rounded border-2 flex items-center justify-center cursor-pointer transition-colors ${
                        form.hallmark === val
                          ? "border-gold bg-gold"
                          : "border-white/30"
                      }`}
                    >
                      {form.hallmark === val && (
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
                      {val ? "Yes" : "No"}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="admin-label">Availability</label>
              <div className="relative mt-1">
                <select
                  value={form.availability}
                  onChange={(e) =>
                    set(
                      "availability",
                      e.target.value as Product["availability"],
                    )
                  }
                  className="admin-select text-sm py-2 cursor-pointer"
                >
                  <option value="Available" className="bg-jet">
                    Available
                  </option>
                  <option value="Out of Stock" className="bg-jet">
                    Out of Stock
                  </option>
                </select>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="admin-label">Description *</label>
            <textarea
              placeholder="Describe the product in detail..."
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

        {/* Right Column — Image Upload */}
        <div>
          <label className="admin-label">Product Image *</label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className={`relative border-2 border-dashed rounded-xl cursor-pointer transition-all duration-200 group ${
              errors.image
                ? "border-red-500/50"
                : "border-white/10 hover:border-gold/40"
            }`}
          >
            {imagePreview ? (
              <div className="relative aspect-square">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                  <p className="text-white text-sm font-medium">
                    Click to change image
                  </p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setImagePreview("");
                    set("image", "");
                  }}
                  className="absolute top-3 right-3 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="aspect-square flex flex-col items-center justify-center gap-4 p-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center"
                >
                  <Upload className="w-7 h-7 text-gold/60" />
                </motion.div>
                <div className="text-center">
                  <p className="text-white/60 text-sm font-medium">
                    Click to upload image
                  </p>
                  <p className="text-white/30 text-xs mt-1">
                    PNG, JPG, WEBP up to 5MB
                  </p>
                </div>
                <div className="flex items-center gap-2 text-white/20">
                  <div className="h-px w-12 bg-white/10" />
                  <ImageIcon className="w-4 h-4" />
                  <div className="h-px w-12 bg-white/10" />
                </div>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
          {errors.image && (
            <p className="text-red-400 text-xs mt-1">{errors.image}</p>
          )}

          {/* Image URL Option */}
          <div className="mt-4">
            <label className="admin-label">Or paste image URL</label>
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              value={form.image.startsWith("data:") ? "" : form.image}
              onChange={(e) => {
                set("image", e.target.value);
                setImagePreview(e.target.value);
              }}
              className="admin-input text-sm"
            />
          </div>
        </div>
      </div>

      {/* Form Actions */}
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
