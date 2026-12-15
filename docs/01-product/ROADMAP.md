# BukieBrainJobs Roadmap

**Document ID:** PROD-002  
**Version:** 2.0  
**Status:** Active Product Baseline  
**Last Updated:** 2026-12-15

**Master Checklist:** See [docs/master-checklist.md](../master-checklist.md) for the complete, sequential engineering execution order.

---

## Strategic Sequencing Overview

Work in this repository is executed sequentially to maintain platform coherence:

1. **Phase 1: Customer Web Platform Completion** (Profile, Payments UX, Reviews, Messaging, Notifications)
2. **Phase 2: BrainWorker Web Platform** (Onboarding, Verification, Lead Feed, Availability, Earnings)
3. **Phase 3: Two-Sided Marketplace Lifecycle** (Real-time worker response, Scheduling, Check-in, Disputes)
4. **Phase 4: Mobile Application** (`apps/mobile` native Expo reconstruction), deferred to a future build under FOUND-011
5. **Phase 5: Backend & Database Integration** (PostgreSQL, Prisma persistence, Paystack/Flutterwave, Webhooks)
6. **Phase 6: Production Hardening & Quality Assurance** (E2E tests, Accessibility sign-off, Security audits, Core Web Vitals)
7. **Phase 7: Launch Readiness** (web production checks and Operations readiness; App Store / Play Store releases deferred under FOUND-011)

---

## Milestone Status Summary

### Milestone 1: Foundation
**Status: Complete & Verified**
- Monorepo structure established (Turborepo, pnpm workspaces, 7 shared packages).
- Design system tokens, color system (Deep Navy and Emerald), and responsive typography.
- Production-first mock data contracts (`ARCH-002`) and domain state machines.
- Mr. Solomon 9-Command Engineering Loop operating system integration.

### Milestone 2: Public Website
**Status: Complete & Verified (Live in Production)**
- `WEB-001`: Public Customer Homepage with category exploration and trust markers.
- `WEB-004`: Service Category Detail pages (`/services/[serviceId]`).
- `WEB-005`: Public BrainWorker Profile pages (`/brainworkers/[brainworkerId]`).
- `WEB-006`: Services Discovery Catalog with live search and city filtering (`/services`).
- Trust and safety pages: BukieGuarantee (`/guarantee`).
- Business signal: `/enterprise` route kept intentionally as a Coming Soon signal until consumer marketplace launch.

### Milestone 3: Authentication
**Status: Complete & Verified (Live in Production)**
- `WEB-008`: Nigerian phone number OTP formatting and validation (`080...` format).
- Email and password login and registration (`/login`, `/register`).
- Social mock provider authentication with explicit error handling.
- Account verification and password recovery flows (`/verify`, `/forgot-password`, `/reset-password`).
- Role-aware session routing and unauthenticated boundary protection.

### Milestone 4: Customer Platform
**Status: Complete (100% Phase 1 Customer Web Platform Live in Production)**
- `WEB-007`: Public Booking Preparation form (`/book`).
- `WEB-009`: Multi-step Customer Job Posting with review summary (`/post-job`).
- `WEB-010`: Authenticated Customer Dashboard with metric cards (`/dashboard`).
- `WEB-011`: Customer Jobs & Bookings Activity Hub with master-detail layout, deep linking, and deterministic states (`/jobs`).
- `WEB-012`: Ranked candidate recommendations and match explanations (`/job/[referenceCode]/matches`).
- **Completed Customer Experience Slices (Live in Production)**:
  - `WEB-014`: Customer Profile and Saved Locations (`/profile`)
  - `WEB-015`: Customer Payments and Escrow checkout UX (`/receipt/[bookingId]`)
  - `WEB-016`: Customer Reviews and Ratings flow (`/brainworkers/[id]`)
  - `WEB-017`: In-App Messaging & Real-Time Chat (`/messages`, `/messages/[jobId]`)
  - `WEB-018`: In-App Notification Center (`/notifications`)

### Milestone 5: BrainWorker Platform
**Status: Complete (Phase 2 Recorded Complete)**
- `BW-001`: BrainWorker Onboarding, NIN/BVN identity check, and trade credential verification (`/brainworker/register`, `/brainworker/onboarding`, `/brainworker/verification-status`, `/brainworker/dashboard`). **(Complete & Verified Live in Production)**
- `BW-002`: Service Catalog and Working Hours Availability scheduler. **(Complete & Verified)**
- BrainWorker Operating Dashboard (`/brainworker/dashboard`). **(Complete & Verified)**
- Local Job Requests & Leads Inbox with direct quote/accept/decline actions (`BW-003`). **(Complete & Verified)**
- Earnings, Wallet, and Nigerian bank payout setup (`BW-006`). **(Complete & Verified)**
- Worker Profile and portfolio before/after photo gallery (`BW-005`). **(Complete & Verified)**
- Booking management and fulfillment (`BW-004`). **(Complete & Verified)**

### Milestone 6: Booking Lifecycle & Payments
**Status: Complete (Phase 3 100% Live on Main via PR #67 at `abeb9a4`)**
- `WEB-013`: Customer lifecycle state machine complete (awaiting response, confirmed, declined, expired, cancelled).
- `BW-003`: Worker-side invitation accept and decline actions. **(Complete & Verified)**
- `BW-007`: Mutual arrival window scheduling and technician dispatch tracking. **(Complete & Verified)**
- `BW-008`: On-site check-in, on-site scope adjustments, work completion photo proof, and customer confirmation. **(Complete & Verified)**
- `BW-009`: Post-job completion, customer satisfaction release, 72-hour auto-release, and double-blind mutual ratings. **(Complete & Verified)**
- `BW-010`: Dispute resolution workflow, evidence upload, and customer support center. **(Complete & Verified, PR #67 merged at `abeb9a4`)**
- Real escrow payment hold, ledger mutations, and bank settlement webhooks remain in Phase 5 backend integration.

### Milestone 6b: Mobile Application (`apps/mobile`) (Deferred under FOUND-011)
**Status: Deferred under FOUND-011 (Phase 4 Native UI Preview Baseline Merged in PR #68 at `17e11d3` and later removed)**
- `MOB-001`: Native Public Discovery & Category Catalog (`/services`, `/services/[id]`). **(Complete & Verified)**
- `MOB-BOOK-001`: Native Booking Preparation (`/book`). **(Complete & Verified)**
- `MOB-POST-001`: Multi-step Native Customer Job Posting (`/post-job`). **(Complete & Verified)**
- `MOB-ACT-001`: Native Customer Activity Hub (`/(tabs)/jobs`). **(Complete & Verified)**
- `MOB-LIFE-001`: Native Booking Lifecycle presentation UI. **(Complete & Verified)**
- `MOB-WORK-001`: BrainWorker Workspace preview (`/brainworker/workspace-preview`). **(Complete & Verified)**
- `MOB-WORK-002`: Invitation Action Modals preview. **(Complete & Verified)**
- `MOB-WORK-003`: On-Site Check-in Simulation preview. **(Complete & Verified)**
- `MOB-MEDIA-001`: Work Proof photo picker preview. **(Complete & Verified)**
- `MOB-BIO-001`: Biometric quick-lock preview. **(Complete & Verified)**
- `MOB-OFFLINE-001`: Native offline caching and local storage preview. **(Complete & Verified)**
- `MOB-VIS-001`: Slices 1 to 5 visual alignment, Outlier token harmonization, contrast patch, alignment patches, and concentric focus rings across all native screens. **(Complete & Verified)**
- Live backend persistence, real FCM push notifications, hardware GPS/biometrics, and native physical device QA were deferred with the native application under FOUND-011.

### Milestone 7: Corporate Portal
**Status: Deferred (Post-Launch)**
- Enterprise business solutions remain post-launch scope.
- `/enterprise` remains a Coming Soon signal until consumer marketplace operations are mature.

### Milestone 8: Admin & Operational Console
**Status: Planned (Phase 6/7)**
- Platform operations console: Worker verification review, dispute mediation, category management, and platform analytics.

### Milestone 9: AI Capabilities
**Status: Future Evaluation**
- Future capabilities will be evaluated against product value, operational safety, and privacy boundaries.

### Milestone 10: Production Hardening
**Status: Planned (Phase 6)**
- End-to-end regression suites across all customer and worker journeys.
- Full accessibility review: Screen reader audit, keyboard focus, contrast compliance.
- Security audit: Tenant isolation, rate limiting, and sensitive data protections.
- Core Web Vitals profiling, route optimization, and Sentry observability.

### Milestone 11: Launch
**Status: Planned (Phase 7)**
- Production smoke tests and primary domain cutover.
- App Store and Google Play Store package release, deferred with the native application under FOUND-011.
- Customer support runbooks and operational monitoring.
