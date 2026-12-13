# BrainWorker bookings route test fix: evidence report

## What changed

One test updated. `INT-009` in `apps/web/app/brainworker/BrainWorkerBookingsRoute.test.tsx` now reads all four production route files and matches the `INT-008` shape in `BrainWorkerLeadsRoute.test.tsx`.

## Why

Slice B split both bookings pages into thin metadata server wrappers plus client screens. The old `INT-009` read only the two page files and asserted they contained `BookingsListView` and `BookingDetailView`. Those views moved into the screens, so the assertions failed. The updated test now asserts:

1. `bookings/page.tsx` delegates to `BookingsScreen`.
2. `BookingsScreen.tsx` integrates `BookingsListView`.
3. `bookings/[bookingId]/page.tsx` delegates to `BookingDetailScreen`.
4. `BookingDetailScreen.tsx` integrates `BookingDetailView`.
5. The physical testing boundary holds on all four files (no imports from `testing`, no test fixtures).

## Files affected

- `apps/web/app/brainworker/BrainWorkerBookingsRoute.test.tsx` - `INT-009` updated.
- No production source files changed.

## Verification

All commands ran from `apps/web`.

### `npx vitest run app/brainworker`

```
 Test Files  9 passed (9)
      Tests  125 passed (125)
```

Result: 9 files passed, 125 tests passed, zero failures. Before the fix: 1 file failed, 124 tests passed.

### `npx eslint app/brainworker/BrainWorkerBookingsRoute.test.tsx`

No output. Exit code 0. Zero errors.

### `npx tsc --noEmit`

No output. Zero errors.

## Notes

- Original failure: `AssertionError: expected 'import type { Metadata } from 'next'...' to match /BookingsListView/` at line 281.
- No commit or push. Workspace edits only.
- Physical testing boundary and component integration checks are preserved and now passing.
