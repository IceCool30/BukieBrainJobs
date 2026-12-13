Test Mocks Fix - Report

Date: Tue Nov 24 2026

What changed

1. apps/web/app/jobs/JobsScreen.test.tsx - Updated three cancellation-modal tests to use await screen.findByRole('dialog', ...) instead of synchronous screen.getByRole('dialog', ...). The CancellationModal is loaded via next/dynamic(..., { ssr: false, loading: () => null }), so the dynamic chunk needs time to resolve before the dialog appears in the document. The focus-trap/focus-restore checks in the third test were preserved unchanged.

2. apps/web/app/disputes/[bookingId]/DisputesRoute.test.tsx - Added notFound: vi.fn() inside the vi.mock('next/navigation', ...) block. The page imports notFound from 'next/navigation' and calls if (!bookingId) notFound(); the mock was missing this export, causing Vitest error No "notFound" export is defined on the "next/navigation" mock. The mock implementation is a no-op vi.fn(), which allows the DisputeBookingPageView component's internal !targetBookingId check to set isNotFound = true and render the "Booking Not Found" alert.

Why changed

- The JobsScreen tests previously failed because fireEvent.click(cancelBtn) followed immediately by screen.getByRole('dialog', ...) ran before the dynamic modal chunk resolved. Using await screen.findByRole('dialog', ...) waits for the modal to appear in the document, eliminating timing flakiness.
- The DisputesRoute test failed because the next/navigation mock did not include notFound. Adding a no-op mock lets the page component handle empty bookingId internally without throwing, which matches the test expectation of a "booking not found" alert.

Files affected

- apps/web/app/jobs/JobsScreen.test.tsx (3 test modifications)
- apps/web/app/disputes/[bookingId]/DisputesRoute.test.tsx (1 mock addition)
- docs/team/runs/test-mocks-fix/report.md (this file)

Verification results

- npx vitest run app/jobs/JobsScreen.test.tsx app/disputes/[bookingId]/DisputesRoute.test.tsx - 58/58 passed (33 JobsScreen + 25 DisputesRoute)
- npx eslint app/jobs/JobsScreen.test.tsx app/disputes/[bookingId]/DisputesRoute.test.tsx - 0 errors
- npx tsc --noEmit - 0 errors

No production source files were modified. No git commit or push was performed.