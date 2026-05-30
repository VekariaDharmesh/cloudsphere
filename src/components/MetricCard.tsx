"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { GlowCard } from "./GlowCard";
import { motion } from "framer-motion";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  change: number; // positive or negative percentage
  changeText: string;
  isTicking?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon: Icon,
  change,
  changeText,
  isTicking = false,
}) => {
  const isPositive = change >= 0;

  return (
    <GlowCard className="flex flex-col justify-between p-4 h-full border-white/5 bg-[#141517] hover:border-white/10">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-wide text-gray-500 uppercase">{title}</span>
        <div className="flex h-7 w-7 items-center justify-center rounded border border-white/5 bg-white/2 text-gray-400">
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <div className="relative flex items-center">
          <span className="text-xl font-bold tracking-tight text-white select-none">
            {value}
          </span>
          {isTicking && (
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="ml-2 h-1.5 w-1.5 rounded-full bg-blue-500"
            />
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <span
          className={`rounded px-1.5 py-0.2 text-[9px] font-bold ${
            isPositive
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
          }`}
        >
          {isPositive ? "+" : ""}{change}%
        </span>
        <span className="text-[10px] text-gray-500">{changeText}</span>
      </div>
    </GlowCard>
  );
};
export default MetricCard;
