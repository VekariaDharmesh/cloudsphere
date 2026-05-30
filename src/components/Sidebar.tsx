"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCloudState } from "@/context/CloudStateContext";
import {
  LayoutDashboard,
  Bot,
  BarChart3,
  Settings,
  ChevronDown,
  Globe,
  Layers,
  LogOut,
  ChevronRight,
  Database,
  Wallet
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { workspaces, activeWorkspace, setActiveWorkspace, kpis } = useCloudState();
  
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Analytics", href: "/analytics", icon: BarChart3 },
    { name: "Services", href: "/dashboard#services", icon: Database },
    { name: "Budgets", href: "/dashboard#budgets", icon: Wallet },
    { name: "AI Insights", href: "/copilot", icon: Bot, badge: "Save" },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div
      className={`relative z-30 flex flex-col border-r border-white/5 bg-[#0C0D0E] transition-all duration-200 ${
        isCollapsed ? "w-16" : "w-56"
      } h-screen`}
    >
      {/* Brand Header */}
      <div className="flex h-14 items-center justify-between px-4 border-b border-white/5 bg-[#101112]/40">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-white font-bold text-xs">
            C
          </div>
          {!isCollapsed && (
            <span className="text-xs font-semibold tracking-tight text-white">
              CloudSphere
            </span>
          )}
        </Link>

        {!isCollapsed && (
          <button
            onClick={() => setIsCollapsed(true)}
            className="rounded p-1 hover:bg-white/5 text-gray-500 hover:text-gray-300 transition"
          >
            <ChevronRight className="h-3.5 w-3.5 rotate-180" />
          </button>
        )}
      </div>

      {/* Collapse Trigger for compact mode */}
      {isCollapsed && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="absolute -right-2.5 top-14 flex h-5 w-5 items-center justify-center rounded-full border border-white/8 bg-[#141517] text-gray-400 hover:text-white shadow transition"
        >
          <ChevronRight className="h-3 w-3" />
        </button>
      )}

      {/* Workspace Switcher */}
      <div className="p-2.5">
        <div className="relative">
          <button
            onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
            className={`flex w-full items-center justify-between rounded-lg border border-white/5 bg-white/2 hover:bg-white/5 px-2.5 py-1.5 text-left transition text-xs ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <div className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-gray-400" />
              {!isCollapsed && (
                <span className="font-medium text-gray-300 truncate max-w-[120px]">
                  {activeWorkspace.name}
                </span>
              )}
            </div>
            {!isCollapsed && <ChevronDown className="h-3 w-3 text-gray-500" />}
          </button>

          {/* Workspace Dropdown Panel */}
          <AnimatePresence>
            {isWorkspaceOpen && !isCollapsed && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsWorkspaceOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="absolute left-0 mt-1.5 w-full z-50 rounded-lg border border-white/8 bg-[#141517] p-1 shadow-lg"
                >
                  <p className="px-2 py-1 text-[9px] font-bold text-gray-500 uppercase tracking-wide">Workspaces</p>
                  {workspaces.map((ws) => (
                    <button
                      key={ws.id}
                      onClick={() => {
                        setActiveWorkspace(ws);
                        setIsWorkspaceOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded px-2 py-1.5 text-left text-[11px] transition ${
                        ws.id === activeWorkspace.id ? "bg-white/5 text-white font-medium" : "hover:bg-white/3 text-gray-400 hover:text-white"
                      }`}
                    >
                      <span className="truncate pr-1">{ws.name}</span>
                      <span className="text-[9px] text-gray-500">${Math.round(ws.cost)}</span>
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 space-y-0.5 px-2 py-1.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition duration-150 ${
                isActive
                  ? "bg-white/6 border border-white/5 text-white font-medium"
                  : "text-gray-400 hover:bg-white/3 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-gray-400 group-hover:text-white"}`} />
                {!isCollapsed && <span>{item.name}</span>}
              </div>
              {!isCollapsed && item.badge && (
                <span className="rounded bg-emerald-500/10 px-1 py-0.2 text-[8px] font-bold text-emerald-400 border border-emerald-500/20">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile Section */}
      <div className="p-2 border-t border-white/5 bg-[#101112]/20">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gray-700 flex items-center justify-center font-bold text-[10px] text-white">
              U
            </div>
            {!isCollapsed && (
              <div className="text-[10px]">
                <p className="font-semibold text-white leading-none">User</p>
                <p className="text-[9px] text-gray-500 leading-tight">user@cloudsphere.ai</p>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <Link
              href="/"
              className="rounded p-1 hover:bg-white/5 text-gray-500 hover:text-white transition"
              title="Log out"
            >
              <LogOut className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
export default Sidebar;
