# Technical Architecture Baseline

**Document ID:** TECH-000
**Version:** 2.2
**Status:** Approved baseline (updated by FOUNDATION-002, PLAT-001 and FOUND-011)
**Canonical detailed reference:** `BukieBrainJobs — Full-Stack Technical Specification.md`

## Non-negotiable principle

**Write once, run everywhere, trust the type system.**

API contracts, database models, shared state shapes and validation rules must be defined once in the shared package layer where the approved architecture requires them.

## Platform surfaces

BukieBrainJobs is one product on two live clients:

| Surface | App | Detection / distribution |
|---|---|---|
| Website | `apps/web` | Browser session (any viewport) |
| PWA | `apps/web` | Installed standalone only (`display-mode: standalone` or iOS `navigator.standalone`) |

Viewport width is a responsive concern, not a PWA signal. Core product journeys must be available on both surfaces. Native Android and iOS are deferred: the Expo application was removed per CEO direction under FOUND-011, and the shared packages remain reusable for a future native build.

## Toolchain baseline

| Area | Approved baseline |
|---|---|
| Package manager | npm 11.x workspaces |
| Build orchestration | Root npm scripts (no build orchestrator) |
| Language | TypeScript 5.7.x strict mode |
| Node | 24 LTS |
| Web | Next.js 15 App Router |
| Mobile | Deferred (Expo application removed under FOUND-011) |
| Mobile routing | Deferred with the native application |
| Database | PostgreSQL 16.x |
| ORM | Prisma 6.x |
| Cache / queues | Redis 7.x |
| Real-time | Socket.io 4.x |
| Authentication | NextAuth.js v4 stable (v5 remains in beta as of FOUNDATION-002) |
| State | Zustand 5.x |
| Web styling | Tailwind CSS 4.x (CSS-first config) |
| Mobile styling | NativeWind v4 |
| Validation | Zod 3.x |
| API | REST via Route Handlers |
| Storage | Cloudinary |
| Email | Resend |
| SMS / OTP | Termii |
| Push | Deferred with the native application |
| Payments | Paystack |
| Identity | Smile Identity |
| Background jobs | BullMQ |
| Monitoring | Sentry |
| Analytics | PostHog |
| Web hosting | Vercel |
| Socket hosting | Railway or Render |

## Application boundaries

The approved architecture includes:

- `apps/web` for the Next.js website and PWA experience.
- `apps/mobile` for the Expo native Android and iOS application, removed per FOUND-011 and deferred to a future build.
- Shared packages for UI, design tokens, types, validation, database, auth, configuration and utilities as the implementation matures.
- A persistent Socket.io service for real-time messaging and job events.
- PostgreSQL with PostGIS for transactional and geographic data.
- Redis for caching, rate limiting, pub/sub and BullMQ queues.

## Security baseline

- JWT-based authentication.
- Short-lived access tokens and refresh-token strategy.
- Server-side role enforcement.
- Redis-backed rate limiting.
- Cryptographic verification of payment and identity webhooks.
- Idempotency for webhook processing.
- No secrets in source control.
- Sensitive identity data encrypted at rest.

## State-machine rule

Job status mutations must use the approved `canTransition()` state-machine rule. No service, route or UI may bypass the state transition guard.

## Testing baseline

- Unit: Vitest
- Integration: Vitest + Prisma test client
- API: Supertest + Next.js test utilities
- Web E2E: Deferred until a runner is approved and wired into the repository
- Mobile E2E: Deferred with the native application
- Real-time: Socket.io test client

## Infrastructure principle

Start with the approved serverless-first and managed-service architecture. Do not introduce microservices or other distributed infrastructure without a documented scale or reliability reason.

## Important implementation note

The detailed technical specification contains implementation examples. Agents must treat those examples as governed by the architecture and security rules. Placeholder code, example credentials, sample IDs and incomplete cryptographic implementations must never be promoted directly to production.
