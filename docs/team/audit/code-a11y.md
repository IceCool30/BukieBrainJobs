# Code Quality and Accessibility Audit

Owner: DeepSeek V4.1 Flash Free `max` (orchestrator).
Evidence: shell scans over `apps/web` plus manual reads.

## Findings

### BBJ-AUD-190: `transition-all` used widely

P2, motion. Evidence: 70+ matches. Fix: name properties.

### BBJ-AUD-191: `ease-in` used

P2, motion. Evidence: `AvailabilityEditor.tsx:293 to 374`, `ServiceCatalogEditor.tsx:489 to 497`.

### BBJ-AUD-192: no `prefers-reduced-motion` outside tests

P2, motion.

### BBJ-AUD-193: no loading or error boundary

P0. See `docs/team/audit/performance.md` BBJ-AUD-102.

### BBJ-AUD-194: 127 test files but no `loading.tsx` or `error.tsx`

P0. See BBJ-AUD-102.

## Accessibility blockers

List to clear before launch. Priority order:

1. Focus rings missing or hidden.
2. Form errors not announced with `aria-describedby`.
3. Heading structure gaps in the app screens.
4. Disabled controls without `aria-disabled` or a state.

## Test gap table

| Route | Has test | Gap |
|---|---|---|
| `/` | yes | Perceived layout shift, font load |
| `/login`, `/register` | yes | Error messaging, a11y of form fields |
| `/jobs` | yes | Empty state |
| `/services` | yes | Missing filters |
| `/brainworker/bookings/[bookingId]` | no | Unknown id shows empty shell (BBJ-AUD-131) |
| `/messages/[jobId]` | no | Error state |
| `/completion/[bookingId]` | no | Refund flow edge cases |

## Unverified

- Full a11y audit needs an axe or Lighthouse pass in a real browser.
