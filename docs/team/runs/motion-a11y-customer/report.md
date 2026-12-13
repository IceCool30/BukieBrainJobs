# Motion + A11y Remediation Report: BBJ-AUD-163, BBJ-AUD-190+, BBJ-AUD-160

Run: `docs/team/runs/motion-a11y-customer/` (Slice C remediation, 2026-11-24)
Status: edits complete, syntax verified; full repo build/test dispatched per AGENTS.md pipeline.

## 1. Motion: `transition-all` -> named transitions (BBJ-AUD-163, BBJ-AUD-190, BBJ-AUD-191)

### Files edited and replacements
| File | Change |
|---|---|
| `apps/web/components/jobs/LifecycleStepIndicator.tsx` | line 87 `transition-all` -> `transition-[transform,background-color,box-shadow]` |
| `apps/web/components/messages/ConversationCard.tsx` | line 91 `transition-all` -> `transition-[color,background-color,border-color]` |
| `apps/web/components/messages/ConversationFilterBar.tsx` | line 40 `focus:ring` -> `focus-visible:ring-2` + `transition-[border-color,box-shadow]`; line 61 `transition-all` -> `transition-[color,background-color]` |
| `apps/web/components/messages/ChatComposer.tsx` | line 176 `focus:ring-1` -> `focus-visible:ring-2`, `transition-all` -> `transition-[border-color,box-shadow]` |
| `apps/web/components/messages/ConversationHub.tsx` | line 154 `transition-all` -> `transition-[background-color,box-shadow]` |
| `apps/web/components/messages/MediaUploadStaging.tsx` | line 196 `transition-all duration-200` -> `transition-[width]` |
| `apps/web/components/modals/BecomeWorkerModal.tsx` | line 114 `transition-all` -> `transition-[background-color,opacity]` |
| `apps/web/components/notifications/NotificationCard.tsx` | line 113 `transition-all` -> `transition-[color,border-color,box-shadow]` |
| `apps/web/components/notifications/NotificationStates.tsx` | lines 127, 210 `transition-all` -> `transition-[background-color]` |
| `apps/web/components/review/PublicReviewSummary.tsx` | lines 84, 110 `transition-all` -> `transition-[width]` (determinate progress bars) |
| `apps/web/components/scheduling/DispatchTrackingViewCard.tsx` | line 63 `transition-all duration-300` -> `transition-[width]` |

Verification evidence: `Get-ChildItem` recursive grep over `apps/web/components/{jobs,messages,modals,notifications,review,scheduling}` returns zero `transition-all`. Ease-in grep over all owned dirs: no matches (0). BookingScreen.tsx: no `transition-all` found.

## 2. Dynamic imports (BBJ-AUD-006)

Converted conditionally-rendered heavy modals in owned paths to `next/dynamic` with `ssr: false`, `loading: () => null`.

| Importer (owned) | Import (owned path) | Why sync-test-safe |
|---|---|---|
| `apps/web/components/jobs/LifecycleStateSurface.tsx` | `./CancellationModal` (jobs/CancellationModal.tsx) | no co-located test file for LifecycleStateSurface |
| `apps/web/components/review/ReviewPromptCard.tsx` | `./ReviewPromptModal` (review/ReviewPromptModal.tsx) | no ReviewPromptCard test file in review/ |

Skipped (sync-test-break risk): `scheduling/RescheduleProposalModal.tsx` (imported by `app/scheduling/[bookingId]/BookingIdScreen.tsx` + `SchedulingUI.test.tsx` renders it synchronously), `disputes/*` + `completion/*` dispute modals (synchronous test expectations in `disputes.test.tsx`, `completion.test.tsx`, `app/completion/[bookingId]/CompletionRoute.test.tsx`), `messages/LocationShareModal` (no owned importer found).

## 3. A11y + safe hex migration (BBJ-AUD-160, BBJ-AUD-190+)

- `text-[#001A41]` -> `text-[var(--brand-navy)]` and `fill-[#001A41]` -> `fill-[var(--brand-navy)]` (globals.css `--brand-navy: #001A41` in both themes) via replaceAll, no test-ID/test-asserted class changes:
  - `apps/web/components/jobs/ActivityDetail.tsx`, `JobsEmptyStates.tsx`, `JobsScreen.tsx`, `ActivityFilters.tsx`, `JobsNavigation.tsx`, `LifecycleStateSurface.tsx`, `LifecycleStepIndicator.tsx`
  - `apps/web/components/messages/ConversationHub.tsx`, `LocationCard.tsx`, `LocationShareModal.tsx`
  - `apps/web/components/review/ReviewPromptCard.tsx`, `ReportReviewModal.tsx`, `ReviewPromptModal.tsx`
  - `apps/web/components/BookingScreen.tsx`
- Focus-visible conversion: `focus:ring*` -> `focus-visible:ring*` in `ConversationFilterBar.tsx`, `ChatComposer.tsx`; ensured `focus-visible:ring-2 focus-visible:ring-[var(--amber)]` on `BecomeWorkerModal.tsx`, `NotificationCard.tsx`, `NotificationStates.tsx` (already present).
- `BookingScreen.tsx` (owned): `aria-invalid` + `aria-describedby` already wired to `FieldError` on city, address, date, job-details fields; `FieldError` renders error messages.

## 4. Verification (Targeted, non-building)

- TypeScript transpile check: `node` script using `typescript.createSourceFile` over all `git diff --name-only` `.tsx` files -> `ALL_PARSE_OK (79 files)`. Full `tsc --noEmit` runs deferred to Slice C per AGENTS.md.
- Grep: owned dirs show 0 `transition-all`; 0 `ease-in` in owned dirs.

## 5. Known limitations

-hex migration covers the brand-navy family; other theme-dependent hexes (e.g., `#2FE896` dark green) left untouched to avoid visual regressions without a live pass.
- Full repo build/test suites NOT run locally (AGENTS.md hard boundary; heavy builds trigger Termux LMK). Dispatch to Cloud Shell via `gcheck`/`gtest` per the 5-step pipeline when Slice C runs.
- Browser visual pass (Screenshot inspection) not performed in this slice; runtime a11y audit (axe) is deferred.
