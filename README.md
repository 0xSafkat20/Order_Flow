# OrderFlow BD (Order_Flow)

**A concept dashboard for Bangladeshi online sellers to manage orders, customers, inventory, and cash-on-delivery workflows.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

🌐 **Live demo:** [order-flow-rouge.vercel.app](https://order-flow-rouge.vercel.app/)

> **Honest status:** This is a **dashboard concept / portfolio prototype running on demo data**. It demonstrates the interface and workflows a seller tool would need, but it is not a production SaaS, has no real merchant users, and order/customer figures shown in the demo are sample data — not real business results. Still in progress.

## The Problem

Many small Bangladeshi online sellers run their business from Facebook pages, Messenger chats, and spreadsheets. Orders, delivery status, cash-on-delivery (COD) collection, returns, and stock live in different places, so it is hard to answer simple questions: Which orders are still unconfirmed? How much COD cash is outstanding? Which products are about to run out?

OrderFlow BD explores a single dashboard where a seller can see and manage that whole flow.

## Why This Concept

- **Designed around local workflows** — COD, courier delivery statuses, and Bangladeshi seller operations rather than a generic global e-commerce template.
- **Operations-first** — the focus is the seller's daily queue (confirm → pack → ship → deliver → collect), not a customer storefront.
- **Prototype before platform** — the UI and data model are validated with demo data first; a real backend comes after the workflows are proven.

## What the Prototype Shows

- Dashboard overview with sales/order charts (Recharts)
- Order list and order-status workflow screens
- Customer and inventory/product management screens
- Analytics views for orders and revenue trends (demo data)
- Multi-page navigation with React Router
- Responsive admin layout built with Tailwind CSS and Lucide icons

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite 5 |
| Routing | React Router DOM 6 |
| Styling / UI | Tailwind CSS 3, Lucide icons, Framer Motion |
| Charts | Recharts |
| Data (prototype) | Demo/sample data in the frontend; `@supabase/supabase-js` is included for the planned backend integration |
| Tooling | ESLint, TypeScript |
| Hosting | Vercel (demo) |

## Architecture

```mermaid
flowchart LR
    Seller[Seller] --> UI[React dashboard<br/>React Router pages]
    UI --> Charts[Recharts analytics]
    UI --> Demo[(Demo data<br/>current prototype)]
    UI -.->|planned| SB[Supabase<br/>auth + PostgreSQL]
    SB -.->|planned| Courier[Courier / COD<br/>integrations]
```

Today the dashboard renders from demo data so every screen can be reviewed without accounts or a database. Supabase is the intended backend for real seller accounts and persistent orders.

## Getting Started

```bash
git clone https://github.com/0xSafkat20/Order_Flow.git
cd Order_Flow
npm install
npm run dev
```

Then open the URL Vite prints (by default `http://localhost:5173`). No backend or API keys are needed to explore the demo-data prototype.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Testing

No automated test suite or CI workflow is configured in this repository yet; verification so far is manual, through the deployed demo.

## Current Status

- ✅ Dashboard, orders, customers, inventory, and analytics screens built
- ✅ Deployed clickable demo on Vercel
- 🚧 In progress: replacing demo data with a real Supabase backend, seller authentication, and data persistence
- ℹ️ Concept/prototype — no production users, merchants, or revenue

## Roadmap

1. **Real backend** — Supabase auth, per-seller data, and persistent orders/products/customers.
2. **COD reconciliation** — track courier-collected cash against delivered orders.
3. **Courier integration** — create consignments and sync delivery status.
4. **Tests & CI** — component/unit tests and GitHub Actions on every push.

---

Built by [Safkat Khan](https://github.com/0xSafkat20).
