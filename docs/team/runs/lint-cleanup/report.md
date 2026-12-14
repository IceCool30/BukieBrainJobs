# Lint Cleanup Report (apps/web)

Worker: LINT CLEANUP subagent. No commits, no pushes.

## Warnings before and after

Command (run in `apps/web`): `npm run lint`

Before (measured, first run of this task):

- Total: 70 warnings, 0 errors
- `@typescript-eslint/no-unused-vars`: 59
- `@next/next/no-img-element`: 10
- `react-hooks/exhaustive-deps`: 1

The task brief estimated ~73 warnings; the measured breakdown above sums to the actual 70.

After (final run):

- Total: 0 warnings, 0 errors
- Output: `✔ No ESLint warnings or errors`, exit code 0

No `eslint-disable` comments were added for unused variables. The only disable comments added are 7 single-line `@next/next/no-img-element` suppressions and 1 `react-hooks/exhaustive-deps` suppression, each documented below.

Forbidden areas were not touched: `apps/web/fonts`, `apps/web/app/layout.tsx` font config, `package.json`, lockfile, `next.config.mjs`. The only file written outside `apps/web` source is this report, as requested in the deliverable.

Note on the working tree: `git status` at verification time also showed pre-existing uncommitted changes outside this task (Inter font migration in `app/layout.tsx` and `apps/web/fonts/*`, deletion of `apps/web/hooks/useIsPwa.ts` and its test). Those were already in the tree and were not made or altered by this worker.

## Per-file changes (38 files)

### App routes

- `app/brainworker/BW003Phase7ProductionVerification.test.tsx`: removed unused type imports `LeadPage`, `WorkerQuote`; removed unused fixture imports `respondedLeadOwnedByA`, `leadOwnedByB`.
- `app/error.tsx`: removed unused `router` variable and the now-unused `useRouter` import.
- `app/onsite/[bookingId]/BookingIdScreen.tsx`: exhaustive-deps handled as described below (disable with reason, deps kept as `[bookingId]`).

### Components

- `components/HowItWorks.tsx`: removed unused icon imports `ArrowRight`, `BadgeCheck`, `Sparkles`, `CreditCard`.
- `components/Navbar.tsx`: removed unused `const noop = () => {}`.
- `components/PartnerBar.tsx`: removed unused `MapPin` import; `compact` prop removed from destructuring via empty pattern `({}: PartnerBarProps)` so the prop type is unchanged for callers (`<PartnerBar compact />` in `PwaHome.tsx` still type-checks).
- `components/jobs/JobsNavigation.tsx`: removed `_onOpenNoticeDialog` destructuring in `JobsSidebar`; `JobsMobileBottomNav` now uses empty pattern `({}: { onOpenNoticeDialog?: ... })` so callers passing the prop still type-check.
- `components/profile/ProfileNavigation.tsx`: same treatment for `ProfileSidebar` and `ProfileMobileBottomNav`.
- `components/trades/TradesRequisitionBoard.tsx`: removed unused `const isActive` declaration only. Note: the className template on that button contains a pre-existing malformed `$:` sequence where `${` was expected, so the ternary is currently inert string text. It was left byte-identical to preserve exact behavior; fixing it is a separate behavior change for the owner to decide.
- `components/brainworker/bookings/BookingsUI.test.tsx`: removed unused imports `FIXTURE_APPROVED_BRAINWORKER_B`, `ProviderBookingDetail`.
- `components/brainworker/leads/LeadsInboxView.tsx`: img suppression (below).
- `components/brainworker/profile/PortfolioGalleryManager.tsx`: removed unused `PortfolioItem` type import; img suppression (below).
- `components/brainworker/profile/ProfileEditorForm.tsx`: img suppression (below).
- `components/brainworker/profile/ReviewsCounterResponseTab.tsx`: removed unused `CustomerReview` type import.
- `components/brainworker/wallet/WalletLedgerTable.tsx`: removed unused `payoutRequests` destructuring (prop remains in `WalletLedgerTableProps`).
- `components/completion/AutoReleaseCountdownCard.tsx`: removed unused `submittedAt: _submittedAt` destructuring (prop remains in the props interface).
- `components/completion/CompletionInspectionSummary.tsx`: img suppression (below).
- `components/completion/MutualBlindReviewForm.tsx`: removed unused `role: _role` destructuring (prop remains in the props interface).
- `components/messages/ChatComposer.tsx`: removed unused `currentUserId` destructuring (prop remains in `ChatComposerProps`; `ChatScreen` still passes it).
- `components/messages/ChatScreen.tsx`: removed unused `onRetryFailedMessage` destructuring (prop remains in `ChatScreenProps`).
- Avatar conversions: `components/messages/ChatHeader.tsx`, `components/messages/ConversationCard.tsx`, `components/messages/MessageBubble.tsx` (below).
- `components/messages/ImageLightbox.tsx`: img suppression (below).
- `components/messages/MediaUploadStaging.tsx`: two img suppressions (below).

### Lib

- `lib/brainworker/bookings/cancellation.test.ts`: removed unused `ProviderCancellationReason` type import.
- `lib/brainworker/bookings/domain.ts`: removed unused `canTransition` import; removed unused type imports `DispatchStatus`, `ScopeAdjustmentDraft`; removed unused private constants `PROVIDER_CANCELLATION_REASONS` and `FULFILMENT_ACTIONS` (neither was exported or referenced elsewhere in the file); removed unused `cancellationReason` from the `computeAllowedActions` destructuring (the input type still includes the field, callers unchanged).
- `lib/brainworker/bookings/repository.ts`: `checkIn` keeps its `_snapshot` parameter because the `IBrainWorkerBookingsRepository` interface declares it and tests call `repository.checkIn(id, bookingId, snapshot)`; added `void _snapshot;` to mark it intentionally unused without changing the signature or behavior.
- `lib/brainworker/leads/invitations.test.ts`: removed unused `FIXTURE_APPROVED_BRAINWORKER_B` import.
- `lib/brainworker/leads/quotation.test.ts`: removed unused `FIXTURE_APPROVED_BRAINWORKER_B` import.
- `lib/brainworker/leads/repository.test.ts`: removed unused imports `FIXTURE_UNAPPROVED_BRAINWORKER`, `FIXTURE_CUSTOMER_USER_ID`, `mockUnapprovedWorker`, `mockCustomerUser`, `completeProviderContextA`, `incompleteProviderContext`.
- `lib/brainworker/leads/types.ts`: removed unused `LeadPricingMode` from the direct import (the re-export from `./domain` at the bottom of the file is unchanged).
- `lib/messaging/queue.test.ts`: removed unused type imports `OfflineQueuedMessage`, `LocationPayload`; removed unused fixture imports `FIXTURE_BOOKING_COMPLETED`, `FIXTURE_BOOKING_CANCELLED`, `FIXTURE_OFFLINE_MESSAGE_A/B/C`, `FIXTURE_LOCATION_PAYLOAD`.
- `lib/messaging/repository.test.ts`: removed unused fixture imports `FIXTURE_CUSTOMER_ID_B`, `FIXTURE_BRAINWORKER_ID_B`, `FIXTURE_LOCATION_PAYLOAD`.
- `lib/messaging/testing/fixtures.ts`: removed unused `ConversationSummary` type import.
- `lib/messaging/testing/harness.ts`: removed unused `LocationPayload` type import and unused `validateImageAttachment` import.
- `lib/scheduling/domain.ts`: `evaluateRescheduleResponse` keeps its `_now?: Date` parameter because tests call it with a third `referenceNow` argument; added `void _now;` to mark it intentionally unused without changing the signature or behavior.
- `lib/scheduling/types.test.ts`: removed unused `DispatchStatus` type import.

## img elements: conversions vs suppressions

`next.config.mjs` allows only `images.unsplash.com` under `images.remotePatterns`, and the config was out of bounds for this task. Converting an `<img>` whose `src` can be an arbitrary external host, a user-entered URL, or a blob/object URL to `next/image` would make the optimizer reject the request at runtime. Conversions were therefore limited to fixed-size avatars with app-controlled local sources.

### Converted to `next/image` (3, className and alt preserved exactly)

- `components/messages/ChatHeader.tsx`: `width={40} height={40}`, matching the existing `w-10 h-10` classes. Avatar sources in this codebase are local paths such as `/images/workers/emeka.jpg`.
- `components/messages/ConversationCard.tsx`: `width={48} height={48}`, matching `w-12 h-12`.
- `components/messages/MessageBubble.tsx`: `width={32} height={32}`, matching `w-8 h-8`.

### Suppressed with a single-line disable (7)

Each suppression is one line directly above the element: `{/* eslint-disable-next-line @next/next/no-img-element */}` (in `ProfileEditorForm.tsx` the equivalent `//` form is used because the img sits inside a ternary expression branch, where a JSX comment container would not parse).

- `components/brainworker/leads/LeadsInboxView.tsx` (attachment gallery): `src` values are arbitrary customer media refs (tests use `https://cdn.example.com/...`), hosts not in `remotePatterns`.
- `components/brainworker/profile/PortfolioGalleryManager.tsx`: `src` is a user-entered image URL from a `type="url"` form field.
- `components/brainworker/profile/ProfileEditorForm.tsx`: `src` is a user-entered avatar URL from a `type="url"` form field (tests use `https://example.com/avatar.jpg`).
- `components/completion/CompletionInspectionSummary.tsx`: `photoProofUrls` are arbitrary URLs (tests use `https://example.com/proof1.jpg` and `https://cdn.bukiebrainjobs.com/proof/...`).
- `components/messages/ImageLightbox.tsx`: dynamic intrinsic dimensions (`max-w-full max-h-[80vh] object-contain` with no fixed-height parent for `fill`) and arbitrary `src`.
- `components/messages/MediaUploadStaging.tsx` (preview): `src` is `previewUrl`, which is a `mock-preview-url` literal in this component and an object URL in the real staging flow.
- `components/messages/MediaUploadStaging.tsx` (uploaded): `src` is an arbitrary callback-provided upload URL, possibly a blob/object URL.

## exhaustive-deps (BookingIdScreen)

The proper dep-array fix was tried first: `[bookingId, loadState, router]`. It failed `ROUTE-009` in `app/onsite/OnSiteRoute.test.tsx`: that suite's `useRouter` mock returns a new object on every render, so the effect re-ran on every render and the screen stayed on "Loading on-site session...". Per the task rule (fix the array only if it does not change behavior), the deps were kept as `[bookingId]` and a reasoned disable was placed directly above the closing line:

```ts
// eslint-disable-next-line react-hooks/exhaustive-deps -- effect is keyed by bookingId only; router identity is not stable across renders in every runtime
}, [bookingId]);
```

With that in place, `OnSiteRoute.test.tsx` passes 10/10.

## Verification command outputs

All commands run in `apps/web` unless stated otherwise.

Lint, after:

```
> @bukiebrainjobs/web@1.0.0 lint
> next lint

✔ No ESLint warnings or errors
EXIT=0
```

(The `next lint` deprecation notice on stderr is pre-existing Next.js 15 noise and does not affect the exit code.)

Type-check, after:

```
> @bukiebrainjobs/web@1.0.0 type-check
> tsc --noEmit

EXIT=0
```

Focused tests for the 9 test files touched:

```
npx vitest run app/brainworker/BW003Phase7ProductionVerification.test.tsx components/brainworker/bookings/BookingsUI.test.tsx lib/brainworker/bookings/cancellation.test.ts lib/brainworker/leads/invitations.test.ts lib/brainworker/leads/quotation.test.ts lib/brainworker/leads/repository.test.ts lib/messaging/queue.test.ts lib/messaging/repository.test.ts lib/scheduling/types.test.ts

 Test Files  9 passed (9)
      Tests  198 passed (198)
EXIT=0
```

Focused tests for components whose code changed (avatar conversions, nav prop signatures, booking domain/repository, suppressed img surfaces):

```
npx vitest run components/messages/ChatScreen.test.tsx components/messages/ConversationHub.test.tsx components/messages/MediaUploadStaging.test.tsx components/brainworker/leads/LeadsInboxView.test.tsx components/brainworker/profile/ProfileUI.test.tsx components/completion/completion.test.tsx lib/brainworker/bookings/repository.test.ts lib/brainworker/bookings/domain.test.ts app/onsite/OnSiteRoute.test.tsx app/notifications/NotificationsPage.test.tsx

 Test Files  10 passed (10)
      Tests  182 passed (182)
EXIT=0
```

Intermediate result that drove the exhaustive-deps decision (same batch with `[bookingId, loadState, router]`):

```
 ❯ app/onsite/OnSiteRoute.test.tsx (10 tests | 1 failed)
     × ROUTE-009: BrainWorker submitting completion delegates to repository.submitCompletion and transitions view to PENDING_COMPLETION
 Test Files  1 failed | 9 passed (10)
      Tests  1 failed | 181 passed (182)
```

After reverting to the reasoned disable, the single-file rerun passed:

```
 Test Files  1 passed (1)
      Tests  10 passed (10)
EXIT=0
```

## Summary

- Warnings: 70 before, 0 after. Lint exit 0, type-check exit 0.
- 59 unused-var warnings fixed by removal (with signature-preserving handling for `_snapshot`, `_now`, and sole-prop components as noted). No eslint-disable used for unused vars.
- img warnings: 3 converted to `next/image`, 7 suppressed with single-line disables and documented reasons.
- exhaustive-deps: 1, resolved with a reasoned disable after the proper dep-array fix changed test-visible behavior.
- Tests: 198 passed across touched test files; 182 passed across changed-component suites.
- No commits, no pushes. Behavior, copy, props interfaces, and test assertions unchanged.
