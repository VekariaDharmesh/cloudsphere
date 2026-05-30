"use client";

import React, { useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import MetricCard from "@/components/MetricCard";
import SpendingChart from "@/components/SpendingChart";
import GlowCard from "@/components/GlowCard";
import { useCloudState } from "@/context/CloudStateContext";
import {
  DollarSign,
  Cpu,
  Heart,
  Bot,
  Bell,
  Search,
  TrendingDown,
  Globe,
  Activity,
  Check,
  ChevronRight,
  AlertTriangle,
  ArrowRight,
  Database,
  Wallet
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
  const { kpis, alerts, deployments, services, activeWorkspace } = useCloudState();
  const [searchQuery, setSearchQuery] = useState("");
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [solvedAlerts, setSolvedAlerts] = useState<string[]>([]);
  const [optScoreDelta, setOptScoreDelta] = useState(0);

  // Handle clicking "Apply Optimization"
  const handleSolveAlert = (id: string) => {
    if (solvedAlerts.includes(id)) return;
    setSolvedAlerts((prev) => [...prev, id]);
    setOptScoreDelta((prev) => Math.min(8, prev + 4)); // Increase optimization rating
  };

  const activeAlerts = alerts.filter((alert) => !solvedAlerts.includes(alert.id));

  return (
    <div className="flex h-screen bg-[#0C0D0E] text-[#EDEDEF] overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto relative">
        {/* Top Header */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-[#0C0D0E]/60 backdrop-blur-md sticky top-0 z-20">
          {/* Workspace Title Indicator */}
          <div className="flex items-center gap-1 text-xs">
            <span className="text-gray-500 font-semibold uppercase tracking-wider">Console</span>
            <ChevronRight className="h-3.5 w-3.5 text-gray-700" />
            <span className="font-semibold text-white">{activeWorkspace.name}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* Search Box */}
            <div className="relative hidden md:block">
              <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-500" />
              <input
                type="text"
                placeholder="Search resources, metrics, logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-56 rounded border border-white/5 bg-white/2 pl-8 pr-3 py-1.5 text-xs text-white placeholder-gray-500 outline-none focus:border-white/12 focus:bg-white/4 transition"
              />
            </div>

            {/* Notification Drawer Trigger */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative rounded border border-white/5 bg-white/2 hover:bg-white/4 p-1.5 text-gray-400 hover:text-white transition"
              >
                <Bell className="h-3.5 w-3.5" />
                {activeAlerts.length > 0 && (
                  <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
                  </span>
                )}
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute right-0 mt-2 w-72 z-50 rounded-lg border border-white/8 bg-[#141517] p-2 shadow-lg"
                    >
                      <div className="flex items-center justify-between border-b border-white/5 pb-1.5 px-1.5 mb-1.5">
                        <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Cloud Alerts</span>
                        <span className="rounded bg-red-500/10 px-1 py-0.2 text-[8px] font-bold text-red-400 border border-red-500/20">
                          {activeAlerts.length} Alerts
                        </span>
                      </div>
                      
                      <div className="space-y-0.5 max-h-56 overflow-y-auto">
                        {activeAlerts.length === 0 ? (
                          <p className="text-[10px] text-gray-500 text-center py-4">No active infrastructure alerts.</p>
                        ) : (
                          activeAlerts.map((alert) => (
                            <div key={alert.id} className="p-1.5 hover:bg-white/3 rounded text-left text-xs transition">
                              <div className="flex items-center gap-1 font-semibold text-white">
                                {alert.severity === "critical" ? (
                                  <AlertTriangle className="h-3 w-3 text-red-400 shrink-0" />
                                ) : (
                                  <Bot className="h-3 w-3 text-emerald-400 shrink-0" />
                                )}
                                <span className="truncate">{alert.title}</span>
                              </div>
                              <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-2 leading-relaxed">{alert.description}</p>
                              <span className="text-[8px] text-gray-500 block mt-0.5">{alert.timestamp}</span>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile trigger */}
            <div className="h-6 w-6 rounded bg-gray-700 flex items-center justify-center font-bold text-[10px] text-white">
              U
            </div>
          </div>
        </header>

        {/* Dashboard Grid Workspace */}
        <main className="flex-1 p-6 space-y-6 max-w-6xl mx-auto w-full">
          {/* AI-Generated Clean Summary Panel */}
          <div className="rounded-lg border border-white/5 bg-[#141517] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
                <Bot className="h-4 w-4" />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-white">Active Cost Summary</p>
                <p className="text-gray-400 mt-0.5 leading-relaxed">
                  Staged resources are operating efficiently. We identified <span className="text-emerald-400 font-semibold">{activeAlerts.filter(a => a.potentialSavings).length} pending recommendations</span>, capable of recovering <span className="text-emerald-400 font-semibold">$300.00 / month</span> in aggregate.
                </p>
              </div>
            </div>
          </div>

          {/* KPI Dashboard Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Monthly Spend"
              value={`$${kpis.totalCost.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`}
              icon={DollarSign}
              change={-4.2}
              changeText="vs last month"
              isTicking={true}
            />
            <MetricCard
              title="Active Services"
              value={`${kpis.activeServices} active`}
              icon={Cpu}
              change={4}
              changeText="new instances"
            />
            <MetricCard
              title="Uptime Health"
              value="99.998%"
              icon={Heart}
              change={0.02}
              changeText="optimal systems"
            />
            <MetricCard
              title="Budget Limits"
              value="$15,000.00"
              icon={Wallet}
              change={83}
              changeText="used this month"
            />
          </div>

          {/* Spending Trend & Concentric Allocation */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Spending Chart */}
            <GlowCard className="lg:col-span-2 p-5 border-white/5 bg-[#141517]">
              <SpendingChart />
            </GlowCard>

            {/* Cloud Allocation stacked panel */}
            <GlowCard className="p-5 border-white/5 bg-[#141517] flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Cloud Allocation</h3>
                <p className="text-[10px] text-gray-500 mt-0.5">Budget spend grouped by service provider</p>

                {/* Progress Allocation Bars */}
                <div className="space-y-4 mt-6">
                  {[
                    { label: "Amazon Web Services (AWS)", pct: 52, val: "$6,489.60", color: "bg-blue-500" },
                    { label: "Google Cloud Platform (GCP)", pct: 28, val: "$3,494.40", color: "bg-emerald-500" },
                    { label: "Vercel Edge Teams", pct: 20, val: "$2,496.00", color: "bg-purple-500" },
                  ].map((row, idx) => (
                    <div key={idx} className="space-y-1.5 text-xs">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-semibold text-gray-300">{row.label}</span>
                        <span className="font-bold text-white">{row.val} ({row.pct}%)</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/2 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/5 pt-3.5 mt-6 flex items-center justify-between text-[11px] text-gray-500">
                <span>Monthly Budget Limit</span>
                <span className="font-semibold text-white">$15,000 / mo</span>
              </div>
            </GlowCard>
          </div>

          {/* AI Insights & Recent Deployments */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* AI cost optimizations */}
            <div className="lg:col-span-2 space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-white uppercase tracking-wider">AI Recommendations</h3>
                <p className="text-[10px] text-gray-500 mt-0.5">Handcrafted observations and downsizing opportunities</p>
              </div>

              <div className="space-y-3">
                {alerts.filter(a => a.potentialSavings).map((rec) => {
                  const isSolved = solvedAlerts.includes(rec.id);
                  return (
                    <GlowCard
                      key={rec.id}
                      className={`p-4 border-white/5 transition duration-150 ${
                        isSolved ? "opacity-30 line-through" : ""
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                        <div className="flex gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0 mt-0.5">
                            <TrendingDown className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white">{rec.title}</span>
                              <span className="rounded bg-white/4 px-1 py-0.2 text-[8px] text-gray-400 font-mono">
                                {rec.service}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-400 mt-1 leading-normal">{rec.description}</p>
                          </div>
                        </div>

                        <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto shrink-0 border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0 text-right">
                          <div>
                            <span className="text-[9px] text-gray-500 block uppercase">Recoverable Spend</span>
                            <span className="text-xs font-bold text-emerald-400">${rec.potentialSavings}/mo</span>
                          </div>
                          <button
                            onClick={() => handleSolveAlert(rec.id)}
                            disabled={isSolved}
                            className={`mt-2 rounded px-2.5 py-1 text-[9px] font-semibold transition ${
                              isSolved
                                ? "bg-white/5 text-gray-500 border border-white/5"
                                : "bg-blue-600 hover:bg-blue-500 text-white shadow-sm"
                            }`}
                          >
                            {isSolved ? "Applied Downsize" : "Apply Optimization"}
                          </button>
                        </div>
                      </div>
                    </GlowCard>
                  );
                })}
              </div>
            </div>

            {/* Recent deployments feed */}
            <GlowCard className="p-5 border-white/5 bg-[#141517] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Activity Feed</h3>
                  <Activity className="h-3.5 w-3.5 text-gray-500" />
                </div>

                <div className="space-y-3.5 max-h-60 overflow-y-auto pr-1">
                  {deployments.map((d) => (
                    <div key={d.id} className="text-xs border-b border-white/2 pb-3 font-mono text-gray-400">
                      <div className="flex items-center gap-1.5 justify-between">
                        <span className="text-white font-sans font-semibold">{d.service}</span>
                        <span className={`text-[8px] rounded px-1.5 py-0.2 uppercase font-bold border ${
                          d.status === "success" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
                        }`}>
                          {d.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-500 mt-1">
                        Commit {d.commit} • {d.author}
                      </p>
                      <span className="text-[9px] text-gray-600 block mt-0.5">{d.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 text-center mt-3">
                <Link
                  href="/copilot"
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-400 hover:text-blue-300 transition"
                >
                  <span>Open AI Insights</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </GlowCard>
          </div>

          {/* Service Breakdown Table */}
          <section id="services" className="space-y-3">
            <div>
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Active Infrastructure Services</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">High-density summary of active microservices, cost allocations, and utilization core levels</p>
            </div>

            <GlowCard className="border-white/5 bg-[#141517] overflow-x-auto">
              <table className="w-full text-[11px] text-left border-collapse font-mono">
                <thead>
                  <tr className="border-b border-white/5 bg-white/2 text-gray-400 font-sans">
                    <th className="px-4 py-2.5 font-semibold">Service Node</th>
                    <th className="px-4 py-2.5 font-semibold">Provider</th>
                    <th className="px-4 py-2.5 font-semibold">Category</th>
                    <th className="px-4 py-2.5 font-semibold">Region</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Monthly Spend</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Core Load</th>
                    <th className="px-4 py-2.5 font-semibold text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/4">
                  {services.map((svc) => (
                    <tr key={svc.id} className="hover:bg-white/2 transition duration-150">
                      <td className="px-4 py-2.5 text-white font-sans font-semibold">{svc.name}</td>
                      <td className="px-4 py-2.5">{svc.provider}</td>
                      <td className="px-4 py-2.5 text-gray-400">{svc.category}</td>
                      <td className="px-4 py-2.5 text-gray-500">{svc.region}</td>
                      <td className="px-4 py-2.5 text-right font-bold text-white">${svc.cost.toFixed(2)}</td>
                      <td className="px-4 py-2.5 text-right">{svc.utilization}%</td>
                      <td className="px-4 py-2.5 text-center">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-medium ${
                          svc.status === "healthy"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : svc.status === "warning"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                            : "bg-red-500/10 text-red-400 border border-red-500/20"
                        }`}>
                          {svc.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </GlowCard>
          </section>
        </main>
      </div>
    </div>
  );
}
