# PWA Metadata Run Report

Owner: implementation worker.
Date: 24 November 2026.
Scope: BBJ-AUD-008, BBJ-AUD-133, BBJ-AUD-134, and reconciliation of `docs/team/issues.md` and `docs/team/state.md`.
Boundary: no commits, no pushes, no full build or test suite, no files outside the owned list.

## Result

BBJ-AUD-008 and BBJ-AUD-133 have code changes applied and need Slice C verification before they close. BBJ-AUD-134 needed no source change. The source config is correct; the checked-in generated service worker is a Windows build artifact and needs a clean Linux rebuild.

## BBJ-AUD-008: browser-bar theme colour

Evidence read before the change:

- `docs/specs/THEME-001-light-dark-toggle.md` lines 32 and 46: dark is the first-visit default, the device light or dark setting is not used, and the browser bar follows the saved mode.
- `.agents/skills/bukiebrainjobs-outlier-design-system/SKILL.md` line 70: browser bar uses `#07090D` in dark and `#001A41` in light.
- `apps/web/lib/theme.ts` line 8: `THEME_BAR_COLOR` is `{ dark: '#07090D', light: '#001A41' }`. Line 34 applies it to `meta[name="theme-color"]`.
- `apps/web/app/globals.css` lines 173 and 215: `--strip-bg` is `#001A41` in light and `#07090D` in dark.
- `apps/web/app/layout.tsx` before the change: `viewport.themeColor` was `#0B0E13` and the inline script set `#F7F9FC` or `#0B0E13`. `#0B0E13` and `#F7F9FC` are page canvas tokens, not browser-bar tokens. The layout, the theme engine, and the Outlier skill disagreed.

Changes:

- `apps/web/app/layout.tsx:36` now sets `themeColor: '#07090D'` for first paint.
- `apps/web/app/layout.tsx:114` now sets the meta content to `#001A41` for saved light mode and `#07090D` otherwise.
- The inline script still reads only `bbj_theme_mode`. The `catch` branch still falls back to dark, which matches the first-paint meta.

Decision on the array form: no `prefers-color-scheme` array was used. THEME-001 explicitly excludes device preference. Next.js 15 would emit two theme-color meta tags, and the existing `querySelector('meta[name="theme-color"]')` call would update only the first one, leaving the other stale. A single static value plus the saved-preference script is the clean fit.

`apps/web/lib/theme.test.ts` covers `resolveTheme`, `isTradesTheme`, and `readStoredTheme`, but not `THEME_BAR_COLOR`. That test file is outside the owned paths. Slice C should add a small assertion for the two bar colours.

## BBJ-AUD-133: manifest

Evidence read:

- `docs/team/audit/routes-seo.md` lines 93 to 99: no `lang`, `dir`, or `shortcuts`, and a request to check theme colours.
- `apps/web/public/icons/` on disk contains `icon-192x192.png`, `icon-512x512.png`, both maskable variants, and the Apple touch icon. Every icon referenced by the manifest exists.
- Route files exist for `/services`, `/jobs`, `/book`, and `/post-job`.
- `apps/web/public/manifest.json` already had `background_color: #0B0E13` and `theme_color: #07090D`.

Changes:

- Added `"lang": "en"` and `"dir": "ltr"`.
- Added four shortcuts: Find services (`/services`), Find jobs (`/jobs`), Book a service (`/book`), Post a job (`/post-job`). Each uses `/icons/icon-192x192.png`, which exists on disk. No icon path was invented.
- Kept `theme_color` at `#07090D` because it must match the browser bar, and kept `background_color` at `#0B0E13` because it is the splash background and matches the dark canvas token. Changing `theme_color` to the canvas would put it back at odds with the layout meta and the theme engine.

Validation run: `ConvertFrom-Json` parsed the file. Result: `lang=en`, `dir=ltr`, `shortcuts=4`, `theme=#07090D`, `bg=#0B0E13`, and all four shortcut icon paths resolve to files on disk.

## BBJ-AUD-134: registration and offline fallback

Source verification, no edits made:

- `apps/web/next.config.mjs` line 4 sets `swSrc: "app/sw.ts"`, line 5 sets `swDest: "public/sw.js"`, line 6 disables the plugin in development, and line 7 sets `reloadOnOnline: true`.
- `@serwist/next` defaults `register` to `true` (`node_modules/@serwist/next/dist/chunks/schema-DilJL4lZ.js`), and its config logs that registration is automatic unless `register` is false. No hand-written registration script in `layout.tsx` is expected.
- `apps/web/app/sw.ts` lines 19 to 27 configure a `/offline` document fallback through Serwist `fallbacks`. `apps/web/app/offline/page.tsx` exists and exports metadata.
- `node_modules/serwist/src/lib/precaching/PrecacheFallbackPlugin.ts` lines 63 to 75 show that the fallback works by calling `matchPrecache`. The fallback URL must be in the precache manifest for this to return a response.

Generated artifact inspection at `apps/web/public/sw.js`:

- File size 49,757 bytes, 118 precache entries.
- Exact `/offline` precache entries: 0. The only offline references are the page JS chunk and the `fallbacks` config.
- 39 precache URLs contain backslashes, for example `/icons\\icon-192x192.png` and `/images\\hero-portrait-1920.png`. These come from a build run on Windows. `@serwist/next` builds the manifest with `path.posix.join` in `node_modules/@serwist/next/dist/index.config.mjs`, so a Linux build produces forward-slash URLs and a proper `/offline` page entry.

Why `app/sw.ts` was not edited: adding a manual `{ url: '/offline' }` precache entry would hide the build-environment defect and introduce a duplicate entry with a hand-managed revision. The source config is already the correct shape. The fix is a clean rebuild on Google Cloud Shell, then a runtime check that the regenerated `public/sw.js` contains `/offline` and no backslash URLs.

## Register and state hygiene

- `docs/team/issues.md`: BBJ-AUD-002 moved from Closed to Open with BBJ-AUD-101 as an alias. BBJ-AUD-004 was metadata, not the homepage split, so it could not close the homepage finding. Added a Status column and listed BBJ-AUD-002/101, 006, 007/160, 008, 133, 134, 161, 162, 163, 164, and 190+ under Open. Kept 100, 102, 103, 106, 131, and 132 in Closed, with 103 and 004 grouped as aliases. Marked 007/160 partial rather than closed because 19 hex values remain.
- `docs/team/state.md`: replaced the stale "Current open findings" list of 001 to 007 with the current open set and statuses, merged the duplicate Closed issues headings, added the pwa-meta run to the Runs table, and added a Slice C handover list.

## Checks run

- Read all ten mandatory skills and the THEME-001 spec before edits.
- Read `layout.tsx`, `manifest.json`, `sw.ts`, `next.config.mjs`, `globals.css` (read-only), `routes-seo.md`, `theme.ts`, and `theme.test.ts`.
- Parsed the manifest with `ConvertFrom-Json`.
- Confirmed four shortcut routes and all manifest icon paths exist on disk.
- Confirmed the `@serwist/next` registration default and the Serwist fallback requirement from installed package source.
- Inspected the generated `public/sw.js` precache manifest with targeted string extraction.

Not run: `npm run type-check`, `npm test`, and `npm run build`. Local heavy commands are prohibited in AGENTS.md, and the task brief reserves full verification for Slice C. `scripts/check-skill-gate.sh` was not run because `bash` is unavailable on this Windows checkout; the script is present and should run in the Linux verification environment.

## Security considerations

- The inline script only reads `localStorage` and sets DOM attributes. No secrets, tokens, or network calls were added.
- The manifest adds only public route shortcuts and existing icon paths. No new write path or external origin was introduced.
- The `theme-color` values are static tokens from the approved design system.

## Accessibility considerations

- Light mode sets the browser bar to navy `#001A41`, so light status-bar and tab controls keep contrast against the chrome.
- Shortcut names are action-led and readable. They describe the destination without decorative wording.
- No layout, focus order, or motion changed.

## Documentation updated

- `apps/web/app/layout.tsx`
- `apps/web/public/manifest.json`
- `docs/team/issues.md`
- `docs/team/state.md`
- This report: `docs/team/runs/pwa-meta/report.md`

No commits or pushes.

## Known limitations

- No browser run, so the theme-color meta and shortcut behaviour are verified from source and configuration only.
- No Linux rebuild here, so the `/offline` precache fix is not yet proven in a generated worker.
- `app/sw.ts` was left unchanged on purpose. If a Linux build still omits `/offline`, revisit the source with a build-time revision rather than a hard-coded entry.
- No test was added for `THEME_BAR_COLOR` because the test file is outside the owned paths.
