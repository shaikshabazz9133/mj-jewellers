"use client";

import { motion } from "framer-motion";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  color?: "gold" | "blue" | "green" | "purple";
  index?: number;
}

const colorMap = {
  gold: {
    bg: "bg-gold/10",
    border: "border-gold/20",
    icon: "text-gold bg-gold/15",
    value: "text-gold",
    trend: "text-gold/70",
  },
  blue: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    icon: "text-blue-400 bg-blue-500/15",
    value: "text-blue-400",
    trend: "text-blue-400/70",
  },
  green: {
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    icon: "text-green-400 bg-green-500/15",
    value: "text-green-400",
    trend: "text-green-400/70",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    icon: "text-purple-400 bg-purple-500/15",
    value: "text-purple-400",
    trend: "text-purple-400/70",
  },
};

export function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = "gold",
  index = 0,
}: DashboardCardProps) {
  const colors = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`${colors.bg} ${colors.border} border rounded-xl p-5 hover:border-opacity-50 transition-all duration-300`}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-10 h-10 ${colors.icon} rounded-lg flex items-center justify-center`}
        >
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-xs ${trend.value >= 0 ? "text-green-400" : "text-red-400"}`}
          >
            {trend.value >= 0 ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            <span>{Math.abs(trend.value)}%</span>
          </div>
        )}
      </div>

      <div>
        <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
          {title}
        </p>
        <p className={`text-2xl font-bold ${colors.value}`}>{value}</p>
        {subtitle && <p className="text-white/30 text-xs mt-1">{subtitle}</p>}
        {trend && (
          <p className={`text-xs mt-1 ${colors.trend}`}>{trend.label}</p>
        )}
      </div>
    </motion.div>
  );
}
