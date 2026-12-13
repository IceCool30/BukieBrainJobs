# Client page split report

Run date: 2026-11-24. Scope: every `page.tsx` under `apps/web/app`. Affected pages were those that start with `'use client'` and export static metadata.

## Audit summary

- 42 `page.tsx` files audited.
- 20 pages split (client + metadata).
- 22 pages not affected and left unchanged. Of those, 21 start with `'use client'` but have no metadata export (including the homepage `apps/web/app/page.tsx`).

## Split log

| File | Action | What moved | Uncertainty |
|---|---|---|---|
| apps/web/app/services/page.tsx | Split: server page.tsx + ServicesScreen.tsx | Static metadata moved to page.tsx. Page body moved to ServicesScreen with default export renamed from ServicesPage to ServicesScreen. `'use client'` kept at top of the screen. | None. |
| apps/web/app/messages/page.tsx | Split: server page.tsx + MessagesScreen.tsx | Metadata moved to page.tsx. Body moved to MessagesScreen (default export renamed from MessagesHubPage). | None. |
| apps/web/app/messages/[jobId]/page.tsx | Split: server page.tsx + JobIdScreen.tsx | Metadata moved to page.tsx. Body moved to JobIdScreen (default export renamed from ChatPage). Props interface kept in the screen. | None. |
| apps/web/app/offline/page.tsx | Split: server page.tsx + OfflineScreen.tsx | Metadata moved to page.tsx. Body moved to OfflineScreen. | None. |
| apps/web/app/completion/[bookingId]/page.tsx | Split: server page.tsx + BookingIdScreen.tsx | Metadata moved to page.tsx. Body moved to BookingIdScreen (default export renamed from CompletionPage). Props interface kept in the screen. | None. |
| apps/web/app/notifications/page.tsx | Split: server page.tsx + NotificationsScreen.tsx | Metadata moved to page.tsx. Body moved to NotificationsScreen. | None. |
| apps/web/app/onsite/[bookingId]/page.tsx | Split: server page.tsx + BookingIdScreen.tsx | Metadata moved to page.tsx. Body moved to BookingIdScreen. Props interface kept in the screen. | None. |
| apps/web/app/receipt/[bookingId]/page.tsx | Split: server page.tsx + BookingIdScreen.tsx | Metadata moved to page.tsx. Body moved to BookingIdScreen. | None. |
| apps/web/app/scheduling/[bookingId]/page.tsx | Split: server page.tsx + BookingIdScreen.tsx | Metadata moved to page.tsx. Body moved to BookingIdScreen. Props interface kept in the screen. | None. |
| apps/web/app/brainworker/availability/page.tsx | Split: server page.tsx + AvailabilityScreen.tsx | Metadata moved to page.tsx. Body moved to AvailabilityScreen (default export renamed from BrainWorkerAvailabilityPage). | None. |
| apps/web/app/brainworker/bookings/page.tsx | Split: server page.tsx + BookingsScreen.tsx | Metadata moved to page.tsx. Body moved to BookingsScreen (default export renamed from BrainWorkerBookingsPage). | None. |
| apps/web/app/brainworker/bookings/[bookingId]/page.tsx | Split: server page.tsx + BookingDetailScreen.tsx | Metadata moved to page.tsx. Body moved to BookingDetailScreen (default export renamed from BrainWorkerBookingDetailPage). Props interface kept in the screen. | None. |
| apps/web/app/brainworker/dashboard/page.tsx | Split: server page.tsx + DashboardScreen.tsx | Metadata moved to page.tsx. Body moved to DashboardScreen (default export renamed from BrainWorkerDashboardPage). | None. |
| apps/web/app/brainworker/leads/page.tsx | Split: server page.tsx + LeadsScreen.tsx | Metadata moved to page.tsx. Body moved to LeadsScreen (default export renamed from BrainWorkerLeadsPage). | None. |
| apps/web/app/brainworker/onboarding/page.tsx | Split: server page.tsx + OnboardingScreen.tsx | Metadata moved to page.tsx. Body moved to OnboardingScreen (default export renamed from BrainWorkerOnboardingPage). | None. |
| apps/web/app/brainworker/profile/page.tsx | Split: server page.tsx + ProfileScreen.tsx | Metadata moved to page.tsx. Body moved to ProfileScreen (default export renamed from BrainWorkerProfilePage). | None. |
| apps/web/app/brainworker/register/page.tsx | Split: server page.tsx + RegisterScreen.tsx | Metadata moved to page.tsx. Body moved to RegisterScreen (default export renamed from BrainWorkerRegisterPage). | None. |
| apps/web/app/brainworker/services/page.tsx | Split: server page.tsx + ServicesScreen.tsx | Metadata moved to page.tsx. Body moved to ServicesScreen (default export renamed from BrainWorkerServicesPage). | None. |
| apps/web/app/brainworker/verification-status/page.tsx | Split: server page.tsx + VerificationStatusScreen.tsx | Metadata moved to page.tsx. Body moved to VerificationStatusScreen (default export renamed from BrainWorkerVerificationStatusPage). | None. |
| apps/web/app/brainworker/wallet/page.tsx | Split: server page.tsx + WalletScreen.tsx | Metadata moved to page.tsx. Body moved to WalletScreen (default export renamed from BrainWorkerWalletPage). | None. |

## Notes

- Each new `page.tsx` is a minimal Server Component: it imports the screen default export and exports the original static `metadata`. No `'use client'` remains in any page.tsx.
- Screen files sit in the same directory as their original `page.tsx` for depth-0 pages and one level below it for `[param]` pages, so existing relative imports in the moved bodies still resolve.
- Three directories (completion, onsite, receipt, scheduling) each own a `BookingIdScreen`; names are unique per folder, so there is no collision.
- Code was moved only. Copy, layout, and behaviour are unchanged.
