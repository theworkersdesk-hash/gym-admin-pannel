# GymPass Admin Panel

Next.js 14 admin dashboard for the GymPass platform. Used by internal staff to
review KYC submissions, approve gyms, manage admins, monitor metrics, and
handle payouts.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Auth**: NextAuth (credentials → backend JWT)
- **UI**: Tailwind CSS + shadcn/ui
- **State**: Zustand
- **HTTP**: Axios (proxied to backend API)
- **Charts**: Recharts

## Getting Started

```bash
npm install
cp .env.example .env.local    # set NEXT_PUBLIC_API_URL + NEXTAUTH_SECRET
npm run dev
```

Runs on `http://localhost:3001` (or the next available port).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Next dev server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | Next ESLint |

## Pages

- `/login` — credentials sign-in
- `/dashboard` — KPIs, recent scans, revenue charts
- `/dashboard/gyms` — gym verification queue
- `/dashboard/users` — user search + details
- `/dashboard/kyc` — KYC review (approve / reject with reason)
- `/dashboard/payouts` — payout queue
- `/dashboard/admins` — admin management (super-admin only)

## Env

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
NEXTAUTH_URL=http://localhost:3001
NEXTAUTH_SECRET=<random-secret>
```
