# Launch Audit Register

Status: open
Started: 24 November 2026
Scope: `apps/web`, shared packages, root tooling. Backend, database, auth, payments, and socket server are out of scope.

Every entry carries the evidence that produced it. An entry without evidence is a rumour, not a finding.

## Severity

- `P0` blocks launch or damages every visitor.
- `P1` damages trust, speed, or discoverability at scale.
- `P2` polish that a careful reviewer will notice.
- `P3` improvement with no launch risk.

## Verified findings

### BBJ-AUD-001: three render-blocking font stylesheets, five font families, no preconnect

Severity: P0
Area: performance, typography

`apps/web/app/globals.css` lines 1 to 3 import CSS from `api.fontshare.com`, `fonts.googleapis.com` twice. The imports request Cabinet Grotesk, Hanken Grotesk, Inter, JetBrains Mono, and Material Symbols. There is no `preconnect`, no `next/font`, and no self-hosting. Every first paint waits on three cross-origin stylesheets.

Evidence: `grep -n "@import url" apps/web/app/globals.css` returns three external URLs. `grep -rn "next/font" apps/web` returns nothing.

Impact: the largest single LCP cost on every route. Also breaks the two-family rule in `gemini-frontend-design`.

### BBJ-AUD-002: the homepage is one client component and ships two homepages

Severity: P0
Area: performance, SEO, layout stability

`apps/web/app/page.tsx` is `'use client'`. It imports both `PwaHome` and the full desktop marketing tree. `useIsPwa()` starts at `false` and flips after mount, so a phone first renders the desktop homepage, then swaps to `PwaHome`. That is a full-tree re-render after hydration, plus layout shift, plus two homepages in the client bundle. With JavaScript disabled or slow, the homepage renders nothing.

Evidence: `page.tsx` line 1 is `'use client'`. `hooks/useIsPwa.ts` line 39 initialises `useState(false)` and sets the real value in `useEffect`.

### BBJ-AUD-003: no loading or error boundary anywhere

Severity: P0
Area: resilience, perceived speed

39 routes, zero `loading.tsx`, zero `error.tsx`, one `not-found.tsx`. A slow navigation freezes on the previous screen with no feedback. A render error in any segment falls through to the framework default.

Evidence: route scan over `apps/web/app` reports `loading: 0, error: 0, notFound: 1`.

### BBJ-AUD-004: 28 of 39 routes have no page metadata

Severity: P1
Area: SEO, sharing

Only 11 routes export `metadata` or `generateMetadata`. The rest inherit the root title, so every service, job, dashboard, and legal page shares one title and one description in search results and link previews.

Evidence: route scan cross-checks `page.tsx` contents. Full list in `docs/team/audit/routes-seo.md`.

### BBJ-AUD-005: no sitemap and no robots file

Severity: P1
Area: discoverability

`apps/web/app` contains no `sitemap.ts` and no `robots.ts`. `apps/web/public` has no static equivalent. Search engines receive no route map and no crawl policy.

Evidence: directory scan returns no match for `*sitemap*` or `*robots*`.

### BBJ-AUD-006: 130 of 291 source files are client components, zero dynamic imports

Severity: P1
Area: bundle size

45 percent of source files declare `'use client'`, and no file uses `next/dynamic`. Every interactive component is in the initial bundle for its route.

Evidence: source scan. `dynamic(` appears zero times outside framework code.

### BBJ-AUD-007: 298 hard-coded hex colours outside the token file

Severity: P1
Area: design consistency, theming

Components bypass the design tokens with literal hex values. `HowItWorks.tsx` alone has 26. This makes light and dark parity fragile and blocks any token change from propagating.

Evidence: hex scan excluding `globals.css`. Top offenders: `HowItWorks.tsx` 26, `DashboardScreen.tsx` 17, `PwaHome.tsx` 15, `HeroSection.tsx` 15.

### BBJ-AUD-008: theme colour meta disagrees with the dark background

Severity: P2
Area: PWA chrome, mobile

`layout.tsx` sets `viewport.themeColor` to `#001A41`, and the inline theme script overrides it to `#07090D` in dark mode. The pre-script paint uses the wrong navy on a near-black page.

Evidence: `layout.tsx` lines 4 to 9 and line 81.

## Open questions for the team

- Which routes are genuinely public marketing surfaces and which are authenticated app surfaces? Sitemap and robots policy depend on the answer.
- Does the PWA shell need to differ from the responsive web shell at all, or can one responsive tree serve both?
- Which brand font is load-bearing: Cabinet Grotesk for display, Inter for body, or both?

## Next

Team audits append to this directory. The orchestrator merges them here with severity and owner before any fix starts.
