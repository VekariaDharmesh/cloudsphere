"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import GlowCard from "@/components/GlowCard";
import { useCloudState } from "@/context/CloudStateContext";
import {
  BarChart3,
  Calendar,
  Sparkles,
  TrendingUp,
  Cpu,
  Coins,
  ArrowRight,
  Activity,
  Layers,
  ChevronDown
} from "lucide-react";
import { motion } from "framer-motion";
import {
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
  BarChart
} from "recharts";

// Forecast Composed Data (Historical + Projected + Confidence Bounds)
const forecastData = [
  { name: "May 10", spend: 420, forecast: null, upper: null, lower: null },
  { name: "May 13", spend: 440, forecast: null, upper: null, lower: null },
  { name: "May 16", spend: 435, forecast: null, upper: null, lower: null },
  { name: "May 19", spend: 460, forecast: null, upper: null, lower: null },
  { name: "May 22", spend: 485, forecast: null, upper: null, lower: null },
  { name: "May 25", spend: 495, forecast: 495, upper: 495, lower: 495 }, // Pivot Date
  { name: "May 28 (F)", spend: null, forecast: 510, upper: 530, lower: 495 },
  { name: "May 31 (F)", spend: null, forecast: 520, upper: 545, lower: 500 },
  { name: "Jun 03 (F)", spend: null, forecast: 535, upper: 560, lower: 510 },
  { name: "Jun 06 (F)", spend: null, forecast: 545, upper: 580, lower: 515 },
  { name: "Jun 09 (F)", spend: null, forecast: 550, upper: 595, lower: 520 }
];

// Service Category Bar Data
const segmentationData = [
  { name: "AWS EC2 Compute", Active: 3100, Idle: 1200, Savings: 400 },
  { name: "AWS RDS Postgres", Active: 2200, Idle: 1400, Savings: 220 },
  { name: "Vercel Edge Teams", Active: 1950, Idle: 200, Savings: 50 },
  { name: "AWS S3 Assets", Active: 1300, Idle: 120, Savings: 0 },
  { name: "GCP BigQuery", Active: 1400, Idle: 250, Savings: 0 }
];

// Regional Spend Data
const regionData = [
  { region: "us-east-1 (N. Virginia)", cost: 6489, nodes: 42, provider: "AWS" },
  { region: "eu-west-1 (Ireland)", cost: 3494, nodes: 28, provider: "AWS" },
  { region: "Edge Network (CDN)", cost: 2496, nodes: 14, provider: "Vercel" },
  { region: "us-central1 (Iowa)", cost: 1650, nodes: 10, provider: "GCP" }
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<"24h" | "7d" | "30d" | "90d">("30d");

  // Grid efficiency heatmap nodes (16 nodes, representing Kubernetes server core density)
  const heatmapNodes = [
    { id: 1, name: "k8s-core-1", cpu: 85, status: "optimal" },
    { id: 2, name: "k8s-core-2", cpu: 92, status: "optimal" },
    { id: 3, name: "k8s-core-3", cpu: 22, status: "idle" }, // Underutilized!
    { id: 4, name: "k8s-core-4", cpu: 78, status: "optimal" },
    { id: 5, name: "db-replica-1", cpu: 18, status: "idle" }, // Underutilized!
    { id: 6, name: "db-replica-2", cpu: 81, status: "optimal" },
    { id: 7, name: "api-gw-1", cpu: 65, status: "optimal" },
    { id: 8, name: "api-gw-2", cpu: 96, status: "heavy" }, // Load spike
    { id: 9, name: "worker-node-1", cpu: 45, status: "optimal" },
    { id: 10, name: "worker-node-2", cpu: 52, status: "optimal" },
    { id: 11, name: "cache-redis-1", cpu: 14, status: "idle" }, // Underutilized!
    { id: 12, name: "cache-redis-2", cpu: 74, status: "optimal" },
    { id: 13, name: "edge-router-1", cpu: 88, status: "optimal" },
    { id: 14, name: "edge-router-2", cpu: 91, status: "optimal" },
    { id: 15, name: "auth-crypt-1", cpu: 98, status: "heavy" },
    { id: 16, name: "search-cluster-1", cpu: 32, status: "idle" }
  ];

  const CustomForecastTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const isProjected = payload[0]?.payload.spend === null;
      return (
        <div className="rounded-lg border border-white/8 bg-[#141517] p-3 shadow-md text-xs space-y-1">
          <p className="font-semibold text-white">{payload[0].payload.name}</p>
          {!isProjected ? (
            <div className="flex items-center gap-4 justify-between">
              <span className="text-gray-400">Daily Spend</span>
              <span className="font-bold text-blue-400">${payload[0].value}/day</span>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4 justify-between">
                <span className="text-emerald-400 font-semibold">Forecasted Spend</span>
                <span className="font-bold text-emerald-400">${payload[1].value}/day</span>
              </div>
              <div className="text-[9px] text-gray-500 border-t border-white/5 pt-1 mt-1 font-mono">
                Bounds: ${payload[0].value[0]} - ${payload[0].value[1]}
              </div>
            </>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex h-screen bg-[#0C0D0E] text-[#EDEDEF] overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto relative">
        {/* Top Header */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-[#0C0D0E]/60 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4.5 w-4.5 text-blue-500" />
            <span className="text-xs font-semibold text-white">Cost Analytics & Forecasts</span>
          </div>

          {/* Time range switchers */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded bg-white/3 border border-white/5 p-0.5">
              {(["24h", "7d", "30d", "90d"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setTimeRange(r)}
                  className={`rounded px-2.5 py-1 text-[10px] font-semibold transition ${
                    timeRange === r ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Analytics Layout */}
        <main className="flex-1 p-6 space-y-6 max-w-6xl mx-auto w-full">
          {/* Top Prediction Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <GlowCard className="p-4 border-white/5 bg-[#141517] text-xs">
              <span className="text-[10px] uppercase text-gray-500 tracking-wider font-semibold">Spend Projection</span>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-xl font-bold text-white">$14,560</span>
                <span className="text-[9px] font-semibold text-amber-500 border border-amber-500/20 bg-amber-500/10 px-1.5 py-0.2 rounded font-mono">
                  +4.8% growth
                </span>
              </div>
              <p className="text-gray-400 mt-2 leading-relaxed text-[11px]">
                Estimated cloud bill totals in the next 30 days based on active resource load in eu-west-1.
              </p>
            </GlowCard>

            <GlowCard className="p-4 border-white/5 bg-[#141517] text-xs">
              <span className="text-[10px] uppercase text-gray-500 tracking-wider font-semibold">Autonomous Recovery</span>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-xl font-bold text-emerald-400">$1,240</span>
                <span className="text-[9px] font-semibold text-emerald-400 border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.2 rounded font-mono">
                  89% target
                </span>
              </div>
              <p className="text-gray-400 mt-2 leading-relaxed text-[11px]">
                Recovered funds committed back to cloud plans through automated downscaling cycles.
              </p>
            </GlowCard>

            <GlowCard className="p-4 border-white/5 bg-[#141517] text-xs">
              <span className="text-[10px] uppercase text-gray-500 tracking-wider font-semibold">Compute Core Density</span>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="text-xl font-bold text-white">74.2%</span>
                <span className="text-[9px] font-semibold text-blue-400 border border-blue-500/20 bg-blue-500/10 px-1.5 py-0.2 rounded font-mono">
                  Standard core
                </span>
              </div>
              <p className="text-gray-400 mt-2 leading-relaxed text-[11px]">
                Aggregate cluster utilization score. Staged DB replica instances remain underutilized.
              </p>
            </GlowCard>
          </div>

          {/* Composed Forecasting Chart */}
          <GlowCard className="p-5 border-white/5 bg-[#141517]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Cost Forecast Timeline</h3>
                  <p className="text-[10px] text-gray-500 mt-0.5">Statistical cost forecasting using historical regression bounds</p>
                </div>
                <div className="text-[9px] text-gray-500 font-mono">
                  ENGINE: AR-PROP-V2
                </div>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={forecastData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.02)" vertical={false} />
                    <XAxis dataKey="name" fontSize={8} stroke="#555" tickLine={false} axisLine={false} />
                    <YAxis fontSize={8} stroke="#555" tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                    <Tooltip content={<CustomForecastTooltip />} />

                    {/* Area Confidence Interval */}
                    <Area
                      type="monotone"
                      dataKey={(d) => [d.lower, d.upper]}
                      stroke="none"
                      fill="rgba(16, 185, 129, 0.04)"
                      name="Confidence Bound"
                    />

                    {/* Actual Spend solid line */}
                    <Line
                      type="monotone"
                      dataKey="spend"
                      stroke="#3B82F6"
                      strokeWidth={1.5}
                      dot={{ fill: "#3B82F6", r: 3 }}
                      name="Actual Daily Spend"
                    />

                    {/* Forecasted dotted line */}
                    <Line
                      type="monotone"
                      dataKey="forecast"
                      stroke="#10B981"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      dot={{ fill: "#10B981", r: 3 }}
                      name="Projected Trend"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          </GlowCard>

          {/* Regional usage chart table & Compute node efficiency matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            
            {/* Compute Efficiency Grid Heatmap */}
            <GlowCard className="p-5 border-white/5 bg-[#141517] flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Compute Core Heatmap</h3>
                <p className="text-[10px] text-gray-500 mt-0.5">CPU/RAM utilization matrix representing active Kubernetes nodes</p>

                {/* Heatmap Grid */}
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {heatmapNodes.map((node) => {
                    let cellColor = "";
                    if (node.status === "idle") cellColor = "bg-yellow-500/10 border-yellow-500/20 text-yellow-400";
                    else if (node.status === "heavy") cellColor = "bg-red-500/10 border-red-500/20 text-red-400";
                    else cellColor = "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";

                    return (
                      <div
                        key={node.id}
                        className={`aspect-square border rounded flex flex-col items-center justify-center p-1 text-[9px] font-semibold text-center select-none cursor-pointer transition ${cellColor}`}
                        title={`${node.name}: ${node.cpu}% CPU utilization (${node.status})`}
                      >
                        <span className="font-mono">{node.cpu}%</span>
                        <span className="text-[8px] text-gray-500 font-normal truncate max-w-full block">{node.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Legends */}
              <div className="border-t border-white/5 pt-3.5 mt-4 flex justify-between items-center text-[9px] text-gray-500">
                <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Optimal</span>
                <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-yellow-500" /> Idle</span>
                <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-red-500" /> Overload</span>
              </div>
            </GlowCard>

            {/* Region usage breakdown table */}
            <GlowCard className="lg:col-span-2 p-5 border-white/5 bg-[#141517] flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Region Usage Breakdown</h3>
                <p className="text-[10px] text-gray-500 mt-0.5">Global distribution of compute assets and cost metrics</p>

                <div className="mt-4 border border-white/5 rounded-lg overflow-hidden text-[10px] font-mono">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-white/5 bg-white/2 text-gray-500 text-left font-sans">
                        <th className="px-3 py-2">Region Core</th>
                        <th className="px-3 py-2">Provider</th>
                        <th className="px-3 py-2 text-right">Nodes</th>
                        <th className="px-3 py-2 text-right">Monthly Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/4 text-gray-400">
                      {regionData.map((row, i) => (
                        <tr key={i} className="hover:bg-white/2">
                          <td className="px-3 py-2 text-white font-sans font-semibold">{row.region}</td>
                          <td className="px-3 py-2">{row.provider}</td>
                          <td className="px-3 py-2 text-right text-gray-400">{row.nodes} cores</td>
                          <td className="px-3 py-2 text-right text-white font-semibold">${row.cost.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 text-center mt-4">
                <span className="text-[10px] text-gray-500 font-medium font-sans">
                  Total Regional Spend Aggregate: <span className="font-semibold text-white">$14,129.00</span>
                </span>
              </div>
            </GlowCard>
          </div>

          {/* Service Cost Segmentation bar chart */}
          <GlowCard className="p-5 border-white/5 bg-[#141517]">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Service Category waste segmentation</h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={segmentationData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.02)" vertical={false} />
                  <XAxis dataKey="name" fontSize={8} stroke="#555" tickLine={false} axisLine={false} />
                  <YAxis fontSize={8} stroke="#555" tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                  <Tooltip contentStyle={{ backgroundColor: "#141517", borderColor: "#222", fontSize: "9px" }} />
                  <Legend verticalAlign="top" height={28} iconSize={6} wrapperStyle={{ fontSize: "9px" }} />
                  <Bar dataKey="Active" fill="#3B82F6" radius={[2, 2, 0, 0]} barSize={10} />
                  <Bar dataKey="Idle" fill="#D97706" radius={[2, 2, 0, 0]} barSize={10} />
                  <Bar dataKey="Savings" fill="#10B981" radius={[2, 2, 0, 0]} barSize={10} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlowCard>
        </main>
      </div>
    </div>
  );
}
