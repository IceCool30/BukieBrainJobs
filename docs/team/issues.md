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
| `semver` re-nesting risk | open, tracked (16 Dec 2026) | `@serwist/next` pins `semver` at exactly `7.8.5` and no release carries 7.8.6. The npm binary on this workstation ignores `overrides` entirely (proven with a nonexistent `9.9.9` override that returned "up to date"), so the fix is a root `semver` 7.8.6 anchor plus the lock entry, recorded as AUDIT-001. `npm audit` is 0 vulnerabilities today. If a future re-resolution re-nests `semver 7.8.5` under `@serwist/next`, the production audit gate stays clean and the full audit surfaces it again. |
| `ARCH-003` Colab pipeline doc | retired, historical (16 Dec 2026) | Kept with a supersession banner and a retired status. Content preserved, index description corrected. Not deleted without owner instruction. |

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

## Launch hardening audit, closed 16 Dec 2026

Evidence in `docs/team/runs/launch-hardening-audit/report.md`.

| Area | Result with evidence |
|---|---|
| Second-opinion review | Invoked as a read-only subagent over the full working tree against `326750f`. Verdict READY conditional on three items, all cleared: the run report was already in the change set and is committed with it, the trailing whitespace in the `ARCH-003` banner is removed so `git diff --check HEAD` exits 0, and the contradictions it found were fixed. |
| Second-opinion findings closed | Same defect class as the timer fixes applied in `CheckoutModal.tsx` (three uncleared `setTimeout` calls), fixed with two new tests. `QA-BASELINE.md` E2E rows now match `TECHNICAL-BASELINE.md`. The `reports/*.log` links in `docs/check-log.md` carry a dated artifact note. The orphaned `node_modules/@serwist/next/node_modules/.bin` shims left by the deleted nested semver were removed and `@serwist/next` resolves the hoisted 7.8.6. `AGENTS.md` now states the Git for Windows Bash requirement for the two `bash` commands. |
| Dead code | 41 files and 6 dead symbols removed after a reference sweep found no live code, test, route, config, or manifest usage. Includes the trades board and its test, the pass-through middleware, the unused `lib/index.ts` barrel, dead icon sizes, the `windows11` tile set, tracked `__pycache__`, orphaned PWA/notifications hooks and modals, Expo-era verification scripts, and stale tracked artifacts. `getMockSession()` and `MockSessionUser` removed with zero callers. |
| Security headers | `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`, and `poweredByHeader: false`. Confirmed on the local production server. No app code uses geolocation, camera, or microphone, so the Permissions-Policy denies nothing the product needs. |
| Standards guard | Fail closed on git discovery errors, walk errors, unreadable files, and a zero-file all-repo scan. CI runs it. All-repo scan passes across 408 production files. |
| Timeout hygiene | Stale timers cleared before rescheduling and on unmount in `AuthScreen.tsx`, `MatchResultsScreen.tsx`, and `error.tsx`. |
| Error copy | "We track these" removed from `app/error.tsx`. The page now says a retry often fixes it and, if it keeps happening, to return to the homepage or dashboard. |
| Validation | `z.any()` replaced with `z.unknown()` on the three webhook payload records in `packages/validation/src/verificationSchemas.ts`. |
| Dependency security | `npm audit` 0 vulnerabilities, `npm audit --omit=dev` 0 vulnerabilities. `semver` pinned at 7.8.6 as AUDIT-001. New CI step `npm audit --omit=dev`. |
| Retired workflow docs | `AGENTS.md`, `CLAUDE.md`, `.clinerules`, `GEMINI.md`, `GROK.md`, the husky hook, `REMOTE-EXECUTION-GUIDE.md`, `TECHNICAL-BASELINE.md`, `WEB-004-SERVICE-DETAIL.md`, `.devcontainer/devcontainer.json`, `BRAND-GUIDE.md`, and `generate-assets.py` corrected to the local npm workflow. The Skill Gate with all ten skills stays intact and the guard proves it. `ARCH-003` marked retired, content preserved. |
| Gates | Skill gate exit 0 and 23 of 23 regression tests. Lint 0 errors and 0 warnings. Type-check 5 workspaces. Web 126 files and 1891 tests, utils 2 files and 7 tests, validation 2 files and 42 tests. Production build exit 0. `npm audit` 0 vulnerabilities. `public/sw.js` 52,055 bytes, 0 backslash paths, 141 precache entries, 2 allowlisted images, `/offline` fallback present. |

## Next slice

- Phase 5 Backend & Database Integration remains reserved for Mr. Solomon: production PostgreSQL migrations, Prisma client binding, and settlement webhooks.
- Phase 5 handover list from the audit, recorded here and not touched: socket-server JWT, CORS, rate-limit, and Redis Cluster defects; the database client silent fake no-op fallback; the missing `packages/db/prisma/seed.ts` behind `db:seed`; dead socket handlers; and the unused `@bukiebrainjobs/store`, `next-auth`, and `socket.io-client` dependencies.
- Wire an end-to-end test runner into the repository before any CI claim of browser coverage. Playwright and Maestro are not installed and `TECHNICAL-BASELINE.md` now records web E2E as deferred.
- GitHub Actions stay blocked by the account billing lock. Vercel native deployment is unaffected.
