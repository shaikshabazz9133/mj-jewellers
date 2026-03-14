"use client";

import { motion, AnimatePresence } from "framer-motion";

interface PageLoaderProps {
  show: boolean;
}

const PARTICLES = [
  { x: -72, y: -88, delay: 0.1, size: 3 },
  { x: 76, y: -72, delay: 0.4, size: 2 },
  { x: -90, y: 10, delay: 0.6, size: 2.5 },
  { x: 88, y: 22, delay: 0.2, size: 2 },
  { x: -38, y: 96, delay: 0.5, size: 3 },
  { x: 55, y: 90, delay: 0.7, size: 2 },
  { x: -68, y: -28, delay: 0.8, size: 1.5 },
  { x: 64, y: -48, delay: 0.3, size: 2.5 },
];

export function PageLoader({ show }: PageLoaderProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeOut" } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, #1c1400 0%, #0a0a0a 65%)",
          }}
        >
          {/* Ambient glow orb */}
          <div
            className="absolute w-[480px] h-[480px] rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(212,175,55,0.18) 0%, transparent 70%)",
              filter: "blur(50px)",
            }}
          />

          {/* Spinner group */}
          <div
            className="relative flex items-center justify-center"
            style={{ width: 200, height: 200 }}
          >
            {/* Outer spinning arc */}
            <motion.svg
              className="absolute inset-0"
              viewBox="0 0 200 200"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
            >
              <defs>
                <linearGradient id="arc1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d4af37" stopOpacity="0" />
                  <stop offset="50%" stopColor="#f0d060" />
                  <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="url(#arc1)"
                strokeWidth="1.8"
                strokeDasharray="90 480"
                strokeLinecap="round"
              />
            </motion.svg>

            {/* Middle counter-rotating arc */}
            <motion.svg
              className="absolute inset-0"
              viewBox="0 0 200 200"
              animate={{ rotate: -360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <defs>
                <linearGradient id="arc2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b8960c" stopOpacity="0" />
                  <stop offset="50%" stopColor="#d4af37" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#b8960c" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="100"
                cy="100"
                r="74"
                fill="none"
                stroke="url(#arc2)"
                strokeWidth="1"
                strokeDasharray="45 420"
                strokeLinecap="round"
              />
            </motion.svg>

            {/* Sparkle particles */}
            {PARTICLES.map((p, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  background: "#d4af37",
                  left: "50%",
                  top: "50%",
                  marginLeft: -p.size / 2,
                  marginTop: -p.size / 2,
                  x: p.x,
                  y: p.y,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0.5, 1.8, 0.5],
                  x: [p.x, p.x + (i % 2 === 0 ? -8 : 8), p.x],
                  y: [p.y, p.y - 22, p.y],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Center gem */}
            <motion.div
              className="relative z-10 flex items-center justify-center"
              style={{
                width: 88,
                height: 88,
                borderRadius: "50%",
                background: "radial-gradient(circle at 38% 32%, #2a1f00, #111)",
                border: "1px solid rgba(212,175,55,0.35)",
              }}
              animate={{
                boxShadow: [
                  "0 0 24px rgba(212,175,55,0.15), inset 0 0 16px rgba(212,175,55,0.08)",
                  "0 0 48px rgba(212,175,55,0.35), inset 0 0 28px rgba(212,175,55,0.18)",
                  "0 0 24px rgba(212,175,55,0.15), inset 0 0 16px rgba(212,175,55,0.08)",
                ],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg viewBox="0 0 44 44" className="w-10 h-10" fill="none">
                <defs>
                  <linearGradient id="gemFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f0d060" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#b8960c" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                {/* Diamond facets fill */}
                <motion.polygon
                  points="22,4 40,18 22,40 4,18"
                  fill="url(#gemFill)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.3, 0.65, 0.3] }}
                  transition={{ duration: 2.4, repeat: Infinity }}
                />
                {/* Diamond outline - draw on mount */}
                <motion.polygon
                  points="22,4 40,18 22,40 4,18"
                  stroke="#d4af37"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
                {/* Horizontal cut line */}
                <motion.line
                  x1="4"
                  y1="18"
                  x2="40"
                  y2="18"
                  stroke="#d4af37"
                  strokeWidth="0.7"
                  strokeOpacity="0.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                />
                {/* Top facet lines */}
                <motion.line
                  x1="22"
                  y1="4"
                  x2="4"
                  y2="18"
                  stroke="#e8c84a"
                  strokeWidth="0.5"
                  strokeOpacity="0.35"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 1 }}
                />
                <motion.line
                  x1="22"
                  y1="4"
                  x2="40"
                  y2="18"
                  stroke="#e8c84a"
                  strokeWidth="0.5"
                  strokeOpacity="0.35"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 1.1 }}
                />
              </svg>
            </motion.div>
          </div>

          {/* Brand name — letter stagger */}
          <div className="mt-9 flex items-baseline gap-0">
            {["M", "J"].map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.5 + i * 0.1,
                  duration: 0.45,
                  ease: "easeOut",
                }}
                className="font-serif font-bold text-[#d4af37] text-3xl tracking-tight"
              >
                {ch}
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, scaleY: 0 }}
              animate={{ opacity: 1, scaleY: 1 }}
              transition={{ delay: 0.75, duration: 0.25 }}
              className="mx-2.5 text-gold/25 text-2xl font-thin select-none"
            >
              |
            </motion.span>
            {"Jewellers".split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.8 + i * 0.055,
                  duration: 0.35,
                  ease: "easeOut",
                }}
                className="font-serif text-white/75 text-xl tracking-wide"
              >
                {ch}
              </motion.span>
            ))}
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="text-white/20 text-[9px] tracking-[0.45em] uppercase mt-2 mb-9"
          >
            Fine Gold Jewellery
          </motion.p>

          {/* Shimmer progress bar */}
          <motion.div
            className="rounded-full overflow-hidden"
            style={{
              width: 140,
              height: 1.5,
              background: "rgba(255,255,255,0.06)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.div
              className="h-full w-1/2 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #d4af37, #f0d060, #d4af37, transparent)",
              }}
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{
                duration: 1.3,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 0.25,
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
