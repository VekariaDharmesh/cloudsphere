"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import GlowCard from "@/components/GlowCard";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Zap,
  Shield,
  Coins,
  Cpu,
  Globe,
  ChevronDown,
  Check,
  TrendingDown,
  Layers,
  Terminal,
  Activity,
  Database
} from "lucide-react";

export default function LandingPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Greyscale customer logos
  const customerLogos = ["Vercel", "Stripe", "Linear", "Retool", "Supabase", "HashiCorp"];

  // Bento Feature Grid
  const features = [
    {
      icon: Zap,
      title: "Real-time cost telemetry",
      description: "No more multi-hour delay. Tracks AWS, GCP, and Vercel spend in near real-time, matching deployments to cost changes.",
      className: "md:col-span-2"
    },
    {
      icon: Coins,
      title: "FinOps Autopilot",
      description: "Catches compute loops and idle Postgres databases automatically.",
      className: "md:col-span-1"
    },
    {
      icon: Database,
      title: "Database Index Tuning",
      description: "Identifies inefficient database queries causing spike costs in GCP and AWS.",
      className: "md:col-span-1"
    },
    {
      icon: Shield,
      title: "Compliance Scans",
      description: "Scans for open storage buckets, stale API tokens, and compliance warnings automatically every 24 hours.",
      className: "md:col-span-2"
    }
  ];

  // Pricing Plans
  const pricingPlans = [
    {
      name: "Developer",
      price: "$0",
      description: "For individual developers, hobbyists, and side projects.",
      features: [
        "Up to 2 connected cloud spaces",
        "Cost anomalies alerts (email only)",
        "Daily automated scans",
        "7-day historical telemetry retention"
      ],
      cta: "Get Started Free",
      popular: false
    },
    {
      name: "Startup Pro",
      price: billingPeriod === "monthly" ? "$29" : "$22",
      description: "Designed for small growing teams and active SaaS apps.",
      features: [
        "Up to 10 connected cloud spaces",
        "Real-time Slack & webhook notifications",
        "Database optimization recommendations",
        "30-day historical telemetry retention",
        "Shared team workspace credentials"
      ],
      cta: "Start 14-day Free Trial",
      popular: true
    },
    {
      name: "Enterprise Teams",
      price: billingPeriod === "monthly" ? "$99" : "$79",
      description: "For high-performance platforms needing continuous controls.",
      features: [
        "Unlimited multi-cloud integrations",
        "Automated Terraform script commits",
        "Dedicated regional VPN tunnels",
        "Custom billing alerting rules",
        "Standard SLA and email TAM support"
      ],
      cta: "Deploy Teams Tier",
      popular: false
    }
  ];

  // FAQs
  const faqs = [
    {
      q: "How does CloudSphere monitor costs without accessing our private subnets?",
      a: "CloudSphere connects directly through secure read-only cloud APIs (like AWS Cost Explorer API or Vercel Integrations). It queries aggregated billing metrics and matches them against read-only infrastructure footprints, eliminating the need to install intrusive internal VPC agents."
    },
    {
      q: "Does CloudSphere support custom Kubernetes clusters?",
      a: "Yes. CloudSphere features a lightweight, open-source Prometheus integration helper that securely reports compute density and pod resource consumption metrics directly to your dashboard."
    },
    {
      q: "Can we downgrade or cancel our subscription anytime?",
      a: "Absolutely. You can toggle between tiers or cancel your subscription at any time directly through the billing tab in your Settings console."
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#0C0D0E] text-[#EDEDEF] overflow-hidden bg-dot-pattern selection:bg-blue-600/30 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-14 md:pt-36 md:pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center flex flex-col items-center">
          {/* Release Badge */}
          <div className="inline-flex items-center gap-1.5 rounded border border-white/5 bg-white/2 px-2.5 py-0.8 text-[11px] font-semibold text-gray-400 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            <span>CloudSphere Console v2.0 Staging Live</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight max-w-3xl text-white">
            Monitor cloud costs without the noise.
          </h1>

          {/* Subheading */}
          <p className="mt-4 text-xs sm:text-sm text-gray-400 max-w-xl font-medium leading-relaxed">
            A practical cost and infrastructure monitoring dashboard built for developers and small teams. Keep compute high, bills low, and configurations clean.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center w-full max-w-md">
            <Link
              href="/dashboard"
              className="group w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-4.5 py-2 text-xs font-semibold text-white transition-all shadow-sm"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#pricing"
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-lg border border-white/5 bg-white/2 hover:bg-white/4 px-4.5 py-2 text-xs font-semibold text-gray-300 transition"
            >
              View Pricing
            </a>
          </div>
        </div>
      </section>

      {/* Practical Screenshot-Style Dashboard Mockup */}
      <section className="max-w-5xl mx-auto px-4 pb-16 md:pb-24">
        <div className="relative rounded-lg border border-white/5 bg-[#141517] p-1.5 shadow-xl overflow-hidden">
          {/* Virtual Top Bar */}
          <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/5 bg-[#0C0D0E]/60 rounded-t-md text-[9px] text-gray-500 font-mono">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
            </div>
            <span>console.cloudsphere.com/dashboard</span>
            <div className="w-4" />
          </div>

          {/* Mockup Dashboard Content */}
          <div className="bg-[#0C0D0E] rounded-b-md overflow-hidden aspect-[16/10] p-4 flex flex-col justify-between select-none">
            {/* Top Stat Boxes */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: "Monthly Spend", val: "$12,480.25", change: "-4.2%", positive: true },
                { label: "Active Services", val: "84 instances", change: "+4 new", positive: true },
                { label: "Uptime Health", val: "99.998%", change: "Optimal", positive: true },
                { label: "Budget Limit", val: "$15,000.00", change: "83% Utilized", positive: false }
              ].map((card, i) => (
                <div key={i} className="border border-white/5 bg-[#141517] p-3 rounded-lg space-y-1.5">
                  <span className="text-[9px] uppercase tracking-wider font-semibold text-gray-500">{card.label}</span>
                  <p className="text-md font-bold text-white leading-none">{card.val}</p>
                  <p className={`text-[8px] font-semibold ${card.positive ? "text-emerald-400" : "text-gray-400"}`}>{card.change}</p>
                </div>
              ))}
            </div>

            {/* Sparkline chart bar */}
            <div className="flex-1 border border-white/5 bg-[#141517]/50 rounded-lg p-3 my-3 flex flex-col justify-between">
              <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
                <span>Infrastructure Spend Timeline</span>
                <span>Active 30 Days</span>
              </div>
              <div className="flex items-end justify-between h-20 gap-1.5 pt-4">
                {[32, 45, 42, 58, 52, 68, 85, 78, 90, 105, 88, 120, 108, 114].map((h, i) => (
                  <div key={i} className="flex-1 bg-blue-600/80 rounded-t-[1px]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>

            {/* Service rows */}
            <div className="border border-white/5 bg-[#141517] rounded-lg divide-y divide-white/5 text-[10px]">
              {[
                { name: "ECS api-gateway-prod", provider: "AWS", cost: "$3,420.00", status: "Active" },
                { name: "RDS postgresql-master", provider: "AWS", cost: "$2,850.00", status: "Underutilized" }
              ].map((service, i) => (
                <div key={i} className="flex justify-between items-center px-3 py-2 font-mono text-gray-400">
                  <span className="text-white font-sans">{service.name}</span>
                  <span>{service.provider}</span>
                  <span className="font-semibold text-white">{service.cost}</span>
                  <span className={`text-[9px] px-1 py-0.2 rounded ${service.status === "Active" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>
                    {service.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Logos */}
      <section className="border-y border-white/5 bg-white/1 py-6">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-30 grayscale font-semibold text-xs tracking-widest text-gray-400 uppercase">
            {customerLogos.map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Practical cost tracking, built for engineering teams
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            No shiny buttons or futuristic chatbot models. Just dense, actionable telemetry metrics you need daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <GlowCard key={idx} className={`p-6 ${feat.className}`}>
                <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-500/10 text-blue-400 mb-4 border border-blue-500/20">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{feat.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{feat.description}</p>
              </GlowCard>
            );
          })}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Simple pricing plans
          </h2>
          <p className="text-xs text-gray-400 mt-2">
            Choose the scope that matches your startup architecture scale.
          </p>

          {/* Simple Duration Selector */}
          <div className="mt-6 inline-flex items-center gap-1 rounded bg-white/3 border border-white/5 p-0.5">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`rounded px-3 py-1 text-[10px] font-semibold transition ${
                billingPeriod === "monthly" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`rounded px-3 py-1 text-[10px] font-semibold transition ${
                billingPeriod === "yearly" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              Yearly (20% Off)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between rounded-xl border bg-[#141517] p-6 transition-all duration-150 ${
                plan.popular ? "border-blue-500/40 ring-1 ring-blue-500/10" : "border-white/5"
              }`}
            >
              <div>
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-semibold text-white">{plan.name}</h3>
                  {plan.popular && (
                    <span className="rounded bg-blue-500/10 px-1.5 py-0.2 text-[8px] font-bold text-blue-400 border border-blue-500/20">
                      Standard
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-gray-500 mt-1 min-h-6">{plan.description}</p>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-bold tracking-tight text-white">{plan.price}</span>
                  {plan.price !== "$0" && (
                    <span className="text-[10px] text-gray-500">/ mo</span>
                  )}
                </div>

                <ul className="mt-6 space-y-3 border-t border-white/5 pt-4">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-[10px] text-gray-300">
                      <Check className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Link
                  href="/dashboard"
                  className={`flex w-full items-center justify-center rounded-lg py-2 text-xs font-semibold transition ${
                    plan.popular
                      ? "bg-blue-600 hover:bg-blue-500 text-white shadow-sm"
                      : "bg-white/3 hover:bg-white/5 text-white border border-white/5"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24 border-t border-white/5 bg-white/1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              FAQ
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-lg border border-white/5 bg-[#141517]/50 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between p-4 text-left text-xs font-semibold text-white transition hover:bg-white/3"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-gray-500 transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        <div className="px-4 pb-4 pt-1 text-[11px] text-gray-400 leading-relaxed border-t border-white/2">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0C0D0E] py-10 text-[10px] text-gray-500 font-medium">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-blue-600 text-white font-bold text-xs">
                C
              </div>
              <span className="font-semibold text-white text-xs">CloudSphere</span>
            </div>

            <div className="flex gap-6 text-gray-400">
              <a href="#features" className="hover:text-white transition">Features</a>
              <a href="#pricing" className="hover:text-white transition">Pricing</a>
              <a href="#faq" className="hover:text-white transition">FAQ</a>
              <Link href="/dashboard" className="hover:text-white transition">Console</Link>
            </div>

            <p>© 2026 CloudSphere Technologies Inc. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
