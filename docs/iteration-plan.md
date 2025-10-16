# Iteration 0 Plan — 2025-10-16

## 🎯 Focus
- Deliver a runnable web MVP shell that follows the ClipBeam M0 scope: anonymous rooms, text-only entries, and real-time-ready architecture.
- Establish foundations for Supabase-backed realtime sync, even if the backend credentials are placeholders for now.
- Produce baseline documentation and quality gates to accelerate subsequent iterations.

## ✅ Deliverables
- `apps/web` Next.js App Router project scaffolded with TypeScript, ESLint, and PWA-ready structure.
- Environment configuration templates for Supabase and realtime WebSocket URL.
- UI skeletons:
  - Landing page with room creation/join flow (room code, short link placeholder).
  - Board page showing text entries list, composer, TTL badges, and realtime state indicators.
- Shared utility layer for Supabase client initialization and realtime event hooks (stubbed where external services are required).
- Project-level README covering setup, env vars, and backlog pointers.
- Automated lint/test scripts running cleanly.

## 🗂 Scope Breakdown
| Stream | Tasks |
| --- | --- |
| Architecture | Scaffold Next.js project, configure TypeScript paths, base layout, global styles |
| Connectivity | Add Supabase client wrapper, placeholder realtime subscription hooks |
| UI/UX | Implement forms & list components for text items, layout responsive behavior |
| Ops | Provide `.env.example`, document TTL cleanup expectations, add lint/test npm scripts |
| Docs | Update README, maintain iteration plan, outline upcoming backlog |

## 📋 Backlog (Next Iterations)
- Integrate Supabase Realtime channels for board broadcasts.
- Implement REST handlers (Route Handlers) for CRUD on boards/items backed by Supabase.
- Add optimistic updates, offline queue, and PWA install prompts.
- Introduce rate limiting middleware and abuse protection hooks.
- Prepare monitoring/observability scaffold (Sentry/Logflare selection).

## 🔁 Dependencies & Assumptions
- Supabase project credentials will be provided later; current iteration uses env placeholders.
- Team agrees on Next.js App Router and Supabase stack per specs §6.1.
- Real-time latency validation deferred until backend connectivity is live.

## 📆 Milestones Alignment
- Supports M0 target (2025-10-30) by ensuring text sync path is structurally ready.
- Sets stage for M1 file support by enforcing modular item types in components.

## 🧪 Quality Gates
- `npm run lint` and `npm run test` (placeholder passing) as CI entry point.
- Manual smoke test: create room, post sample message, observe UI update with mock realtime event.

## 👣 Next Steps After Iteration 0
1. Wire Supabase Database schema migrations (SQL or Supabase CLI). 
2. Implement server actions/route handlers to persist items.
3. Add actual realtime subscriptions with presence indicators.
4. Start TTL cleanup worker prototype (Edge Function / Cron background job).
