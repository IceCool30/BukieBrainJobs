# Cold Diff Review: Web and PWA Launch Audit Remediation

Review date: 24 November 2026.
Role: independent cold reviewer. No source, test, CSS, state, or issue file was edited. Nothing was committed or pushed.
Scope: the uncommitted working tree in `apps/web`, root rule files, scripts, and `docs/team`.

## Merge Readiness Verdict

Do not merge yet.

The remediation clears the structural audit work well. Fonts are self-hosted, the homepage no longer swaps after hydration, route metadata and boundaries exist, and the out-of-scope boundary is clean. Two light-mode contrast regressions and an unverified test suite stop this from being launch ready. The service worker precache is still broken on Windows-generated paths, and the self-hosted fonts undo part of the performance win they were meant to deliver.

Counts: 2 Blockers, 4 High, 4 Medium, 5 Low.

## What I verified as clean

- Out-of-scope boundary. `git diff --name-only` shows zero changes under `packages/`, `services/socket-server`, Prisma schema, migrations, seed files, native apps, or `lib/auth` and `lib/payment` logic. The only payment-related touched file is the UI component `apps/web/components/payment/EscrowProtectionTracker.tsx`.
- External font stylesheets are gone from source. `apps/web/app/globals.css:1-5` contains only a comment and `@import "tailwindcss"`. No `fonts.googleapis.com`, `api.fontshare.com`, `fonts.gstatic.com`, or Material Symbols import remains in source.
- `apps/web/app/layout.tsx:36-41` sets `themeColor: '#07090D'`. The inline script at `layout.tsx:111-116` reads only `bbj_theme_mode`, defaults to dark, sets `data-theme` and the `dark` class, and switches the meta to `#001A41` for light. `apps/web/lib/theme.ts` exports `THEME_BAR_COLOR` with the same pair, covered by `apps/web/lib/theme.test.ts:24-26`.
- `apps/web/app/page.tsx:1-29` is a server component with full metadata. `apps/web/components/HomeClientIsland.tsx:59-90` resolves layout with `display: none` media queries, including `@media (display-mode: standalone)`. There is no post-hydration tree swap and no `useIsPwa` call in the render path.
- Route boundaries exist: 39 `loading.tsx` files, one `apps/web/app/error.tsx`, one `apps/web/app/not-found.tsx`. `apps/web/app/sitemap.ts:7-22` and `apps/web/app/robots.ts:5-47` list public routes only.
- Motion utilities are clean in changed files: zero `transition-all`, zero standalone `ease-in`. The one `ease-in-out` at `apps/web/app/globals.css:426` is a shimmer animation, and reduced motion is handled at `globals.css:577-586`.
- No em dashes in any `docs/team/runs/*/report.md` or in any changed file under `apps/web/app` or `apps/web/components`. Double hyphens found in reports are CSS token names, markdown table separators, and CLI flags.

## Blocker findings

### B1. The PWA hero loses all readable text in light mode

`apps/web/components/PwaHome.tsx:226` and `:227` replaced hard-coded near-black photo overlays with `from-[var(--bg)]`, `via-[var(--bg)]/70`, and `from-[var(--bg)]/75`. In light mode `--bg` is `#F7F9FC` (`apps/web/app/globals.css:156`), so both overlays become near-white.

Every element on top of them stays white: brand text at `PwaHome.tsx:239`, the `h1` at `:257`, the search input at `:296`, the location button at `:326`, and category titles at `:476`. White text on a near-white scrim is unreadable. The drop shadows do not rescue it.

This is the primary mobile homepage in the saved light theme. The Outlier skill requires dark overlays under fixed light text in both themes. Revert those two lines to a dark overlay token, or use a dedicated fixed dark scrim that does not follow `--bg`.

### B2. The test suite has no passing verification for the current tree

The last full run recorded 4 failed test files and 7 failed tests (`docs/team/runs/slice-c/report.md:150-162`). Work after that report patched three of the four cases: `apps/web/app/jobs/JobsScreen.test.tsx:280-371` now awaits the dynamic dialog, and `apps/web/app/disputes/[bookingId]/DisputesRoute.test.tsx:46` now mocks `notFound`.

Two failing files are unchanged against changed source:

- `apps/web/components/HeroSection.test.tsx:19` still expects `text-[#2FE896]`, while the component now emits `text-[var(--brand-green)]`. `:55` still expects `bg-[#0B0E13]` on a section whose class string changed.
- `apps/web/app/not-found.test.tsx:10` still does `getByText('BukieBrainJobs')` against a 404 page that was rewritten at `apps/web/app/not-found.tsx:1-95`.

No new test run exists in the working tree. Type-checks, lint, and build pass, but merge readiness cannot be claimed with a known red suite and no re-run. Run the full Vitest suite after fixing the assertions, then record the result.

## High findings

### H1. Light-mode amber controls still fail contrast outside a narrow CSS override

`apps/web/app/globals.css:588-598` fixes light-mode contrast only for elements that carry both `.outlier-pill-button` and one of two exact class strings. When it matches, the fill becomes coral `#F7803C`, which gives roughly 6.6:1 against `#001A41`. That part works.

It does not cover the rest. In light mode `--amber` is `#C2410C` and `--brand-navy` is `#001A41` (`globals.css:166`, `:172`). That pair is about 3.3:1, below the 4.5:1 AA minimum for the 12px and 14px labels used here.

Uncovered sites include:

- `apps/web/components/payment/EscrowProtectionTracker.tsx:190` and `:208`, active step badges.
- `apps/web/components/jobs/LifecycleStateSurface.tsx:368`, the navy status badge.
- `apps/web/components/dashboard/DashboardScreen.tsx:144`, `:199`, `:259`, `:290`, `:313`, `:705`, `:776`, `:785`, `:794`.
- `apps/web/components/jobs/JobsEmptyStates.tsx:57`, `:118`, and `apps/web/components/jobs/JobsNavigation.tsx:71`, `:237`.
- Eight buttons using `text-[var(--amber-text)]`, which is defined only in the dark block at `globals.css:210` and inherited unchanged into light mode: `apps/web/components/brainworker/bookings/BookingDetailView.tsx:554`, `:581`, `apps/web/components/disputes/BrainWorkerDisputeBanner.tsx:135`, `apps/web/components/disputes/DisputeBookingPageView.tsx:383`, `:549`, `apps/web/components/disputes/DisputeCounterEvidenceModal.tsx:215`, `apps/web/components/disputes/DisputeInitiationModal.tsx:335`, `apps/web/components/disputes/SupportTicketForm.tsx:158`.

There are 40 amber-fill and navy-text sites without the pill class plus 8 `--amber-text` sites. Replace the attribute-selector patch with a theme token that resolves to a readable pair in both modes, for example a `--on-amber` token, and apply it at the component level.

### H2. The bottom CTA banner shades to near-white in light mode under light text

`apps/web/components/BottomCTA.tsx:10` changed the gradient end from `#0B0E13` to `to-[var(--bg)]`. In light mode that end is `#F7F9FC`. The banner still renders light text on the lower and right portions: the description at `:25`, the guarantee list at `:30` using `text-slate-300`, and the secondary "Become a BrainWorker" link at `:52-58` using `text-white` on `bg-white/5`.

On a narrow viewport the buttons stack full width, so the secondary link sits directly over the light end. Fix the gradient end with a fixed dark surface token, as B1.

### H3. The generated service worker still contains Windows path separators

`apps/web/public/sw.js` contains 46 double-backslash sequences, and the precache entries use paths such as `/icons\\apple-touch-icon-180x180.png`. The working tree file is unchanged, so this is not a stale report. `docs/team/runs/slice-c/report.md:237` records 39 affected URLs. `apps/web/app/sw.ts:19-27` does configure the `/offline` navigation fallback correctly, so offline page navigation survives, but the affected icons cannot be served from precache. Rebuild on Linux as `docs/team/issues.md:31` already requires, then verify the generated file has forward slashes.

### H4. Font self-hosting preloads about 1.87 MB of uncompressed TTF

`apps/web/app/layout.tsx:19-31` loads Inter from six `.ttf` files in `apps/web/fonts/` with `preload: true`. The files total roughly 1.87 MB. Cabinet Grotesk adds about 60 KB of WOFF2 at `layout.tsx:8-17`.

The external stylesheets are gone, so BBJ-AUD-100 is technically closed, but the largest first-paint cost is now a set of preloaded TTF files instead of a network stylesheet. Use WOFF2 for Inter and reduce the preloaded weights to the ones actually rendered above the fold.

## Medium findings

### M1. The homepage still ships both trees

`apps/web/components/HomeClientIsland.tsx:73-90` renders the full desktop marketing tree and `PwaHome` in the same DOM, and `:62-69` renders two `Navbar` instances. CSS hides the inactive tree. The post-hydration swap, layout shift, and SEO loss are fixed, but the two homepages in the client bundle from BBJ-AUD-002 remain. `apps/web/app/page.test.tsx:29-30` explicitly acknowledges both trees are in the DOM. Use `next/dynamic` with a server-side breakpoint, or accept one responsive tree.

### M2. The font theme variables are self-referential

`apps/web/app/globals.css:12` declares `--font-display: var(--font-display, var(--font-body))`. That is a cycle on `:root`. It works only if the `next/font/local` class on `<html>` wins the cascade for `--font-display`. If the `@theme` rule comes later, the value is invalid at computed-value time and display text falls back to the default family. Use `@theme inline` or map directly from the next/font variable, then confirm in a browser.

### M3. Lint debt and a raw client log remain

`docs/team/runs/slice-c/report.md:32` records 76 warnings across 41 files, mostly unused declarations. `apps/web/app/error.tsx:24` uses `console.error` directly. The error boundary should preserve the digest with a structured reporter if one exists, and the new warnings in changed files such as `apps/web/app/not-found.tsx` and `apps/web/components/HowItWorks.tsx` should be cleared before a launch branch.

### M4. Team state is behind the verification evidence

`docs/team/state.md:3` and `:58-63` still say Slice C verification is pending, although `docs/team/runs/slice-c/report.md` already records the results. Update the state to match the evidence so the next agent does not rerun or trust a stale handover.

## Low findings

- `apps/web/app/guarantee/page.tsx.bak` is an untracked leftover. It is byte-identical to the active page. Remove it before committing.
- `apps/web/hooks/useIsPwa.ts` and `apps/web/hooks/useIsPwa.test.ts` are now dead code. Only the hook's own test references it after the homepage split.
- `apps/web/.next-dev/static/css/app/layout.css:5-7` still contains the old external font imports. The directory is gitignored at `.gitignore:17`, so this only risks misleading a local screenshot or dev run.
- `apps/web/app/robots.ts:41` disallows the literal string `/services/[serviceId]`, which matches no real URL. Remove it or replace it with a real path prefix.
- The shimmer at `apps/web/app/globals.css:426` runs `infinite`. Reduced-motion is respected at `globals.css:583-585`, so this is polish only.

## Evidence limits

I did not run type-check, lint, tests, or a build. The repository rules assign heavy commands to Google Cloud Shell, and this review was read only. I relied on `git status --short`, `git diff --stat`, direct file reads, static scans, and the existing Slice C report. Browser verification was not available in this pass, so B1 and H2 need a desktop and phone check in both themes before sign-off.
