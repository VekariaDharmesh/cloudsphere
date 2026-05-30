"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Types
export interface Workspace {
  id: string;
  name: string;
  provider: "multi-cloud" | "aws" | "gcp" | "vercel";
  health: number;
  cost: number;
}

export interface ServiceDetail {
  id: string;
  name: string;
  provider: "AWS" | "GCP" | "Vercel";
  category: "Compute" | "Database" | "Storage" | "Serverless";
  cost: number;
  status: "healthy" | "warning" | "error";
  region: string;
  utilization: number; // percentage
}

export interface CloudAlert {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  service: string;
  potentialSavings?: number;
  timestamp: string;
}

export interface DeploymentActivity {
  id: string;
  service: string;
  env: "production" | "staging" | "preview";
  status: "success" | "building" | "failed";
  commit: string;
  author: string;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  isLoading?: boolean;
  statusLogs?: string[];
  chartData?: { name: string; value: number }[];
  tableData?: { key: string; value: string; action?: string }[];
}

interface CloudStateContextType {
  workspaces: Workspace[];
  activeWorkspace: Workspace;
  setActiveWorkspace: (w: Workspace) => void;
  services: ServiceDetail[];
  alerts: CloudAlert[];
  deployments: DeploymentActivity[];
  chatHistory: ChatMessage[];
  sendChatMessage: (text: string) => void;
  clearChat: () => void;
  kpis: {
    totalCost: number;
    activeServices: number;
    healthScore: number;
    optimizationScore: number;
  };
}

const CloudStateContext = createContext<CloudStateContextType | undefined>(undefined);

export const CloudStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Workspaces
  const workspaces: Workspace[] = [
    { id: "ws-1", name: "Acme Enterprise Prod", provider: "multi-cloud", health: 98.6, cost: 12480.25 },
    { id: "ws-2", name: "Dev/Staging Sandbox", provider: "aws", health: 94.2, cost: 3820.50 },
    { id: "ws-3", name: "Vercel Edge Teams", provider: "vercel", health: 100, cost: 2150.00 }
  ];

  const [activeWorkspace, setActiveWorkspace] = useState<Workspace>(workspaces[0]);

  // Live fluctuating metrics (KPIs)
  const [totalCost, setTotalCost] = useState(activeWorkspace.cost);
  const [healthScore, setHealthScore] = useState(activeWorkspace.health);
  const [optimizationScore, setOptimizationScore] = useState(92);
  const [activeServices, setActiveServices] = useState(84);

  // Sync state on workspace switch
  useEffect(() => {
    setTotalCost(activeWorkspace.cost);
    setHealthScore(activeWorkspace.health);
    if (activeWorkspace.id === "ws-2") {
      setOptimizationScore(85);
      setActiveServices(42);
    } else if (activeWorkspace.id === "ws-3") {
      setOptimizationScore(98);
      setActiveServices(24);
    } else {
      setOptimizationScore(92);
      setActiveServices(84);
    }
  }, [activeWorkspace]);

  // Subtle ticking cost fluctuation to mimic real-time cloud operations
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalCost((prev) => {
        const delta = (Math.random() - 0.48) * 0.15; // slightly ticks upwards / downwards
        return parseFloat((prev + delta).toFixed(2));
      });
      // Randomly tick health score slightly
      setHealthScore((prev) => {
        const delta = (Math.random() - 0.5) * 0.05;
        const newScore = Math.max(90, Math.min(100, prev + delta));
        return parseFloat(newScore.toFixed(1));
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Services Mock
  const services: ServiceDetail[] = [
    { id: "s-1", name: "ECS Cluster (API Gateway)", provider: "AWS", category: "Compute", cost: 3420, status: "healthy", region: "us-east-1", utilization: 68 },
    { id: "s-2", name: "RDS PostgreSQL Master", provider: "AWS", category: "Database", cost: 2850, status: "warning", region: "us-east-1", utilization: 22 }, // Underutilized
    { id: "s-3", name: "Next.js Web Frontend", provider: "Vercel", category: "Serverless", cost: 2150, status: "healthy", region: "Edge Network", utilization: 84 },
    { id: "s-4", name: "S3 Assets Bucket", provider: "AWS", category: "Storage", cost: 1420, status: "healthy", region: "us-east-1", utilization: 45 },
    { id: "s-5", name: "GCP BigQuery Sandbox", provider: "GCP", category: "Database", cost: 1650, status: "healthy", region: "us-central1", utilization: 38 },
    { id: "s-6", name: "Lambda Webhook Servicers", provider: "AWS", category: "Compute", cost: 990, status: "error", region: "eu-west-1", utilization: 98 } // Cost Spike Error
  ];

  // Alerts
  const [alerts, setAlerts] = useState<CloudAlert[]>([
    {
      id: "a-1",
      severity: "critical",
      title: "AWS Lambda Cost Spike Detected",
      description: "Serverless Lambda function 'auth-handler' in eu-west-1 experienced a 140% cost spike due to a loop anomaly.",
      service: "AWS Lambda",
      timestamp: "5m ago"
    },
    {
      id: "warning",
      severity: "warning",
      title: "Underutilized Postgres Database",
      description: "Postgres RDS instance in us-east-1 runs at average 22% CPU. Downsizing recommended.",
      service: "AWS RDS",
      potentialSavings: 220,
      timestamp: "1h ago"
    },
    {
      id: "info",
      severity: "info",
      title: "Unattached Storage Volumes",
      description: "3 EBS Volumes in us-east-1 have been unattached for 7 days. Purge to save costs.",
      service: "AWS EBS",
      potentialSavings: 80,
      timestamp: "1d ago"
    }
  ]);

  // Deployments activity
  const deployments: DeploymentActivity[] = [
    { id: "d-1", service: "cloudsphere-frontend", env: "production", status: "success", commit: "fe24fa3", author: "Sarah Jenkins", timestamp: "3m ago" },
    { id: "d-2", service: "auth-handler-lambda", env: "staging", status: "success", commit: "8a4b2cc", author: "Marcus Vance", timestamp: "12m ago" },
    { id: "d-3", service: "analytics-db-sync", env: "production", status: "failed", commit: "c0d3f21", author: "Alex Rivera", timestamp: "45m ago" },
    { id: "d-4", service: "cloudsphere-core-api", env: "production", status: "success", commit: "92fd88e", author: "Sarah Jenkins", timestamp: "2h ago" }
  ];

  // Chat conversation
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: "c-1",
      sender: "assistant",
      text: "Hello! I am CloudSphere Copilot. I scan your multi-cloud infrastructure to detect anomalies, optimize spending, and configure resource scale automatically. How can I help you optimize today?",
      timestamp: "Just now"
    }
  ]);

  // Action to send message and get rich AI response
  const sendChatMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
      timestamp: "Just now"
    };

    const assistantMsgId = `a-${Date.now()}`;
    const assistantPlaceholder: ChatMessage = {
      id: assistantMsgId,
      sender: "assistant",
      text: "",
      timestamp: "Just now",
      isLoading: true,
      statusLogs: ["Analyzing cloud topology...", "Querying cost databases..."]
    };

    setChatHistory((prev) => [...prev, userMsg, assistantPlaceholder]);

    // Simulate AI loading steps and typing
    setTimeout(() => {
      setChatHistory((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                statusLogs: [...(msg.statusLogs || []), "Fetching RDS telemetry...", "Applying optimization models..."]
              }
            : msg
        )
      );
    }, 1200);

    setTimeout(() => {
      // Determine response based on input query
      let answerText = "";
      let chartData: { name: string; value: number }[] | undefined;
      let tableData: { key: string; value: string; action?: string }[] | undefined;

      const lowerText = text.toLowerCase();
      if (lowerText.includes("spike") || lowerText.includes("aws")) {
        answerText = "I ran a deep diagnosis on the cost spike. A loop was discovered in the serverless Lambda function `auth-handler` within `eu-west-1` during the deployment of `c0d3f21` (v1.4.2). The function was invoking itself recursively under rare rate-limit exceptions, leading to 1.8M unthrottled calls. \n\n**Action Plan:** Downscale or apply the concurrency throttles I prepared for you.";
        chartData = [
          { name: "Mon", value: 120 },
          { name: "Tue", value: 130 },
          { name: "Wed", value: 125 },
          { name: "Thu", value: 310 }, // SPIKE
          { name: "Fri", value: 140 },
          { name: "Sat", value: 110 }
        ];
        tableData = [
          { key: "Lambda auth-handler", value: "$310.40 (Spike)", action: "Limit Concurrency" },
          { key: "API Gateway Executions", value: "$84.20", action: "None" },
          { key: "DynamoDB Reads", value: "$12.80", action: "None" }
        ];
      } else if (lowerText.includes("underutilized") || lowerText.includes("optimize") || lowerText.includes("find")) {
        answerText = "I found 3 primary optimization opportunities in your current active workspace. Downsizing these instances will recover **$300.00 / month** in billing with absolute zero performance impact based on the last 14 days of CPU telemetry.";
        tableData = [
          { key: "AWS RDS db.r6g.xlarge (Master Postgres)", value: "Avg CPU 22%. Downsize to db.r6g.large.", action: "Downsize (-$220/mo)" },
          { key: "Unattached AWS EBS Volumes", value: "3 volumes idle for 7+ days. Purge storage.", action: "Delete (-$80/mo)" },
          { key: "GCP Cloud Run Instance", value: "Min instances configured to 3. Reduce min to 1.", action: "Apply (-$45/mo)" }
        ];
      } else {
        answerText = "I have reviewed your overall infrastructure. The multi-cloud cloud health score is solid at **98.6%**, and we are running well within limits. We have **$300/mo** in clear cost recovery available. Let me know if you would like me to generate a Terraform script to apply these optimizations.";
      }

      setChatHistory((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                text: answerText,
                isLoading: false,
                chartData,
                tableData,
                statusLogs: undefined
              }
            : msg
        )
      );
    }, 2800);
  };

  const clearChat = () => {
    setChatHistory([
      {
        id: "c-1",
        sender: "assistant",
        text: "Hello! I am CloudSphere Copilot. I scan your multi-cloud infrastructure to detect anomalies, optimize spending, and configure resource scale automatically. How can I help you optimize today?",
        timestamp: "Just now"
      }
    ]);
  };

  return (
    <CloudStateContext.Provider
      value={{
        workspaces,
        activeWorkspace,
        setActiveWorkspace,
        services,
        alerts,
        deployments,
        chatHistory,
        sendChatMessage,
        clearChat,
        kpis: {
          totalCost,
          activeServices,
          healthScore,
          optimizationScore
        }
      }}
    >
      {children}
    </CloudStateContext.Provider>
  );
};

export const useCloudState = () => {
  const context = useContext(CloudStateContext);
  if (!context) throw new Error("useCloudState must be used within CloudStateProvider");
  return context;
};
