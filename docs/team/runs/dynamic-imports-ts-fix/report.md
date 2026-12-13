# Dynamic imports TypeScript fix: evidence report

## What changed

Four files fixed. Both dynamic loaders now resolve named exports instead of whole modules, one selection colour uses the brand token, and the shimmer stops under reduced motion.

1. `apps/web/components/jobs/LifecycleStateSurface.tsx`
   The `CancellationModal` loader is now `dynamic(() => import('./CancellationModal').then((mod) => mod.CancellationModal), { ssr: false, loading: () => null })`. This matches the `PayoutRequestModal` pattern in `WalletManagementWorkspace.tsx`. It clears the TS2345 at the loader and the TS2769 at the modal usage. Runtime behaviour is unchanged.

2. `apps/web/components/review/ReviewPromptCard.tsx`
   Added `import type { ReviewPromptModalProps } from './ReviewPromptModal'` and typed the loader as `dynamic<ReviewPromptModalProps>(() => import('./ReviewPromptModal').then((mod) => mod.ReviewPromptModal), { ssr: false, loading: () => null })`. It clears the TS2345 at the loader and the TS2769 at the modal usage. Runtime behaviour is unchanged.

3. `apps/web/components/HomeClientIsland.tsx`
   Replaced `selection:text-[#001A41]` with `selection:text-[var(--brand-navy)]`. The raw hex is gone from this component and the token resolves to the same navy in light mode.

4. `apps/web/app/globals.css`
   Added `.skeleton-shimmer { animation: none; }` inside the existing `@media (prefers-reduced-motion: reduce)` block that already stops the ticker animation. Shimmer now stops cleanly alongside it.

## Verification

All commands ran from `apps/web`.

### `npx vitest run app/page.test.tsx components/jobs components/review`

```
 RUN  v4.1.12 C:/Users/john.bisong/Bukie Workspace/bukiebrainjobs/apps/web


 Test Files  5 passed (5)
      Tests  48 passed (48)
   Start at  23:07:46
   Duration  9.97s (transform 4.33s, setup 2.34s, import 9.69s, tests 15.58s, environment 10.19s)
```

Result: 5 test files passed, 48 tests passed, zero failures.

### `npx eslint components/jobs/LifecycleStateSurface.tsx components/review/ReviewPromptCard.tsx components/HomeClientIsland.tsx`

No output. Exit code 0. Zero errors.

### `npx tsc --noEmit`

Exit code 1. Twelve errors remain, all in out-of-scope files owned by Worker A. Zero errors appear in `LifecycleStateSurface.tsx`, `ReviewPromptCard.tsx`, `HomeClientIsland.tsx`, `CancellationModal.tsx`, or `ReviewPromptModal.tsx`.

```
app/brainworker/bookings/[bookingId]/page.tsx(2,33): error TS2307: Cannot find module '../BookingDetailScreen' or its corresponding type declarations.
app/brainworker/BrainWorkerBookingsRoute.test.tsx(231,9): error TS2322: Type '{ params: Promise<{ bookingId: string; }>; }' is not assignable to type 'IntrinsicAttributes'.
  Property 'params' does not exist on type 'IntrinsicAttributes'.
app/brainworker/BrainWorkerBookingsRoute.test.tsx(257,11): error TS2322: Type '{ params: Promise<{ bookingId: string; }>; }' is not assignable to type 'IntrinsicAttributes'.
  Property 'params' does not exist on type 'IntrinsicAttributes'.
app/completion/[bookingId]/page.tsx(2,29): error TS2307: Cannot find module '../BookingIdScreen' or its corresponding type declarations.
app/messages/[jobId]/ChatPage.test.tsx(79,24): error TS2322: Type '{ params: Promise<{ jobId: string; }>; }' is not assignable to type 'IntrinsicAttributes'.
  Property 'params' does not exist on type 'IntrinsicAttributes'.
app/messages/[jobId]/ChatPage.test.tsx(94,24): error TS2322: Type '{ params: Promise<{ jobId: string; }>; }' is not assignable to type 'IntrinsicAttributes'.
  Property 'params' does not exist on type 'IntrinsicAttributes'.
app/messages/[jobId]/ChatPage.test.tsx(106,24): error TS2322: Type '{ params: Promise<{ jobId: string; }>; }' is not assignable to type 'IntrinsicAttributes'.
  Property 'params' does not exist on type 'IntrinsicAttributes'.
app/messages/[jobId]/page.tsx(2,25): error TS2307: Cannot find module '../JobIdScreen' or its corresponding type declarations.
app/onsite/[bookingId]/page.tsx(2,29): error TS2307: Cannot find module '../BookingIdScreen' or its corresponding type declarations.
app/receipt/[bookingId]/page.tsx(2,29): error TS2307: Cannot find module '../BookingIdScreen' or its corresponding type declarations.
app/scheduling/[bookingId]/BookingIdScreen.tsx(54,13): error TS2349: This expression is not callable.
  Type 'Boolean' has no call signatures.
app/scheduling/[bookingId]/page.tsx(2,29): error TS2307: Cannot find module '../BookingIdScreen' or its corresponding type declarations.
```

## Notes

- The `selection:text` change is covered by the passing `app/page.test.tsx` run. No test in that file pins the old hex class.
- No customer-facing copy changed and no new token was introduced. `--brand-navy` already exists in the design system.
- No files were committed or pushed. These are local workspace edits only.
- Gate verification: `bash scripts/check-skill-gate.sh` could not run because `bash` is not on PATH on this Windows host. I read `AGENTS.md`, `CLAUDE.md`, and `.clinerules` directly and confirmed each contains the `SKILL GATE` marker and all ten required skill names. The `SKILL GATE` block was printed before the first edit. The Node regression test `node --test scripts/check-skill-gate.test.mjs` also fails here for the same reason, because it spawns `bash`, not because a rule file lost the gate.
