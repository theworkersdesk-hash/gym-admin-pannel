# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

GymPass admin panel — a Next.js 14 (App Router) dashboard for internal staff to
review KYC, verify gyms, manage admins, inspect users, and process payouts. The
panel talks to the GymPass backend at `NEXT_PUBLIC_API_URL`.

## Stack

Next.js 14 · React · TypeScript · Tailwind CSS · shadcn/ui · NextAuth · Zustand
· Axios · Recharts · lucide-react.

## Commands

```bash
npm run dev     # next dev
npm run build   # next build
npm start       # next start
npm run lint    # next lint
```

## Architecture

- **App Router** under `app/`:
  - `app/(auth)/login` — sign-in
  - `app/(dashboard)/…` — protected pages
  - `app/api/auth/[...nextauth]` — NextAuth route
- **Layout** in `app/(dashboard)/layout.tsx` gates access and renders the
  `Sidebar` + main content.
- **Data layer** is `lib/api.ts` — a thin Axios wrapper with typed helpers
  (`getAdmins`, `createAdmin`, `updateAdminRole`, `removeAdmin`, `listKyc`, …).
  Always add new backend calls here, not inline in components.
- **Auth token** comes from `useSession()` (NextAuth) and is attached to
  requests via an Axios interceptor.
- **State**: Zustand stores in `stores/` for UI state (sidebar open, filters).
  Server data is fetched directly via hooks or server components.

## Conventions

- Server components by default; add `"use client"` only when you need hooks or
  browser APIs.
- UI primitives go in `components/ui/` (shadcn style); feature widgets sit
  beside their page or under `components/`.
- Tailwind for styling; avoid CSS modules. Use `cn()` from `lib/utils.ts` for
  conditional classes.
- Role-gated nav items use the `superAdminOnly` flag in `Sidebar.tsx`.

## Do

- Extend `lib/api.ts` for every new backend endpoint.
- Keep controllers thin: page → hook → api helper → backend.
- Use shadcn `<Button>`, `<Card>`, `<Dialog>`, etc. for consistency.

## Don't

- Don't hardcode the API URL — use `process.env.NEXT_PUBLIC_API_URL`.
- Don't store auth tokens in `localStorage` — rely on NextAuth session.
- Don't check in `.env.local` or anything under `.next/`.
