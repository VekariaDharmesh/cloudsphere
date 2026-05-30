"use client";

import React, { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import GlowCard from "@/components/GlowCard";
import { useCloudState } from "@/context/CloudStateContext";
import {
  Bot,
  Send,
  Terminal,
  Activity,
  ArrowRight,
  RefreshCw,
  Coins,
  Cpu,
  Trash2,
  AlertTriangle,
  ChevronRight,
  TrendingDown,
  ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function CopilotPage() {
  const { chatHistory, sendChatMessage, clearChat } = useCloudState();
  const [inputValue, setInputValue] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;
    sendChatMessage(inputValue);
    setInputValue("");
  };

  const handleSuggestedPrompt = (prompt: string) => {
    sendChatMessage(prompt);
  };

  const plainObservations = [
    { label: "Database Workloads", desc: "RDS Postgres CPU load increased 18% this week, but average RAM utilization remains under 22%. Optimal downsizing bounds remain db.r6g.large.", severity: "warning" },
    { label: "Underutilized Compute", desc: "Two EC2 staging instances in us-east-1 have run at less than 4% CPU for 14 consecutive days. Recommended state: Stop or downsize.", severity: "info" },
    { label: "Storage Waste", desc: "3 unattached AWS EBS block storage volumes discovered in eu-west-1. No read/write events logged in 30 days.", severity: "critical" }
  ];

  return (
    <div className="flex h-screen bg-[#0C0D0E] text-[#EDEDEF] overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Page Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#0C0D0E]">
        {/* Top Header */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-[#0C0D0E]/60 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-blue-500" />
            <span className="text-xs font-semibold text-white">AI Insights & Cost Observations</span>
          </div>

          <button
            onClick={clearChat}
            className="flex items-center gap-1.5 rounded border border-white/5 bg-white/2 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 px-2.5 py-1 text-xs text-gray-400 transition"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset History</span>
          </button>
        </header>

        {/* Layout split: Left Side: Static observations and saving grids, Right Side: Useful chat log */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 overflow-hidden">
          
          {/* Static observations segment (col-span-2) */}
          <div className="hidden lg:flex lg:col-span-2 border-r border-white/5 flex-col overflow-y-auto p-6 space-y-6">
            <div>
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Infrastructure Observations</h3>
              <p className="text-[10px] text-gray-500 mt-0.5">Automated plain-language checks scanned hourly</p>
            </div>

            <div className="space-y-4">
              {plainObservations.map((node, i) => (
                <div key={i} className="p-4 rounded-lg border border-white/5 bg-[#141517] space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-white">{node.label}</span>
                    <span className={`inline-flex h-2 w-2 rounded-full ${
                      node.severity === "critical" ? "bg-red-500" : node.severity === "warning" ? "bg-amber-500" : "bg-blue-400"
                    }`} />
                  </div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">{node.desc}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-white/5 pt-4 space-y-2">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">FinOps Recovery Target</span>
              <div className="rounded-lg border border-[#10B981]/20 bg-[#10B981]/2 p-3 text-[11px] text-emerald-400 flex items-center justify-between">
                <span>Total Potential Monthly Recovery</span>
                <span className="font-bold text-xs">$300.00</span>
              </div>
            </div>
          </div>

          {/* Useful conversational log (col-span-3) */}
          <div className="col-span-1 lg:col-span-3 flex flex-col justify-between overflow-hidden relative">
            <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />

            {/* Conversational Stream */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 z-10">
              {chatHistory.map((msg) => {
                const isAI = msg.sender === "assistant";
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.15 }}
                    className={`flex gap-3 ${isAI ? "justify-start" : "justify-end"}`}
                  >
                    {isAI && (
                      <div className="h-6 w-6 rounded bg-blue-600 flex items-center justify-center font-bold text-[10px] text-white shrink-0 mt-0.5">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}

                    <div className="max-w-[85%] space-y-2">
                      <div
                        className={`rounded-lg px-4 py-3 border text-xs leading-relaxed ${
                          isAI
                            ? "bg-[#141517] border-white/5 text-gray-300"
                            : "bg-blue-600 border-blue-500/20 text-white font-medium"
                        }`}
                      >
                        {msg.isLoading ? (
                          <div className="space-y-2 py-1">
                            <div className="flex items-center gap-1.5 font-mono text-[9px] text-blue-400">
                              <Terminal className="h-3 w-3 animate-pulse" />
                              <span>Querying metrics database...</span>
                            </div>
                            <div className="space-y-0.5 pl-4 font-mono text-[8px] text-gray-500">
                              {msg.statusLogs?.map((log, idx) => (
                                <p key={idx}>&gt; {log}</p>
                              ))}
                            </div>
                            <div className="flex items-center gap-1 pl-4 text-[9px] text-gray-500 italic">
                              <RefreshCw className="h-2.5 w-2.5 animate-spin" />
                              <span>Synthesizing observations...</span>
                            </div>
                          </div>
                        ) : (
                          <div className="whitespace-pre-wrap">{msg.text}</div>
                        )}
                      </div>

                      {/* Embedded line charts */}
                      {msg.chartData && (
                        <div className="rounded-lg border border-white/5 bg-[#0C0D0E] p-3 shadow-sm">
                          <p className="text-[9px] font-bold text-gray-500 uppercase mb-2">AWS auth-handler Spend Spike</p>
                          <div className="h-32 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={msg.chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                                <XAxis dataKey="name" fontSize={8} stroke="#555" tickLine={false} axisLine={false} />
                                <YAxis fontSize={8} stroke="#555" tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                                <Tooltip contentStyle={{ backgroundColor: "#141517", borderColor: "#222", fontSize: "9px" }} />
                                <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={1.5} dot={{ r: 2 }} />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      )}

                      {/* Action tables */}
                      {msg.tableData && (
                        <div className="rounded-lg border border-white/5 bg-[#0C0D0E] overflow-hidden text-[10px] font-mono">
                          <div className="bg-white/2 px-3 py-1.5 border-b border-white/5 font-semibold text-white font-sans">
                            Cost Optimizations Staged
                          </div>
                          <div className="divide-y divide-white/4">
                            {msg.tableData.map((row, idx) => (
                              <div key={idx} className="flex justify-between items-center px-3 py-2">
                                <div className="max-w-[70%]">
                                  <p className="font-semibold text-white truncate font-sans">{row.key}</p>
                                  <p className="text-[8px] text-gray-500">{row.value}</p>
                                </div>
                                {row.action && (
                                  <button
                                    onClick={() => alert(`Staged commit prepared: ${row.action}`)}
                                    className="rounded bg-emerald-500/10 hover:bg-emerald-500/20 px-2 py-0.8 text-[8px] font-bold text-emerald-400 border border-emerald-500/20 transition"
                                  >
                                    {row.action}
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {!isAI && (
                      <div className="h-6 w-6 rounded bg-gray-700 flex items-center justify-center font-bold text-[10px] text-white shrink-0 mt-0.5">
                        U
                      </div>
                    )}
                  </motion.div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Bottom prompt input bar */}
            <div className="border-t border-white/5 bg-[#0C0D0E] p-4 z-10">
              <div className="max-w-xl mx-auto space-y-3">
                {/* Suggestions bubbles */}
                {chatHistory.length <= 1 && (
                  <div className="flex flex-wrap gap-2 justify-center">
                    {[
                      "Why did AWS costs spike this week?",
                      "Find underutilized resources.",
                      "Optimize Kubernetes spending."
                    ].map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSuggestedPrompt(prompt)}
                        className="rounded border border-white/5 bg-white/2 hover:bg-white/5 px-2.5 py-1 text-[10px] font-medium text-gray-400 hover:text-white transition"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}

                {/* Form input */}
                <form onSubmit={handleSubmit} className="relative">
                  <input
                    type="text"
                    placeholder="Search anomalies or query spend limits..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full rounded-lg border border-white/6 bg-[#141517] pl-3 pr-10 py-2.5 text-xs text-white placeholder-gray-500 outline-none focus:border-white/12 transition font-mono"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    className="absolute right-2 top-2 flex h-6.5 w-6.5 items-center justify-center rounded bg-blue-600 hover:bg-blue-500 disabled:bg-white/3 text-white disabled:text-gray-600 transition shadow-sm"
                  >
                    <Send className="h-3 w-3" />
                  </button>
                </form>

                <div className="text-center text-[8px] text-gray-500 font-mono">
                  CLOUDSPHERE CORE METRIC ANALYZER ACTIVE
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
