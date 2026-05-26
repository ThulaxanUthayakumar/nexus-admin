# NexusAdmin — SaaS Admin Dashboard

A production-grade SaaS Admin Dashboard built with Next.js 15, TypeScript, Tailwind CSS, Redux Toolkit, and Recharts.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Redux Toolkit | State management |
| Recharts | Charts & graphs |
| Lucide React | Icons |
| NextAuth v5 | Authentication |
| Zod | Validation |

## Features

- ✅ Dashboard with live stat cards and sparklines
- ✅ Revenue vs Churn bar/line chart
- ✅ Plan distribution donut chart
- ✅ User management with role filtering & search
- ✅ Role-based access control (RBAC)
- ✅ Dark / Light mode (Redux + Tailwind)
- ✅ Collapsible sidebar
- ✅ Analytics page
- ✅ Settings with API key management
- ✅ Login page with demo credentials
- ✅ REST API routes

## Quick Start

### 1. Install dependencies

```cmd
npm install
```

### 2. Set up environment variables

Copy `.env.local` (already included) — no changes needed for demo mode.

### 3. Run development server

```cmd
npm run dev
```

Open http://localhost:3000

### 4. Login credentials

- Email: `admin@nexus.io`
- Password: `admin123`

## Project Structure

```
nexus-admin/
├── app/
│   ├── (auth)/login/         # Login page
│   ├── (dashboard)/          # Protected dashboard pages
│   │   ├── dashboard/        # Main dashboard
│   │   ├── analytics/        # Analytics page
│   │   ├── users/            # User management
│   │   └── settings/         # Settings
│   └── api/                  # API routes
├── components/
│   ├── ui/                   # Sidebar, Topbar, StatCard
│   ├── charts/               # RevenueChart, DonutChart
│   └── providers/            # Redux, Theme providers
├── store/
│   └── slices/               # auth, users, metrics, ui
├── lib/                      # mock-data, rbac, utils, auth
└── types/                    # TypeScript interfaces
```

## Adding a Real Database

1. Install Prisma: `npm install prisma @prisma/client`
2. Init: `npx prisma init`
3. Define schema in `prisma/schema.prisma`
4. Replace mock data in `lib/mock-data.ts` with Prisma queries
5. Run migrations: `npx prisma migrate dev`

## Deployment

```cmd
npm run build
npm start
```

Or deploy to Vercel:
```cmd
npx vercel --prod
```
