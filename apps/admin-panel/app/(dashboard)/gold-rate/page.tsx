"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Save,
  RefreshCw,
  Info,
  Package,
  CheckCircle,
  Minus,
  Calculator,
} from "lucide-react";
import { useStore } from "@/lib/store";
import type { GoldRate } from "@/lib/store";

/* â”€â”€â”€ karat metadata â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const KARATS = [
  {
    key: "k18" as const,
    label: "18K",
    purity: "75.0%",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
  },
  {
    key: "k22" as const,
    label: "22K",
    purity: "91.6%",
    color: "text-gold",
    bg: "bg-gold/10",
    border: "border-gold/30",
  },
  {
    key: "k24" as const,
    label: "24K",
    purity: "99.9%",
    color: "text-yellow-300",
    bg: "bg-yellow-300/10",
    border: "border-yellow-300/30",
  },
] as const;

function fmt(n: number) {
  return (n ?? 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

export default function GoldRatePage() {
  const { goldRate, setGoldRate, products, isLoaded } = useStore();

  const [inputMode, setInputMode] = useState<"gram" | "10gram">("gram");
  const [editMode, setEditMode] = useState<"auto" | "manual">("auto");

  const [baseInput, setBaseInput] = useState("");
  const [manualInputs, setManualInputs] = useState({
    k18: "",
    k22: "",
    k24: "",
  });
  const [saved, setSaved] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  if (!isLoaded) return null;

  function deriveRates(): Omit<GoldRate, "updatedAt"> | null {
    if (editMode === "auto") {
      const base22 = parseFloat(baseInput);
      if (isNaN(base22) || base22 <= 0) return null;
      const perGram22 = inputMode === "gram" ? base22 : base22 / 10;
      return {
        k18: Math.round(perGram22 * (18 / 22) * 100) / 100,
        k22: Math.round(perGram22 * 100) / 100,
        k24: Math.round(perGram22 * (24 / 22) * 100) / 100,
      };
    } else {
      const k18 = parseFloat(manualInputs.k18);
      const k22 = parseFloat(manualInputs.k22);
      const k24 = parseFloat(manualInputs.k24);
      if ([k18, k22, k24].some((v) => isNaN(v) || v <= 0)) return null;
      return {
        k18: inputMode === "gram" ? k18 : Math.round((k18 / 10) * 100) / 100,
        k22: inputMode === "gram" ? k22 : Math.round((k22 / 10) * 100) / 100,
        k24: inputMode === "gram" ? k24 : Math.round((k24 / 10) * 100) / 100,
      };
    }
  }

  const newRates = deriveRates();

  const handleSave = () => {
    if (!newRates) return;
    setGoldRate(newRates);
    setSaved(true);
    setBaseInput("");
    setManualInputs({ k18: "", k22: "", k24: "" });
    setShowPreview(false);
    setTimeout(() => setSaved(false), 3500);
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">Gold Rate Management</h1>
        <p className="text-white/40 text-sm mt-1">
          Last updated:{" "}
          <span className="text-white/60">{goldRate.updatedAt || "—"}</span>
          &nbsp;·&nbsp;Updating will recalculate prices for{" "}
          <span className="text-gold font-medium">
            {products.length} products
          </span>
        </p>
      </motion.div>

      {/* Success Banner */}
      <AnimatePresence>
        {saved && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-4 py-3"
          >
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="text-emerald-300 text-sm font-medium">
              Gold rates updated! All <strong>{products.length}</strong> product
              prices recalculated.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Current Rate Cards — 3 karats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {KARATS.map(({ key, label, purity, color, bg, border }, i) => {
          const perGram = goldRate[key];
          const per10g = perGram * 10;
          const perTola = Math.round(perGram * 11.664);
          const newRate = newRates ? newRates[key] : null;
          const diff = newRate !== null ? newRate - perGram : null;
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className={`relative overflow-hidden rounded-2xl border ${border} ${bg} p-5`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-xs font-bold uppercase tracking-widest ${color}`}
                >
                  {label} Gold
                </span>
                <span className="text-white/30 text-[10px]">{purity} pure</span>
              </div>
              <p className={`text-3xl font-bold ${color}`}>₹{fmt(perGram)}</p>
              <p className="text-white/40 text-xs mt-0.5">per gram</p>
              <div className="mt-3 pt-3 border-t border-white/5 grid grid-cols-2 gap-1 text-xs text-white/40">
                <div>
                  <span className="block text-white/60 font-medium">
                    ₹{fmt(per10g)}
                  </span>
                  <span>per 10g</span>
                </div>
                <div>
                  <span className="block text-white/60 font-medium">
                    ₹{fmt(perTola)}
                  </span>
                  <span>per tola</span>
                </div>
              </div>
              {diff !== null && diff !== 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`absolute top-3 right-3 flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    diff > 0
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {diff > 0 ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {diff > 0 ? "+" : ""}₹{fmt(Math.abs(diff))}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Update Form */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5"
      >
        <h2 className="text-white font-semibold text-base flex items-center gap-2">
          <Calculator className="w-4 h-4 text-gold" />
          Update Gold Rates
        </h2>

        {/* Toggles row */}
        <div className="flex flex-wrap gap-3">
          <div className="flex gap-1 bg-white/5 rounded-lg p-1">
            {(["gram", "10gram"] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setInputMode(m);
                  setBaseInput("");
                  setManualInputs({ k18: "", k22: "", k24: "" });
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  inputMode === m
                    ? "bg-gold text-jet"
                    : "text-white/50 hover:text-white"
                }`}
              >
                Per {m === "gram" ? "Gram" : "10 Grams"}
              </button>
            ))}
          </div>
          <div className="flex gap-1 bg-white/5 rounded-lg p-1">
            {(["auto", "manual"] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setEditMode(m);
                  setBaseInput("");
                  setManualInputs({ k18: "", k22: "", k24: "" });
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  editMode === m
                    ? "bg-white/15 text-white"
                    : "text-white/50 hover:text-white"
                }`}
              >
                {m === "auto" ? "Auto (22K base)" : "Enter all 3 separately"}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <AnimatePresence mode="wait">
          {editMode === "auto" ? (
            <motion.div
              key="auto"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-4"
            >
              <div className="max-w-xs">
                <label className="admin-label">
                  22K Rate ({inputMode === "gram" ? "₹/gram" : "₹/10g"}) *
                </label>
                <div className="relative mt-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 font-medium text-sm">
                    ₹
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    placeholder={
                      inputMode === "gram" ? "e.g. 14621.75" : "e.g. 146217.50"
                    }
                    value={baseInput}
                    onChange={(e) => setBaseInput(e.target.value)}
                    className="admin-input pl-7"
                  />
                </div>
              </div>
              {newRates && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap gap-2"
                >
                  {KARATS.map(({ key, label, color }) => (
                    <div
                      key={key}
                      className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2 text-sm"
                    >
                      <Minus className="w-3 h-3 text-white/20" />
                      <span className="text-white/40">{label}:</span>
                      <span className={`font-semibold ${color}`}>
                        ₹
                        {fmt(
                          inputMode === "gram"
                            ? newRates[key]
                            : newRates[key] * 10,
                        )}
                        <span className="text-white/30 font-normal text-xs ml-1">
                          /{inputMode === "gram" ? "g" : "10g"}
                        </span>
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="manual"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {KARATS.map(({ key, label, purity, color, border }) => (
                <div key={key}>
                  <label className="admin-label flex items-center gap-1.5">
                    <span className={`text-xs font-bold ${color}`}>
                      {label}
                    </span>
                    <span className="text-white/30 text-[10px]">
                      ({purity}) — {inputMode === "gram" ? "₹/g" : "₹/10g"}
                    </span>
                  </label>
                  <div className={`relative mt-1 rounded-xl ring-1 ${border}`}>
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 text-sm">
                      ₹
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      placeholder={
                        inputMode === "gram"
                          ? key === "k18"
                            ? "11963"
                            : key === "k22"
                              ? "14622"
                              : "15950"
                          : key === "k18"
                            ? "119630"
                            : key === "k22"
                              ? "146220"
                              : "159500"
                      }
                      value={manualInputs[key]}
                      onChange={(e) =>
                        setManualInputs((p) => ({
                          ...p,
                          [key]: e.target.value,
                        }))
                      }
                      className="admin-input pl-7 bg-transparent border-0 ring-0 focus:ring-0"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info */}
        <div className="flex items-start gap-3 bg-gold/5 border border-gold/15 rounded-xl px-4 py-3">
          <Info className="w-4 h-4 text-gold/60 shrink-0 mt-0.5" />
          <p className="text-sm text-white/50">
            Formula:{" "}
            <span className="text-gold/80 font-medium">
              Price = Gold Weight × Karat Rate + Making Charges
            </span>
            . Each product uses its assigned karat (18K / 22K / 24K).
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            disabled={!newRates}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 text-white/60 hover:text-white hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-medium"
          >
            <RefreshCw className="w-4 h-4" />
            {showPreview ? "Hide" : "Preview"} Price Changes
          </button>
          <button
            onClick={handleSave}
            disabled={!newRates}
            className="flex items-center gap-2 px-5 py-2.5 bg-gold text-jet font-semibold rounded-xl hover:bg-gold/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            Apply to All Products
          </button>
        </div>
      </motion.div>

      {/* Price Preview Table */}
      <AnimatePresence>
        {showPreview && newRates && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center gap-2">
              <Package className="w-4 h-4 text-gold" />
              <h3 className="text-white font-semibold text-sm">
                Price Preview — {products.length} products
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/8">
                    {[
                      "Product",
                      "Karat",
                      "Weight",
                      "Making",
                      "Current",
                      "New Price",
                    ].map((h) => (
                      <th
                        key={h}
                        className={`py-3 text-white/35 font-medium text-xs uppercase tracking-wider ${
                          h === "Product" ? "text-left px-5" : "text-right px-4"
                        }`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((product, i) => {
                    const karat = product.goldKarat ?? 22;
                    const rateKey = `k${karat}` as keyof typeof newRates;
                    const ratePerGram = newRates[rateKey];
                    const newPrice = Math.round(
                      product.goldWeight * ratePerGram +
                        (product.makingCharges ?? 0),
                    );
                    const diff = newPrice - product.price;
                    const karatMeta = KARATS.find((k) => k.key === rateKey);
                    return (
                      <motion.tr
                        key={product.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.03 }}
                        className="border-b border-white/5 last:border-0 hover:bg-white/3 transition-colors"
                      >
                        <td className="px-5 py-3 text-white/80 font-medium">
                          {product.name}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded-full ${karatMeta?.bg ?? ""} ${karatMeta?.color ?? "text-gold"}`}
                          >
                            {karat}K
                          </span>
                        </td>
                        <td className="px-4 py-3 text-white/45 text-right">
                          {product.goldWeight}g
                        </td>
                        <td className="px-4 py-3 text-white/45 text-right">
                          ₹
                          {(product.makingCharges ?? 0).toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3 text-white/55 text-right">
                          ₹{product.price.toLocaleString("en-IN")}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <span
                            className={`font-semibold ${diff === 0 ? "text-white/60" : diff > 0 ? "text-emerald-400" : "text-red-400"}`}
                          >
                            ₹{newPrice.toLocaleString("en-IN")}
                          </span>
                          {diff !== 0 && (
                            <span
                              className={`ml-1.5 text-xs ${diff > 0 ? "text-emerald-500/70" : "text-red-500/70"}`}
                            >
                              ({diff > 0 ? "+" : ""}₹
                              {Math.abs(diff).toLocaleString("en-IN")})
                            </span>
                          )}
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
