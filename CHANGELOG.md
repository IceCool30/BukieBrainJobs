# Changelog

All notable changes to the BukieBrainJobs platform are documented in this file.

The format follows practical release notes written plainly in engineering language. Written in Mr. Solomon natural voice.

## [Unreleased]

### Added
- Phase 4 Mobile Application Native Preview Baseline (PR #68 merged to `main` at `17e11d3`): Merged complete native UI preview baseline for `apps/mobile`, covering Navigation & Shared Shell (4.1), Customer Native UI (4.2: discovery, booking prep, job posting, activity hub, lifecycle presentation), BrainWorker Native UI (4.3: workspace preview, invitation modals, check-in simulation), Device Capabilities previews (4.4: work proof photo picker, biometric quick-lock, offline caching preview), Expo SDK 58 upgrade, and MOB-VIS-001 Outlier design system visual alignment with concentric outer focus ring remediation. 374/374 mobile tests passing across 26 test files, clean type-check.
- MOB-OFFLINE-001 Native BrainWorker Offline Caching & Local Storage Preview (Phase 4.4 in Master Checklist): Implemented pure domain contracts, simulated connection modes (online, offline, degraded), sync state machine (idle, syncing, synced, error), category badge formatting, and in-memory cached records drawer in `/brainworker/workspace-preview`. Built with concentric outer amber focus rings, 48dp touch targets, semantic accessibility roles, and compact single-responsibility components (all <= 25 lines). Verified with 10/10 domain unit tests, 11/11 workspace contract tests, 374/374 full mobile test suite pass across 26 files, and 0 TypeScript errors across the monorepo. Native SQLite database drivers and background synchronization daemons remain deferred to Phase 5.
- MOB-BIO-001 Native Biometric Authentication Preview (Phase 4.4 in Master Checklist): Implemented biometric toggle, authentication simulation dialog, and wallet protection card in `/brainworker/workspace-preview` with 13 domain unit tests and 12 contract tests. Verified with 354 passing mobile tests and 0 TypeScript errors.
- MOB-MEDIA-001 Native Work Proof Photo Picker Preview (Phase 4.4 in Master Checklist): Implemented work proof photo attachment preview and simulated gallery picker in `/brainworker/workspace-preview` with 10 domain unit tests and 10 contract tests. Verified with 329 passing mobile tests and 0 TypeScript errors.
- Installed the mandatory `human-production-engineering` skill from https://github.com/IceCool30/human-production-engineering-skill at `4fba725`, including its MIT license, three reference examples, and four agent rule templates, and un-ignored the new skill directory in `.gitignore`.
- BW-010 Dispute Handling & Support Interface (Item 3.4 in Master Checklist, PR #67 merged to `main` at `abeb9a4`): Implemented pure domain contracts, in-memory repository with caller authorization, session-scoped evidence store isolating drafts by session ID and binding committed files to record IDs, UI component suite with double-submit protection, counter-evidence modal for BrainWorkers with repeat-safe submission, submitted evidence gallery in timeline view with accessible fallback image rendering on load failure, and protected App Router dynamic route at `/disputes/[bookingId]` with single authoritative `bookingId` prop, caller-filtered queries (`getDisputeByBookingId(targetBookingId, currentUser.id)`), cross-record mismatch closure (`ROUTE-018`), fail-closed unknown/unauthorized handling, partial local booking status sync failure recovery (`ROUTE-017`, `ROUTE-019`, `Retry Local Status Update`), extracted test harness, customer back navigation to `/bookings` (`ROUTE-021`), reactive offline listeners, and Outlier operational geometry. Removed all unqualified claims of escrow pauses, live mediator engagement, live ticket dispatch, or background checks. Added truthful workspace header (`Dispute Workspace Preview: Dispute Resolution and Support`), `LOCAL RECORD: ${status}` badges, and explicit local prototype disclosures. Passed all 106 dispute and booking integration tests across 6 suites, with 1,872/1,872 full web regression tests passing across 126 test files. Zero type or lint errors, production build exit code 0. Phase 3 is 100% complete.
- BW-009 Post-Job Completion & Escrow Release (Item 3.3 in Master Checklist): Implemented two-sided post-job completion review, customer satisfaction confirmation, 72-hour escrow auto-release logic, dispute hold freeze mechanics, double-blind mutual ratings (punctuality, quality, communication, overall), and protected route at `/completion/[bookingId]`. Passed all 42 contracts (`COMPL-001..010`, `REP-001..010`, `COMP-001..012`, `ROUTE-001..010`) across domain, repository, UI components, and route integration. Monorepo web tests green with zero regressions.

### Fixed
- Deterministic Scheduling Clock Fixtures (BW-007): Repaired date-dependent clock failures in `SchedulingRoute.test.tsx` and `scheduling/repository.test.ts` using `vi.useFakeTimers({ toFake: ['Date'] })` anchored to `2026-10-24T10:00:00.000Z`, with `afterEach` restoration and explicit past/future window rejection tests (`REP-002b`, `ROUTE-005b`). Full web suite now 100% green with 1,835 passing tests across 126 test files.
- BW-008 On-Site Work & In-Progress Verification (Item 3.2 in Master Checklist): Implemented collaborative technician arrival check-in, escrow gate validation, integer kobo scope adjustment workflows, work completion photo proof submission, and protected two-sided route at `/onsite/[bookingId]`. Passed all 42 contracts (`ONSITE-001..010`, `REP-001..010`, `COMP-001..012`, `ROUTE-001..010`) across domain, repository, UI, and route integration layers. Zero regressions across 114 test files and 1,707 passing tests.
- Added 14 native Node regression tests for the eight-skill gate, including missing REA in required and optional rule files.
- BW-003 BrainWorker Job Requests & Leads Inbox Phase 7 verified, merged, and live on `main`: PR #53 merged at `db968bc` (implementation `cdb7e54`, closure `b2c7f10`); post-merge CI SUCCESS (runs 37107064066 and 37107064068); 45/45 production contracts re-passed on `main`; type-check 6 successful on `main`; full pre-merge suite 1,369/1,369 tests passed with 0 failures.
- Integrated the Mr. Solomon 9-Command Engineering Loop as the primary engineering framework across the monorepo.
- Created `docs/scope.md` tracking active, completed, and upcoming work slices with explicit verification commands.
- Established `docs/specs/` directory and index bridging architecture specifications to the build loop.
- Initialized `docs/check-log.md` with full test and type-check audit trails.
- Added `scripts/nine-status.sh` and `"loop:status"` command in root `package.json`.

### Changed
- Reconciled roadmap, scope, checklist, specification index, product foundation, and release baseline with FOUND-011 so Phase 4 native mobile work is recorded as deferred to a future build and remaining open items are blocked or marked historical. Verification: git diff --check, skill gate guard, and 23/23 gate regression tests passed.
- Reconciled the loop-state documents with merged history: corrected BW-009 to merged via PR #65 at `05944bb`, recorded Item 3.4 (BW-010) as the only open Phase 3 slice, refreshed the master checklist baseline, filled the missing BW-004 to BW-009 specification index rows, backfilled the BW-007 and BW-008 verification records, refreshed the README status and documentation index, cleared the stale WEB-012 authorization hold in the active artifact matrix, repointed eleven archived slice references in `docs/scope.md` to their actual documents, recorded the unmerged BW-010 and Phase 4 mobile branch work found in the active branch audit, and installed the skill on both active branches.
- Enforced REA in the mandatory gate and mirrored agent declarations, aligned all counts to eight unique skills, and removed the duplicate Trades Design System inventory row.
- Refreshed active-task notes through merged BW-006 at `3f0cc64`, corrected BW-005/Profile versus BW-006/Wallet routing, and left the next product slice awaiting owner selection. Historical feature evidence remains separate from fresh maintenance checks.
- Expanded `AGENTS.md` to conform to the canonical NINE context map schema, recording Termux environment limits and cloud Codespace execution requirements.
- Standardized test suite describe block titles across `apps/web` to eliminate em dashes.

## [1.0.0-bw-002] - 2026-09-26

### Added
- BW-002 BrainWorker Service Catalog & Availability Management integrated across canonical operational provider routes (`/brainworker/services`, `/brainworker/availability`, `/brainworker/dashboard`).
- `apps/web/lib/brainworker/catalog/types.ts`: Domain models for canonical service registry, configured services, hourly rate bounds (₦2,000 to ₦50,000), diagnostic call-out fee bounds (₦2,000 to ₦20,000), 7-day schedule with daily active windows, geographic coverage refinement within verified onboarding cities, travel radius whitelist (`[5, 10, 15, 25, 50]` km), and multi-tenant `IBrainWorkerOperationsRepository` contract.
- `apps/web/lib/brainworker/catalog/canonical-registry.ts`: Authoritative registry of pre-defined trade services across the 8 canonical categories (`generator`, `ac`, `plumbing`, `electrical`, `carpentry`, `painting`, `masonry`, `welding`) with mapped backend `skillId` and default rates.
- `apps/web/lib/brainworker/catalog/validation.ts`: Strict Zod validation and domain invariants for service categories, rate bounds, schedule windows (enforcing `endHour > startHour` and `endHour - startHour >= 2` within 06:00 to 22:00), travel radius, and 6-point operational readiness (`isComplete`).
- `apps/web/lib/brainworker/catalog/repository.ts`: Multi-tenant production-first operations repository supporting catalog, availability, and coverage persistence with fail-closed tenant isolation (`FORBIDDEN_TENANT_ACCESS`), authoritative city verification against BW-001 onboarding records, and lossless 7-day schedule preservation.
- `apps/web/lib/brainworker/catalog/store.ts`: Zustand client store managing draft catalog items, diagnostic fee, weekly schedule, duty status, and coverage with optimistic mutations, error purging, and dynamic `isComplete` evaluation.
- `apps/web/components/brainworker/catalog/ServiceCatalogEditor.tsx`: Service catalog configuration surface with diagnostic call-out fee input, category filter tabs, canonical service picker, hourly rate live validation, active/paused toggles, inline removal confirmations, and keyboard navigation.
- `apps/web/components/brainworker/catalog/AvailabilityEditor.tsx`: Weekly availability schedule surface with global dispatch duty toggle (On-Duty vs Off-Duty), 7-day schedule grid, per-day window inputs, weekday bulk copy ("Copy Monday to Weekdays"), and emergency dispatch readiness toggle.
- `apps/web/components/brainworker/catalog/CoverageEditor.tsx`: Geographic coverage configuration surface with primary city selector restricted strictly to verified onboarding cities, operational zones multi-select, and discrete travel radius slider.
- `apps/web/app/brainworker/services/page.tsx`: Production route with unauthenticated redirect, customer fail-closed boundary card, unapproved provider verification guard, and ServiceCatalogEditor integration.
- `apps/web/app/brainworker/availability/page.tsx`: Production route with provider guards, integrating AvailabilityEditor and CoverageEditor with authoritatively derived verified onboarding cities.
- `apps/web/app/brainworker/dashboard/page.tsx`: Operational readiness banner integration rendering action cards ("Configure Services & Rates", "Set Hours & Coverage") when `isComplete === false`, and dispatch readiness indicator ("Ready for Dispatch" vs "Paused") with quick duty toggle when `isComplete === true`.
- 115 automated operational contract and route integration tests across 7 test files (`CAT-001..010`, `REP-001..010`, `STO-001..006`, `CMP-001..009`, `SCH-001..011`, `COV-001..010`, `INT-001..010`), bringing the monorepo web test suite to 1,194 passing tests with 0 failures across 67 test suites.

### Changed
- Phase 2 (BrainWorker Web Platform) Milestone 5 Slice 2 (BW-002) complete and verified with 0 regressions.
- Separated operational setup completeness (`isComplete`) from real-time dispatch duty (`isAvailable`), allowing providers to pause dispatch without invalidating configured profiles.
- Enforced strict physical boundary isolation between production modules and testing utilities across all catalog components and routes.

## [1.0.0-bw-001] - 2026-09-24

### Added
- BW-001 BrainWorker Onboarding & Identity Verification integrated into canonical provider routes (`/brainworker/register`, `/brainworker/onboarding`, `/brainworker/verification-status`, `/brainworker/dashboard`).
- `apps/web/lib/brainworker/types.ts`: Domain models for provider onboarding lifecycle (`DRAFT`, `SUBMITTED`, `PENDING_REVIEW`, `REMEDIATION_REQUIRED`, `REJECTED`, `APPROVED`), Nigerian identity verification (NIN slip, National eID, BVN), trade categories, experience tiers, staged document metadata, and `IBrainWorkerOnboardingRepository` contract.
- `apps/web/lib/brainworker/repository.ts`: Multi-tenant production-first onboarding repository with fail-closed provider tenant isolation, authoritative status transitions, reactive observer subscriptions, and strict ephemeral preview URL isolation (authoritative record retains document metadata only; temporary data URLs / object URLs remain UI-local).
- `apps/web/lib/brainworker/validation.ts`: Validation for 11-digit NIN, 11-digit BVN, Nigerian phone numbers (`+234...`), trade credentials, experience tiers, and step data.
- `apps/web/lib/brainworker/store.ts`: Client-side funnel draft store and step management with optimistic state preservation.
- `apps/web/lib/brainworker/useBrainWorkerRegistration.ts`: Registration hook managing lifecycle synchronization and step validation.
- `apps/web/components/brainworker/onboarding/FunnelProgressBar.tsx`: Accessible step indicator tracking identity, trade, credentials, and review progress.
- `apps/web/components/brainworker/onboarding/IdentityStepForm.tsx`: Personal identity capture with masked NIN/BVN inputs and residential address validation.
- `apps/web/components/brainworker/onboarding/TradeStepForm.tsx`: Service trade selection, years of experience, and Nigerian city coverage mapping.
- `apps/web/components/brainworker/onboarding/DocumentUploadCard.tsx`: Drag-and-drop file upload with format/size validation (JPEG, PNG, WEBP, PDF up to 5 MB), accessible progress feedback, and UI-local object URL management with cleanup.
- `apps/web/components/brainworker/onboarding/CredentialsStepForm.tsx`: Multi-document staging surface for government ID, trade certificates, and apprentice proof documents.
- `apps/web/components/brainworker/onboarding/ReviewStepForm.tsx`: Pre-submission verification review summary with legal declaration acknowledgments.
- `apps/web/components/brainworker/onboarding/VerificationStatusMonitor.tsx`: Authoritative lifecycle status display with live queue position, remediation instructions, and verified provider entry actions.
- `apps/web/app/brainworker/register/page.tsx`: Provider account registration with customer boundary conflict detection and fail-closed prevention of customer account silent conversion.
- `apps/web/app/brainworker/onboarding/page.tsx`: Step-by-step onboarding route with unauthenticated redirect, customer fail-closed boundary, and lifecycle status routing.
- `apps/web/app/brainworker/verification-status/page.tsx`: Authoritative verification status route with live repository subscription.
- `apps/web/app/brainworker/dashboard/page.tsx`: Provider operating workspace gate strictly enforcing `role === 'brainworker' && isBrainWorkerApproved === true`.
- 137 automated unit, integration, and security contract tests across 12 test files, bringing the monorepo web test baseline to 1,079 passing tests with 0 failures across 60 test suites.

### Changed
- Phase 2 (BrainWorker Web Platform) initiated with Milestone 5 Slice 1 (BW-001) complete and verified live in production.
- Strictly isolated temporary document preview data (`previewUrl` / `dataUrl`) to UI components, ensuring authoritative records retain only document metadata.

## [1.0.0-web-018] - 2026-09-24

### Added
- WEB-018 Customer In-App Notification Center integrated into canonical `/notifications` route.
- `apps/web/lib/notifications/types.ts`: Domain models for customer notifications, categories (bookings, messages_payments, account), query options, mutations, unread count caching, and `INotificationRepository` contract.
- `apps/web/lib/notifications/repository.ts`: Production-first `NotificationRepository` with fail-closed recipient isolation, cached offline snapshots, optimistic read reconciliation, and observer subscriptions.
- `apps/web/lib/notifications/push-adapter.ts`: Browser Web Push capability adapter with explicit-click opt-in permission flow, granted/denied/unsupported state detection, and zero permission auto-prompting on mount.
- `apps/web/lib/notifications/deep-link.ts`: Strict deep-link sanitizer routing notification clicks to canonical routes (`/jobs?id=...`, `/messages/...`, `/receipt/...`, `/profile`) with safe `/notifications` fallback.
- `apps/web/components/notifications/NotificationCard.tsx`: Category-tinted notification item card with unread status dot, relative timestamps, reference code badges, keyboard focus rings, and 44x44px min touch targets.
- `apps/web/components/notifications/NotificationStates.tsx`: Deterministic states for empty feed, category-filtered empty, loading skeletons, offline cached mode, initial fetch error with retry, and Web Push permission status.
- `apps/web/components/notifications/NotificationCenter.tsx`: Primary feed component supporting 4 accessible category tabs, unread filter toggle, Mark All as Read bulk action, and live count sync.
- `apps/web/components/notifications/NotificationBell.tsx`: Navigation header bell with live repository subscription, exact count (1 to 99), and `99+` display capping.
- `apps/web/app/notifications/page.tsx`: Production route with customer authentication redirect, static prerendering safety guards, and channel preferences footer card linking to `/profile?tab=notifications`.
- 128 automated notification tests across 8 suites, bringing the monorepo web regression test suite to 944 passing tests with 0 failures across 49 test files.

### Changed
- Retired obsolete "Notifications Coming Soon" modal and "Soon" badge indicators in `DashboardScreen`, `ProfileNavigation`, and `JobsNavigation`.
- Unified all customer notification entry points (header bell, sidebar tabs, mobile bottom nav Alerts) to route directly to `/notifications`.
- Milestone 4 (Phase 1 Customer Web Platform) marked 100% Complete and Live in Production.

## [1.0.0-web-017] - 2026-09-23

### Added
- WEB-017 In-App Messaging & Real-Time Chat integrated into canonical `/messages` and `/messages/[jobId]` routes.
- `apps/web/lib/messaging/types.ts`: Domain models for conversations, messages, delivery states (pending, sent, delivered, failed), media attachments (JPEG, PNG, WEBP up to 5 MB), structured location snapshots, and `IMessagingRepository` contract.
- `apps/web/lib/messaging/repository.ts`: Production-first `MessagingRepository` with fail-closed customer and booking participant isolation, thread deduplication per `jobId`, offline optimistic message queuing with retry and cancel controls, and deterministic scenario fixtures.
- `apps/web/components/messaging/ConversationHub.tsx`: Authenticated messaging inbox supporting real-time conversation filtering, unread indicators, and 12-column desktop master-detail / mobile responsive layout.
- `apps/web/components/messaging/ChatScreen.tsx`: Active conversation surface with deterministic midnight-rollover date separators, optimistic delivery indicators, failed-message retry, and archived read-only state for completed or cancelled bookings.
- `apps/web/components/messaging/MediaUploadStaging.tsx`: Image attachment staging with client-side MIME and size validation (5 MB maximum) and instant cancellation before dispatch.
- `apps/web/components/messaging/LocationShareModal.tsx` and `LocationMessageCard.tsx`: Explicit one-time structured location snapshot capture with safe external Google Maps link.
- `apps/web/app/messages/page.tsx` and `apps/web/app/messages/[jobId]/page.tsx`: Production routes with Next.js 15 App Router static generation guards and authentication redirects.
- 208 automated messaging tests across 6 phases, bringing the monorepo web test suite to 816 passing tests with 0 failures.

### Changed
- Retired temporary "Messages coming soon" dialog and navigation targets across `DashboardScreen.tsx`, `ProfileNavigation.tsx`, and `JobsNavigation.tsx`, routing directly to `/messages`.
- Production repository boundary verified with 0 imports from `testing/` in production modules.

## [1.0.0-web-016] - 2026-09-22

### Added
- WEB-016 Customer Reviews & Reputation System integrated on completed bookings and BrainWorker profiles (`/brainworkers/[id]`).
- Multi-criteria rating inputs: Punctuality, work quality, communication, and overall score (1 to 5 stars).
- Customer review submission modal with 1,000 Unicode code point limit and honest character countdown.
- Public review feed on BrainWorker profile tabs displaying verified booking badges and timestamps.
- Review reporting and abuse flagging action.
- Fail-closed customer ownership authorization: customers can only review bookings they own that are in `COMPLETED` state.
- Offline protection disabling review submissions while keeping cached reviews accessible.
- 608 passing tests across 32 suites verified live on Vercel preview.

## [1.0.0-web-015] - 2026-09-21

### Added
- WEB-015 Customer Payments & Escrow UX integrated into confirmed bookings and canonical `/receipt/[bookingId]` route.
- `apps/web/lib/payment/types.ts`: Domain models for four-dimensional state machine (JobStatus, BookingStatus, PaymentAuthorizationStatus, EscrowStatus), fee schedule configuration, virtual accounts, USSD shortcodes, checkout sessions, payment attempts, receipts, and ICustomerPaymentRepository interface.
- `apps/web/lib/payment/repository.ts`: MockCustomerPaymentRepository with strict customer isolation, fee calculations, idempotency, failure/timeout simulation, dispute filing, refund handling, receipt generation, and 21 deterministic scenario fixtures.
- `apps/web/components/payment/EscrowProtectionTracker.tsx`: 4-milestone timeline (Booking Confirmed, Escrow Funded, Work & Inspection, Payment Settled), dynamic status badges, and localized release retry button.
- `apps/web/components/payment/CheckoutModal.tsx`: Escrow funding modal with transparent fee schedule breakdown, tabs for Debit/Credit Card (sandbox auto-fill), Bank Transfer (dedicated virtual account), and USSD shortcodes, with offline protection.
- `apps/web/components/payment/CompletionInspectionCard.tsx`: Verification checklist for customer inspection, approval modal with star rating and feedback, and report dispute action.
- `apps/web/components/payment/ReceiptModal.tsx`: Official payment and escrow receipt with Nigerian Naira formatting, print styling, JSON export, settlement badges, and sandbox watermark.
- `apps/web/components/payment/RefundRequestModal.tsx`: Customer refund request modal with reason selection and honest banking settlement timeline indicator.
- `apps/web/components/payment/DisputeModal.tsx`: BukieGuarantee dispute modal freezing escrow payout pending mediation.
- `apps/web/app/receipt/[bookingId]/page.tsx`: Canonical digital receipt page with customer auth guard, print styling, and JSON export.
- 62 automated tests (32 repository unit tests + 30 component integration tests in `PaymentsEscrow.test.tsx`), bringing total web test suite to 478 passing tests across 25 suites with 0 failures.

### Fixed
- Virtual account expiry: removed hard-coded 30-minute duration and made virtual account expiration provider-supplied and conditional.
- Payment method attribution: eliminated unconditional card attribution in payment verification, recording true payment method (card, bank transfer, USSD) across payment attempts, receipts, and history.
- Offline lifecycle protection: replaced hardcoded offline state with live network status detection in `LifecycleStateSurface.tsx`, displaying an offline read-only notice and disabling all financial mutation triggers.
- Test controller segregation and anti-tampering defense: segregated test fixture helpers into `getPaymentTestController()`, typed repository strictly to `ICustomerPaymentRepository`, and eliminated client fallback state synthesis vectors.
- Provider adapter decoupling: extracted `SandboxPaymentProviderAdapter` implementing `IPaymentProviderAdapter`, isolating virtual accounts, USSD generation, and payment branding from generic repository logic.
- Production interface boundary: stripped all test fixture methods from `CustomerPaymentRepository` so production consumers cannot access or invoke state-manipulation controls.
- Test module physical segregation: moved `PaymentInternalStore`, `CustomerPaymentTestController`, and test harnesses into a dedicated testing module (`apps/web/lib/payment/testing/`), ensuring production barrel export does not expose test fixtures or state controls.
- Fail-closed payment method attribution: removed implicit fallback to card in `verifyPayment()` and `checkVerificationStatus()`, failing closed with an explicit error when payment method cannot be authoritatively resolved.
- Master checklist and scope alignment: updated `docs/master-checklist.md` Section 1.2 to In Review with all items checked, and eliminated duplicate WEB-015 block in `docs/scope.md`.

## [1.0.0-web-014] - 2026-09-21

### Added
- WEB-014 Customer Profile & Account Settings on canonical `/profile` surface.
- `apps/web/lib/profile/types.ts`: Domain models for customer profile, saved addresses, notification channels and topics, active sessions, and account data export.
- `apps/web/lib/profile/repository.ts`: MockCustomerProfileRepository providing customer data isolation, Nigerian phone validation, password complexity checks, offline mode support, and fail-closed authorization.
- `apps/web/components/profile/ProfileScreen.tsx`: Tabbed customer profile dashboard supporting Personal Details, Saved Addresses, Security, Notifications, and Account Management.
- `apps/web/components/profile/PersonalDetailsSection.tsx`: Profile identity card with real-time Nigerian phone normalization, email verification status, and name updates.
- `apps/web/components/profile/SavedAddressesSection.tsx`: Address management card grid with default selection, accessible add and edit modal, landmark directions, and deletion confirmation.
- `apps/web/components/profile/SecuritySection.tsx`: Password update card, linked sign-in methods, and active sessions list with remote sign-out support.
- `apps/web/components/profile/NotificationPreferencesSection.tsx`: Granular communication switches across SMS, WhatsApp, Email, and In-App channels.
- `apps/web/components/profile/AccountManagementSection.tsx`: Complete JSON data export and account deletion danger zone with confirmation.
- `apps/web/components/profile/ProfileNavigation.tsx`: Responsive navigation sidebar and mobile bottom navigation with BukieGuarantee watermark and notice dialogs.
- 25 automated tests across repository logic and component interactions, including regression verification for session-switch customer isolation.

### Changed
- Updated dashboard and jobs navigation menus to route directly to `/profile`.
- Enhanced `DashboardScreen.tsx` tab listener to redirect profile query parameter cleanly to `/profile` while preserving the dedicated jobs tab view.

## [1.0.0-web-013] - 2026-09-19

### Added
- WEB-013 Customer Booking Acceptance and Lifecycle on canonical `/jobs` surface.
- `LifecycleStateSurface.tsx` implementing the 5-block structure: current state, lifecycle position, context, actions, and recovery.
- `LifecycleStepIndicator.tsx` supporting desktop horizontal layout and mobile compact vertical progress.
- `CancellationModal.tsx` modal for safe cancellation confirmation with reason selection and transient pending state.
- Extended domain types in `@bukiebrainjobs/types` (`JobLifecycleAction`, `CustomerActivityItem`, `JobInvitation`).
- Mock repository methods supporting invitation responses (accept, decline) and customer-authorized cancellations with `canTransition()` enforcement.
- Deterministic mock activity fixtures covering awaiting response, explicit decline, confirmed booking, expiration, and cancellation.
- 21 automated tests in `apps/web` (14 lifecycle domain tests in `lib/jobs/lifecycle.test.ts` and 7 integration tests in `app/jobs/JobsScreen.test.tsx`), bringing total monorepo test coverage to 420 passing tests.

### Fixed
- Enforced strict customer data isolation in `MockCustomerActivityRepository.getActivities()` and `getActivityById()`.
- Enforced fail-closed authorization in `mutateJobStatus()`: missing ownership or mismatched customerId is rejected.
- Prevented manufactured invitations: acceptance and decline strictly require an active invitation on the job.
- Removed payment-result copy ("Completed & Paid", "payment settled") from `LifecycleStateSurface.tsx` to preserve the payment boundary.
- Removed mock acceptance and decline simulation controls from the customer lifecycle UI.
- Bound decline presentation strictly to `PENDING_ACCEPTANCE`, preventing stale or contradictory invitation data from overriding authoritative states (`CONFIRMED`, `CANCELLED`, `EXPIRED`).
- Eliminated overclaiming copy from `CancellationModal.tsx`: removed unverified "stop further processing" language and aligned titles and body text dynamically between service requests and confirmed bookings.
- Decoupled invitation dispatch from the exported `MockCustomerActivityRepository` class, replacing it with a standalone `dispatchDomainInvitation()` service function.
- Eliminated confirmed schedule fabrication: `confirmedSchedule` is retained solely from authoritative contracts and remains undefined otherwise; requested schedule is displayed separately.
- Enforced `PENDING_ACCEPTANCE` boundary on decline mutations: `DECLINE_INVITATION` now rejects operations outside that lifecycle state.
- Hardened invitation creation boundary: removed `SEND_INVITATION` from customer-facing `JobLifecycleAction` and `mutateJobStatus`, separating invitation dispatch into an internal domain operation.
- Removed synthetic fallback identifiers (`inv-...-sim`, `bw-simulated-artisan`) from simulation controls and guarded controls with active invitation check.
- Implemented accessible focus trap and focus restoration to the trigger button in `CancellationModal.tsx`.
- Removed unsupported verification trust claims ("Verified Identity & Community Standards" safety standard card and preferred worker verified badge) from customer lifecycle surface until backed by authoritative verification contracts.

### Added
- WEB-012 customer job matching at `/job/[referenceCode]/matches`.
- Production-first matching domain contracts in `apps/web/lib/matching/types.ts`.
- Deterministic mock matching adapter in `apps/web/lib/matching/mock-adapter.ts` supporting multiple states: in progress, matches available, no match, constraint-driven no match, degraded service, failure, and offline.
- Match candidate cards displaying public photo, skills, rating, starting rates, and customer-safe match explanations.
- "Express interest" / "Select BrainWorker" action with honest pending feedback and zero false booking or assignment claims.
- 59 automated tests covering component rendering, states, selection, and error recovery.

## [1.0.0-arch-002] - 2026-09-16

### Added
- ARCH-002 production contract alignment across packages and database schema.
- Strict separation between `JobStatus` (`open`, `in_progress`, `completed`, `cancelled`) and `BookingStatus`.
- Unified `UserRole` enum (`CUSTOMER`, `BRAINWORKER`, `ADMIN`, `CORPORATE_ADMIN`) across database and application types.
- Canonical Nigerian location dataset (7 active launch cities) and 8 core service categories.

## [1.0.0-web-011] - 2026-09-15

### Added
- WEB-011 customer jobs and bookings activity hub at `/jobs`.
- Distinct tabs for posted job requests and confirmed bookings.
- Direct "View Matches" action routing into the WEB-012 matching experience.

## [1.0.0-web-010] - 2026-09-14

### Added
- WEB-010 authenticated customer dashboard at `/dashboard`.
- Customer greeting, operational identity badges, metrics overview, and quick action cards.
- Integrated booking summary card linking directly to `/jobs`.

## [1.0.0-web-009] - 2026-09-13

### Added
- WEB-009 customer job posting flow at `/post-job`.
- Multi-step form with live review summary card synchronization.
- Urgency selection with date picker validation.
- Honest error boundary handling repository rejection without losing customer input.

## [1.0.0-web-008] - 2026-09-12

### Added
- WEB-008 authentication and verification flows at `/login`, `/register`, `/verify`, `/forgot-password`, and `/reset-password`.
- Nigerian phone number validation (080... format) and 6-digit OTP verification.
- Safe password recovery without account enumeration.
- Mock social provider authentication (Google, Apple) with simulation error hooks.

## [1.0.0-web-007] - 2026-09-11

### Added
- WEB-007 public booking preparation at `/book`.
- Service and location query parameter hydration.
- Address and notes validation with honest price calculation.

## [1.0.0-web-006] - 2026-09-10

### Added
- WEB-006 services discovery catalog at `/services`.
- Bidirectional URL query synchronization for search queries, categories, and cities.
- Active city validation with graceful nationwide fallback notices for unknown cities.

## [1.0.0-web-005] - 2026-09-08

### Added
- WEB-005 public BrainWorker profile at `/brainworkers/[brainworkerId]`.
- Guest-accessible profile consuming only `PublicBrainWorker` projection without exposing private verification documents or contact details.
- Explicit service and city validation before handing off to booking preparation.

## [1.0.0-web-004] - 2026-09-06

### Added
- WEB-004 service category detail page at `/services/[serviceId]`.
- Honest display of starting rates and deliverables from canonical service categories.

## [1.0.0-web-001] - 2026-09-01

### Added
- WEB-001 customer-first public homepage at `/`.
- Three marketplace entry paths (service categories, BrainWorkers, direct search).
- Viewport shell detection rendering mobile view below 768px without bottom navigation.

## [1.0.0-found] - 2026-08-10

### Added
- Modernized monorepo toolchain to Node 24 LTS, Next.js 15.5, React 19, Tailwind CSS v4, Prisma v6, and Zustand v5.
- Standardized package structure across apps and shared packages.
