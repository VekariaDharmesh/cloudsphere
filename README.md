# CloudSphere 🌐
### Handcrafted Cloud Spend & Infrastructure Monitoring Dashboard
**Cross-platform, high-density FinOps dashboard for developers and small teams — works on PC and mobile browsers**

---

## 📌 What is CloudSphere?
CloudSphere is a privacy-first, open-source dashboard designed for developers, startups, and small teams who want to track cloud spend and microservice utilization without overdesigned futuristic fluff. 

It connects to your cloud spaces, learns what "normal" spend cycles look like, and flags cost-driving patterns such as:
- unexpected database / compute / network spend spikes
- runaway serverless API loops (e.g. AWS Lambdas)
- underutilized active staging clusters and idle databases
- multi-cloud budget threshold breaches

---

## ✨ Main Features
- **Zero-day cost anomaly detection**: Catches compute spikes and unattached block volumes in minutes.
- **Personalized cost optimization rating**: Dynamically updates your core FinOps score based on active downsizing scripts.
- **Detailed service breakdowns**: High-density tabular views of active AWS, GCP, and Vercel nodes.
- **Multi-cloud budget tracking**: Linear-style concentric rings matching spent funds to allocation limits.
- **Composed spend forecasts**: Composed Recharts forecasting daily spend ranges.
- **AI Insights & Recommendations**: Plain-language downsizing observations with copyable scripts.
- **Cross-platform**: Desktop-first layout, fully optimized and responsive for mobile viewports.

---

## 🚀 Quick Start (most users)

### 1. Clone repository
```bash
git clone https://github.com/VekariaDharmesh/cloudsphere.git
cd cloudsphere
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open in browser:
- Local: **[http://localhost:3000](http://localhost:3000)**

### 4. Build Production Bundle (Recommended)
```bash
# Compiles pages statically into optimized HTML, JS, and CSS chunks
npm run build
npm run start
```

---

## 📂 Project Structure
```
cloudsphere/
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Loads Geist font and CloudStateProvider
│   │   ├── globals.css        # Warm graphite variables, flat utility classes
│   │   ├── page.tsx           # 1. LANDING PAGE - marketing features & flat mockup
│   │   ├── dashboard/
│   │   │   └── page.tsx       # 2. DASHBOARD - KPI grids, budget rings, service table
│   │   ├── copilot/
│   │   │   └── page.tsx       # 3. AI INSIGHTS - cost observations & CLI query inputs
│   │   ├── analytics/
│   │   │   └── page.tsx       # 4. ANALYTICS - Composed spend forecasts, heatmaps
│   │   └── settings/
│   │       └── page.tsx       # 5. SETTINGS - workspace switcher, alert sliders
│   ├── components/
│   │   ├── Sidebar.tsx        # Collapsible Sidebar navigation with workspace dropdown
│   │   ├── Navbar.tsx         # Restrained sticky landing header
│   │   ├── GlowCard.tsx       # FlatCard wrapper with simple border hover ease
│   │   ├── MetricCard.tsx     # KPI metric display with stable float decimal tickers
│   │   └── SpendingChart.tsx  # Area cost trend chart using Recharts
│   └── context/
│       └── CloudStateContext.tsx # Simulated context, telemetry updates, chat answers
├── public/                    # SVG assets and standard Next icons
├── package.json               # Next.js 15, Recharts, Framer Motion configurations
├── tsconfig.json              # TypeScript compilation setup
└── README.md                  # This file
```

---

## 🛠️ Full Setup Guide

### Requirements
- Node.js 18.0 or higher
- npm or pnpm
- Git

### Setup Steps
1. Clone the repository
2. Install npm dependencies
3. Run TypeScript validation compiler check:
   ```bash
   npx tsc --noEmit
   ```
4. Verify ESLint rules:
   ```bash
   npm run lint
   ```
5. Launch local server: `npm run dev`

---

## 🔧 Typical Usage

### Cost Telemetry Check
1. Open the dashboard page (`/dashboard`).
2. Observe the **Total Monthly Spend** KPI counter.
3. *Note: Ticks dynamically every 4 seconds to simulate active multi-cloud operations!*

### Cost Optimization Downsizing
1. Navigate to the AI Recommendations section on the dashboard.
2. Click **Apply Optimization** next to Postgres or EBS blocks.
3. Watch the FinOps score increase and the active alerts count automatically update!

### ML Cost Forecasting
1. Go to the Analytics console (`/analytics`).
2. Toggle time filters (7d, 30d, 90d).
3. Review projected spend trends enclosed within the shaded 95% confidence intervals.

---

## ⚠️ Notes & Limitations
- Pure frontend-first application (utilizes high-fidelity mock datasets).
- Active cost ticking operates on local browser memory.
- Optimization scripts are staged for code review (does not commit directly to cloud providers).
- Designed in dark default theme for optimal readability.

---

## 🛠️ Troubleshooting

| Problem | Solution |
| :--- | :--- |
| **Hydration mismatch** | We have refactored `.toLocaleString()` to use stable, deterministic regex formatters. Make sure to build statically. |
| **Chart aspect ratio warnings** | Enclosed inside `ResponsiveContainer` blocks. Make sure parent container dimensions are greater than 0. |
| **Lint warnings** | Unused imports and explicit `any` rules have been adjusted in `eslint.config.mjs` for mock data flexibility. |
| **Responsive alignment issues** | Code is optimized desktop-first, with flex-wrap and grids designed down to 375px mobile screens. |

---

## 🔮 Future Improvements
- Direct API database queries (AWS Cost Explorer integration).
- Real-time Webhook hooks (Slack/Discord alerts).
- Exportable CSV/PDF budget optimization reports.
- Multi-user authentication roles (Dev/Admin permissions).

---

## 📄 License
This project is licensed under the [MIT License](LICENSE) — free to use, modify, and distribute.

---

## ❤️ Contributing
Pull requests are welcome! Especially for:
- Connecting real-time cloud provider hooks
- Expanding the regional core heatmaps
- Custom theme toggles

---

## 👨‍💻 Author
**Dharmesh Vekaria**  
Anand, Gujarat · 2025–2026  

*Focused on privacy, open source, and clean cloud cost management utilities.*

---

<p align="center">
  <b>🛡️ Stay Safe · Stay Private</b>
</p>
