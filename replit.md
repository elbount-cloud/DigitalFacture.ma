# DigitalFacture.ma — Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Project: DigitalFacture.ma

Moroccan SaaS platform for digital invoicing, built as a luxury dark-navy/gold React web app.

### Features
- **Replit Auth** (OIDC/PKCE) — login, session management, user profile
- **Pro Invoice Creator** — create/edit invoices with TVA (0/7/10/14/20%), ICE, IF, client info, line items, totals
- **Daily Tracker** — log revenue collected, invoices sent, clients called, tasks, hours worked
- **Dashboard** — stats overview, quick actions, recent invoices

### Design Tokens
- `--brand-gold: #C8A96E` (Moroccan gold)
- `--bg: #272757` (Deep Violet, dark mode)
- `--bg: #BDDDFC` (Colder Cyan, light mode)
- Fonts: Cormorant Garamond (serif, headings), DM Sans (sans, body), Inter (UI/mono)
- Theme: dark/light toggle, persisted in localStorage, applied via `data-theme` on `<html>`

### Theme System
- `src/contexts/ThemeContext.tsx` — React context + localStorage persistence
- CSS variables in `src/index.css` scoped to `:root` (dark) and `[data-theme="light"]`
- Smooth transitions on background-color, border-color, color, box-shadow (0.25s ease)

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite (artifacts/digitalfacture, port 8082, path `/`)
- **API**: Express 5 (artifacts/api-server, port 8080, path `/api`)
- **Database**: PostgreSQL + Drizzle ORM (lib/db)
- **Validation**: Zod (lib/api-zod, generated from OpenAPI)
- **Auth**: Replit Auth via openid-client (OIDC/PKCE), cookie sessions
- **API codegen**: Orval (mode: single, from lib/api-spec/openapi.yaml)
- **Build**: esbuild (ESM bundle)

## Key Routes

- `GET /api/auth/user` — returns `{user: null}` or `{user: {...}}`
- `GET /api/login` — initiates Replit OIDC login flow
- `GET /api/callback` — OIDC callback (sets session cookie)
- `GET /api/logout` — ends session + Replit end-session
- `GET /api/invoices` — list invoices (auth required)
- `POST /api/invoices` — create invoice
- `GET /api/trackers/today` — today's tracker
- `POST /api/trackers` — upsert tracker
- `GET /api/checkins/today` — today's check-ins
- `POST /api/checkins` — create check-in

## Database Tables

- `users` — Replit auth user profiles
- `sessions` — OIDC session store (Redis-like, in Postgres)
- `invoices` — invoice headers with client info, dates, totals
- `invoice_items` — line items per invoice
- `daily_trackers` — one row per user per day with business metrics
- `daily_checkins` — morning/evening check-in entries

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate Zod schemas from OpenAPI spec (mode: single → generated/api.ts)
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Important Notes

- `lib/api-zod/src/index.ts` is hand-written: `export * from "./generated/api";` — do NOT add other exports
- Orval `mode: "single"` puts everything in `generated/api.ts`; do not change to `split` (causes duplicate exports in the workspace barrel)
- Auth routes are at `/api/login`, `/api/callback`, `/api/logout` (NOT `/api/auth/login`)
- `GET /api/auth/user` is the user status endpoint

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
