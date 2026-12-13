# Dynamic BrainWorker Run Report: BBJ-AUD-006

**Date:** Tue Nov 24 2026
**Owner:** Implementation sub-agent
**Scope:** `apps/web/components/brainworker/profile/ProfileManagementWorkspace.tsx`, `apps/web/components/brainworker/wallet/WalletManagementWorkspace.tsx`, and this report

## What changed

`WalletManagementWorkspace.tsx` now loads `PayoutRequestModal` through `next/dynamic` with `ssr: false`:

```ts
import dynamic from 'next/dynamic';

const PayoutRequestModal = dynamic(
  () => import('./PayoutRequestModal').then((mod) => mod.PayoutRequestModal),
  { ssr: false, loading: () => null }
);
```

The wrapper stays mounted and keeps `isOpen={isPayoutModalOpen}`. `PayoutRequestModal` returns `null` when closed, so no modal markup enters the DOM until a payout is requested. The modal is now a separate chunk and no longer ships in the workspace entry bundle. No copy, styling, state, or accessibility attribute changed.

`ProfileManagementWorkspace.tsx` was not changed by this run. The only diff in that file is the earlier Batch 1D change from `transition-all` to `transition-colors` on the three tab buttons. That change was preserved untouched.

## Why the profile tabs were not converted

`PortfolioGalleryManager` and `ReviewsCounterResponseTab` were converted to `next/dynamic` temporarily and tested. `BrainWorkerProfileRoute.test.tsx` clicks a tab and then reads its content with a synchronous `getByTestId`, with no `findBy` wait. Next's `dynamic` renders its `loading` fallback first and resolves the import in a later microtask, so those reads fail.

Exact output of `npx vitest run app/brainworker/BrainWorkerProfileRoute.test.tsx` while the dynamic tabs were in place:

```
 RUN  v4.1.12 C:/Users/john.bisong/Bukie Workspace/bukiebrainjobs/apps/web

 ❯ app/brainworker/BrainWorkerProfileRoute.test.tsx (10 tests | 2 failed) 381ms
     × ROUTE-007: add work sample delegates to repository.addPortfolioItem(userId, item) 34ms
     × ROUTE-009: submit review counter-response delegates to repository.submitReviewCounterResponse(userId, reviewId, text) 31ms

 FAIL  app/brainworker/BrainWorkerProfileRoute.test.tsx > ... > ROUTE-007
TestingLibraryElementError: Unable to find an element by: [data-testid="add-portfolio-btn"]
 ❯ app/brainworker/BrainWorkerProfileRoute.test.tsx:252:27
    250|     fireEvent.click(portfolioTab);
    251|
    252|     const addBtn = screen.getByTestId('add-portfolio-btn');

 FAIL  app/brainworker/BrainWorkerProfileRoute.test.tsx > ... > ROUTE-009
TestingLibraryElementError: Unable to find an element by: [data-testid="open-counter-response-btn-rev-1"]
 ❯ app/brainworker/BrainWorkerProfileRoute.test.tsx:314:28
    312|     fireEvent.click(reviewsTab);
    313|
    314|     const openBtn = screen.getByTestId('open-counter-response-btn-rev-1');

 Test Files  1 failed (1)
      Tests  2 failed | 8 passed (10)
```

The owning instruction was to convert only what passes cleanly with existing tests. `app/brainworker/BrainWorkerProfileRoute.test.tsx` is outside the owned paths, so it was not edited. The dynamic tab change was reverted.

## Why the wallet modal is not conditionally mounted

Conditional mounting with `{isPayoutModalOpen && <PayoutRequestModal ... />}` backed by `next/dynamic` was also tested. It breaks `ROUTE-008`, which reads `payout-amount-input` synchronously after clicking Request Payout.

Exact output of `npx vitest run app/brainworker/BrainWorkerWalletRoute.test.tsx` while conditional mounting was in place:

```
 RUN  v4.1.12 C:/Users/john.bisong/Bukie Workspace/bukiebrainjobs/apps/web

 ❯ app/brainworker/BrainWorkerWalletRoute.test.tsx (10 tests | 1 failed) 447ms
     × ROUTE-008: payout form submission delegates to repository.requestPayout(userId, input) 50ms

 FAIL  app/brainworker/BrainWorkerWalletRoute.test.tsx > ... > ROUTE-008
TestingLibraryElementError: Unable to find an element by: [data-testid="payout-amount-input"]
 ❯ app/brainworker/BrainWorkerWalletRoute.test.tsx:311:32
    309|     fireEvent.click(requestBtn);
    310|
    311|     const amountInput = screen.getByTestId('payout-amount-input');

 Test Files  1 failed (1)
      Tests  1 failed | 9 passed (10)
```

Keeping the dynamic wrapper mounted lets the import start when the wallet workspace mounts. By the time the route test reaches the payout button, the chunk is resolved and the modal opens synchronously. This keeps the bundle win without touching a test outside the owned paths.

## Verification

Command, run from `apps/web`:

```
npx vitest run components/brainworker components/trades app/brainworker
```

Focused wallet verification, run from `apps/web`:

```
npx vitest run components/brainworker/wallet/WalletUI.test.tsx app/brainworker/BrainWorkerWalletRoute.test.tsx
```

Exact focused output with the final implementation:

```
 RUN  v4.1.12 C:/Users/john.bisong/Bukie Workspace/bukiebrainjobs/apps/web


 Test Files  2 passed (2)
      Tests  22 passed (22)
   Start at  22:50:55
   Duration  1.60s (transform 378ms, setup 192ms, import 938ms, tests 492ms, environment 910ms)
```

Exact final full targeted output:

```
 RUN  v4.1.12 C:/Users/john.bisong/Bukie Workspace/bukiebrainjobs/apps/web

 ❯ app/brainworker/BrainWorkerBookingsRoute.test.tsx (0 test)
 ❯ app/brainworker/BW003Phase7ProductionVerification.test.tsx (45 tests | 1 failed) 1293ms
       × PROD-002: production route file contains zero imports from testing/ directory 11ms
 ❯ app/brainworker/BrainWorkerLeadsRoute.test.tsx (10 tests | 1 failed) 1071ms
     × INT-008: production route source file preserves physical testing boundary and integrates production LeadsInboxView 9ms

 FAIL  app/brainworker/BrainWorkerBookingsRoute.test.tsx
Error: Failed to resolve import "../BookingDetailScreen" from "app/brainworker/bookings/[bookingId]/page.tsx". Does
the file exist?
  2  |  import BookingDetailScreen from "../BookingDetailScreen";

 FAIL  app/brainworker/BrainWorkerLeadsRoute.test.tsx > ... > INT-008
AssertionError: expected 'import type { Metadata } from \'next\…' to match /LeadsInboxView/
+ Received:
"import type { Metadata } from 'next';
import LeadsScreen from './LeadsScreen';
...
export default function Page() {
  return <LeadsScreen />;
}
"
 ❯ app/brainworker/BrainWorkerLeadsRoute.test.tsx:223:20

 FAIL  app/brainworker/BW003Phase7ProductionVerification.test.tsx > ... > PROD-002
AssertionError: expected 'import type { Metadata } from \'next\…' to match /LeadsInboxView/
 ❯ app/brainworker/BW003Phase7ProductionVerification.test.tsx:175:22

 Test Files  3 failed | 22 passed (25)
      Tests  2 failed | 302 passed (304)
   Start at  22:53:29
   Duration  8.59s (transform 7.55s, setup 4.42s, import 16.06s, tests 21.53s, environment 24.37s)
```

These three failures were present before any edit in this run. The baseline command and counts were identical: 3 failed files, 22 passed files, 2 failed tests, 302 passed tests. They come from route source files and route tests in `app/brainworker`, which are outside the owned paths. They belong to the active screen-split work, not to Batch 1D component edits or to this dynamic import. No file under `apps/web/app/brainworker/` was touched.

All tests for the four Batch 1D components named in the brief (`IdentityStepForm`, `AvailabilityEditor`, `ServiceCatalogEditor`, `TradesRequisitionBoard`) passed at baseline and after the change. No regression fix was needed, so no files beyond the two owned components and this report were edited.

## Skill gate verification

The gate was declared before the first edit with all ten skills listed. The automated verifier could not execute on this Windows host:

```
node --test scripts/check-skill-gate.test.mjs
ℹ tests 23
ℹ pass 0
ℹ fail 23
AssertionError [ERR_ASSERTION]: null !== 0
```

`scripts/check-skill-gate.test.mjs:30` spawns `bash scripts/check-skill-gate.sh`, and `bash` is not on PATH here (`where.exe bash` returned no result). `spawnSync` therefore returns status `null` for every fixture. This is an environment limitation of the host, not a failed declaration. The same verifier needs a Git Bash or Unix shell to run.

## Compliance and limitations

- No git commit or push was run.
- No full repo Vitest suite, type-check, or build was run.
- No backend, auth, session, payments, escrow settlement, socket service, or native code was touched.
- Accessibility is unchanged: tab buttons, modal labels, focus behavior, and `prefers-reduced-motion` handling stay as they were.
- The modal chunk is fetched when the wallet workspace mounts, not on first payout click. Conditional mounting was rejected because it breaks a synchronous route test outside this slice.
- Profile tab lazy loading remains open. It needs route tests in `app/brainworker/BrainWorkerProfileRoute.test.tsx` to use `findBy` before those panels can be converted.
- No new test file was added because test files are outside the owned paths. Existing wallet and route tests cover the changed behavior.
