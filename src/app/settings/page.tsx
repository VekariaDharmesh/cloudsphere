"use client";

import React, { useState } from "react";
import Sidebar from "@/components/Sidebar";
import GlowCard from "@/components/GlowCard";
import { useCloudState } from "@/context/CloudStateContext";
import {
  Settings as SettingsIcon,
  User,
  Layers,
  CreditCard,
  Bell,
  Key,
  Check,
  Copy,
  Plus,
  Moon,
  Laptop
} from "lucide-react";
import { motion } from "framer-motion";

type ActiveTab = "profile" | "team" | "billing" | "notifications" | "api";

export default function SettingsPage() {
  const { activeWorkspace, setActiveWorkspace, workspaces } = useCloudState();
  const [activeTab, setActiveTab] = useState<ActiveTab>("profile");

  // Profile Form States
  const [profileName, setProfileName] = useState("Vekaria Dharmesh");
  const [orgName, setOrgName] = useState("CloudSphere Inc");

  // Slider State
  const [alertLimit, setAlertLimit] = useState(12000);

  // API Key copies
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyKey = (key: string, id: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const tabs: { id: ActiveTab; label: string; icon: any }[] = [
    { id: "profile", label: "Profile Settings", icon: User },
    { id: "team", label: "Team Settings", icon: Layers },
    { id: "billing", label: "Billing preferences", icon: CreditCard },
    { id: "notifications", label: "Notification settings", icon: Bell },
    { id: "api", label: "API connections", icon: Key }
  ];

  return (
    <div className="flex h-screen bg-[#0C0D0E] text-[#EDEDEF] overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto relative">
        {/* Top Header */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-[#0C0D0E]/60 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <SettingsIcon className="h-4.5 w-4.5 text-blue-500" />
            <span className="text-xs font-semibold text-white">System Settings</span>
          </div>
        </header>

        {/* Settings Layout */}
        <main className="flex-1 max-w-5xl mx-auto w-full p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Settings Tab Sidebar */}
          <div className="space-y-1 md:col-span-1">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 w-full rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                    isActive
                      ? "bg-white/5 border border-white/5 text-white font-bold"
                      : "text-gray-400 hover:bg-white/3 hover:text-white"
                  }`}
                >
                  <TabIcon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Settings Panel Content */}
          <div className="md:col-span-3">
            <GlowCard className="p-5 border-white/5 bg-[#141517] min-h-[440px]">
              
              {/* Profile Settings */}
              {activeTab === "profile" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5 text-xs"
                >
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Profile Settings</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Configure your individual account details and organization metadata.</p>
                  </div>

                  <div className="space-y-4 border-t border-white/5 pt-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[9px] uppercase font-bold text-gray-500 font-mono">Account Owner</label>
                        <input
                          type="text"
                          value={profileName}
                          onChange={(e) => setProfileName(e.target.value)}
                          className="w-full rounded border border-white/5 bg-white/2 px-3 py-2 text-white outline-none focus:border-white/12"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] uppercase font-bold text-gray-500 font-mono">Organization</label>
                        <input
                          type="text"
                          value={orgName}
                          onChange={(e) => setOrgName(e.target.value)}
                          className="w-full rounded border border-white/5 bg-white/2 px-3 py-2 text-white outline-none focus:border-white/12"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[9px] uppercase font-bold text-gray-500 font-mono">Primary Email Address</label>
                      <input
                        type="email"
                        disabled
                        value="user@cloudsphere.com"
                        className="w-full rounded border border-white/5 bg-white/1/30 px-3 py-2 text-gray-500 cursor-not-allowed"
                      />
                    </div>
                  </div>

                  {/* Theme Toggle section requested in Settings */}
                  <div className="border-t border-white/5 pt-5 space-y-2">
                    <label className="text-[9px] uppercase font-bold text-gray-500 font-mono">Theme Controls</label>
                    <div className="flex gap-2.5">
                      {[
                        { label: "Dark Default", icon: Moon, active: true },
                        { label: "System Sync", icon: Laptop, active: false }
                      ].map((theme, i) => (
                        <button
                          key={i}
                          onClick={() => i > 0 && alert("Custom Light Mode is locked in dark default system.")}
                          className={`flex items-center gap-1.5 rounded border px-3 py-1.5 text-[10px] font-semibold transition ${
                            theme.active
                              ? "bg-blue-600/10 text-blue-400 border-blue-500/20"
                              : "bg-white/2 text-gray-500 border-white/5 hover:text-white"
                          }`}
                        >
                          <theme.icon className="h-3.5 w-3.5" />
                          <span>{theme.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-5 flex justify-end">
                    <button
                      onClick={() => alert("Profile settings saved successfully.")}
                      className="rounded bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white transition shadow-sm"
                    >
                      Save Settings
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Team Settings */}
              {activeTab === "team" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5 text-xs"
                >
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Team & Workspaces</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Manage connected staging/prod workspaces and developer subnets.</p>
                  </div>

                  <div className="divide-y divide-white/5 border-t border-white/5">
                    {workspaces.map((ws) => (
                      <div key={ws.id} className="py-3 flex justify-between items-center">
                        <div>
                          <p className="font-semibold text-white text-xs">{ws.name}</p>
                          <p className="text-[9px] text-gray-500 uppercase font-mono mt-0.5">{ws.provider} region</p>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] text-gray-400 font-mono">${Math.round(ws.cost)} spend</span>
                          <button
                            onClick={() => setActiveWorkspace(ws)}
                            className={`rounded px-2.5 py-1 text-[10px] font-semibold transition ${
                              activeWorkspace.id === ws.id
                                ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                : "bg-white/3 hover:bg-white/5 text-white border border-white/5"
                            }`}
                          >
                            {activeWorkspace.id === ws.id ? "Active" : "Switch Workspace"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/5 pt-5 flex justify-between items-center">
                    <span className="text-[10px] text-gray-500">Add cloud sandboxes?</span>
                    <button
                      onClick={() => alert("Workspace creation locked in sandbox staging mode.")}
                      className="flex items-center gap-1 rounded bg-white/4 hover:bg-white/5 text-white px-3 py-1.5 border border-white/5 transition"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Workspace</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Billing Preferences */}
              {activeTab === "billing" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5 text-xs"
                >
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Billing preferences</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Manage subscription limits, active billing credit cards, and invoice structures.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-5">
                    <div className="border border-blue-500/20 bg-blue-500/2 p-4 rounded-lg">
                      <span className="text-[9px] text-blue-400 font-bold uppercase tracking-wider font-mono">Current plan tier</span>
                      <p className="text-md font-bold text-white mt-1">Startup Pro Plan</p>
                      <p className="text-[10px] text-gray-400 mt-1">$29 / month billed monthly</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-gray-500 text-[10px]">Renewal date: Jun 15, 2026</span>
                        <button
                          onClick={() => alert("Billing updates are locked during sandbox cycles.")}
                          className="text-[10px] font-semibold text-blue-400 hover:text-blue-300 transition"
                        >
                          Change Tier
                        </button>
                      </div>
                    </div>

                    <div className="border border-white/5 bg-white/2 p-4 rounded-lg flex flex-col justify-between">
                      <div>
                        <span className="text-[9px] text-gray-500 uppercase tracking-wider font-mono">Payment Card Credentials</span>
                        <div className="mt-2.5 flex items-center gap-2.5">
                          <CreditCard className="h-5 w-5 text-gray-400 shrink-0" />
                          <div>
                            <p className="font-semibold text-white font-mono">Visa ending in 8842</p>
                            <p className="text-[9px] text-gray-500">Expiry: 09 / 2029</p>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => alert("Card updates locked in sandbox cycles.")}
                        className="mt-4 w-full rounded bg-white/3 hover:bg-white/5 text-[10px] font-semibold text-white py-1.5 border border-white/5 transition"
                      >
                        Update Credit Card
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Notification Settings */}
              {activeTab === "notifications" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5 text-xs"
                >
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Notification settings</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Configure alerting thresholds and autonomous resource downsizing triggers.</p>
                  </div>

                  <div className="space-y-5 border-t border-white/5 pt-5">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-gray-300">Daily Spend Anomalous Alert threshold ($)</span>
                        <span className="font-bold text-white bg-blue-600/10 border border-blue-500/20 px-2 py-0.5 rounded text-blue-400 font-mono">
                          ${alertLimit.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                        </span>
                      </div>
                      
                      <input
                        type="range"
                        min="2000"
                        max="25000"
                        step="500"
                        value={alertLimit}
                        onChange={(e) => setAlertLimit(Number(e.target.value))}
                        className="w-full accent-blue-600 cursor-pointer bg-white/5 rounded-full h-1.5 appearance-none"
                      />
                      
                      <div className="flex justify-between text-[8px] text-gray-500 font-bold uppercase tracking-wider font-mono">
                        <span>Min: $2,000</span>
                        <span>Mid: $13,500</span>
                        <span>Max: $25,000</span>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/5">
                      <label className="text-[9px] uppercase font-bold text-gray-500 font-mono">Autonomous alerting policies</label>
                      <div className="space-y-3">
                        {[
                          { title: "Notify immediately on Slack Channels", desc: "Alert engineering team if microservice billing spikes over threshold limit.", defaultChecked: true },
                          { title: "Stage automated resizing scripts", desc: "Copilot AI will prepare downscaling scripts when idle waste exceeds $200/mo.", defaultChecked: true },
                          { title: "Auto-apply downscaling in Staging Sandboxes", desc: "Allow autonomous compute downscaling without manual PR checks inside staging spaces.", defaultChecked: false }
                        ].map((row, idx) => (
                          <label key={idx} className="flex gap-2.5 text-xs items-start cursor-pointer select-none">
                            <input
                              type="checkbox"
                              defaultChecked={row.defaultChecked}
                              className="mt-0.5 rounded border-white/5 bg-white/2 text-blue-600 focus:ring-blue-500 shrink-0 h-3.5 w-3.5"
                            />
                            <div>
                              <p className="font-semibold text-white leading-tight">{row.title}</p>
                              <p className="text-[10px] text-gray-500 mt-0.5 leading-normal">{row.desc}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-5 flex justify-end">
                    <button
                      onClick={() => alert("Notification settings saved successfully.")}
                      className="rounded bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white transition shadow-sm"
                    >
                      Save Alert Policies
                    </button>
                  </div>
                </motion.div>
              )}

              {/* API Connections */}
              {activeTab === "api" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5 text-xs"
                >
                  <div>
                    <h3 className="text-xs font-semibold text-white uppercase tracking-wider">API connections</h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">Integration keys and credentials copy tools for command-line deployments.</p>
                  </div>

                  {/* Connect API Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-5">
                    {[
                      { provider: "Amazon Web Services", type: "Role IAM Access", status: "Connected", desc: "Allows billing and utilization scans.", active: true },
                      { provider: "Vercel Edge Teams", type: "Oauth Integration", status: "Connected", desc: "Automates web scale sizing.", active: true },
                      { provider: "Google Cloud Platform", type: "IAM Service Account", status: "Idle", desc: "Scan BigQuery databases.", active: false },
                      { provider: "Azure Cloud Core", type: "Secret Token Access", status: "Idle", desc: "Connect Azure subnets.", active: false },
                    ].map((row, idx) => (
                      <div key={idx} className="border border-white/5 bg-[#0C0D0E]/40 p-4 rounded-lg flex flex-col justify-between min-h-28">
                        <div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-white">{row.provider}</span>
                            <span
                              className={`text-[8px] font-semibold px-2 py-0.2 rounded border ${
                                row.active
                                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                  : "bg-white/3 text-gray-500 border-white/5"
                              }`}
                            >
                              {row.status}
                            </span>
                          </div>
                          <p className="text-[9px] text-gray-500 font-mono mt-0.5">{row.type}</p>
                          <p className="text-gray-400 text-[10px] mt-2 leading-relaxed">{row.desc}</p>
                        </div>
                        
                        <button
                          onClick={() => alert(`Connection setup dialog for: ${row.provider}`)}
                          className="mt-3.5 w-full rounded bg-white/3 hover:bg-white/5 text-[10px] font-semibold text-white py-1.5 border border-white/5 transition"
                        >
                          {row.active ? "Update Credentials" : "Connect Credentials"}
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Copyable API integration key */}
                  <div className="border-t border-white/5 pt-5 space-y-2">
                    <label className="text-[9px] uppercase font-bold text-gray-500 font-mono">CloudSphere Integration Secret</label>
                    <div className="relative rounded border border-white/6 bg-[#0C0D0E] p-2.5 flex items-center justify-between font-mono text-[10px] text-gray-400">
                      <span>cs_live_92fde371cc0b848a60fa22f183c509</span>
                      <button
                        onClick={() => handleCopyKey("cs_live_92fde371cc0b848a60fa22f183c509", "cs-key")}
                        className="rounded hover:bg-white/6 text-gray-500 hover:text-white p-1 transition"
                      >
                        {copiedKey === "cs-key" ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

            </GlowCard>
          </div>
        </main>
      </div>
    </div>
  );
}
