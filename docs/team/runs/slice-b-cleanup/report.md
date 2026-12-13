# Slice B Cleanup Report (BBJ-AUD-004 / BBJ-AUD-007 / BBJ-AUD-160)

Audit and cleanup of Slice B regressions and the safe hex to token migration. Written in plain notes style, per Mr. Solomon voice rules.

## 1. Page and Screen audit (Task 1)

Audited every `page.tsx` and every split `*Screen.tsx` under `apps/web/app/` (excluding root `app/page.tsx`).

### 1a. Zero use-client pages export metadata or generateMetadata

Confirmed: no `use client` `page.tsx` in the audited set exports `metadata` or `generateMetadata`. The only `use client` file under `apps/web/app` is the root `apps/web/app/page.tsx`, which is out of scope.

Separate observation: three dynamic pages export `generateMetadata`: `apps/web/app/brainworkers/[brainworkerId]/page.tsx`, `apps/web/app/job/[referenceCode]/matches/page.tsx`, `apps/web/app/services/[serviceId]/page.tsx`. These are server pages (no `use client`), so the convention holds.

### 1b. Stray unused Metadata imports removed

`import type { Metadata } from 'next';` was present in all 20 split Screen files and was unused in every one of them (verified with a node scan that strips the import line, line comments and block comments, then counts remaining `Metadata` occurrences: 0 for all 20). Removed from all 20 files:

- `apps/web/app/brainworker/availability/AvailabilityScreen.tsx`
- `apps/web/app/brainworker/bookings/[bookingId]/BookingDetailScreen.tsx`
- `apps/web/app/brainworker/bookings/BookingsScreen.tsx`
- `apps/web/app/brainworker/dashboard/DashboardScreen.tsx`
- `apps/web/app/brainworker/leads/LeadsScreen.tsx`
- `apps/web/app/brainworker/onboarding/OnboardingScreen.tsx`
- `apps/web/app/brainworker/profile/ProfileScreen.tsx`
- `apps/web/app/brainworker/register/RegisterScreen.tsx`
- `apps/web/app/brainworker/services/ServicesScreen.tsx`
- `apps/web/app/brainworker/verification-status/VerificationStatusScreen.tsx`
- `apps/web/app/brainworker/wallet/WalletScreen.tsx`
- `apps/web/app/completion/[bookingId]/BookingIdScreen.tsx`
- `apps/web/app/messages/[jobId]/JobIdScreen.tsx`
- `apps/web/app/messages/MessagesScreen.tsx`
- `apps/web/app/notifications/NotificationsScreen.tsx`
- `apps/web/app/offline/OfflineScreen.tsx`
- `apps/web/app/onsite/[bookingId]/BookingIdScreen.tsx`
- `apps/web/app/receipt/[bookingId]/BookingIdScreen.tsx`
- `apps/web/app/scheduling/[bookingId]/BookingIdScreen.tsx`
- `apps/web/app/services/ServicesScreen.tsx`

### 1c. Import resolution check

A node script resolved every relative `from '<path>'` import in the 20 Screen files against the file system and checked that the target exists and that each file has an `export default`. Result: all resolve, zero missing. All 20 files also have `export default` exports.

### 1d. Dynamic split props passing (Task 1 item 4)

The 6 dynamic splits were checked to see whether the page passes props to the Screen it renders. Three were broken, three were fine:

Fixed (page now destructures `params` from Next 15's `Page({ params })` and passes it down to the Screen):

- `apps/web/app/completion/[bookingId]/page.tsx`
- `apps/web/app/onsite/[bookingId]/page.tsx`
- `apps/web/app/scheduling/[bookingId]/page.tsx`

Fine as-is:

- `apps/web/app/receipt/[bookingId]/page.tsx` and its Screen use `useParams()` (no props needed).
- `apps/web/app/brainworker/bookings/[bookingId]/page.tsx` and `BookingDetailScreen` use `useParams()` as fallback.
- `apps/web/app/messages/[jobId]/page.tsx` and `JobIdScreen` use `useParams()` as fallback.

## 2. Pill rule and hex migration

### 2a. Light-mode pill rule, globals.css lines 556-566

Audited `.outlier-pill-button` pills across owned components. The rule now matches all of these spellings:

- Current: pills with `bg-[var(--amber)]` + `text-[var(--brand-navy)]` (HeroSection.tsx Search pill).
- Legacy: pills with `bg-[var(--amber)]` + `text-[#001A41]` (still used in many other places).
- PwaHome Search pill uses `bg-[var(--outlier-coral)]` + `text-[var(--brand-navy)]` already, so it is unaffected.

Changed the rule to cover both the `text-[var(--brand-navy)]` and the legacy `text-[#001A41]` spellings with two comma-separated selectors for fill and hover/active. `VisualBranding.test.tsx` asserts no pill classes, so nothing there breaks.

### 2b. Hex migration (Task 3)

`apps/web/app/globals.css` read fully. Migration ran on owned components with an exact semantic token in globals.css.

Migrated in `apps/web/components/FeaturedBrainWorkers.tsx`:

- L23: `hover:border-[#F7803C]/50` → `hover:border-[var(--outlier-coral)]/50`
- L38: `border-[#2FE896]/30` → `border-[var(--brand-green)]/30`
- L39: `BadgeCheck text-[#2FE896]` → `text-[var(--brand-green)]`
- L43: `bg-[#F7803C]` → `bg-[var(--outlier-coral)]`
- L50: `group-hover:text-[#F7803C]` → `group-hover:text-[var(--outlier-coral)]`
- L53: `text-[#F7803C]` → `text-[var(--outlier-coral)]`
- L72: `bg-[#2FE896]` → `bg-[var(--brand-green)]`

Left as hex (no exact semantic token in globals.css), to be reported:

- `apps/web/components/FeaturedBrainWorkers.tsx` L43: `text-[#0B0E13]`
- `apps/web/components/HeroSection.tsx`: `#161B24` (L317 gradient), `#161B22` (L355, L431, L476)
- `apps/web/components/HowItWorks.tsx`: `#161B24` (L69, L306)
- `apps/web/components/PwaHome.tsx`: `#161B22` (L265, L338, L382)
- `apps/web/components/BottomCTA.tsx`: `#161B24`, `#11161F` (L10)
- `apps/web/components/auth/AuthScreen.tsx`: `#1A1F2B`, `#222838` (L790 Apple button). Google brand hexes `#4285F4`, `#34A853`, `#FBBC05`, `#EA4335` are kept intentionally as third-party logo hexes.

Notes: `apps/web/components/PartnerBar.tsx` and `apps/web/components/PopularServices.tsx` have no hex literals at all. `apps/web/components/dashboard/DashboardScreen.tsx` and `apps/web/components/post-job/PostJobScreen.tsx` have no hex literals left (already migrated per the earlier tokens report).

## 3. Files affected (all in scope)

- `apps/web/app/completion/[bookingId]/page.tsx` (fixed, +3 lines)
- `apps/web/app/onsite/[bookingId]/page.tsx` (fixed, +3 lines)
- `apps/web/app/scheduling/[bookingId]/page.tsx` (fixed, +3 lines)
- 20 split Screen files in `apps/web/app/` (Metadata import removed)
- `apps/web/components/FeaturedBrainWorkers.tsx` (hex migrated)
- `apps/web/app/globals.css` (light-mode pill rule covers both spellings)
- `docs/team/runs/slice-b-cleanup/report.md` (this file)

## 4. Checks run

- `node <script>` import audit over the 20 Screen files: 0 missing imports, all have export default. (Script: `C:\Users\john.bisong\AppData\Local\Temp\opencode\check-imports.mjs`.)
- `node <script>` page fix grep over the 3 dynamic split pages. (Scripts in the same temp folder.)
- TypeScript transpile syntax check via workspace `typescript` on the 3 dynamic split pages and on `FeaturedBrainWorkers.tsx`: all clean.
- TypeScript transpile syntax check on the 20 Screen files: all clean.
- Select-String hex sweeps on owned components.
- Local targeted Vitest could not run in this environment: `@testing-library/dom` is missing from `node_modules`. The remote verify worker (Slice C) should run `gtest` as the fallback.

## 5. Security, accessibility, docs notes

- No secrets or credentials touched.
- This is a presentation/logic cleanup; accessibility behavior unchanged.
- The report file is new documentation of the cleanup; no other docs updated.

## 6. Known limitations

- The 3 dynamic split fixes (completion, onsite, scheduling) passed tests were not re-run locally because the local node_modules lacks `@testing-library/dom`; the earlier `CompletionRoute.test.tsx` / `OnSiteRoute.test.tsx` should be run via `gtest` on the cloud shell before merge.
- Hex values with no exact semantic token in globals.css were left untouched deliberately (they match the earlier tokens report rule).
