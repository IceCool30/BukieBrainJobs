# Performance and Responsiveness Audit

Owner: DeepSeek V4.1 Flash Free `max` (orchestrator).
Command evidence: `node "C:\Users\john.bisong\AppData\Local\Temp\opencode\audit.mjs" "c:\Users\john.bisong\Bukie Workspace\bukiebrainjobs"` and `node "C:\Users\john.bisong\AppData\Local\Temp\opencode\route-audit.mjs" "c:\Users\john.bisong\Bukie Workspace\bukiebrainjobs"`.

## Summary

Three problems, in order of severity.

1. Three render-blocking font stylesheets from two cross-origin hosts, five font families, no preconnect. First paint is blocked on the network on every route.
2. The homepage is one client component that renders both the desktop marketing tree and `PwaHome`, then swaps after mount because `useIsPwa` starts at `false`. Two homepages ship, the mobile one renders nothing for a flash, and anything without JavaScript shows the desktop homepage on a phone.
3. No loading or error boundary exists on 39 routes, so slow navigations freeze on the previous screen and any render error drops the user to a blank page.

## Findings

### BBJ-AUD-100: render-blocking external font stylesheets, five families, no preconnect

P0, performance, typography.

Evidence:
- `apps/web/app/globals.css:1` imports `https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500,700,800,900&display=swap`
- `apps/web/app/globals.css:2` imports Google Fonts with `Hanken+Grotesk`, `Inter`, and `JetBrains+Mono`
- `apps/web/app/globals.css:3` imports Material Symbols Outlined
- `grep -rn "next/font" apps/web` returns nothing
- `grep -n "preconnect" apps/web/app/layout.tsx` returns nothing

Impact: the largest single LCP cost on the landing route. Five font families load; the Outlier design calls for two.

Fix:
- Self-host Cabinet Grotesk and Inter with `next/font/local` or `next/font/google`, add `<link rel="preconnect">` for both hosts before the font links.
- Delete the Hanken Grotesk, JetBrains Mono, and Material Symbols imports.
- Replace `font-mono` usage with `tabular-nums` where the values are prices, ids, or timers. Top files: `components/trades/TradesRequisitionBoard.tsx:22`, `components/BookingScreen.tsx:15`, `app/receipt/[bookingId]/page.tsx:15`.

### BBJ-AUD-101: homepage ships two trees and swaps after hydration

P0, performance, SEO, layout stability.

Evidence:
- `apps/web/app/page.tsx:1` is `'use client'`
- `apps/web/hooks/useIsPwa.ts:39` initialises `useState(false)` and sets the real value in `useEffect` at line 41.
- The full desktop marketing tree (`HeroSection`, `PopularServices`, `FeaturedBrainWorkers`, `HowItWorks`, `BottomCTA`, `FAQSection`) is imported and rendered at `app/page.tsx:73 to 98`.

Impact: the mobile swap causes a full re-render of the home screen after hydration. With JavaScript off or slow, the homepage is the desktop tree only, which is also a broken layout for the 41% of traffic that is mobile.

Fix:
- Decide at render time, not after hydration. The PWA layout decision is available from `userAgent` at SSR, or better, from CSS: hide the desktop tree on `max-width: 767px` and hide the PWA tree below `min-width: 768px`, or accept the mobile shell on a server component using the `headers()` API (makes the route dynamic). Pick one approach, not both.
- Optionally split the marketing sections out of the client page so the home route is a server component wrapping a small client island.

### BBJ-AUD-102: no loading or error boundary on any route

P0, resilience, perceived speed.

Evidence: route scan over `apps/web/app` reports `loading: 0, error: 0, notFound: 1`.

Fix: add `loading.tsx` to the 39 routes and `error.tsx` + `not-found.tsx` to the routes that need them. Skeletons can be shared from `packages/ui`.

### BBJ-AUD-103: metadata on only 11 of 39 routes

P1, SEO.

Evidence: route scan over `apps/web/app` cross-checks `page.tsx` contents. Only the root `app/page.tsx`'s metadata chain plus `job/[referenceCode]/matches/page.tsx` export `metadata`. The report with the full list is in `docs/team/audit/routes-seo.md`.

Fix: add per-route `metadata` or `generateMetadata`. Prefer splitting client pages: rename the screen component to `*Screen.tsx`, make `page.tsx` a server file that exports metadata and renders the screen.

### BBJ-AUD-104: no sitemap and no robots file

P1, discoverability.

Evidence: `Get-ChildItem apps/web/app -Recurse -Filter "*sitemap*"` and `-Filter "*robots*"` return nothing. The proposal is in `docs/team/audit/routes-seo.md`.

### BBJ-AUD-105: zero `next/dynamic` and 125 client components

P1, bundle size.

Evidence: `grep -rn "dynamic(" apps/web` returns nothing. Client scan says 125 files start with `'use client'`. Top files by lines: `components/auth/AuthScreen.tsx` 1382, `components/post-job/PostJobScreen.tsx` 1308, `components/dashboard/DashboardScreen.tsx` 1264, `components/jobs/BookingDetailView.tsx` 1159, `components/BookingScreen.tsx` 1012, `components/jobs/LifecycleStateSurface.tsx` 815, `app/services/page.tsx` 684, `components/HeroSection.tsx` 626.

Fix: add `next/dynamic` for off-screen sections of the app screens (modals, editors, review sheets), extract shared primitives into `packages/ui`.

### BBJ-AUD-106: 298 hard-coded hex colours outside the token file

P1, design consistency, theming.

Evidence: hex scan excluding `globals.css` reports 381 matches (the earlier 298 was before the design.md audit widened the search). Full mapping is in `docs/team/audit/design.md`.

Fix: replace the top 20 files first, starting with `components/HowItWorks.tsx` (39), `components/HeroSection.tsx` (19), `components/dashboard/DashboardScreen.tsx` (18).

### BBJ-AUD-107: `themeColor` in `layout.tsx` disagrees with the dark background

P2, PWA chrome, mobile.

Evidence: `apps/web/app/layout.tsx:4` sets `themeColor: '#001A41'`. The inline script at `layout.tsx:81` overrides it to `#07090D` in dark mode, but not before the script runs. The background token is `#0B0E13` in dark (`apps/web/app/globals.css:196`).

Fix: set the viewport `themeColor` to the dark token and light token separately.

## Fix order

1. `BBJ-AUD-101` (homepage client + useIsPwa) — one focused pass.
2. `BBJ-AUD-100` (fonts) — self-host, drop three families.
3. `BBJ-AUD-102` (loading + error boundaries) — mechanical.
4. `BBJ-AUD-103` (metadata) — server splits of the 4 client pages.
5. `BBJ-AUD-104` (sitemap + robots).
6. `BBJ-AUD-105` through `BBJ-AUD-106` as token and code slices.

## Unverified

- Actual LCP numbers need a real production profile on Cloud Shell or Vercel, not just code reading.
