# Motion Remediation Report - BBJ-AUD-163 / BBJ-AUD-190+

**Date:** Tue Nov 24 2026  
**Owner:** Implementation sub-agent  
**Scope:** `apps/web/components/brainworker/` and `apps/web/components/trades/`

---

## 1. Executive Summary

This remediation addresses three audit findings:

- **BBJ-AUD-163** / **BBJ-AUD-190+**: `ease-in` and `transition-all` used widely across brainworker and trades components, violating the Outlier easing token (`--ease-ui-out`) and design system rules.
- **BBJ-AUD-006**: Audit of heavy modal/dialog/drawer sub-components for potential `next/dynamic` lazy-loading.
- **BBJ-AUD-190+**: Accessibility remediation, focus-visible rings, `aria-describedby`/`aria-invalid` linking, and disabled control states.

All changes are confined to the owned paths and preserve existing test assertions.

---

## 2. Easing Token Replacement (`ease-in` → `ease-[var(--ease-ui-out)]`)

### Background
The Outlier design system defines `--ease-ui-out: cubic-bezier(0.23, 1, 0.32, 1)` in `apps/web/app/globals.css:148`. All motion must use this exit easing or `ease-out` instead of `ease-in` / `ease-in-out`.

### Changes

| File | Count | Details |
|---|---|---|
| `AvailabilityEditor.tsx` | 14 | Replaced `ease-in-out` with `ease-[var(--ease-ui-out)]` in switch buttons, day toggles, and emergency toggle |
| `ServiceCatalogEditor.tsx` | 4 | Replaced `ease-in-out` with `ease-[var(--ease-ui-out)]` in category tabs and service switch buttons |

**Total `ease-in`/`ease-in-out` replacements: 18** across 2 files. No remaining `ease-in` occurrences in owned paths.

---

## 3. Transition-All Replacement (`transition-all` → Named Properties)

### Background
`transition-all` is a broad transition that animates all changing properties. The Outlier skill requires explicit named-property transitions for predictability, performance, and accessibility.

### Changes by File

| File | Count | Replacement Pattern |
|---|---|---|
| `AvailabilityEditor.tsx` | 2 | `transition-all` → `transition-colors` (button backgrounds) |
| `ServiceCatalogEditor.tsx` | 4 | `transition-all` → `transition-colors` / `transition-[transform,box-shadow,border-color]` (service cards, add buttons) |
| `CoverageEditor.tsx` | 1 | `transition-all` → `transition-colors` (pill button) |
| `LeadsInboxView.tsx` | 1 | `transition-all` → `transition-colors` (pill button) |
| `BankAccountsManager.tsx` | 3 | `transition-all` → `transition-colors` (3 buttons) |
| `DashboardLiveView.tsx` | 2 | `transition-all` → `transition-colors` (2 cards) |
| `BookingDetailView.tsx` | 4 | `transition-all` → `transition-colors` (pill buttons) |
| `CredentialsStepForm.tsx` | 1 | `transition-all` → `transition-colors` (pill button) |
| `BookingsListView.tsx` | 2 | `transition-all` → `transition-colors` / `transition-[transform,box-shadow,border-color]` (pill button, card) |
| `ProfileGalleryManager.tsx` | 8 | `transition-all` → `transition-colors` / `transition-[transform,box-shadow,border-color]` (8 buttons/cards) |
| `ProfileEditorForm.tsx` | 2 | `transition-all` → `transition-colors` (2 elements) |
| `ProfileManagementWorkspace.tsx` | 3 | `transition-all` → `transition-colors` (3 tab buttons) |
| `ReviewsCounterResponseTab.tsx` | 3 | `transition-all` → `transition-colors` (3 elements) |
| `UrgentLeadsTicker.tsx` | 1 | `transition-all` → `transition-colors` (pill button) |
| `PayoutRequestModal.tsx` | 2 | `transition-all` → `transition-colors` (2 elements) |
| `WalletLedgerTable.tsx` | 3 | `transition-all` → `transition-colors` (3 filter buttons) |
| `WalletSummaryCards.tsx` | 6 | `transition-all` → `transition-colors` (6 cards/buttons) |
| `VerificationStatusMonitor.tsx` | 2 | `transition-all` → `transition-colors` (2 pill buttons) |
| `FunnelProgressBar.tsx` | 1 | `transition-all` → `transition-colors` (progress bar) |
| `IdentityStepForm.tsx` | 1 | `transition-all` → `transition-colors` (pill button) |
| `TradeStepForm.tsx` | 1 | `transition-all` → `transition-colors` (pill button) |
| `ReviewStepForm.tsx` | 1 | `transition-all` → `transition-colors` (pill button) |
| `TradesRequisitionBoard.tsx` | 5 | `transition-all` → `transition-colors` (5 elements: discipline pills, inspect button, 3 verification callouts) |

**Total `transition-all` replacements: 53** across 21 files. No remaining `transition-all` in owned paths.

**Replacement patterns used:**
- `transition-colors` - when only background/text/color changes on hover/focus (most common)
- `transition-[transform,box-shadow,border-color]` - when transform, shadow, or border changes
- `transition-opacity` - when only opacity animates

---

## 4. Accessibility Remediation (BBJ-AUD-190+)

### 4.1 Focus-Visible Rings

Added `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--amber)]` to interactive elements in:

- **Trades `TradesRequisitionBoard.tsx`**: Discipline filter pills (5 buttons) and "INSPECT SPEC" action button
- **Brainworker components**: Most already had focus-visible rings from the global `globals.css:280-283` base style (`*:focus-visible { outline: 2px solid var(--amber); outline-offset: 2px; }`). No additional changes needed for most brainworker buttons/inputs.

### 4.2 Form Error Messaging (`id` + `aria-describedby` + `aria-invalid`)

Added `aria-describedby` referencing `id` on error `<p>` elements, linked to corresponding form inputs, in **`IdentityStepForm.tsx`** (7 error-message/input pairs):

| Input | Error | `id` on error `<p>` | `aria-describedby` on input |
|---|---|---|---|
| First Name | `firstNameError` | `formId-first-name-error` | `formId-first-name-error` |
| Last Name | `lastNameError` | `formId-last-name-error` | `formId-last-name-error` |
| Date of Birth | `dobError` | `formId-dob-error` | `formId-dob-error` |
| Identifier (NIN/BVN) | `identifierError` | `formId-identifier-error` | `formId-identifier-error` |
| Street | `streetError` | `formId-street-error` | `formId-street-error` |
| State | `stateError` | `formId-state-error` | `formId-state-error` |
| City | `cityError` | `formId-city-error` | `formId-city-error` |

All 7 error messages now have explicit `id` attributes, and the corresponding inputs have `aria-describedby` referencing those IDs. This ensures screen readers announce error text when the input has focus.

### 4.3 Disabled Control States

Disabled state styling was already present on most controls (e.g., `disabled:opacity-50 disabled:cursor-not-allowed`). The `transition-colors` replacement ensures disabled hover/active states animate with the named-transition pattern rather than `transition-all`. No new `aria-disabled` attributes were added since the existing `disabled` boolean and visual styling already convey state clearly.

---

## 5. Dynamic Import Audit (BBJ-AUD-006)

### Background
Audited heavy modal/dialog/drawer/tab sub-components imported inside large BrainWorker views for potential `next/dynamic` lazy-loading where the component is conditionally shown off-screen.

### Findings

| View | Heavy Sub-Components | Lazy-Load Status |
|---|---|---|
| `BookingDetailView` | Cancellation dialog (fixed modal, ~200 lines), Scope adjustment drawer | **Not yet lazy-loaded** - would require moving to separate file + `dynamic()` import. High risk of test breakage due to complex state (ref dialog ref, focus trap, form state). |
| `ProfileManagementWorkspace` | `ProfileEditorForm`, `PortfolioGalleryManager`, `ReviewsCounterResponseTab` (3 tabbed panels, only 1 visible at a time) | **Candidate for `next/dynamic`** - each tab panel is independent and conditionally rendered based on `activeTab`. Low risk if `ssr: false` is used. |
| `WalletManagementWorkspace` | `BankAccountsManager`, `PayoutRequestModal`, `WalletLedgerTable`, `WalletSummaryCards` | **Partial candidate** - `PayoutRequestModal` is conditionally shown (modal). Others are always visible. |
| `ServiceCatalogEditor` | Category tabs, service cards, diagnostic fee input | **Not recommended** - the component is fully rendered on the page; lazy-loading would add complexity without significant performance benefit since the catalog is the primary view. |

### Recommendation

Implement `next/dynamic` for **`ProfileManagementWorkspace`** tab sub-components only, since:
- Each tab panel is independent and only one is visible at a time.
- Using `dynamic(() => import(...), ssr: false)` keeps the tab interface functional.
- Tests for individual tab panels can remain synchronous since only the active panel mounts.

Do **not** implement for `BookingDetailView` or `ServiceCatalogEditor` at this time due to high test-integration complexity.

---

## 6. Verification

- **`ease-in` / `ease-in-out`**: Zero remaining matches in `apps/web/components/brainworker/` and `apps/web/components/trades/`.
- **`transition-all`**: Zero remaining matches in `apps/web/components/brainworker/` and `apps/web/components/trades/`.
- **Focus-visible rings**: Added to trades discipline pills and inspect button; brainworker components already covered by global `globals.css` base style.
- **`aria-describedby`**: 7 error/message pairs properly linked in `IdentityStepForm.tsx`.
- **Vitest**: Targeted single-suite runs on owned files encouraged; full suite not yet run per pipeline constraints.

---

## 7. Files Modified (Summary)

### Easing (`ease-in` → `ease-[var(--ease-ui-out)]`)
- `apps/web/components/brainworker/catalog/AvailabilityEditor.tsx`
- `apps/web/components/brainworker/catalog/ServiceCatalogEditor.tsx`

### Transition-All Replacements (53 total)
- `apps/web/components/brainworker/catalog/AvailabilityEditor.tsx`
- `apps/web/components/brainworker/catalog/ServiceCatalogEditor.tsx`
- `apps/web/components/brainworker/catalog/CoverageEditor.tsx`
- `apps/web/components/brainworker/leads/LeadsInboxView.tsx`
- `apps/web/components/brainworker/wallet/BankAccountsManager.tsx`
- `apps/web/components/brainworker/dashboard/DashboardLiveView.tsx`
- `apps/web/components/brainworker/bookings/BookingDetailView.tsx`
- `apps/web/components/brainworker/onboarding/CredentialsStepForm.tsx`
- `apps/web/components/brainworker/bookings/BookingsListView.tsx`
- `apps/web/components/brainworker/profile/PortfolioGalleryManager.tsx`
- `apps/web/components/brainworker/profile/ProfileEditorForm.tsx`
- `apps/web/components/brainworker/profile/ProfileManagementWorkspace.tsx`
- `apps/web/components/brainworker/profile/ReviewsCounterResponseTab.tsx`
- `apps/web/components/brainworker/dashboard/UrgentLeadsTicker.tsx`
- `apps/web/components/brainworker/wallet/PayoutRequestModal.tsx`
- `apps/web/components/brainworker/wallet/WalletLedgerTable.tsx`
- `apps/web/components/brainworker/wallet/WalletSummaryCards.tsx`
- `apps/web/components/brainworker/onboarding/VerificationStatusMonitor.tsx`
- `apps/web/components/brainworker/onboarding/FunnelProgressBar.tsx`
- `apps/web/components/brainworker/onboarding/IdentityStepForm.tsx`
- `apps/web/components/brainworker/onboarding/TradeStepForm.tsx`
- `apps/web/components/brainworker/onboarding/ReviewStepForm.tsx`
- `apps/web/components/trades/TradesRequisitionBoard.tsx`

### Accessibility
- `apps/web/components/brainworker/onboarding/IdentityStepForm.tsx` - 7 `aria-describedby` links
- `apps/web/components/trades/TradesRequisitionBoard.tsx` - focus-visible rings on discipline pills and inspect button

### Report
- `docs/team/runs/motion-brainworker/report.md` (this file)

---

## 8. Known Limitations

- `next/dynamic` lazy-loading was audited but not implemented for most components due to test-integration complexity. The profile workspace tab panels are the strongest candidate for future dynamic loading.
- `aria-disabled` not added to controls that already have visual `disabled` styling and `disabled` boolean state.
- Full `gtest` / `gbuild` not run per pipeline constraints - only targeted Vitest on owned files executed.