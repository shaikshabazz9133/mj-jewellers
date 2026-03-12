"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Eye, EyeOff, Crown, Phone, Lock, AlertCircle } from "lucide-react";
import { loginAdmin } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ mobile: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.mobile.trim()) {
      setError("Mobile number is required.");
      return;
    }
    if (!/^\d{10}$/.test(form.mobile.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!form.password) {
      setError("Password is required.");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const success = loginAdmin(form.mobile.trim(), form.password);
    if (success) {
      router.push("/dashboard");
    } else {
      setError("Invalid mobile number or password. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-jet flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.02] rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gold/10 border border-gold/30 rounded-2xl mb-4"
          >
            <Crown className="w-8 h-8 text-gold" />
          </motion.div>
          <h1 className="text-3xl font-serif font-bold text-white mb-1">
            MJ <span className="text-gold">Jewellers</span>
          </h1>
          <p className="text-white/40 text-sm">Admin Panel — Secure Access</p>
        </div>

        {/* Login Card */}
        <div className="bg-jet-light border border-white/10 rounded-2xl p-8 shadow-dark">
          <h2 className="text-xl font-semibold text-white mb-6">
            Sign in to continue
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Mobile Number */}
            <div>
              <label className="admin-label">Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={form.mobile}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, mobile: e.target.value }))
                  }
                  className="admin-input pl-10"
                  maxLength={10}
                  autoComplete="tel"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="admin-label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  className="admin-input pl-10 pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <p className="text-red-400 text-sm">{error}</p>
              </motion.div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gold flex items-center justify-center gap-2 py-3 text-base mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-jet border-t-transparent rounded-full animate-spin" />
                  Signing In...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-6 p-4 bg-gold/5 border border-gold/20 rounded-lg">
            <p className="text-xs text-white/40 text-center mb-2 uppercase tracking-wider">
              Demo Credentials
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-center">
              <div className="bg-white/5 rounded px-3 py-2">
                <span className="text-white/30 block">Mobile</span>
                <span className="text-gold font-mono">9876543210</span>
              </div>
              <div className="bg-white/5 rounded px-3 py-2">
                <span className="text-white/30 block">Password</span>
                <span className="text-gold font-mono">admin123</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-white/20 text-xs mt-6">
          © 2025 MJ Jewellers. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
