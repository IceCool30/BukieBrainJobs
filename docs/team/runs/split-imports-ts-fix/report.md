# split-imports-ts-fix report

Written 2026-11-24 from `c:\Users\john.bisong\Bukie Workspace\bukiebrainjobs\apps\web`.

## What changed and why

Six dynamic `[param]/page.tsx` files imported their `*Screen` from `../`, but the screens sit in the same `[param]` directory, so the relative paths did not resolve. The imports now use `./`.

1. `app/brainworker/bookings/[bookingId]/page.tsx`: import changed to `./BookingDetailScreen`; `Page` now accepts `{ params }: { params: Promise<{ bookingId: string }> }` and passes `<BookingDetailScreen params={params} />`. The detail page tests render `<BrainWorkerBookingDetailPage params={Promise.resolve({ bookingId: ... })} />` and still pass.
2. `app/completion/[bookingId]/page.tsx`: import changed to `./BookingIdScreen`. It already passed `params`.
3. `app/messages/[jobId]/page.tsx`: import changed to `./JobIdScreen`; `Page` accepts `{ params }?: { params?: Promise<{ jobId: string }> }` and passes it. Passing is conditional (`{...(params ? { params } : {})}`) because the project has `exactOptionalPropertyTypes: true` and `JobIdScreen`'s prop is optional.
4. `app/onsite/[bookingId]/page.tsx`: import changed to `./BookingIdScreen`.
5. `app/receipt/[bookingId]/page.tsx`: import changed to `./BookingIdScreen`. The receipt screen reads `params` via `useParams()`, so no props change was needed.
6. `app/scheduling/[bookingId]/page.tsx`: import changed to `./BookingIdScreen`.

Defect 2 fixed: `app/scheduling/[bookingId]/BookingIdScreen.tsx`. The state boolean `notFound` shadowed the `notFound()` import from `next/navigation` and broke the call (TS2349). Renamed across the file:
- line 42: `const [isRecordNotFound, setIsRecordNotFound] = useState<boolean>(false)`
- line 54: `notFound()` now resolves to Next's import (verified by grep)
- lines 62, 80, 86: setter renamed
- line 238: `if (isRecordNotFound)`

Defect 3 fixed: leads route split tests updated.
- `app/brainworker/BrainWorkerLeadsRoute.test.tsx` INT-008 now reads BOTH `leads/page.tsx` and `leads/LeadsScreen.tsx` and asserts `page.tsx` delegates to `LeadsScreen` (`import LeadsScreen from './LeadsScreen'` plus `<LeadsScreen />`), `LeadsScreen.tsx` integrates `LeadsInboxView`, and neither file imports from `testing/` or `__mocks__/` or exposes test fixtures.
- `app/brainworker/BW003Phase7ProductionVerification.test.tsx` PROD-002 reads both files and asserts the same boundary plus the `LeadsInboxView` integration in `LeadsScreen.tsx`.

## Verification

1. `npx vitest run app/brainworker app/messages app/scheduling app/completion app/onsite app/receipt`
   Result: `Test Files 1 failed | 13 passed (14)`, `Tests 1 failed | 163 passed (164)`.
   The one failure is pre-existing and out of this task's owned set:
   - `app/brainworker/BrainWorkerBookingsRoute.test.tsx` INT-009: `expect(listSource).toMatch(/BookingsListView/)` on `bookings/page.tsx`. A concurrent worker split the bookings list route: the logic moved into a new `app/brainworker/bookings/BookingsScreen.tsx` and `bookings/page.tsx` now delegates. `bookings/page.tsx` and `BookingsScreen.tsx` are not in the owned file list, and `git show HEAD:app/brainworker/bookings/page.tsx` shows `BookingsListView` was still in the page at HEAD, so the failure is caused by the concurrent split, not by this run.
2. `npx eslint 'app/brainworker/bookings/[bookingId]/page.tsx' 'app/completion/[bookingId]/page.tsx' 'app/messages/[jobId]/page.tsx' 'app/onsite/[bookingId]/page.tsx' 'app/receipt/[bookingId]/page.tsx' 'app/scheduling/[bookingId]/page.tsx' 'app/scheduling/[bookingId]/BookingIdScreen.tsx' 'app/brainworker/BrainWorkerLeadsRoute.test.tsx' 'app/brainworker/BW003Phase7ProductionVerification.test.tsx'`
   Result: `0 errors, 4 warnings` (pre-existing unused type-import warnings in `BW003Phase7ProductionVerification.test.tsx`, not introduced by this change).
3. `npx tsc --noEmit`
   Result: 0 errors project-wide. None in any owned file.

## Security considerations

No credentials, secrets, or environment files touched. Only page delegation and props wiring changed; no data flow or storage behavior changed.

## Accessibility considerations

No UI changes were made, so accessibility behavior is unchanged.

## Documentation updated

This report.

## Known limitations

- `app/brainworker` vitest run: 1 failed, 163 passed. The single failure (INT-009) is the pre-existing bookings-list split noted above and is not addressed here because the involved files are not owned by this task.
