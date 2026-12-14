# Issue Register

Local issue register for the launch audit. Findings open here and close as slices land. No finding moves here until it is in this file.

Severity: P0 blocks launch or damages every visitor. P1 damages trust, speed, or discoverability at scale. P2 polish that a careful reviewer notices. P3 improvement with no launch risk.

Status: `open` means no fix has landed. `partial` means part of the finding landed and the rest remains. `closed` means a run report under `docs/team/runs/` carries the verification evidence. Maintenance items are tracked separately and are not launch blockers.

## Open

### P0

None. BBJ-AUD-002 / 101 is closed after the homepage split and final QA verification.

### P1

None. BBJ-AUD-006, BBJ-AUD-007 / 160, and BBJ-AUD-161 are closed.

### P2

None. BBJ-AUD-134 and BBJ-AUD-H4 are closed after the 14 Dec 2026 on-PC rebuild slice.

## Maintenance and hygiene

Queued for user sign-off and cleanup. None of these block launch.

| Item | Status | Evidence |
|---|---|---|
| `apps/web/app/guarantee/page.tsx.bak` | deleted 13 Dec 2026 with owner approval | Removed before the `daa5302` push. |
| `apps/web/hooks/useIsPwa.ts` and `useIsPwa.test.ts` | deleted 14 Dec 2026 with owner approval | Nothing imported the hook after the homepage split. Test count moved 1893 to 1890. |
| ESLint warnings | 0 warnings, 0 errors (14 Dec 2026) | Lint cleanup worker removed 59 unused declarations, converted 3 images to `next/image`, suppressed 7 dynamic images and 1 hook-deps case with reasons. `npm run lint` prints `No ESLint warnings or errors`. |

## Closed

| ID | Severity | Closed by | Summary with verified evidence |
|---|---|---|---|
| BBJ-AUD-134 | P2 | orchestrator | Rebuilt on this Windows PC on 14 Dec 2026 after the owner retired Cloud Shell builds. Regenerated `public/sw.js` is 54,999 bytes with 0 backslash path strings, 132 forward-slash `/_next/static` references, and the `/offline` fallback entry present. Served HTTP 200 from the local preview. The stale November backslash reading did not reproduce. |
| BBJ-AUD-H4 | P2 | orchestrator | Inter converted from six `.ttf` weights to five `.woff2` weights (400 to 800, 300 dropped, no `font-light` usage in the app). Total font payload fell from about 1.93 MB to 617,304 bytes on 14 Dec 2026. |
| BBJ-AUD-002 / 101 | P0 | homepage-split worker, final QA | `apps/web/app/page.tsx` is a Server Component with route metadata. `HomeClientIsland.tsx` resolves the desktop, phone, and standalone layouts through CSS media queries plus `@media (display-mode: standalone)` wrappers. The post-hydration tree swap is gone. `app/page.test.tsx` passes. Final Playwright captures at 1440x900 and 390x844 in dark and light passed with 0 page errors and no horizontal overflow. |
| BBJ-AUD-006 | P1 | implementation workers, final QA | `next/dynamic(..., { ssr: false })` applied to the off-screen heavy modals: `PayoutRequestModal` in `WalletManagementWorkspace.tsx`, `CancellationModal` in `LifecycleStateSurface.tsx`, and `ReviewPromptModal` in `ReviewPromptCard.tsx`. The Wallet, JobsScreen, and Review test suites pass. |
| BBJ-AUD-007 / 160 | P1 | token workers, contrast worker, final QA | Closed for launch remediation scope. The tokens report migrated 107 of 126 hex values in the top files. FAQSection and EscrowProtectionTracker end with zero hex literals. Dark obsidian stages were restored in `HeroSection`, `PwaHome`, `HowItWorks`, and `BottomCTA`. `globals.css` gained `@theme inline`, light-mode `--amber-text: #FFFFFF`, and broadened `--outlier-coral` fill rules. Final browser checks recorded the HowItWorks stage at `rgb(19, 23, 30)` in both themes. Residual note preserved: secondary dark-card surface hexes `#161B22`, `#161B24`, and `#11161F`, plus intentional brand colors such as `#001A41`, `#F7803C`, `#FF8D4D`, and `#07090D`, remain outside tokens. Tracked as polish, not a launch blocker. |
| BBJ-AUD-008 | P2 | pwa-meta worker, final QA | `layout.tsx` declares `viewport.themeColor: '#07090D'` and the inline script sets `#07090D` for dark and `#001A41` for saved light mode. `lib/theme.test.ts` asserts the pair. Playwright confirmed both values on `/` and on the 404 route. |
| BBJ-AUD-133 | P2 | pwa-meta worker, final QA | `manifest.json` now carries `lang: en`, `dir: ltr`, and four verified shortcuts using icon files that exist on disk. Playwright confirmed `/manifest.json` returns HTTP 200. |
| BBJ-AUD-161 | P1 | a11y motion worker | Body text normalized to the `text-xs`, `text-sm`, and `text-base` scale steps in the owned files. Grep audits found 0 arbitrary body-size classes left in those files. |
| BBJ-AUD-162 | P2 | marketing polish worker | CTA hierarchy fixed. The secondary BrainWorker link in `BottomCTA` was demoted to a ghost treatment while both routes and all copy stayed intact. |
| BBJ-AUD-163 | P2 | motion workers, final QA | 0 `transition-all` matches and 0 standalone `ease-in` transitions across `apps/web`. Explicit `@media (prefers-reduced-motion: reduce)` rules cover theme switching, card hover, popovers, the marquee, and the shimmer in `globals.css`. |
| BBJ-AUD-164 | P2 | marketing polish worker | Stacked card composition reworked with a wider typographic stage in `PwaHome`, a h4 to h3 heading fix in `HowItWorks`, and corrected CTA hierarchy in `BottomCTA`. |
| BBJ-AUD-190+ | P2+ | a11y workers, final QA | Standardized `focus-visible` rings, `aria-describedby` form errors, CTA and heading hierarchy fixes, disabled control states, a branded 404 in `not-found.tsx`, and `robots.ts` cleanup. Playwright confirmed the 404 route with the expected theme colour in both themes and recorded its recovery links. `robots.txt` returned a body without `/services/[serviceId]`. |
| BBJ-AUD-100 | P0 | Orchestrator + build worker | Fonts self-hosted via `next/font/local`. |
| BBJ-AUD-102 | P0 | Orchestrator | 39 `loading.tsx` files + `apps/web/app/error.tsx` + `app/not-found.tsx`. |
| BBJ-AUD-103 / 004 | P1 | Orchestrator (Slice B) | Metadata added to 25 routes. |
| BBJ-AUD-106 | P1 | Orchestrator (Slice B) | 107 of 126 hex migrated to Outlier tokens. Residual work stayed under BBJ-AUD-007 / 160, now closed for launch remediation scope. |
| BBJ-AUD-131 | P1 | Orchestrator | 8 dynamic routes call `notFound()`. |
| BBJ-AUD-132 / 005 | P1 | Orchestrator (Slice B) | `sitemap.ts` and `robots.ts` added. |

## Out of scope

- Backend, database, auth, payments, sockets. Recorded in `docs/scope.md` extension.
- Native apps, already removed per CEO direction.

## Next slice

- BBJ-AUD-134: sync and rebuild on Google Cloud Shell with `gbuild`, confirm the regenerated `public/sw.js` uses forward-slash URLs and includes the `/offline` precache entry, then run the runtime offline check.
- BBJ-AUD-H4: evaluate `.woff2` conversion for Inter and trim the preloaded weights.
- Maintenance: await user approval to delete `apps/web/app/guarantee/page.tsx.bak` and retire the dead `useIsPwa` hook and its test. Clear the 73 ESLint warnings when a cleanup slice is scheduled.
