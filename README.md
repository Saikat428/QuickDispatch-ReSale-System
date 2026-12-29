# QuickDispatch & ReSale System (QDR)

**A product concept and interactive prototype that turns last-minute food-delivery cancellations into discounted "QuickDeals", recovering revenue for restaurants and keeping food out of the bin.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-build-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-components-000000)

---

## The problem

When a customer cancels a food order at the last minute, the meal is usually already cooked. The restaurant loses the revenue, the rider loses the trip, and the food is often thrown away.

## The solution

**QDR** catches a cancellation the moment it happens and resells the meal nearby within minutes:

| Step | What happens |
|---|---|
| **1. Cancellation detected** | A last-minute cancellation is flagged instantly |
| **2. QuickDeal created** | The meal is listed at about **30% off** for nearby customers, with a countdown timer |
| **3. Revenue recovered** | A rider is re-assigned and the meal is delivered to the new buyer |

## Who it serves

| User | Screen | What they can do |
|---|---|---|
| **Customer** | `/quickdeals` | Browse and search time-limited discounted meals, see savings and claim a deal |
| **Restaurant** | `/restaurant` | Track revenue recovered, recovery rate, average recovery time, recent cancellations and zero-waste days |
| **Rider** | `/rider` | Manage active deliveries and QuickDeal re-assignments, and see earnings and average delivery time |
| **Platform admin** | `/` | Platform overview: revenue recovered, meals saved, active deals and recovery rate |

## Product thinking

This project is a business-analysis exercise as much as a build:

- **Three-sided value:** restaurants recover revenue, customers get a discount, riders earn from trips that would have been lost.
- **Sustainability:** food waste and "meals saved" are tracked as headline metrics.
- **Success metrics:** revenue recovered, recovery rate, time to recovery and meals saved appear on the dashboards.
- **Rapid prototyping:** built with AI-assisted development in [Lovable](https://lovable.dev) to validate the user flows and screens before any backend investment.

> The prototype uses sample data to show the flows. There is no live backend or payment integration.

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS · shadcn/ui (Radix UI) · React Router · TanStack Query · Recharts · Lucide icons

## Getting started

```bash
git clone https://github.com/Saikat428/QuickDispatch-ReSale-System.git
cd QuickDispatch-ReSale-System
npm install
npm run dev
```

Then open the local URL that Vite prints, `http://localhost:8080`.

| Script | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
├── pages/
│   ├── Index.tsx                # Platform overview and entry points
│   ├── QuickDeals.tsx           # Customer deal marketplace
│   ├── RestaurantDashboard.tsx  # Restaurant recovery analytics
│   └── RiderDashboard.tsx       # Rider deliveries and re-assignments
├── components/
│   ├── Navigation.tsx           # Role-aware navigation
│   ├── QuickDealCard.tsx        # Deal card with discount and countdown
│   └── ui/                      # shadcn/ui component library
└── App.tsx                      # Routes
```

## Roadmap ideas

- Real-time cancellation events from a delivery platform API
- Location-based matching of deals to nearby customers and riders
- Dynamic discounting based on time left and distance
- Payments, notifications and order tracking

## Author

**Saikat Sarkar** · Business Analyst

[Portfolio](https://saikat428.github.io) · [LinkedIn](https://www.linkedin.com/in/saikat28/) · [GitHub](https://github.com/Saikat428)
