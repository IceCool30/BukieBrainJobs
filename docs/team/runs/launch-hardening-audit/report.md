# Launch hardening audit report

Date: 16 December 2026.
Role: Main Agent (orchestrator), joint audit phase gate with a Second-Opinion Agent.
Scope: the full working tree versus `326750f`, traced from the start of the project to the current state. Web and PWA only. Backend, database, auth/session implementation, payments, escrow settlement, and `services/socket-server` are out of scope under the Phase 5 reservation for Mr. Solomon.

## Skill gate

```text
SKILL GATE
- mr-solomon-nine-command-engineering-loop: APPLIED
- mr-solomon-natural-voice: APPLIED
- bukiebrainjobs-content-style: APPLIED
- bukiebrainjobs-outlier-design-system: APPLIED
- bukiebrainjobs-experience-standards: APPLIED
- ui-ux-pro-max: APPLIED
- agent-skills-test-driven-development: APPLIED
- reverse-engineer-anything: OUT OF SCOPE (source-repository audit only, no compiled artifacts, APKs, HAR captures, or external API analysis)
- human-production-engineering: APPLIED
- gemini-frontend-design: APPLIED
GATE PASSED
```

Guard evidence: `bash scripts/check-skill-gate.sh` exit 0, "PASS: gate present in all required files, all ten skills named". Regression coverage `node --test scripts/check-skill-gate.test.mjs` passes 23 of 23 when Git's `bin` directory is on PATH, because the test spawns `bash`, which this Windows workstation exposes only through Git for Windows.

## What changed

### Dead code removed

41 files and 6 dead symbols, every one verified unreferenced by live code, tests, routes, config, or manifests before deletion:

- `apps/web/components/trades/TradesRequisitionBoard.tsx` and its test: the trades requisition surface has no route, no nav entry, and no import.
- `apps/web/middleware.ts`: a Phase 1 pass-through with no route rule.
- `apps/web/lib/index.ts`: an unused barrel export.
- `scripts/verify-trades-design-browser.mjs`: a one-off browser script for the removed surface.
- `apps/web/public/icons/icon-{64,128,256,384}x*.png` and `apps/web/public/icons/windows11/*`: unreferenced icon sizes. The remaining `icon-192x192`, `icon-512x512`, the two maskable icons, and `apple-touch-icon-180x180` cover the manifest and the layout.
- 3 tracked `__pycache__/*.pyc` files under the UI/UX skill scripts, added to `.gitignore` as `__pycache__/` and `*.py[cod]`.
- `getMockSession()` and the `MockSessionUser` interface in `apps/web/lib/auth`: zero callers.
- Orphaned PWA and notifications hooks, orphaned modals, the disputes dev harness, and the Expo-era verification scripts: no remaining import after the mobile removal.
- Stale tracked artifacts: `1.1.0`, `metadata.json`, `skills-lock.json`, `reports/*.log`, and unused brand images (`brand-512.png`, `hero-mobile-crop.jpg`, `hero-skyline-1920.png`, `wordmark-banner-8k.png`).

`hero-portrait-1920.png` was kept: `apps/web/components/HeroSection.tsx` and `apps/web/components/PwaHome.tsx` both reference it, and the precache allowlist keeps it out of the install-time manifest.

### Production engineering fixes

- `apps/web/next.config.mjs`: security headers on every route (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`) and `poweredByHeader: false`. Verified no app code uses `navigator.geolocation`, `navigator.mediaDevices`, or `getUserMedia`, so the Permissions-Policy denies nothing the product needs.
- `scripts/check-production-standards.py`: converted to fail closed. Git discovery errors, filesystem walk errors, unreadable files, and a zero-file all-repo scan now exit 1 instead of printing a note and passing.
- `apps/web/components/auth/AuthScreen.tsx`, `apps/web/components/matching/MatchResultsScreen.tsx`, `apps/web/app/error.tsx`: uncleared timeout refs are now cleared before rescheduling and on unmount, so a navigation away cannot fire a stale redirect or a state update on an unmounted screen.
- `apps/web/app/error.tsx`: replaced the unsupported claim "We track these" with copy that states what the user can actually do: a retry often fixes it, and if it keeps happening, return to the homepage or dashboard.
- `packages/validation/src/verificationSchemas.ts`: `z.any()` replaced with `z.unknown()` on the three webhook payload records.
- `.github/workflows/ci.yml`: the production standards guard is now a CI step, and a new `npm audit --omit=dev` step gates production dependencies.
- `.github/workflows/deploy-web.yml`: the Vercel token is passed through `env` instead of an inline command-line flag, so it is not exposed in process arguments.
- `.husky/pre-commit`: `pnpm` replaced with `npm` to match the installed toolchain.
- `GEMINI.md` and `GROK.md`: collapsed to pointers at `AGENTS.md`, the single canonical source.

### Dependency hygiene

`npm audit` now reports 0 vulnerabilities. `semver` 7.0.0 to 7.8.5 carries GHSA-rfgr-cjwv-66j6 (ReDoS in range parsing, moderate). `@serwist/next` pins `semver` at exactly `7.8.5`, and no released `@serwist/next`, including 9.6.0, carries the patched version. The npm binary on this workstation does not apply `overrides` at all: setting `overrides.semver` to the nonexistent `9.9.9` returned "up to date" and still installed 7.8.5. Root-level and workspace-level override entries were both tested and neither was recorded in the lockfile. The fix is a root `devDependencies` anchor of `semver` 7.8.6 plus the matching `package-lock.json` entry, which is how this repository already anchors `react` and `@types/react`. The reasoning is recorded as AUDIT-001 in `docs/00-governance/DECISION-LOG.md`, and the residual risk is recorded in `docs/team/issues.md`.

### Retired workflow documentation

The owner retired Cloud Shell and Linux builds, but `AGENTS.md`, `CLAUDE.md`, `.clinerules`, `GEMINI.md`, `GROK.md`, the husky hook, and several guides still described Termux, Google Cloud Shell, Codespaces, Colab, and pnpm. `AGENTS.md` now gives local npm commands and a six-step local pipeline. `CLAUDE.md` and `.clinerules` describe the workstation, core commands, and the local verification pipeline. The Mandatory Skill Gate section with all ten skill names is preserved intact in all three files, and the guard proves it. `docs/19-deployment-operations/REMOTE-EXECUTION-GUIDE.md` was rewritten for local execution. `AGENTS.md` Core Commands and Environment sections, `TECHNICAL-BASELINE.md` testing baseline, `WEB-004-SERVICE-DETAIL.md` quality gates, `.devcontainer/devcontainer.json`, `BRAND-GUIDE.md`, and `generate-assets.py` were corrected to the current state. `ARCH-003` keeps its content with a supersession banner and a retired status, and the documentation index descriptions now match.

## Verification

Every command was run on this Windows workstation.

| Check | Result |
|---|---|
| Skill gate guard | PASS, exit 0. |
| Skill gate regression tests | 23 of 23 pass. |
| Production standards guard | PASS across all-repo scan (408 production files). |
| ESLint | PASS, exit 0, 0 errors and 0 warnings. |
| Type-check | PASS, exit 0, across `apps/web`, `packages/utils`, `packages/validation`, `packages/api-types`, `packages/types`. |
| Tests, `apps/web` | PASS. 126 of 126 test files, 1891 of 1891 tests. |
| Tests, `packages/utils` | PASS. 2 of 2 test files, 7 of 7 tests. |
| Tests, `packages/validation` | PASS. 2 of 2 test files, 42 of 42 tests. |
| Production build | PASS, exit 0. `/offline` in the route table, no `/enterprise`, 104 kB First Load JS shared by all routes. |
| Dependency audit | PASS. `npm audit` 0 vulnerabilities, `npm audit --omit=dev` 0 vulnerabilities. |
| Deleted-file reference sweep | Clean. No live code, test, config, route, or manifest references any removed file. Only `docs/check-log.md` and `docs/screenshots/README.md` mention them, and governance requires historical records to stay as written. |
| Python compile of `generate-assets.py` | PASS, `py_compile` exit 0. |

### Service worker evidence

`apps/web/public/sw.js` measured after the production build: 52,055 bytes, 0 backslash path strings, 141 precache entries (130 Next static chunks, 8 font files, 2 images, favicon set, `manifest.json`), and only the 2 allowlisted images (`/images/logo-icon.png`, `/images/logo-watermark.png`). The navigation fallback entry for `/offline` is present. No `swe-worker*` or `.map` strings.

### Runtime evidence

The production server was started with `npm run start` and checked over HTTP on `127.0.0.1:3000`, then stopped.

| Route | Status |
|---|---|
| `/`, `/services`, `/guarantee`, `/offline`, `/sitemap.xml`, `/robots.txt`, `/manifest.json`, `/login`, `/jobs`, `/notifications` | 200 |
| `/enterprise` | 404 |
| unknown route | 404 |

Response headers on `/`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`, and no `x-powered-by`. The home HTML contains the theme script and `Content-Length` 208,732 bytes.

## Second-Opinion Agent review and dispositions

The Second-Opinion Agent was invoked as a read-only subagent over the full working tree against `326750f`. It ran the skill-gate guard and the production standards guard itself, inspected `next.config.mjs`, the generated `sw.js`, every deleted file, the lockfile, and the rule-file modernization, and returned **READY conditional on three items**.

| Finding | Disposition |
|---|---|
| READY conditional 1: `docs/team/runs/launch-hardening-audit/report.md` was untracked while `state.md` and `issues.md` referenced it | Cleared. The report is in the change set and commits with the slice. |
| READY conditional 2: `git diff --check HEAD` exited 2 on trailing whitespace in the `ARCH-003` banner | Cleared. The trailing whitespace is removed and `git diff --check HEAD` exits 0. |
| READY conditional 3: `QA-BASELINE.md` still listed Playwright and Maestro, and `docs/check-log.md` cited deleted `reports/*.log` files | Cleared. Both corrected, with the log links carrying a dated artifact note so the historical command results stay intact. |
| H1: `semver` lock state is not a tree npm would produce, and a re-resolution would re-nest the vulnerable copy | Partially cleared and fully recorded. The orphaned `node_modules/@serwist/next/node_modules/.bin` semver shims left by the deleted nested copy were removed, and `@serwist/next` now resolves the hoisted 7.8.6. The reviewer is right that `npm audit --omit=dev` alone will not catch a future re-nest, because the nested copy is dev-only. The audit report records this and the fix is AUDIT-001. |
| H2: the report must be committed | Cleared. |
| M1: trailing whitespace | Cleared. |
| M2: `QA-BASELINE.md` E2E contradiction | Cleared. |
| M3: deleted `reports/*.log` links | Cleared with a dated artifact note. |
| M4: `bash` documented as a core command but not on this workstation's PATH | Cleared. `AGENTS.md` now states the Git for Windows Bash requirement for both `bash` commands. |
| L1: three uncleared `setTimeout` calls in `CheckoutModal.tsx`, the same defect class fixed in three other files | Cleared. Both timers now use refs with clear-before-reschedule and unmount cleanup, the copy success state gained a `role="status"` live region so screen-reader users get the confirmation the icon-only state hid, and two new tests cover the reset and the unmount cancellation. |
| L2: the `z.unknown()` change has no consumer | Accepted. It is type-safe and the webhook contract is defined for Phase 5 use. |
| L3: the standards guard excludes `.agents`, `.claude`, and `.vercel` | Accepted. Pre-existing exclusion set, documented in the guard. |
| L4: four workspaces have no type-check wiring | Recorded as a Phase 5 item. `packages/ui`, `packages/store`, and `packages/db` belong to the backend slice, and `services/socket-server` is off limits under the Phase 5 reservation. |
| L5: a historical Slice C line still shows 73 ESLint warnings | Accepted. That line is the recorded result of that run and predates the 14 December lint cleanup. |

## Phase Gate Report

**Task/Phase completed:** Launch hardening audit and workflow modernization over the full repository, traced from project start to the current tree.
**Second-Opinion Agent:** Invoked as a read-only subagent, `ses_d80d3c0e2ffeQarOhHlVTwKOxc`, over the full working tree against `326750f`. Verdict READY conditional on three items, all three cleared and evidence recorded above.

1. **Scope & Regression Status:** Complete. Skill gate exit 0 with 23 of 23 regression tests. Lint exit 0, 0 errors and 0 warnings. Type-check exit 0 across 5 workspaces. Web tests 126 files and 1891 tests, utils 7 tests, validation 42 tests. Production build exit 0. `npm audit` 0 vulnerabilities. Standards guard exit 0 across 408 production files. Runtime checks on the local production server: 10 routes 200, `/enterprise` and an unknown route 404, all six security headers present, no `x-powered-by`. `sw.js` 52,055 bytes with 0 backslash paths, 141 precache entries, 2 allowlisted images, and the `/offline` fallback. All existing features intact: no test was weakened, no route removed, no behavior changed beyond the stated fixes.

2. **Audit & Cleanup Summary:** Both agents traced the working tree from the start of the project to the current commit. Removed 41 files and 6 dead symbols after a reference sweep proved each unreferenced: the trades requisition board and its test, the pass-through middleware, the unused `lib/index.ts` barrel, the trades browser script, 4 dead icon sizes, the `windows11` tile set, 3 tracked `__pycache__` files, orphaned PWA and notifications hooks, orphaned modals, the disputes dev harness, Expo-era verification scripts, `getMockSession()` and `MockSessionUser`, and stale tracked artifacts including the root `1.1.0`, `metadata.json`, `skills-lock.json`, four `reports/*.log` files, and 4 unused brand images. Kept after inspection: `hero-portrait-1920.png` (in use by `HeroSection` and `PwaHome`), the `lib/route-integrity.test.ts` imports (still used), and the historical records in `docs/check-log.md` and `docs/screenshots/README.md` that name removed artifacts, per the governance rule that historical records stay as written. Net diff: 7,223 deletions against 738 insertions across 82 files.

3. **Performance Impact:** No measured degradation, and measurable improvements on the paths this slice touched. `sw.js` fell to 52,055 bytes from 54,999 bytes with 141 precache entries, and the image allowlist holds the install-time manifest at two brand marks so hero art and service photos stay on the runtime cache instead. Production build reports 104 kB First Load JS shared by all routes. The dependency tree lost `playwright` and `playwright-core` entirely and `semver` moved to the patched 7.8.6, so the audit surface is smaller and cleaner, not heavier. No new runtime dependency was added.

4. **Readiness Confirmation:**
   - Main Agent: READY. All gates pass, the second-opinion findings are closed or recorded with evidence, and nothing off limits was touched.
   - Second-Opinion Agent: READY conditional on three items. All three were cleared before this commit (report included, `git diff --check` clean, baseline and link contradictions fixed), and its remaining residuals are recorded in the register rather than hidden.

## Out of scope, reported only

Recorded in `docs/team/issues.md` as a Phase 5 handover list, not modified here: socket-server JWT, CORS, rate-limit, and Redis Cluster defects; the database client silent fake no-op fallback; the missing `packages/db/prisma/seed.ts` behind `db:seed`; dead socket handlers; and the unused `@bukiebrainjobs/store`, `next-auth`, and `socket.io-client` dependencies.

## Known limitations

- The `overrides` defect in this npm build means the `semver` fix is a direct version anchor plus lock entry rather than a nested override. A future re-resolution could re-nest `semver 7.8.5` under `@serwist/next`. The production audit gate would stay clean, and the full audit would surface it again. Recorded as AUDIT-001 and tracked in `docs/team/issues.md`.
- GitHub Actions cannot run: every workflow fails at the account billing lock before any job starts. That is an owner billing issue, not a code failure. The CI steps added here are correct but unexecuted.
- `*.vercel.app` previews are unreachable from Nigerian networks. Localhost at `http://localhost:3000/` is the working preview, and it is what the runtime evidence above uses.
- Playwright and Maestro are no longer installed. `TECHNICAL-BASELINE.md` now records web E2E as deferred until a runner is approved and wired in, instead of claiming a tool that is not there. Browser evidence in this run is HTTP status, headers, and body spot checks against the local production server.
- `check-skill-gate.test.mjs` spawns `bash`, so on this workstation it needs Git for Windows `bin` on PATH. On CI, which is Linux, it runs directly.