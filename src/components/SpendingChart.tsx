"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

// Mock spending history data
const historicalData = {
  "30d": [
    { date: "May 01", AWS: 310, GCP: 120, Vercel: 45 },
    { date: "May 03", AWS: 315, GCP: 125, Vercel: 45 },
    { date: "May 05", AWS: 330, GCP: 120, Vercel: 47 },
    { date: "May 07", AWS: 320, GCP: 130, Vercel: 46 },
    { date: "May 09", AWS: 322, GCP: 128, Vercel: 48 },
    { date: "May 11", AWS: 345, GCP: 135, Vercel: 50 },
    { date: "May 13", AWS: 350, GCP: 140, Vercel: 52 },
    { date: "May 15", AWS: 360, GCP: 138, Vercel: 52 },
    { date: "May 17", AWS: 380, GCP: 145, Vercel: 55 },
    { date: "May 19", AWS: 395, GCP: 150, Vercel: 58 },
    { date: "May 21", AWS: 520, GCP: 165, Vercel: 60 }, // Spike!
    { date: "May 23", AWS: 410, GCP: 155, Vercel: 62 },
    { date: "May 25", AWS: 390, GCP: 152, Vercel: 64 }
  ],
  "7d": [
    { date: "May 19", AWS: 395, GCP: 150, Vercel: 58 },
    { date: "May 20", AWS: 400, GCP: 160, Vercel: 59 },
    { date: "May 21", AWS: 520, GCP: 165, Vercel: 60 },
    { date: "May 22", AWS: 430, GCP: 158, Vercel: 61 },
    { date: "May 23", AWS: 410, GCP: 155, Vercel: 62 },
    { date: "May 24", AWS: 395, GCP: 150, Vercel: 63 },
    { date: "May 25", AWS: 390, GCP: 152, Vercel: 64 }
  ]
};

export const SpendingChart: React.FC = () => {
  const [range, setRange] = useState<"7d" | "30d">("30d");
  const data = historicalData[range];

  // Sum values for tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const awsVal = payload[0].value;
      const gcpVal = payload[1].value;
      const vercelVal = payload[2].value;
      const total = awsVal + gcpVal + vercelVal;

      return (
        <div className="rounded-xl border border-white/8 bg-[#161B26] p-4 shadow-xl backdrop-blur-md text-xs space-y-1.5">
          <p className="font-semibold text-white">{label}</p>
          <div className="flex items-center gap-4 justify-between">
            <span className="text-gray-400 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-500" /> AWS
            </span>
            <span className="font-bold text-white">${awsVal}</span>
          </div>
          <div className="flex items-center gap-4 justify-between">
            <span className="text-gray-400 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> GCP
            </span>
            <span className="font-bold text-white">${gcpVal}</span>
          </div>
          <div className="flex items-center gap-4 justify-between">
            <span className="text-gray-400 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-purple-500" /> Vercel
            </span>
            <span className="font-bold text-white">${vercelVal}</span>
          </div>
          <div className="border-t border-white/5 pt-1.5 mt-1.5 flex items-center justify-between font-semibold">
            <span className="text-white">Daily Spend</span>
            <span className="text-blue-400">${total}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full justify-between">
      {/* Header Selector */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold text-white">Daily Spending Trend</h3>
          <p className="text-[11px] text-gray-400">Multi-cloud aggregate cost distribution</p>
        </div>

        {/* Range Buttons */}
        <div className="flex items-center gap-1.5 rounded-lg bg-white/3 border border-white/5 p-0.5">
          {(["7d", "30d"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition ${
                range === r ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Recharts Area Chart */}
      <div className="flex-1 w-full h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="colorAws" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorGcp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorVercel" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A855F7" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" vertical={false} />

            <XAxis
              dataKey="date"
              stroke="#4B5563"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#4B5563"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              dx={-5}
              tickFormatter={(v) => `$${v}`}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255, 255, 255, 0.08)", strokeWidth: 1 }} />

            <Area
              type="monotone"
              dataKey="AWS"
              stroke="#3B82F6"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#colorAws)"
              stackId="1"
            />
            <Area
              type="monotone"
              dataKey="GCP"
              stroke="#10B981"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#colorGcp)"
              stackId="1"
            />
            <Area
              type="monotone"
              dataKey="Vercel"
              stroke="#A855F7"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#colorVercel)"
              stackId="1"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
export default SpendingChart;
